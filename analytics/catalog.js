import { pages, getAdditionalAudiobooks, getVoiceWorkDemos } from "../src/content/site";

export const pageNames = new Map(pages.map(p => [p.path, p.navLabel]));
export const books = new Map(getAdditionalAudiobooks("").map(b => [b.id, b.title]));
export const samples = new Map(getVoiceWorkDemos().map(s => [s.audioSrc, s.displayTitle]));
export const depths = ["25", "50", "75", "90"];

export function validEvent(data) {
  if (!data || !pageNames.has(data.page)) return false;
  const { event, item } = data;
  switch (event) {
    case "view":
    case "email": return item === "";
    case "play": return samples.has(item);
    case "audible": return books.has(item);
    case "scroll": return depths.includes(item);
    default: return false;
  }
}
