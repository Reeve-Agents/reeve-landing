import { useRef } from "react";
import { Figure, type FigureName, type FigureTone } from "../components/Figure";
import { useReveal } from "../lib/reveal";
import "./Company.css";

/**
 * The one-person-company story: the vision (departments), the mission (three pillars) and the
 * honest status of each part. Status words are used strictly:
 * - live: runs today on real infrastructure (CreateOS sandbox, a testnet).
 * - demo: runs on a seeded sample business; messages are recorded, not sent; nothing is charged.
 * - planned: not built yet.
 * Sources for every claim are listed in docs/README.md ("Claims on the page").
 */

type Status = "live" | "demo" | "planned";

const STATUS_LABEL: Record<Status, string> = { live: "live", demo: "demo", planned: "planned" };

type Dept = { key: string; name: string; text: string; status: Status; note?: string; icon: FigureName; tone: FigureTone };

const DEPARTMENTS: Dept[] = [
  {
    key: "finance",
    name: "Finance",
    text: "Invoices, reminders, late fees and refund limits, run by rules the Auditor has tested.",
    status: "demo",
    note: "First demo department. Test-mode rails, no real payment.",
    icon: "Riffle",
    tone: "signal",
  },
  {
    key: "content",
    name: "Content and video",
    text: "Plans the week's posts and drafts the caption and script. You review before anything is published.",
    status: "demo",
    note: "Marketing content, draft only. Second demo department. Video is planned.",
    icon: "Stack",
    tone: "paper",
  },
  {
    key: "ops",
    name: "Operations",
    text: "Fills a vacant room: listing draft, viewing, deposit, contract draft, each step with a receipt.",
    status: "demo",
    note: "Runs on a seeded sample business. Messages go to a log, not to people.",
    icon: "Hub",
    tone: "signal",
  },
  {
    key: "audit",
    name: "Audit",
    text: "An independent Auditor writes its own checks and plants defects to prove they catch them.",
    status: "live",
    note: "Runs in a CreateOS sandbox.",
    icon: "Loupe",
    tone: "auditor",
  },
  {
    key: "sop",
    name: "SOP builder",
    text: "Turns your SOP, written in plain words, into rule cards and code, with tests.",
    status: "live",
    note: "Verified with a real model on two sample SOPs.",
    icon: "Keyboard",
    tone: "signal",
  },
  {
    key: "cs",
    name: "Customer service",
    text: "Answers customers on a short list of topics you allow, and hands everything else to you.",
    status: "planned",
    note: "A first slice (prospect replies) runs inside the Operations demo.",
    icon: "Dish",
    tone: "paper",
  },
];

const PILLARS: { key: string; name: string; text: string }[] = [
  {
    key: "automate",
    name: "Automate",
    text: "Write your SOP in plain words. It becomes code that runs on its own, through connectors, at a cost close to zero per run.",
  },
  {
    key: "verify",
    name: "Verify",
    text: "An independent Auditor proves the code with planted defects before any money moves.",
  },
  {
    key: "control",
    name: "Control",
    text: "You approve with a passkey. Every decision leaves a receipt in a hash-chained ledger, anchored on a testnet.",
  },
];

export function Company() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section className="scene company" id="company" ref={ref} aria-labelledby="company-title">
      <div className="container">
        <div className="scene__head">
          <p className="eyebrow" data-reveal>
            The vision
          </p>
          <h2 id="company-title" data-split>
            A one-person company, <span className="voice">built from AI departments.</span>
          </h2>
          <p className="lede" data-reveal>
            Reeve is a platform for a mature one-person company. AI departments act for you through connectors, at a very low cost
            per run. You keep the big decisions.
          </p>
        </div>

        <ul className="company__legend" aria-label="What the status labels mean" data-reveal>
          <li>
            <span className="status status--live">live</span> runs today on real infrastructure
          </li>
          <li>
            <span className="status status--demo">demo</span> runs on a sample business, nothing is sent or charged
          </li>
          <li>
            <span className="status status--planned">planned</span> not built yet
          </li>
        </ul>

        <div className="company__depts">
          {DEPARTMENTS.map((d) => (
            <article className={`dept dept--${d.status}`} key={d.key} data-reveal>
              <Figure name={d.icon} className="dept__fig" plate="var(--ink)" tone={d.tone} intensity={0.6} />
              <div className="dept__copy">
                <h3>
                  {d.name} <span className={`status status--${d.status}`}>{STATUS_LABEL[d.status]}</span>
                </h3>
                <p>{d.text}</p>
                {d.note && <p className="dept__note">{d.note}</p>}
              </div>
            </article>
          ))}
        </div>

        <p className="caption company__examples" data-reveal>
          Examples, not the focus: a boarding house (demo), a minimarket (demo) and a dairy cooperative (planned).
        </p>
      </div>
    </section>
  );
}

export function Pillars() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section className="scene pillars" id="pillars" ref={ref} aria-labelledby="pillars-title">
      <div className="container">
        <div className="scene__head">
          <p className="eyebrow" data-reveal>
            The mission
          </p>
          <h2 id="pillars-title" data-split>
            Your SOP becomes code. <span className="voice">The code is proven before it moves money.</span>
          </h2>
        </div>

        <ol className="pillars__row">
          {PILLARS.map((p, i) => (
            <li className={`pillar pillar--${p.key}`} key={p.key} data-reveal>
              <span className="pillar__n">0{i + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>

        <div className="pillars__pay" data-reveal>
          <article className="panel pay">
            <h3>
              Payments in rupiah <span className="status status--demo">demo</span>
            </h3>
            <p>
              Indonesian users pay and get paid through rupiah rails (QRIS, bank transfer). Payment rails run in test mode today.
              Reeve makes no crypto payment claim.
            </p>
          </article>
          <article className="panel pay">
            <h3>
              Global roadmap <span className="status status--planned">planned</span>
            </h3>
            <p>
              An optional crypto checkout for users outside Indonesia is planned, after a legal check, through a licensed
              processor. Not built.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
