import { siteMeta } from "@/content/site";

export function formatAudiobookAuthor(author: string): string {
  return author === "TODO" ? "Author — coming soon" : author;
}

export function formatAudiobookPublisher(publisher?: string): string {
  if (!publisher || publisher === "TODO") return "Publisher — coming soon";
  return publisher;
}

export function formatAudiobookRelease(publishedDate?: string): string {
  return publishedDate ?? "Release — coming soon";
}

export const narratedByLabel = `Narrated by ${siteMeta.name}`;
