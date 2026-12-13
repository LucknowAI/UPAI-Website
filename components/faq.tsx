"use client";

import data from "@/Data/faqdata.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Questions live in Data/faqdata.json. Answers are a string or a list of paragraphs.
export default function FAQs() {
  return (
    <Accordion type="multiple" className="w-full space-y-3">
      {data.map((item) => (
        <AccordionItem
          key={item.idx}
          value={String(item.idx)}
          className="rounded-lg border border-white/10 bg-white/[0.03] px-5 last:border-b"
        >
          <AccordionTrigger className="py-5 text-left text-base md:text-lg font-semibold text-white hover:no-underline">
            {item.question}
          </AccordionTrigger>
          {/* forceMount keeps every answer in the HTML (hidden until opened),
              so search engines and AI tools can read them. */}
          <AccordionContent forceMount className="space-y-3 text-base leading-relaxed text-gray-300">
            {(Array.isArray(item.answer) ? item.answer : [item.answer]).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
