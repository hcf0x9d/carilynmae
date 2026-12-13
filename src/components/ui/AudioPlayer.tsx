"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Analysis } from "@/lib/analyzeAudio";
import waveforms from "@/content/waveforms.json";
import { cn } from "@/lib/cn";
import { interfaceCopy } from "@/content/site";

export type AudioPlayerProps = { title: string; audioSrc: string; className?: string };
const recordings: Record<string, Analysis | undefined> = waveforms;
function time(seconds: number) {
 if (!Number.isFinite(seconds)) return "0:00";
 return `${Math.floor(seconds/60)}:${Math.floor(seconds%60).toString().padStart(2,"0")}`;
}
export function AudioPlayer(props: AudioPlayerProps) {
 return <Player key={props.audioSrc} {...props} />;
}
function Player({title,audioSrc,className}: AudioPlayerProps) {
 const audio = useRef<HTMLAudioElement>(null);
 const recording = recordings[audioSrc];
 const [duration,setDuration] = useState(recording?.duration ?? 0);
 const [position,setPosition] = useState(0);
 const [playing,setPlaying] = useState(false);
 const [error,setError] = useState(false);
 const [peaks,setPeaks] = useState<number[]>(recording?.peaks ?? []);
 const clipId = useId().replace(/:/g, "");
 const progress = duration ? Math.min(position/duration,1) : 0;
 useEffect(() => {
  let cancelled = false;
  if (!recording) {
   void import("@/lib/analyzeAudio")
    .then(({ analyze }) => analyze(audioSrc))
    .then(data => {
     if (!cancelled) {
      setPeaks(data.peaks);
      setDuration(data.duration);
     }
    })
    .catch(() => { /* Native playback remains available. */ });
  }
  const stopOther = (event: Event) => { if ((event as CustomEvent).detail !== audio.current) audio.current?.pause(); };
  document.addEventListener("cari:audio-play",stopOther);
  return () => { cancelled=true; document.removeEventListener("cari:audio-play",stopOther); };
 },[audioSrc,recording]);
 async function toggle() {
  const element=audio.current;
  if (!element) return;
  if (!element.paused) {element.pause();return;}
  if (error) element.load();
  setError(false);
  try { await element.play(); } catch {setError(true);setPlaying(false);}
 }
 function seek(value: number) {
  const next=Math.min(duration,Math.max(0,value));
  if (audio.current && duration > 0) {audio.current.currentTime=next;setPosition(next);}
 }
 // Reuse one rounded path for both colors. Only the clip width changes as audio plays.
 const bars = useMemo(() => peaks.map((peak, index) => {
  const half = Math.max(0.01, (peak * 36 - 3) / 2);
  return `M${index * 5 + 1.5} ${(20 - half).toFixed(2)}V${(20 + half).toFixed(2)}`;
 }).join(""), [peaks]);
 return <div className={cn("audio-player",className)}>
 <audio data-sample-title={title} ref={audio} src={audioSrc} preload="none" onLoadedMetadata={event => {const d=event.currentTarget.duration;if(Number.isFinite(d))setDuration(d);}} onTimeUpdate={event=>setPosition(event.currentTarget.currentTime)} onPlay={()=>{setPlaying(true);document.dispatchEvent(new CustomEvent("cari:audio-play",{detail:audio.current}));}} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>{setError(true);setPlaying(false);}} />
 <div className="audio-controls">
 <button type="button" className="audio-toggle" onClick={()=>void toggle()} aria-label={`${error ? interfaceCopy.retry : playing ? interfaceCopy.pause : progress===1 ? interfaceCopy.replay : interfaceCopy.play} ${title}`}>
 <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">{playing ? <path fill="currentColor" d="M4 3h3v10H4zm5 0h3v10H9z" /> : <path fill="currentColor" d="m5 3 8 5-8 5z" />}</svg>
 </button>
 <div className="audio-track">
 <svg className="audio-waveform" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
  <defs>
   <clipPath id={clipId}><rect width={progress * 400} height={40} /></clipPath>
   <path id={`${clipId}-bars`} d={bars} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" />
  </defs>
  {bars ? <>
   <use href={`#${clipId}-bars`} />
   <use href={`#${clipId}-bars`} className="played" clipPath={`url(#${clipId})`} />
  </> : <rect x="0" y="19" width="400" height="2" fill="currentColor" />}
 </svg>
 <input type="range" min={0} max={duration || 0} step={.1} value={Math.min(position,duration)} disabled={!duration || error} aria-label={`${interfaceCopy.seek}: ${title}`} aria-valuetext={`${time(position)} ${interfaceCopy.of} ${time(duration)}`} onChange={event=>seek(Number(event.target.value))} onKeyDown={event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();seek(position+(event.key==='ArrowRight'?5:-5));}}} />
 </div>
 <span className="audio-time" aria-hidden="true">{time(position)} / {time(duration)}</span>
 </div>{error && <p className="audio-error" role="status">{interfaceCopy.audioError}</p>}
 </div>;
}
