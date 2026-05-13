import type { ReactNode } from "react";
import styles from "./ShopifyFeatures.module.scss";

type FeatureItem = {
  title: string;
  description: ReactNode;
};

type FeatureCard = {
  image: string;
  alt: string;
  title: string;
  description: string;
  cta: string;
};

type FeaturesContent = {
  cards: [FeatureCard, FeatureCard, FeatureCard];
  leftFeatures: FeatureItem[];
  rightFeatures: FeatureItem[];
};

type ShopifyFeaturesVariant =
  | "online"
  | "retail"
  | "marketing"
  | "checkout"
  | "operations"
  | "community"
  | "partnerships"
  | "insights"
  | "global-rollout";

const sharedImages = {
  desktop:
    "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U37_Integrated_theme_editor.png?v=1765297197&width=900&height=669&crop=center",
  mobile:
    "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U47_Theme_index_on_mobile.png?v=1762380331&width=300&height=519&crop=center",
  integration:
    "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U230_Wordpress.png?v=1765139225&width=300&height=348&crop=center",
};

const featuresContentByVariant: Record<
  ShopifyFeaturesVariant,
  FeaturesContent
> = {
  online: {
    cards: [
      {
        image: sharedImages.desktop,
        alt: "Creative brand system workspace",
        title: "Build and govern your brand system in one place",
        description:
          "Align positioning, visual direction, campaign assets, and channel plans in a single operating model your teams can execute with confidence.",
        cta: "Explore service",
      },
      {
        image: sharedImages.mobile,
        alt: "Mobile-first campaign planning",
        title: "Creative planning on the move",
        description:
          "Keep projects moving with mobile-ready collaboration for briefs, approvals, and campaign status across global teams.",
        cta: "See workflow",
      },
      {
        image: sharedImages.integration,
        alt: "Connected brand experience",
        title: "Unify your digital ecosystem",
        description:
          "Integrate your web presence, content platforms, and analytics stack to deliver one seamless global brand experience.",
        cta: "Talk to experts",
      },
    ],
    leftFeatures: [
      {
        title: "Unified brand identity systems",
        description:
          "Develop cohesive identity frameworks with adaptable logos, typography guidance, and visual hierarchy rules.",
      },
      {
        title: "Message architecture for every market",
        description:
          "Build clear brand narratives tailored to audience intent, category context, and regional culture.",
      },
      {
        title: "Audience-led campaign planning",
        description:
          "Plan campaigns around customer behavior and lifecycle insights to improve relevance and impact.",
      },
      {
        title: "Cross-channel content systems",
        description: (
          <>
            Build reusable content frameworks for web, paid, social, and email
            with consistent storytelling across every touchpoint in your{" "}
            <a href="#" className={styles.link}>
              brand ecosystem
            </a>
            .
          </>
        ),
      },
    ],
    rightFeatures: [
      {
        title: "Category-led brand positioning",
        description:
          "Differentiate your brand with clear positioning territories and defensible market narratives.",
      },
      {
        title: "Integrated campaign production",
        description:
          "Coordinate strategy, copy, design, motion, and media in one connected production rhythm.",
      },
      {
        title: "Creative testing frameworks",
        description:
          "Run structured creative experiments to learn what messaging and visuals move performance.",
      },
      {
        title: "Multi-market launch orchestration",
        description:
          "Coordinate local teams, assets, and calendars for smooth international campaign rollouts.",
      },
    ],
  },
  retail: {
    cards: [
      {
        image: sharedImages.desktop,
        alt: "Experiential concept framework",
        title: "Design experience-first retail narratives",
        description:
          "Translate brand strategy into spatial storytelling systems for stores, pop-ups, and event activations.",
        cta: "View concepts",
      },
      {
        image: sharedImages.mobile,
        alt: "On-site activation checklist",
        title: "Manage activations with real-time playbooks",
        description:
          "Coordinate launch teams with structured briefs, quality checkpoints, and on-site decision flows.",
        cta: "See playbook",
      },
      {
        image: sharedImages.integration,
        alt: "Physical and digital integration",
        title: "Connect physical and digital brand moments",
        description:
          "Ensure campaigns, in-store touchpoints, and digital channels feel like one premium experience.",
        cta: "Explore model",
      },
    ],
    leftFeatures: [
      {
        title: "Activation journey mapping",
        description:
          "Map customer flow from first impression to conversion across every physical touchpoint.",
      },
      {
        title: "Store storytelling systems",
        description:
          "Define merchandising, signage, and visual hierarchy rules that reinforce brand value.",
      },
      {
        title: "Event-ready production kits",
        description:
          "Deploy reusable assets for launches, trade shows, and limited-time experiences.",
      },
      {
        title: "Regional adaptation guides",
        description:
          "Adapt experiential concepts for local markets without losing core brand consistency.",
      },
    ],
    rightFeatures: [
      {
        title: "Experience measurement framework",
        description:
          "Track engagement, dwell time, and conversion signals tied to experiential initiatives.",
      },
      {
        title: "Cross-team delivery rhythm",
        description:
          "Synchronize design, operations, production, and marketing teams around milestone-based delivery.",
      },
      {
        title: "Quality control checkpoints",
        description:
          "Use approval gates to maintain brand standards across every rollout environment.",
      },
      {
        title: "Post-event optimization loops",
        description:
          "Capture insights after each activation and turn them into improvements for the next launch.",
      },
    ],
  },
  marketing: {
    cards: [
      {
        image: sharedImages.desktop,
        alt: "Campaign narrative framework",
        title: "Build one narrative across all channels",
        description:
          "Unify strategy, creative direction, and media execution around a single campaign storyline.",
        cta: "See framework",
      },
      {
        image: sharedImages.mobile,
        alt: "Campaign approval workflow",
        title: "Accelerate campaign approvals",
        description:
          "Keep launches on schedule with clear feedback loops and role-based signoff workflows.",
        cta: "Explore process",
      },
      {
        image: sharedImages.integration,
        alt: "Integrated channel reporting",
        title: "Measure impact with integrated reporting",
        description:
          "Track creative and channel performance in one decision-ready marketing command center.",
        cta: "View dashboard",
      },
    ],
    leftFeatures: [
      {
        title: "Campaign territory planning",
        description:
          "Define clear strategic territories to avoid message overlap and increase creative clarity.",
      },
      {
        title: "Audience-first content ladders",
        description:
          "Build content hierarchies by audience intent across acquisition, consideration, and retention.",
      },
      {
        title: "Creator and partner narratives",
        description:
          "Equip collaborators with structured brand stories and assets for consistent execution.",
      },
      {
        title: "Localization-ready campaign kits",
        description:
          "Prepare campaigns for regional launch with adaptable copy, visuals, and timing plans.",
      },
    ],
    rightFeatures: [
      {
        title: "Creative performance scorecards",
        description:
          "Compare creatives by objective, audience, and channel to improve campaign outcomes.",
      },
      {
        title: "Budget-to-impact alignment",
        description:
          "Tie media spend and production effort to measurable brand and revenue outcomes.",
      },
      {
        title: "Launch governance templates",
        description:
          "Use repeatable templates to orchestrate launches across global and regional teams.",
      },
      {
        title: "Always-on optimization",
        description:
          "Continuously evolve messaging and visuals with weekly insight-driven updates.",
      },
    ],
  },
  checkout: {
    cards: [
      {
        image: sharedImages.desktop,
        alt: "Conversion flow blueprint",
        title: "Design high-converting customer journeys",
        description:
          "Turn brand trust into conversion with frictionless paths from intent to completion.",
        cta: "Review journey",
      },
      {
        image: sharedImages.mobile,
        alt: "Mobile conversion journey",
        title: "Optimize mobile conversion paths",
        description:
          "Prioritize speed, clarity, and confidence signals for better performance on mobile.",
        cta: "See improvements",
      },
      {
        image: sharedImages.integration,
        alt: "Personalized journey orchestration",
        title: "Personalize conversion experiences",
        description:
          "Adapt messaging and journey steps by audience context while preserving brand consistency.",
        cta: "Explore strategy",
      },
    ],
    leftFeatures: [
      {
        title: "Journey friction audits",
        description:
          "Identify high-drop-off moments and prioritize fixes by user impact and business value.",
      },
      {
        title: "Trust signal strategy",
        description:
          "Increase confidence with clear value proof, reassurance copy, and policy clarity.",
      },
      {
        title: "Offer sequencing logic",
        description:
          "Present the right offer at the right step without adding cognitive overload.",
      },
      {
        title: "UX copy optimization",
        description:
          "Refine microcopy to reduce hesitation and improve completion rates.",
      },
    ],
    rightFeatures: [
      {
        title: "Experiment roadmap",
        description:
          "Prioritize A/B tests around high-impact hypotheses and measurable conversion goals.",
      },
      {
        title: "Segment-level insights",
        description:
          "Track behavior differences across audience segments for targeted optimization.",
      },
      {
        title: "Performance benchmarking",
        description:
          "Benchmark key journey metrics across channels, devices, and campaign types.",
      },
      {
        title: "Quarterly conversion playbook",
        description:
          "Operationalize learnings into repeatable growth actions for each quarter.",
      },
    ],
  },
  operations: {
    cards: [
      {
        image: sharedImages.desktop,
        alt: "Brand operations framework",
        title: "Centralize brand operations",
        description:
          "Coordinate planning, approvals, and production in one streamlined operating model.",
        cta: "See operating model",
      },
      {
        image: sharedImages.mobile,
        alt: "Team workflow tracker",
        title: "Keep teams aligned across regions",
        description:
          "Use clear ownership and stage tracking to keep global initiatives on schedule.",
        cta: "View workflows",
      },
      {
        image: sharedImages.integration,
        alt: "Integrated operations stack",
        title: "Integrate tools without process gaps",
        description:
          "Connect strategy, production, and reporting tools to reduce friction and rework.",
        cta: "Explore integrations",
      },
    ],
    leftFeatures: [
      {
        title: "Governance models",
        description:
          "Define decision rights and escalation paths for faster, more confident execution.",
      },
      {
        title: "Production capacity planning",
        description:
          "Plan resources by initiative complexity, market timelines, and campaign priority.",
      },
      {
        title: "Asset lifecycle standards",
        description:
          "Manage creative assets with versioning, usage rules, and retirement workflows.",
      },
      {
        title: "SLA-driven delivery",
        description:
          "Set service-level expectations that improve predictability across teams.",
      },
    ],
    rightFeatures: [
      {
        title: "Dependency mapping",
        description:
          "Surface blockers early by mapping cross-functional dependencies before launch.",
      },
      {
        title: "Quality assurance gates",
        description:
          "Embed review checkpoints to protect brand and technical quality at every stage.",
      },
      {
        title: "Operational reporting",
        description:
          "Track throughput, cycle time, and quality outcomes in one executive view.",
      },
      {
        title: "Continuous process improvement",
        description:
          "Run retrospectives and convert findings into repeatable operational upgrades.",
      },
    ],
  },
  community: {
    cards: [
      {
        image: sharedImages.desktop,
        alt: "Community strategy canvas",
        title: "Build a community-led growth engine",
        description:
          "Design programs that turn audiences into active brand advocates and contributors.",
        cta: "See strategy",
      },
      {
        image: sharedImages.mobile,
        alt: "Creator collaboration workflow",
        title: "Scale creator collaborations",
        description:
          "Coordinate creator briefs, content approvals, and performance tracking in one loop.",
        cta: "View program",
      },
      {
        image: sharedImages.integration,
        alt: "Community data integration",
        title: "Connect community signals to campaigns",
        description:
          "Use feedback, sentiment, and engagement data to shape brand and campaign decisions.",
        cta: "Explore insights",
      },
    ],
    leftFeatures: [
      {
        title: "Community narrative framework",
        description:
          "Craft a clear participation story that gives your audience a reason to belong.",
      },
      {
        title: "Advocacy program design",
        description:
          "Structure rewards, recognition, and referral mechanics to sustain engagement.",
      },
      {
        title: "Creator enablement kits",
        description:
          "Provide creators with strategy-aligned assets and flexible content guidelines.",
      },
      {
        title: "Social community playbooks",
        description:
          "Standardize moderation, response tone, and campaign participation patterns.",
      },
    ],
    rightFeatures: [
      {
        title: "Engagement score modeling",
        description:
          "Measure community health using contribution, retention, and advocacy indicators.",
      },
      {
        title: "Sentiment trend analysis",
        description:
          "Track brand sentiment shifts and connect them to campaign and product moments.",
      },
      {
        title: "Feedback-to-action workflows",
        description:
          "Convert community feedback into prioritized roadmap and messaging improvements.",
      },
      {
        title: "Community growth reporting",
        description:
          "Report program impact with clear KPIs for engagement, reach, and conversion.",
      },
    ],
  },
  partnerships: {
    cards: [
      {
        image: sharedImages.desktop,
        alt: "Partnership strategy board",
        title: "Design strategic partnership ecosystems",
        description:
          "Build alliances that expand brand relevance, distribution, and audience reach.",
        cta: "See framework",
      },
      {
        image: sharedImages.mobile,
        alt: "Co-marketing launch tracker",
        title: "Run co-marketing programs efficiently",
        description:
          "Coordinate partner briefs, shared assets, and launch milestones from one dashboard.",
        cta: "View workflow",
      },
      {
        image: sharedImages.integration,
        alt: "Partner performance dashboard",
        title: "Measure partner impact with clarity",
        description:
          "Track contribution across awareness, engagement, pipeline, and conversion outcomes.",
        cta: "Review metrics",
      },
    ],
    leftFeatures: [
      {
        title: "Partner fit scoring",
        description:
          "Evaluate potential partners by audience overlap, brand alignment, and strategic upside.",
      },
      {
        title: "Co-branded narrative design",
        description:
          "Create shared story frameworks that preserve both brands while maximizing impact.",
      },
      {
        title: "Joint campaign architecture",
        description:
          "Build scalable campaign structures for launches, events, and co-created content.",
      },
      {
        title: "Partnership governance",
        description:
          "Define accountability, approval rights, and operating cadence for partner programs.",
      },
    ],
    rightFeatures: [
      {
        title: "Pipeline contribution tracking",
        description:
          "Measure partner-sourced opportunity and conversion performance over time.",
      },
      {
        title: "Channel overlap insights",
        description:
          "Identify where partnerships amplify existing channels and where they open new ones.",
      },
      {
        title: "Program optimization cadence",
        description:
          "Improve partner ROI with recurring planning, testing, and retrospective cycles.",
      },
      {
        title: "Executive partnership scorecard",
        description:
          "Provide leadership with concise reporting on strategic and financial partnership value.",
      },
    ],
  },
  insights: {
    cards: [
      {
        image: sharedImages.desktop,
        alt: "Performance intelligence hub",
        title: "Turn data into brand decisions",
        description:
          "Translate fragmented metrics into clear, decision-ready growth intelligence.",
        cta: "Explore intelligence",
      },
      {
        image: sharedImages.mobile,
        alt: "Executive mobile reporting",
        title: "Access insights anywhere",
        description:
          "Keep leadership aligned with real-time performance snapshots across key KPIs.",
        cta: "View dashboard",
      },
      {
        image: sharedImages.integration,
        alt: "Unified reporting system",
        title: "Unify reporting across teams",
        description:
          "Connect channel, campaign, and brand metrics into one coherent reporting framework.",
        cta: "See model",
      },
    ],
    leftFeatures: [
      {
        title: "KPI architecture",
        description:
          "Define metrics that align creative quality with pipeline and revenue outcomes.",
      },
      {
        title: "Attribution narrative design",
        description:
          "Explain channel and campaign contribution in a way stakeholders can act on.",
      },
      {
        title: "Forecast scenario planning",
        description:
          "Model outcomes under different investment and messaging scenarios.",
      },
      {
        title: "Insight-to-action workflows",
        description:
          "Tie reporting outputs directly to optimization actions across teams.",
      },
    ],
    rightFeatures: [
      {
        title: "Executive reporting templates",
        description:
          "Standardize monthly and quarterly reporting for faster leadership decisions.",
      },
      {
        title: "Alerting for performance shifts",
        description:
          "Surface meaningful trend changes before they impact business outcomes.",
      },
      {
        title: "Benchmark and cohort analysis",
        description:
          "Compare performance by market, audience, and initiative for smarter prioritization.",
      },
      {
        title: "Data governance standards",
        description:
          "Ensure data quality, consistency, and interpretability across all reporting systems.",
      },
    ],
  },
  "global-rollout": {
    cards: [
      {
        image: sharedImages.desktop,
        alt: "Global rollout planning board",
        title: "Plan market-by-market expansion",
        description:
          "Coordinate localization, timing, and launch dependencies for international growth.",
        cta: "See rollout plan",
      },
      {
        image: sharedImages.mobile,
        alt: "Regional launch checklist",
        title: "Track launch readiness in real time",
        description:
          "Monitor market readiness with shared checklists for legal, creative, and media teams.",
        cta: "View checklist",
      },
      {
        image: sharedImages.integration,
        alt: "Localization and channel integration",
        title: "Unify localization and execution",
        description:
          "Deliver locally relevant campaigns while preserving core brand principles globally.",
        cta: "Explore approach",
      },
    ],
    leftFeatures: [
      {
        title: "Market prioritization model",
        description:
          "Select expansion markets based on demand signals, competitive pressure, and readiness.",
      },
      {
        title: "Localization strategy toolkit",
        description:
          "Adapt language, visuals, and offers for cultural fit without fragmenting your brand.",
      },
      {
        title: "Regional channel planning",
        description:
          "Map media and content channel priorities by market maturity and audience behavior.",
      },
      {
        title: "Launch dependency management",
        description:
          "Control cross-functional dependencies to reduce delays and launch risk.",
      },
    ],
    rightFeatures: [
      {
        title: "Rollout milestone tracking",
        description:
          "Visualize progress across markets with stage-based rollout governance.",
      },
      {
        title: "Regional performance dashboards",
        description:
          "Compare market outcomes to identify top-performing approaches quickly.",
      },
      {
        title: "Post-launch market reviews",
        description:
          "Capture early results and optimize localization strategies for scale.",
      },
      {
        title: "Global consistency audits",
        description:
          "Audit brand consistency across regions and close execution gaps proactively.",
      },
    ],
  },
};

