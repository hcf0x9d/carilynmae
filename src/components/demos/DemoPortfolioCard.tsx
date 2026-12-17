import Image from "next/image";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { getDemoEyebrow, type SampleItem } from "@/content/site";
const sampleIcon = "/images/design/sample.svg";

export function DemoPortfolioCard({ sample, preloadIconMedia }: { sample: SampleItem; preloadIconMedia?: string }) {
 if (!sample.audioSrc) return null;
 return <article className="demo-card" aria-labelledby={`demo-${sample.id}-heading`}>
 {preloadIconMedia && <link rel="preload" as="image" imageSrcSet={sampleIcon} media={preloadIconMedia} />}
 <div className="demo-card-heading"><span className="demo-icon"><Image src={sampleIcon} alt="" width={22} height={20} /></span><div><p className="eyebrow">{getDemoEyebrow(sample)}</p><h3 id={`demo-${sample.id}-heading`}>{sample.displayTitle}</h3></div></div>
 <p className="demo-card-description">{sample.description}</p><AudioPlayer title={sample.playerLabel} audioSrc={sample.audioSrc} />
 </article>;
}
