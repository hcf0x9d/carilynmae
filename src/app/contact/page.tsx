import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Button } from "@/components/ui/Button";
import {
  contactPage,
  footer,
  getPageDefinition,
  isExternalLink,
  navigation,
  siteMeta,
} from "@/content/site";

const page = getPageDefinition("contact");

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: {
    canonical: page.path,
  },
  openGraph: {
    title: page.title,
    description: page.description,
    url: page.path,
  },
};

export default function ContactPage() {
  const linkedIn = footer.socialLinks.find((link) => isExternalLink(link.href));

  return (
    <PageShell
      brandName={siteMeta.name}
      navigation={navigation}
      footer={footer}
    >
      <section
        aria-labelledby="contact-page-heading"
        className="py-[var(--section-y)]"
      >
        <Container>
          <div className="mx-auto max-w-2xl">
            <SectionIntro
              eyebrow={contactPage.eyebrow}
              heading={contactPage.heading}
              id="contact-page-heading"
            />
            <p className="mt-8 text-body text-foreground-muted">
              {contactPage.intro}
            </p>

            {contactPage.sections.map((section) => (
              <div key={section.heading} className="mt-10">
                <h2 className="font-display text-h3 text-foreground">
                  {section.heading}
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-body text-foreground-muted">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            {contactPage.responseNote ? (
              <p className="mt-10 text-body text-foreground-muted">
                {contactPage.responseNote}
              </p>
            ) : null}

            <div className="mt-12 flex flex-col items-start gap-4 border-t border-border/70 pt-10">
              <Button href={`mailto:${contactPage.email}`}>
                {contactPage.emailCtaLabel}
              </Button>
              {linkedIn ? (
                <a
                  href={linkedIn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-small font-medium text-footer-link transition-colors hover:text-footer-link-hover"
                >
                  {contactPage.linkedInLabel} ({linkedIn.label})
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : null}
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
