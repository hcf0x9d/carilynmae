"use client";

import { useId, useState } from "react";
import Image from "next/image";
import type { FaqItem } from "@/content/site";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const prefix = useId();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="faq-accordion">
      {items.map((item) => {
        const open = item.id === openId;
        const buttonId = `${prefix}-${item.id}-button`;
        const panelId = `${prefix}-${item.id}-panel`;
        return (
          <div key={item.id} className="faq-card" data-open={open}>
            <h3>
              <button id={buttonId} type="button" aria-expanded={open} aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}>
                <span className="faq-chevron" aria-hidden="true"><Image src="/images/design/faq-chevron.svg" alt="" width={14} height={8} /></span>
                <span>{item.question}</span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!open} inert={!open} className="faq-panel">
              <div className="faq-panel-inner"><div className="faq-answer">{typeof item.answer === "string"
                ? item.answer.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                : <p>{item.answer.map((part, index) => part.href
                  ? <a key={index} href={part.href}>{part.text}</a>
                  : <span key={index}>{part.text}</span>)}</p>}</div></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
