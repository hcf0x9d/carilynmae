import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { footer, getPageDefinition, navigation, notFoundPage, siteMeta } from "@/content/site";
import "@/styles/contact.css";

export const metadata = { title: notFoundPage.heading };

export default function NotFound() {
  const home = getPageDefinition("home");
  const books = getPageDefinition("voice-work");
  return (
    <div className="contact-page-shell">
      <PageShell brandName={siteMeta.name} navigation={navigation} footer={footer}>
        <section className="contact-page">
          <Container>
            <div className="contact-copy">
              <p className="eyebrow">{notFoundPage.eyebrow}</p>
              <h1>{notFoundPage.heading}</h1>
              <p className="contact-prose">{notFoundPage.message}</p>
              <div className="contact-actions">
                <Button href={home.path}>{home.navLabel}</Button>
                <Button href={books.path} appearance="outline">{books.navLabel}</Button>
              </div>
            </div>
          </Container>
        </section>
      </PageShell>
    </div>
  );
}
