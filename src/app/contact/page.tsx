import { StructuredData } from "@/components/StructuredData";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import {
  contactPage,
  footer,
  getPageDefinition,
  navigation,
  siteMeta,
} from "@/content/site";

import "@/styles/contact.css";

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
  return (
    <div className="contact-page-shell">
      <PageShell brandName={siteMeta.name} navigation={navigation} footer={footer}>
        <StructuredData page={page} />
        <section className="contact-page" aria-labelledby="contact-page-heading">
          <Container>
            <div className="contact-copy">
              <p className="eyebrow">{contactPage.eyebrow}</p>
              <h1 id="contact-page-heading">{contactPage.heading}</h1>
              <div className="contact-prose">
                {contactPage.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="contact-actions">
                {/* Emit Cloudflare's email opt-out comments in the static HTML so mailto works without JS. */}
                <span hidden dangerouslySetInnerHTML={{ __html: "<!--email_off-->" }} />
                <Button href={`mailto:${contactPage.email}`}>{contactPage.emailCtaLabel}</Button>
                <span hidden dangerouslySetInnerHTML={{ __html: "<!--/email_off-->" }} />
                <div className="contact-profiles">
                {contactPage.profiles.map((profile) => (
                  <a key={profile.icon} className="contact-profile" href={profile.href} aria-label={profile.label} title={profile.label}>
                    {profile.icon === "acx" ? (
                      <span className="contact-acx-mark" aria-hidden="true">acx</span>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8v-4.64c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.52 2.79-1.52 2.98 0 3.58 1.96 3.58 4.5v5.27Z" />
                      </svg>
                    )}
                  </a>
                ))}
                </div>
              </div>
            </div>
          </Container>
        </section>
      </PageShell>
    </div>
  );
}
