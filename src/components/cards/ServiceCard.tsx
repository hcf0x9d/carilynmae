import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ServiceItem } from "@/content/site";
const icons = { book: "/images/design/book.svg", camera: "/images/design/training.svg", mic: "/images/design/mic.svg" };
export function ServiceCard({ item, className }: { item: ServiceItem; className?: string }) {
 return <article className={cn("service-card",className)}><span className="service-icon"><Image src={icons[item.icon]} alt="" width={24} height={24} /></span><h3><a href={item.href}>{item.title}</a></h3><p>{item.description}</p></article>;
}
