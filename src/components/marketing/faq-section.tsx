import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/config/site";

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-2xl px-4 py-20">
      <h2 className="mb-8 text-center text-3xl font-bold">
        よくある質問
      </h2>
      <Accordion type="single" collapsible className="w-full">
        {siteConfig.faq.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
