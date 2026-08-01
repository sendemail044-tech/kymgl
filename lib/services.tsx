import {
  IconChartBar,
  IconMic,
  IconCpu,
  IconRadar,
} from "@/components/icons";

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "market-research",
    title: "Market Research",
    shortDescription:
      "Sizing, segmentation, and opportunity assessments grounded in primary and secondary evidence.",
    icon: IconChartBar,
    description:
      "We build a rigorous, evidence-based view of the markets that matter to you — market sizing and forecasting, segmentation, pricing and reimbursement landscapes, and demand assessments for healthcare and healthtech products. Every model is built on triangulated primary and secondary data, not assumptions.",
    deliverables: [
      "Market sizing, forecasting, and TAM/SAM/SOM models",
      "Segmentation and opportunity prioritization",
      "Pricing, access, and reimbursement landscape analysis",
      "Go-to-market and launch readiness assessments",
    ],
  },
  {
    slug: "primary-research-interviews",
    title: "Primary Research Interviews",
    shortDescription:
      "Structured KOL, physician, payer, and stakeholder interviews that surface first-hand market truth.",
    icon: IconMic,
    description:
      "Our research team designs and executes primary interviews with the stakeholders who shape your market — physicians, KOLs, payers, hospital administrators, and industry executives. Discussion guides are built around your decision, screening is rigorous, and every conversation is synthesized into decision-ready insight.",
    deliverables: [
      "KOL, physician, and payer interview programs",
      "Custom discussion guide design and stakeholder recruitment",
      "In-depth qualitative and quantitative interviews",
      "Synthesized findings mapped to your key business questions",
    ],
  },
  {
    slug: "ai-research-agentic-solutions",
    title: "AI Research Agentic Solutions",
    shortDescription:
      "AI research agents that accelerate discovery, synthesis, and monitoring — with human review at every checkpoint.",
    icon: IconCpu,
    description:
      "We deploy AI research agents to scale the parts of research that benefit from speed — scanning literature, trials, filings, and market signals continuously — while human researchers validate, contextualize, and stress-test every output. It's AI-first execution with human-in-the-loop quality control, purpose-built for healthcare's regulatory and scientific nuance.",
    deliverables: [
      "Custom AI research agents for continuous market monitoring",
      "Automated literature, trial, and filings synthesis",
      "Human-in-the-loop validation and QA workflows",
      "Integration-ready research outputs and dashboards",
    ],
  },
  {
    slug: "competitive-intelligence",
    title: "Competitive Intelligence",
    shortDescription:
      "Ongoing tracking of competitor strategy, pipeline, and positioning to keep you ahead of the market.",
    icon: IconRadar,
    description:
      "We track the competitive landscape continuously — pipeline movements, regulatory filings, partnerships, pricing shifts, and strategic positioning — and translate raw signals into implications for your strategy. Built for teams that need an early, reliable read on how the market is moving.",
    deliverables: [
      "Competitor benchmarking and battlecards",
      "Pipeline, patent, and regulatory filing tracking",
      "Win/loss and positioning analysis",
      "Ongoing competitive monitoring and alerts",
    ],
  },
];