type ShopifyFeaturesProps = {
  variant?: ShopifyFeaturesVariant;
};

export default function ShopifyFeatures({
  variant = "online",
}: ShopifyFeaturesProps) {
  const content = featuresContentByVariant[variant];
  return (
    <>
      <div className={styles.container}>
        <div className={styles.featureCard}>
          <div className={styles.imageWrapper}>
            <img
              src={content.cards[0].image}
              alt={content.cards[0].alt}
              className={styles.featureImage}
            />
          </div>
          <div className={styles.content}>
            <h2 className={styles.title}>{content.cards[0].title}</h2>
            <p className={styles.description}>{content.cards[0].description}</p>
            <a href="#" className={styles.link}>
              {content.cards[0].cta}
              <span className={styles.arrow}>↗</span>
            </a>
          </div>
        </div>

        <div className={styles.featureCard}>
          <div className={styles.imageWrapper}>
            <img
              src={content.cards[1].image}
              alt={content.cards[1].alt}
              className={styles.featureImage}
            />
          </div>
          <div className={styles.content}>
            <h2 className={styles.title}>{content.cards[1].title}</h2>
            <p className={styles.description}>{content.cards[1].description}</p>
            <a href="#" className={styles.link}>
              {content.cards[1].cta}
              <span className={styles.arrow}>↗</span>
            </a>
          </div>
        </div>

        <div className={styles.featureCard}>
          <div className={styles.imageWrapper}>
            <img
              src={content.cards[2].image}
              alt={content.cards[2].alt}
              className={styles.featureImage}
            />
          </div>
          <div className={styles.content}>
            <h2 className={styles.title}>{content.cards[2].title}</h2>
            <p className={styles.description}>{content.cards[2].description}</p>
            <a href="#" className={styles.link}>
              {content.cards[2].cta}
              <span className={styles.arrow}>↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.container1}>
        <div className={styles.column}>
          {content.leftFeatures.map((feature, index) => (
            <div key={index} className={styles.featureItem}>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.column}>
          {content.rightFeatures.map((feature, index) => (
            <div key={index} className={styles.featureItem}>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
