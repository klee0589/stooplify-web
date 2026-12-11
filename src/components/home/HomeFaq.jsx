import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import SectionHeader from './SectionHeader';

const FAQS = [
  { q: "What is a stoop sale?", a: "A stoop sale is a type of yard sale held on the front stoop or sidewalk outside a home or apartment building — a tradition unique to New York City. Instead of a suburban driveway, NYC residents use their stoops, sidewalk space, or building courtyards to sell secondhand goods, clothing, books, furniture, and other household items. Stoop sales are popular in Brooklyn, Queens, and Manhattan neighborhoods and typically happen on weekend mornings." },
  { q: "How do I find yard sales near me this weekend?", a: "Choose This weekend on the homepage for Saturday and Sunday listings. Use the map to narrow your search. Check the town and confirm walk-in hours with the organizer, especially for estate sales and auctions." },
  { q: "How do I list my stoop sale or yard sale on Stooplify?", a: "Choose Post a sale and add the date, pickup area and photos. Include measurements for large pieces, pickup instructions and a rain plan. Check your listing after it goes live and update it if anything changes." },
  { q: "Is Stooplify free to use?", a: "Yes! Finding sales on Stooplify is always free. Listing your first stoop sale or yard sale is also free. We offer optional paid listings for sellers who want extra visibility — a $4 single-listing boost or a $9/month unlimited plan for power sellers. There are no commissions or transaction fees." },
  { q: "Do I need a permit to have a yard sale or stoop sale in NYC?", a: "NYC311 lists garage sales on private property as exempt from the General Vendor License. Confirm your property line and any building rules. For a public sidewalk or street, ask 311 before setting up." },
  { q: "How does address unlocking work?", a: "To protect seller privacy, the exact street address of a listing is only shown on the day of the sale and to users who have marked themselves as attending. Before the sale day, buyers see the approximate neighborhood and a radius on the map. This protects sellers from unwanted visits before their sale while still giving motivated buyers what they need to plan their trip." },
  { q: "What areas does Stooplify cover?", a: "We show listings across the United States. Coverage varies by date and location. Our local guides concentrate on New York City and northern New Jersey." },
  { q: "Can I sell online or only at a physical location?", a: "Stooplify accepts local sale posts. The map also includes events from outside sources that may require online bids or scheduled pickup. Confirm the format before heading out." },
];

export default function HomeFaq() {
  return (
    <section className="py-16 md:py-20 bg-card border-y border-border">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="FAQ"
          title="Frequently asked questions"
          subtitle="Everything you need to know about finding and listing stoop sales in NYC and New Jersey."
        />
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left font-heading text-base font-semibold text-foreground hover:no-underline hover:text-primary">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}