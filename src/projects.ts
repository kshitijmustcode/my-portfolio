export const projects = [
  {
    slug: "events",
    label: "Procedure Technology · Client: BiteSpeed",
    title: "Procedure Technology",
    summary:
      "Millions of webhook events daily · 98% lower Lambda execution costs across two services",
    body: "For our client BiteSpeed, I built systems for a CRM serving 5,000+ brands.",
    highlights: true,
  },
  {
    slug: "aegis",
    label: "Aegis",
    title: "Aegis",
    summary:
      "AI gateway · 149 ms p95 time to first token in a mixed workload benchmark",
    body: "I built an OpenAI-compatible gateway with Java virtual threads, local ONNX routing and Redis caching. I load-tested it with 150 virtual users across 11,800 requests. In a mixed workload benchmark, the 95th percentile time to first token was 149 ms.",
    source: "https://github.com/kshitijmustcode/ai-gateway",
  },
  {
    slug: "sahisetu",
    label: "SahiSetu",
    title: "SahiSetu",
    summary: "Bilingual document checks for driving licence applications",
    body: "I built a bilingual assistant with Next.js and OpenAI Vision. It reads addresses from supporting documents, flags mismatches and poor image quality, and generates a printable report before applicants submit their forms.",
    source: "https://github.com/kshitijmustcode/SahiSetu",
    demo: "https://sahi-setu.vercel.app/",
  },
];
export const pathFor = (index: number) =>
  projects[index] ? "/explore/" + projects[index].slug : "/";
