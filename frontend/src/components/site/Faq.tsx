import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const groups = {
  CONTRIBUTOR: [
    [
      "What types of tasks can I contribute to on Equalyz Crowd?",
      "You can complete text, image, video and audio tasks — rephrasing, translating, recording your voice, or capturing everyday images in your local language and context.",
    ],
    [
      "What languages are available on Equalyz Crowd?",
      "We support a growing list of African languages and dialects, including Yoruba, Hausa, Igbo, Swahili, Amharic, Pidgin and many more.",
    ],
    [
      "How can I join Equalyz Crowd?",
      "Download the app on Google Play or the App Store, sign up with your email or phone number, choose your languages and start earning.",
    ],
  ],
  REVIEWER: [
    [
      "What does a reviewer do?",
      "Reviewers check contributor submissions for accuracy, fluency and cultural correctness before the data enters our datasets.",
    ],
    [
      "How do I become a reviewer?",
      "Contributors with a strong track record can apply in-app. We review your history and language proficiency before upgrading your role.",
    ],
    [
      "How much do reviewers earn?",
      "Reviewers earn per approved review, with rates that scale with task complexity and language rarity.",
    ],
  ],
  "SUPER REVIEWER": [
    [
      "What is a super reviewer?",
      "Super reviewers oversee both contributors and reviewers, auditing profiles and safeguarding overall dataset quality.",
    ],
    [
      "What are the requirements?",
      "A consistent quality score, verified language expertise and experience reviewing a significant volume of tasks.",
    ],
    [
      "What extra benefits do super reviewers get?",
      "Higher payout tiers, priority access to new projects, and a direct line to our data quality team.",
    ],
  ],
} as const;

type TabKey = keyof typeof groups;
const tabs = Object.keys(groups) as TabKey[];

export function Faq() {
  const [active, setActive] = useState<TabKey>("CONTRIBUTOR");

  return (
    <section id="faqs" className="bg-background">
      <div className="mx-auto max-w-8xl px-4 py-14 md:px-30 lg:py-20">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl lg:text-5xl">
          Frequently <em className="not-italic font-extrabold italic text-brand">asked questions</em>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-muted-foreground">
          Explore answers to frequently asked questions about Equalyz Crowd.
        </p>

        <div className="mt-8 flex justify-center">
          <div className="flex w-full max-w-xl flex-col gap-1 rounded-full bg-[#F0F2F0] p-1.5 sm:w-auto sm:flex-row">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActive(t)}
                className={`rounded-full px-6 py-3 text-sm font-[550px] tracking-wide transition-colors ${
                  active === t
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {groups[active].map(([q, a]) => (
            <AccordionItem
              key={q}
              value={q}
              className="rounded-lg border-0 bg-brand-soft px-4 sm:px-6"
            >
              <AccordionTrigger className="text-left text-sm font-bold text-brand-dark sm:text-base">
                {q}
              </AccordionTrigger>
             <div className='bg-[#F0F2F0]'>
               <AccordionContent className="text-sm #F0F2F0 leading-relaxed ] text-brand-dark/80">
                {a}
              </AccordionContent>
             </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
