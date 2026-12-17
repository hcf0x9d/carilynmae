import type { AuthorTestimonialContent } from "@/content/site";
import { cn } from "@/lib/cn";

type Props = {
  content: AuthorTestimonialContent;
  className?: string;
};

export function AuthorTestimonial({ content, className }: Props) {
  const compact = "attribution" in content;
  return (
    <figure className={cn("author-testimonial", className)} data-compact={compact}>
      <blockquote>{content.quote}</blockquote>
      <figcaption>
        {compact ? content.attribution : <>
          <span className="author-testimonial-name">{content.name}</span>
          <span>{content.role}{content.bookTitle && <> <cite>{content.bookTitle}</cite></>}</span>
        </>}
      </figcaption>
    </figure>
  );
}
