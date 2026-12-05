import type { AboutBackgroundColumn as ColumnContent } from "@/content/site";

export function AboutBackgroundColumn({ content }: { content: ColumnContent }) {
  return (
    <section className="about-background-column" id={content.id} aria-labelledby={`${content.id}-heading`}>
      <h3 id={`${content.id}-heading`}>{content.heading}</h3>
      <div className="about-prose">
        {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  );
}
