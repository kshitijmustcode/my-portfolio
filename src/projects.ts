export const projects = [
  {
    slug: "events",
    title: "Millions of events a day",
    label: "BiteSpeed · Webhook delivery",
    summary: "Handling millions of events a day",
    body: "At BiteSpeed, I led development of webhook services for a CRM serving 5,000+ brands. Idempotency kept duplicate deliveries from triggering the same work twice. Retry queues isolated failures.",
  },
  {
    slug: "lambda",
    title: "The 98% cut",
    label: "BiteSpeed · AWS Lambda",
    summary: "Reducing execution costs by 98% across two services",
    body: "When Lambda timed out at 600 MB, I doubled the allocation to ease startup pressure. Isolating dependencies then brought memory usage down to 75–90 MB and cut execution costs by 98% across two services.",
  },
  {
    slug: "aegis",
    label: "Aegis",
    title: "Aegis",
    summary: "AI gateway, semantic routing and caching",
    body: "My AI gateway routes requests locally and caches similar questions with Redis. In a mixed workload benchmark, the 95th percentile time to first token was 149 ms.",
    source: "https://github.com/kshitijmustcode/ai-gateway",
  },
  {
    slug: "sahisetu",
    label: "SahiSetu",
    title: "SahiSetu",
    summary: "Bilingual document checks for driving licence applications",
    body: "A bilingual assistant for driving licence applicants. It reads addresses from documents and flags mismatches or image quality issues before submission.",
    source: "https://github.com/kshitijmustcode/SahiSetu",
    demo: "https://sahi-setu.vercel.app/",
  },
];
export const pathFor = (index: number) =>
  projects[index] ? "/explore/" + projects[index].slug : "/";
