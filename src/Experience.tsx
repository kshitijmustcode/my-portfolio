import { Link } from "react-router-dom";
import { Brands } from "./Brands";
import "./experience.css";

const stories = [
  [
    "Webhook delivery",
    "Millions of events daily",
    "I led development of webhook services for BiteSpeed. A retry can deliver an event that a worker has already processed. I used idempotency to prevent duplicate work and retry queues to isolate failures.",
  ],
  [
    "AWS Lambda timeouts",
    "98% lower execution costs",
    "Two services were timing out with 600 MB allocated. Raising the allocation to 1,200 MB relieved garbage collection pressure during startup. I then isolated dependencies, bringing actual memory use down to 75–90 MB and cutting execution costs across those two services by 98%.",
  ],
  [
    "Concurrent workers",
    "20% lower AWS costs",
    "When multiple workers processed the same work concurrently, race conditions led to duplicate processing. I eliminated those races and reduced AWS costs by 20% in the affected workflows.",
  ],
  [
    "Commerce and messaging",
    "Shopify · APIs · Campaigns",
    "I worked on Shopify and other third-party API integrations, campaign messaging and rate limiting. I also designed the notification system for back-in-stock and price-drop alerts using AWS Lambda, SQS and SNS.",
  ],
  [
    "Multi-tenant data systems",
    "Redis · DynamoDB",
    "I worked on multi-tenant architecture, used Redis and DynamoDB for caching, and optimized database queries and indexes.",
  ],
  [
    "Data retention",
    "2 TB saved per month",
    "I built automated retention pipelines that deleted more than five million records a day, reducing storage by 2 TB per month.",
  ],
  [
    "Production reliability",
    "75% less time to detect failures",
    "I helped resolve production incidents and improved observability. Those improvements cut failure detection time by 75%. I also improved CI/CD, reducing build times by 30%.",
  ],
  [
    "Engineering ownership",
    "50+ enterprise brands",
    "I translated ambiguous requirements into production features for over 50 enterprise brands. I contributed to system design discussions and technical documentation, reviewed pull requests and supported junior engineers.",
  ],
];
export function Experience() {
  return (
    <div
      id="experience"
      tabIndex={0}
      role="region"
      aria-label="Engineering experience"
    >
      <div className="caseTop">
        <Link to="/explore/events">← Back to tour</Link>
        <Link to="/work">All work ↗</Link>
      </div>
      <div className="caseGrid">
        <section>
          <Brands />
          <small>EMPLOYER</small>
          <h1>Procedure Technology</h1>
          <p>
            Client · <strong>BiteSpeed</strong>
          </p>
          <p>
            I build backend systems for BiteSpeed, a CRM serving more than 5,000
            brands.
          </p>
          {[
            ["II", "Oct 2025 – Present"],
            ["I", "Nov 2023 – Sep 2025"],
          ].map(([level, dates]) => (
            <div className="role" key={level}>
              Software Development Engineer {level}
              <time>{dates}</time>
            </div>
          ))}
        </section>
        <section>
          <h2>Engineering highlights</h2>
          {stories.map(([name, result, body], i) => (
            <details key={name} open={i === 0}>
              <summary>
                <span>
                  {name}
                  <em>{result}</em>
                </span>
              </summary>
              <p>{body}</p>
            </details>
          ))}
          <Link className="continue" to="/explore/aegis">
            Continue to Aegis →
          </Link>
        </section>
      </div>
    </div>
  );
}
