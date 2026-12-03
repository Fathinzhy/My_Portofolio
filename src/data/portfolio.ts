export type SkillCategory = "all" | "data-query" | "bi-viz" | "methodology";

export interface SkillItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<SkillCategory, "all">;
  icon:
    | "python"
    | "sql"
    | "powerbi"
    | "tableau"
    | "cleaning"
    | "eda";
  focusBlocks: number; // out of 5 pixel blocks
  focusLabel: string;
  description: string;
  highlights: string[];
}

export interface WorkflowStage {
  step: string;
  code: string;
  title: string;
  tools: string[];
  summary: string;
  actions: string[];
}

export interface OlistInsightPillar {
  id: "performance" | "behavior" | "trends";
  label: string;
  code: string;
  headline: string;
  description: string;
  metricsChecked: string[];
  chartTitle: string;
  chartNote: string;
  bars: { label: string; value: number; tag: string; accent?: "primary" | "mint" | "amber" }[];
}

export interface CompanionModule {
  id: string;
  tag: string;
  title: string;
  tools: string[];
  description: string;
  deliverables: string[];
  repoPlaceholderUrl: string;
}

export interface RoadmapQuest {
  phase: string;
  status: "ACTIVE" | "NEXT" | "FUTURE";
  title: string;
  subtitle: string;
  progress: number;
  skills: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Ghazy Fathin",
    shortBrand: "GHAZY.DATA",
    role: "Data Analyst",
    specialization: "Data Analytics & Business Intelligence",
    tagline:
      "Turning complex, raw datasets into clean, meaningful insights that power smart business decisions.",
    heroLead:
      "Information Technology graduate from Telkom University (2026) focused on data cleaning, exploratory analysis, SQL querying, and interactive BI dashboards.",
    university: "Telkom University",
    degree: "S1 Information Technology",
    graduationYear: "2026",
    availability: "OPEN FOR DATA ANALYST & BI ROLES",
    /**
     * To add your own picture permanently:
     * 1. Place your photo at `public/images/profile.jpg` (or .png / .webp)
     * 2. It will automatically replace the pixel avatar placeholder!
     * You can also test any photo live in the browser using the "Preview Photo" button on the portrait card.
     */
    defaultPhotoPath: "/images/profile.jpg",
    /**
     * Update these links with your actual profiles & CV PDF path (e.g. "/Ghazy-Fathin-CV.pdf").
     * When `cvPdfPath` is null, clicking "Download CV" opens a printable Pixel CV Sheet you can export as PDF.
     */
    cvPdfPath: null as string | null,
    contact: {
      email: "ghazy.fathin@example.com",
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/",
      location: "Indonesia · Open to Remote / Hybrid",
    },
  },

  about: {
    paragraphs: [
      "I am an Information Technology graduate from Telkom University with a strong interest in Data Analytics and Business Intelligence. My strengths lie in data cleaning, data processing, exploratory data analysis, and data visualization, with hands-on experience using Python (Pandas), SQL (BigQuery), Power BI, and Tableau.",
      "I enjoy working with complex datasets, identifying patterns, and transforming raw information into meaningful insights that support business decision-making. Through practical projects such as analyzing the Brazilian E-Commerce Public Dataset (Olist), I have developed experience handling multiple interconnected datasets and building interactive dashboards to evaluate business performance, customer behavior, and sales trends.",
      "Beyond technical capabilities, I bring analytical thinking, structured problem-solving, attention to detail, and a strong willingness to learn — with long-term ambitions to grow into Data Science and Data Engineering.",
    ],
    softSkills: [
      {
        title: "Analytical Thinking",
        detail: "Breaking ambiguous business questions into measurable metrics and testable hypotheses.",
      },
      {
        title: "Structured Problem-Solving",
        detail: "Designing repeatable step-by-step pipelines from raw table ingestion to final dashboard.",
      },
      {
        title: "Attention to Detail",
        detail: "Catching schema mismatches, duplicate keys, outliers, and silent null anomalies early.",
      },
      {
        title: "Continuous Learning",
        detail: "Expanding steadily from Business Intelligence into Data Science and Data Engineering.",
      },
    ],
  },

  heroTelemetry: [
    { label: "PRIMARY FOCUS", value: "DATA & BI", accent: "primary" as const },
    { label: "EDUCATION", value: "TELKOM UNIV '26", accent: "mint" as const },
    { label: "CORE STACK", value: "PY · SQL · BI", accent: "amber" as const },
  ],

  workflowStages: [
    {
      step: "01",
      code: "CLEANING",
      title: "Data Cleaning & Validation",
      tools: ["Python", "Pandas", "NumPy"],
      summary:
        "Auditing raw tables for nulls, duplicate primary keys, malformed timestamps, and inconsistent category labels before analysis.",
      actions: [
        "Standardize date formats & currency precision",
        "Handle missing values & document outlier rules",
        "Validate foreign-key integrity across CSV/SQL tables",
      ],
    },
    {
      step: "02",
      code: "PROCESSING",
      title: "Multi-Table Processing & SQL",
      tools: ["SQL", "BigQuery", "Pandas"],
      summary:
        "Joining normalized relational tables into clean analytical datasets ready for slicing by cohort, region, and time.",
      actions: [
        "Write modular BigQuery CTEs & window aggregations",
        "Merge orders, items, payments, customers & reviews",
        "Engineer derived features such as delivery delay days",
      ],
    },
    {
      step: "03",
      code: "EDA",
      title: "Exploratory Data Analysis",
      tools: ["Pandas", "NumPy", "BigQuery"],
      summary:
        "Uncovering distributions, seasonality, Pareto concentrations, and operational bottlenecks hidden in raw records.",
      actions: [
        "Evaluate revenue concentration by product category",
        "Measure correlation between shipping delays & review scores",
        "Segment customer ordering behavior & payment preferences",
      ],
    },
    {
      step: "04",
      code: "VISUALIZE",
      title: "Interactive BI Storytelling",
      tools: ["Power BI", "Tableau"],
      summary:
        "Translating analytical findings into executive dashboards that let stakeholders monitor KPIs and act confidently.",
      actions: [
        "Build star-schema data models & DAX / calculated fields",
        "Design clear KPI cards, trend lines & drill-down filters",
        "Present insights tied directly to business decisions",
      ],
    },
  ] satisfies WorkflowStage[],

  skills: [
    {
      id: "python-pandas",
      name: "Python (Pandas & NumPy)",
      subtitle: "Data Wrangling & EDA",
      category: "data-query",
      icon: "python",
      focusBlocks: 5,
      focusLabel: "CORE STACK",
      description:
        "Cleaning, transforming, and exploring multi-table datasets with reproducible Pandas pipelines and vectorized NumPy operations.",
      highlights: ["Data Cleaning", "Feature Engineering", "Exploratory EDA"],
    },
    {
      id: "sql-bigquery",
      name: "SQL (BigQuery)",
      subtitle: "Cloud Data Querying",
      category: "data-query",
      icon: "sql",
      focusBlocks: 5,
      focusLabel: "CORE STACK",
      description:
        "Writing structured relational queries with joins, CTEs, and window functions to aggregate large multi-table e-commerce records.",
      highlights: ["Multi-Table Joins", "CTEs & Window Fn", "KPI Aggregation"],
    },
    {
      id: "power-bi",
      name: "Power BI",
      subtitle: "Business Intelligence",
      category: "bi-viz",
      icon: "powerbi",
      focusBlocks: 5,
      focusLabel: "PRIMARY BI",
      description:
        "Designing interactive executive dashboards, relational data models, and DAX measures to track performance and sales trends.",
      highlights: ["DAX Measures", "Star Schema", "Executive Dashboards"],
    },
    {
      id: "tableau",
      name: "Tableau",
      subtitle: "Visual Analytics",
      category: "bi-viz",
      icon: "tableau",
      focusBlocks: 4,
      focusLabel: "BI STORYTELLING",
      description:
        "Crafting clear, exploratory visual narratives that highlight customer patterns, regional performance, and seasonal shifts.",
      highlights: ["Visual Storytelling", "Cohort Views", "Interactive Filters"],
    },
    {
      id: "data-cleaning",
      name: "Data Cleaning & Processing",
      subtitle: "Pipeline Hygiene",
      category: "methodology",
      icon: "cleaning",
      focusBlocks: 5,
      focusLabel: "STRENGTH",
      description:
        "Transforming fragmented raw exports into reliable, analysis-ready tables by resolving duplicates, missing values, and type errors.",
      highlights: ["Null Strategy", "Deduplication", "Schema Alignment"],
    },
    {
      id: "eda-insights",
      name: "Exploratory Data Analysis",
      subtitle: "Pattern Discovery",
      category: "methodology",
      icon: "eda",
      focusBlocks: 5,
      focusLabel: "STRENGTH",
      description:
        "Investigating complex datasets systematically to isolate root causes, behavioral drivers, and actionable business opportunities.",
      highlights: ["Trend Detection", "Root-Cause Checks", "Decision Support"],
    },
  ] satisfies SkillItem[],

  olistCaseStudy: {
    badge: "FLAGSHIP CASE STUDY",
    title: "Brazilian E-Commerce Public Dataset (Olist)",
    subtitle:
      "End-to-end multi-dataset cleaning, BigQuery SQL modeling, and interactive Power BI / Tableau dashboarding to evaluate business performance, customer behavior, and sales trends.",
    tools: ["Python (Pandas)", "SQL (BigQuery)", "Power BI", "Tableau"],
    schemaTables: [
      { name: "olist_orders", role: "Order lifecycle & timestamps" },
      { name: "olist_order_items", role: "Line-item price & freight" },
      { name: "olist_customers", role: "Unique buyer & state/city" },
      { name: "olist_order_payments", role: "Installments & method" },
      { name: "olist_order_reviews", role: "1–5 star score & feedback" },
      { name: "olist_products", role: "Category & dimensions" },
    ],
    sqlSnippet: `-- BigQuery: Delivery SLA vs. Customer Review Impact
WITH order_metrics AS (
  SELECT
    o.order_id,
    c.customer_state,
    DATE_DIFF(
      DATE(o.order_delivered_customer_date),
      DATE(o.order_estimated_delivery_date),
      DAY
    ) AS delivery_variance_days,
    r.review_score,
    SUM(oi.price + oi.freight_value) AS order_gmv
  FROM \`olist.orders\` o
  JOIN \`olist.customers\` c ON o.customer_id = c.customer_id
  JOIN \`olist.order_items\` oi ON o.order_id = oi.order_id
  LEFT JOIN \`olist.order_reviews\` r ON o.order_id = r.order_id
  WHERE o.order_status = 'delivered'
  GROUP BY 1, 2, 3, 4
)
SELECT
  CASE
    WHEN delivery_variance_days <= 0 THEN 'On Time / Early'
    WHEN delivery_variance_days <= 5 THEN '1-5 Days Late'
    ELSE '6+ Days Late'
  END AS sla_bucket,
  COUNT(*) AS total_orders,
  ROUND(AVG(review_score), 2) AS avg_review_score,
  ROUND(SUM(order_gmv), 2) AS total_gmv
FROM order_metrics
GROUP BY 1
ORDER BY avg_review_score DESC;`,
    pythonSnippet: `# Python (Pandas): Multi-Table Cleaning & Timestamp Hygiene
orders["order_purchase_timestamp"] = pd.to_datetime(orders["order_purchase_timestamp"])
orders["order_delivered_customer_date"] = pd.to_datetime(orders["order_delivered_customer_date"])

# Compute fulfillment lead time & filter valid delivered records
delivered = orders.loc[orders["order_status"] == "delivered"].copy()
delivered["delivery_days"] = (
    delivered["order_delivered_customer_date"] - delivered["order_purchase_timestamp"]
).dt.days

# Merge clean relational layers for BI export
olist_mart = (
    delivered
    .merge(order_items, on="order_id", how="inner")
    .merge(products[["product_id", "product_category_name"]], on="product_id", how="left")
    .merge(payments_agg, on="order_id", how="left")
)`,
    pillars: [
      {
        id: "performance",
        label: "Business Performance",
        code: "KPI_01",
        headline: "Evaluating Order Volume, GMV & Fulfillment Health",
        description:
          "Consolidated order, line-item, and freight tables to measure overall marketplace revenue, average order value, and on-time delivery performance across Brazilian states.",
        metricsChecked: [
          "Total GMV vs. freight cost share",
          "Delivered vs. canceled order rates",
          "Top revenue-generating product categories",
          "On-time vs. delayed fulfillment SLA buckets",
        ],
        chartTitle: "Illustrative Breakdown: Fulfillment SLA Impact on Review Score",
        chartNote: "Visualizes how delivery timeliness correlates with customer satisfaction in Olist analysis.",
        bars: [
          { label: "Early / On Time", value: 88, tag: "High Rating", accent: "mint" },
          { label: "1–3 Days Late", value: 58, tag: "Moderate Drop", accent: "amber" },
          { label: "4–7 Days Late", value: 36, tag: "At Risk", accent: "primary" },
          { label: "8+ Days Late", value: 22, tag: "Critical", accent: "primary" },
        ],
      },
      {
        id: "behavior",
        label: "Customer Behavior",
        code: "KPI_02",
        headline: "Understanding Payment Habits, Geography & Satisfaction",
        description:
          "Linked customer geolocation, installment preferences, and review feedback to uncover regional purchasing concentration and factors shaping customer ratings.",
        metricsChecked: [
          "Payment method share (credit card installments vs. boleto)",
          "State-level buyer density & repeat purchase rate",
          "Review score distribution across categories",
          "Cart size & multi-item basket frequency",
        ],
        chartTitle: "Illustrative Breakdown: Payment Method Mix in Olist Orders",
        chartNote: "Highlights dominant payment preferences analyzed during customer behavior profiling.",
        bars: [
          { label: "Credit Card", value: 74, tag: "~74% Share", accent: "primary" },
          { label: "Boleto", value: 19, tag: "~19% Share", accent: "mint" },
          { label: "Voucher", value: 5, tag: "~5% Share", accent: "amber" },
          { label: "Debit Card", value: 2, tag: "~2% Share", accent: "mint" },
        ],
      },
      {
        id: "trends",
        label: "Sales Trends",
        code: "KPI_03",
        headline: "Tracking Monthly Seasonality & Peak Shopping Windows",
        description:
          "Constructed time-series views in Power BI and Tableau to surface growth momentum, seasonal surges, and category demand shifts over the marketplace timeline.",
        metricsChecked: [
          "Month-over-month order & revenue velocity",
          "Peak promotional spikes (e.g., Q4 November surge)",
          "Weekday vs. weekend purchase cadence",
          "Category growth vs. seasonal plateaus",
        ],
        chartTitle: "Illustrative Breakdown: Seasonal Order Momentum (Normalized)",
        chartNote: "Representative seasonal progression showing Q4 peak demand pattern in Olist orders.",
        bars: [
          { label: "Q1 Baseline", value: 42, tag: "Steady", accent: "primary" },
          { label: "Q2 Growth", value: 56, tag: "+Momentum", accent: "primary" },
          { label: "Q3 Ramp", value: 71, tag: "Expanding", accent: "mint" },
          { label: "Q4 Peak", value: 96, tag: "Peak Surge", accent: "amber" },
        ],
      },
    ] satisfies OlistInsightPillar[],
  },

  companionModules: [
    {
      id: "olist-sql-warehouse",
      tag: "SQL · BIGQUERY",
      title: "Multi-Dataset Relational Integration",
      tools: ["BigQuery", "SQL", "Star Schema"],
      description:
        "Normalized raw Olist tables (orders, items, sellers, products, reviews) into analytical views designed for clean aggregation without double-counting multi-payment rows.",
      deliverables: [
        "Grain-safe payment & item pre-aggregation CTEs",
        "Geographic state & city demand rollups",
        "Delivery lead-time & variance calculation views",
      ],
      repoPlaceholderUrl: "#contact",
    },
    {
      id: "olist-bi-dashboards",
      tag: "POWER BI · TABLEAU",
      title: "Interactive Executive Dashboards",
      tools: ["Power BI", "Tableau", "DAX"],
      description:
        "Built stakeholder-ready dashboards translating multi-table metrics into intuitive visuals with cross-filtering by time, category, and regional performance.",
      deliverables: [
        "Executive KPI summary & MoM trend indicators",
        "Category revenue & review score matrix",
        "Customer behavior & regional drill-down pages",
      ],
      repoPlaceholderUrl: "#contact",
    },
  ] satisfies CompanionModule[],

  roadmapQuests: [
    {
      phase: "QUEST 01",
      status: "ACTIVE",
      title: "Data Analyst & Business Intelligence",
      subtitle: "Present Focus",
      progress: 85,
      skills: ["Python (Pandas)", "SQL (BigQuery)", "Power BI", "Tableau", "EDA"],
    },
    {
      phase: "QUEST 02",
      status: "NEXT",
      title: "Data Science Exploration",
      subtitle: "Medium-Term Ambition",
      progress: 45,
      skills: ["Statistical Modeling", "Customer Segmentation", "Predictive Forecasting"],
    },
    {
      phase: "QUEST 03",
      status: "FUTURE",
      title: "Data Engineering Foundations",
      subtitle: "Long-Term Ambition",
      progress: 30,
      skills: ["ETL / ELT Pipelines", "Cloud Warehousing", "Workflow Automation"],
    },
  ] satisfies RoadmapQuest[],
};
