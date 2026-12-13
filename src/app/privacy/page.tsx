import { StructuredData } from "@/components/StructuredData";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { footer, getPageDefinition, navigation, privacyPage, siteMeta } from "@/content/site";
import { pageMetadata } from "@/lib/pageMetadata";
import "@/styles/contact.css";

const page = getPageDefinition("privacy");
const contact = getPageDefinition("contact");
export const metadata = pageMetadata(page);

export default function PrivacyPage() {
  return (
    <PageShell brandName={siteMeta.name} navigation={navigation} footer={footer}>
      <StructuredData page={page} />
      <article className="contact-page">
        <Container>
          <div className="contact-copy">
            <h1>{privacyPage.heading}</h1>
            {privacyPage.sections.map(({ heading, text }) => (
              <section className="contact-prose" key={heading}>
                <h2 className="eyebrow">{heading}</h2>
                <p>{text}</p>
              </section>
            ))}
            <div className="contact-actions">
              <Button href={contact.path}>{contact.navLabel}</Button>
            </div>
          </div>
        </Container>
      </article>
    </PageShell>
  );
}
