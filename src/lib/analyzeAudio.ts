export type Analysis = { peaks: number[]; duration: number };
const analyses = new Map<string, Promise<Analysis>>();
// Fall back to live analysis for new samples without generated data.
export function analyze(src: string): Promise<Analysis> {
 const existing = analyses.get(src);
 if (existing) return existing;
 const task = (async () => {
  const response = await fetch(src);
  if (!response.ok) throw new Error("Audio unavailable");
  const bytes = await response.arrayBuffer();
  const context = new AudioContext();
  try {
   const buffer = await context.decodeAudioData(bytes);
   const data = buffer.getChannelData(0);
   const count = 80;
   const stride = Math.max(1, Math.floor(data.length / count));
   const peaks = Array.from({length:count}, (_,i) => {
    let sum = 0;
    const end = Math.min(data.length, (i+1)*stride);
    for (let j=i*stride;j<end;j++) sum += data[j]*data[j];
    return Math.sqrt(sum / Math.max(1,end-i*stride));
   });
   const max = Math.max(...peaks, .001);
   return { peaks: peaks.map(p => p/max), duration: buffer.duration };
  } finally { await context.close(); }
 })();
 analyses.set(src,task);
 void task.catch(() => analyses.delete(src));
 return task;
}
