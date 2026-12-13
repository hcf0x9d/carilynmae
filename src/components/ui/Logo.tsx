import Image from "next/image";
import { cn } from "@/lib/cn";
export function Logo({ className }: { className?: string }) {
 return <span className={cn("logo-lockup", className)} aria-hidden="true">
   <Image src="/images/design/mark.svg" alt="" loading="eager" width={23.5768} height={32.1516} />
   <Image src="/images/design/wordmark.svg" alt="" loading="eager" width={119.339} height={17.12} />
 </span>;
}
