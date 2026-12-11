export type MonthlyBillingRecord = {
  id: string;
  billingEntity: string;
  currency: string;
  total: number;
  completes: number;
  publishedAt: string;
  billingPeriod?: { from: string; to: string };
  status: "pending" | "history";
  reportUrl?: string;
  invoiceNumber?: string;
  approvedAt?: string;
};

export const monthlyBillingScenarios = [
  ["monthly-records", "Monthly records", ""],
  ["monthly-empty", "Empty monthly billing", ""],
] as const;

// Independent published aggregates; never reconstructed from project Costs.
export const monthlyBillingBaseRecords: MonthlyBillingRecord[] = [
  { id: "monthly-1", reportUrl: "/mock-reports/monthly-billing/brasil-2026-11.csv", billingEntity: "IPSOS BRASIL PESQUISAS DE MERCADO LTDA", currency: "USD", total: 5800.98, completes: 2396, publishedAt: "2026-12-01T14:30:00Z", billingPeriod: { from: "2026-11-01", to: "2026-11-30" }, status: "pending" },
  { id: "monthly-2", reportUrl: "/mock-reports/monthly-billing/brasil-2026-11.csv", billingEntity: "IPSOS BRASIL PESQUISAS DE MERCADO LTDA", currency: "EUR", total: 11, completes: 5, publishedAt: "2026-12-01T14:30:00Z", billingPeriod: { from: "2026-11-01", to: "2026-11-30" }, status: "pending" },
  { id: "monthly-3", reportUrl: "/mock-reports/monthly-billing/us-2026-11.csv", billingEntity: "Ipsos Interactive Services US", currency: "USD", total: 3240.5, completes: 1080, publishedAt: "2026-12-02T09:15:00Z", billingPeriod: { from: "2026-11-01", to: "2026-11-30" }, status: "pending" },
  { id: "monthly-4", reportUrl: "/mock-reports/monthly-billing/us-2026-10.csv", billingEntity: "Ipsos Interactive Services US", currency: "USD", total: -125.5, completes: 0, publishedAt: "2026-12-04T16:00:00Z", billingPeriod: { from: "2026-10-01", to: "2026-10-31" }, status: "pending" },
  { id: "monthly-5", billingEntity: "Ipsos Interactive Services SRL", currency: "EUR", total: 875, completes: 350, publishedAt: "2026-12-03T11:00:00Z", billingPeriod: { from: "2026-11-01", to: "2026-11-30" }, status: "pending" },
  { id: "monthly-6", reportUrl: "/mock-reports/monthly-billing/brasil-2026-10.csv", billingEntity: "IPSOS BRASIL PESQUISAS DE MERCADO LTDA", currency: "USD", total: 4920, completes: 2050, publishedAt: "2026-11-02T14:30:00Z", billingPeriod: { from: "2026-10-01", to: "2026-10-31" }, status: "history" },
];

/** Broad, deterministic test catalogue. Published aggregates remain independent of project Costs. */
export const monthlyBillingAdditionalRecords: MonthlyBillingRecord[] = [
  {
    "id": "monthly-seed-2025-11-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": -42.75,
    "completes": 0,
    "publishedAt": "2025-12-01T09:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-11-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 60.06,
    "completes": 19,
    "publishedAt": "2025-12-01T09:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-BRASIL-EUR"
  },
  {
    "id": "monthly-seed-2025-11-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 77.37,
    "completes": 26,
    "publishedAt": "2025-12-02T10:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-US-USD"
  },
  {
    "id": "monthly-seed-2025-11-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 94.68,
    "completes": 33,
    "publishedAt": "2025-12-02T10:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-11-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 111.99,
    "completes": 40,
    "publishedAt": "2025-12-03T11:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-LP-USD"
  },
  {
    "id": "monthly-seed-2025-11-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 129.3,
    "completes": 47,
    "publishedAt": "2025-12-03T11:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-LP-CAD"
  },
  {
    "id": "monthly-seed-2025-11-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 146.61,
    "completes": 54,
    "publishedAt": "2025-12-04T12:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-11-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 163.92,
    "completes": 61,
    "publishedAt": "2025-12-04T12:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-SRL-GBP"
  },
  {
    "id": "monthly-seed-2025-11-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 181.23,
    "completes": 68,
    "publishedAt": "2025-12-01T13:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-ARGENTINA-USD"
  },
  {
    "id": "monthly-seed-2025-11-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 198.54,
    "completes": 75,
    "publishedAt": "2025-12-01T13:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-11-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 215.85,
    "completes": 82,
    "publishedAt": "2025-12-02T14:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-SHANGHAI-USD"
  },
  {
    "id": "monthly-seed-2025-11-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 233.16,
    "completes": 89,
    "publishedAt": "2025-12-02T14:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-SHANGHAI-CNY"
  },
  {
    "id": "monthly-seed-2025-11-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 250.47,
    "completes": 96,
    "publishedAt": "2025-12-03T15:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-11-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 267.78,
    "completes": 103,
    "publishedAt": "2025-12-03T15:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-INDIA-INR"
  },
  {
    "id": "monthly-seed-2025-11-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 285.09,
    "completes": 110,
    "publishedAt": "2025-12-04T16:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z",
    "invoiceNumber": "INV-202511-UK-GBP"
  },
  {
    "id": "monthly-seed-2025-11-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 302.4,
    "completes": 117,
    "publishedAt": "2025-12-04T16:30:00Z",
    "billingPeriod": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2025-11.csv",
    "approvedAt": "2025-12-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-12-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 319.71,
    "completes": 124,
    "publishedAt": "2026-01-01T09:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-BRASIL-USD"
  },
  {
    "id": "monthly-seed-2025-12-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 337.02,
    "completes": 131,
    "publishedAt": "2026-01-01T09:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-BRASIL-EUR"
  },
  {
    "id": "monthly-seed-2025-12-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 354.33,
    "completes": 138,
    "publishedAt": "2026-01-02T10:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-12-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": -371.64,
    "completes": 0,
    "publishedAt": "2026-01-02T10:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-US-EUR"
  },
  {
    "id": "monthly-seed-2025-12-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 388.95,
    "completes": 152,
    "publishedAt": "2026-01-03T11:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/lp-2025-12.csv"
  },
  {
    "id": "monthly-seed-2025-12-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 406.26,
    "completes": 159,
    "publishedAt": "2026-01-03T11:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/lp-2025-12.csv"
  },
  {
    "id": "monthly-seed-2025-12-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 423.57,
    "completes": 166,
    "publishedAt": "2026-01-04T12:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-SRL-EUR"
  },
  {
    "id": "monthly-seed-2025-12-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 440.88,
    "completes": 173,
    "publishedAt": "2026-01-04T12:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-SRL-GBP"
  },
  {
    "id": "monthly-seed-2025-12-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 458.19,
    "completes": 180,
    "publishedAt": "2026-01-01T13:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-12-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 475.5,
    "completes": 187,
    "publishedAt": "2026-01-01T13:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-ARGENTINA-ARS"
  },
  {
    "id": "monthly-seed-2025-12-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 492.81,
    "completes": 194,
    "publishedAt": "2026-01-02T14:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-SHANGHAI-USD"
  },
  {
    "id": "monthly-seed-2025-12-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 510.12,
    "completes": 201,
    "publishedAt": "2026-01-02T14:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-12-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 527.43,
    "completes": 208,
    "publishedAt": "2026-01-03T15:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-INDIA-USD"
  },
  {
    "id": "monthly-seed-2025-12-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 544.74,
    "completes": 215,
    "publishedAt": "2026-01-03T15:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-INDIA-INR"
  },
  {
    "id": "monthly-seed-2025-12-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 562.05,
    "completes": 222,
    "publishedAt": "2026-01-04T16:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2025-12-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 579.36,
    "completes": 229,
    "publishedAt": "2026-01-04T16:30:00Z",
    "billingPeriod": {
      "from": "2025-12-01",
      "to": "2025-12-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2025-12.csv",
    "approvedAt": "2026-01-08T14:00:00Z",
    "invoiceNumber": "INV-202512-UK-EUR"
  },
  {
    "id": "monthly-seed-2026-01-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 596.67,
    "completes": 236,
    "publishedAt": "2026-02-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-BRASIL-USD"
  },
  {
    "id": "monthly-seed-2026-01-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 613.98,
    "completes": 243,
    "publishedAt": "2026-02-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-01-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 631.29,
    "completes": 250,
    "publishedAt": "2026-02-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-US-USD"
  },
  {
    "id": "monthly-seed-2026-01-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 648.6,
    "completes": 257,
    "publishedAt": "2026-02-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-US-EUR"
  },
  {
    "id": "monthly-seed-2026-01-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 665.91,
    "completes": 264,
    "publishedAt": "2026-02-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-01-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 683.22,
    "completes": 271,
    "publishedAt": "2026-02-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-LP-CAD"
  },
  {
    "id": "monthly-seed-2026-01-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": -700.53,
    "completes": 0,
    "publishedAt": "2026-02-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-SRL-EUR"
  },
  {
    "id": "monthly-seed-2026-01-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 717.84,
    "completes": 285,
    "publishedAt": "2026-02-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-01-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 735.15,
    "completes": 292,
    "publishedAt": "2026-02-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-ARGENTINA-USD"
  },
  {
    "id": "monthly-seed-2026-01-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 752.46,
    "completes": 299,
    "publishedAt": "2026-02-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-ARGENTINA-ARS"
  },
  {
    "id": "monthly-seed-2026-01-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 769.77,
    "completes": 306,
    "publishedAt": "2026-02-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-01-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 787.08,
    "completes": 313,
    "publishedAt": "2026-02-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-SHANGHAI-CNY"
  },
  {
    "id": "monthly-seed-2026-01-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 804.39,
    "completes": 320,
    "publishedAt": "2026-02-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-INDIA-USD"
  },
  {
    "id": "monthly-seed-2026-01-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 821.7,
    "completes": 327,
    "publishedAt": "2026-02-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-01-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 839.01,
    "completes": 334,
    "publishedAt": "2026-02-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-UK-GBP"
  },
  {
    "id": "monthly-seed-2026-01-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 856.32,
    "completes": 341,
    "publishedAt": "2026-02-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-01-01",
      "to": "2026-01-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-01.csv",
    "approvedAt": "2026-02-08T14:00:00Z",
    "invoiceNumber": "INV-202601-UK-EUR"
  },
  {
    "id": "monthly-seed-2026-02-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 873.63,
    "completes": 348,
    "publishedAt": "2026-03-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-02-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 890.94,
    "completes": 355,
    "publishedAt": "2026-03-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-BRASIL-EUR"
  },
  {
    "id": "monthly-seed-2026-02-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 908.25,
    "completes": 362,
    "publishedAt": "2026-03-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-US-USD"
  },
  {
    "id": "monthly-seed-2026-02-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 925.56,
    "completes": 369,
    "publishedAt": "2026-03-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-02-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 942.87,
    "completes": 376,
    "publishedAt": "2026-03-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-LP-USD"
  },
  {
    "id": "monthly-seed-2026-02-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 960.18,
    "completes": 383,
    "publishedAt": "2026-03-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-LP-CAD"
  },
  {
    "id": "monthly-seed-2026-02-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 977.49,
    "completes": 390,
    "publishedAt": "2026-03-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-02-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 994.8,
    "completes": 397,
    "publishedAt": "2026-03-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-SRL-GBP"
  },
  {
    "id": "monthly-seed-2026-02-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 1012.11,
    "completes": 404,
    "publishedAt": "2026-03-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-ARGENTINA-USD"
  },
  {
    "id": "monthly-seed-2026-02-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": -1029.42,
    "completes": 0,
    "publishedAt": "2026-03-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-02-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 1046.73,
    "completes": 418,
    "publishedAt": "2026-03-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-SHANGHAI-USD"
  },
  {
    "id": "monthly-seed-2026-02-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 1064.04,
    "completes": 425,
    "publishedAt": "2026-03-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-SHANGHAI-CNY"
  },
  {
    "id": "monthly-seed-2026-02-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 1081.35,
    "completes": 432,
    "publishedAt": "2026-03-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-02-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 1098.66,
    "completes": 439,
    "publishedAt": "2026-03-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-INDIA-INR"
  },
  {
    "id": "monthly-seed-2026-02-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 1115.97,
    "completes": 446,
    "publishedAt": "2026-03-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z",
    "invoiceNumber": "INV-202602-UK-GBP"
  },
  {
    "id": "monthly-seed-2026-02-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 1133.28,
    "completes": 453,
    "publishedAt": "2026-03-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-02-01",
      "to": "2026-02-28"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-02.csv",
    "approvedAt": "2026-03-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-03-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 1150.59,
    "completes": 460,
    "publishedAt": "2026-04-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-BRASIL-USD"
  },
  {
    "id": "monthly-seed-2026-03-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 1167.9,
    "completes": 467,
    "publishedAt": "2026-04-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-BRASIL-EUR"
  },
  {
    "id": "monthly-seed-2026-03-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 1185.21,
    "completes": 474,
    "publishedAt": "2026-04-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-03-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 1202.52,
    "completes": 481,
    "publishedAt": "2026-04-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-US-EUR"
  },
  {
    "id": "monthly-seed-2026-03-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 1219.83,
    "completes": 488,
    "publishedAt": "2026-04-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-LP-USD"
  },
  {
    "id": "monthly-seed-2026-03-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 1237.14,
    "completes": 495,
    "publishedAt": "2026-04-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-03-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 1254.45,
    "completes": 502,
    "publishedAt": "2026-04-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-SRL-EUR"
  },
  {
    "id": "monthly-seed-2026-03-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 1271.76,
    "completes": 509,
    "publishedAt": "2026-04-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-SRL-GBP"
  },
  {
    "id": "monthly-seed-2026-03-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 1289.07,
    "completes": 516,
    "publishedAt": "2026-04-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-03-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 1306.38,
    "completes": 523,
    "publishedAt": "2026-04-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-ARGENTINA-ARS"
  },
  {
    "id": "monthly-seed-2026-03-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 1323.69,
    "completes": 530,
    "publishedAt": "2026-04-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-SHANGHAI-USD"
  },
  {
    "id": "monthly-seed-2026-03-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 1341.0,
    "completes": 537,
    "publishedAt": "2026-04-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-03-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": -1358.31,
    "completes": 0,
    "publishedAt": "2026-04-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-INDIA-USD"
  },
  {
    "id": "monthly-seed-2026-03-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 1375.62,
    "completes": 551,
    "publishedAt": "2026-04-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-INDIA-INR"
  },
  {
    "id": "monthly-seed-2026-03-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 1392.93,
    "completes": 558,
    "publishedAt": "2026-04-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-03-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 1410.24,
    "completes": 565,
    "publishedAt": "2026-04-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-03-01",
      "to": "2026-03-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-03.csv",
    "approvedAt": "2026-04-08T14:00:00Z",
    "invoiceNumber": "INV-202603-UK-EUR"
  },
  {
    "id": "monthly-seed-2026-04-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 1427.55,
    "completes": 572,
    "publishedAt": "2026-05-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-BRASIL-USD"
  },
  {
    "id": "monthly-seed-2026-04-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 1444.86,
    "completes": 579,
    "publishedAt": "2026-05-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-04-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 1462.17,
    "completes": 586,
    "publishedAt": "2026-05-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-US-USD"
  },
  {
    "id": "monthly-seed-2026-04-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 1479.48,
    "completes": 593,
    "publishedAt": "2026-05-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-US-EUR"
  },
  {
    "id": "monthly-seed-2026-04-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 1496.79,
    "completes": 600,
    "publishedAt": "2026-05-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-04.csv"
  },
  {
    "id": "monthly-seed-2026-04-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 1514.1,
    "completes": 607,
    "publishedAt": "2026-05-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-04.csv"
  },
  {
    "id": "monthly-seed-2026-04-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 1531.41,
    "completes": 614,
    "publishedAt": "2026-05-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-SRL-EUR"
  },
  {
    "id": "monthly-seed-2026-04-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 1548.72,
    "completes": 621,
    "publishedAt": "2026-05-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-04-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 1566.03,
    "completes": 628,
    "publishedAt": "2026-05-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-ARGENTINA-USD"
  },
  {
    "id": "monthly-seed-2026-04-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 1583.34,
    "completes": 635,
    "publishedAt": "2026-05-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-ARGENTINA-ARS"
  },
  {
    "id": "monthly-seed-2026-04-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 1600.65,
    "completes": 642,
    "publishedAt": "2026-05-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-04-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 1617.96,
    "completes": 649,
    "publishedAt": "2026-05-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-SHANGHAI-CNY"
  },
  {
    "id": "monthly-seed-2026-04-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 1635.27,
    "completes": 656,
    "publishedAt": "2026-05-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-INDIA-USD"
  },
  {
    "id": "monthly-seed-2026-04-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 1652.58,
    "completes": 663,
    "publishedAt": "2026-05-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-04-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 1669.89,
    "completes": 670,
    "publishedAt": "2026-05-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-UK-GBP"
  },
  {
    "id": "monthly-seed-2026-04-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": -1687.2,
    "completes": 0,
    "publishedAt": "2026-05-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-04-01",
      "to": "2026-04-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-04.csv",
    "approvedAt": "2026-05-08T14:00:00Z",
    "invoiceNumber": "INV-202604-UK-EUR"
  },
  {
    "id": "monthly-seed-2026-05-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 1704.51,
    "completes": 684,
    "publishedAt": "2026-06-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-05-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 1721.82,
    "completes": 691,
    "publishedAt": "2026-06-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-BRASIL-EUR"
  },
  {
    "id": "monthly-seed-2026-05-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 1739.13,
    "completes": 698,
    "publishedAt": "2026-06-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-US-USD"
  },
  {
    "id": "monthly-seed-2026-05-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 1756.44,
    "completes": 705,
    "publishedAt": "2026-06-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-05-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 1773.75,
    "completes": 712,
    "publishedAt": "2026-06-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-LP-USD"
  },
  {
    "id": "monthly-seed-2026-05-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 1791.06,
    "completes": 719,
    "publishedAt": "2026-06-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-LP-CAD"
  },
  {
    "id": "monthly-seed-2026-05-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 1808.37,
    "completes": 726,
    "publishedAt": "2026-06-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-05-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 1825.68,
    "completes": 733,
    "publishedAt": "2026-06-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-SRL-GBP"
  },
  {
    "id": "monthly-seed-2026-05-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 1842.99,
    "completes": 740,
    "publishedAt": "2026-06-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-ARGENTINA-USD"
  },
  {
    "id": "monthly-seed-2026-05-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 1860.3,
    "completes": 747,
    "publishedAt": "2026-06-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-05-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 1877.61,
    "completes": 754,
    "publishedAt": "2026-06-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-SHANGHAI-USD"
  },
  {
    "id": "monthly-seed-2026-05-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 1894.92,
    "completes": 761,
    "publishedAt": "2026-06-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-SHANGHAI-CNY"
  },
  {
    "id": "monthly-seed-2026-05-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 1912.23,
    "completes": 768,
    "publishedAt": "2026-06-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-05-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 1929.54,
    "completes": 775,
    "publishedAt": "2026-06-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-INDIA-INR"
  },
  {
    "id": "monthly-seed-2026-05-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 1946.85,
    "completes": 782,
    "publishedAt": "2026-06-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z",
    "invoiceNumber": "INV-202605-UK-GBP"
  },
  {
    "id": "monthly-seed-2026-05-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 1964.16,
    "completes": 789,
    "publishedAt": "2026-06-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-05.csv",
    "approvedAt": "2026-06-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-06-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 1981.47,
    "completes": 796,
    "publishedAt": "2026-07-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-BRASIL-USD"
  },
  {
    "id": "monthly-seed-2026-06-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 1998.78,
    "completes": 803,
    "publishedAt": "2026-07-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-BRASIL-EUR"
  },
  {
    "id": "monthly-seed-2026-06-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": -2016.09,
    "completes": 0,
    "publishedAt": "2026-07-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-06-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 2033.4,
    "completes": 817,
    "publishedAt": "2026-07-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-US-EUR"
  },
  {
    "id": "monthly-seed-2026-06-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 2050.71,
    "completes": 824,
    "publishedAt": "2026-07-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-LP-USD"
  },
  {
    "id": "monthly-seed-2026-06-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 2068.02,
    "completes": 831,
    "publishedAt": "2026-07-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-06-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 2085.33,
    "completes": 838,
    "publishedAt": "2026-07-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-SRL-EUR"
  },
  {
    "id": "monthly-seed-2026-06-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 2102.64,
    "completes": 845,
    "publishedAt": "2026-07-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-SRL-GBP"
  },
  {
    "id": "monthly-seed-2026-06-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 2119.95,
    "completes": 852,
    "publishedAt": "2026-07-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-06-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 2137.26,
    "completes": 859,
    "publishedAt": "2026-07-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-ARGENTINA-ARS"
  },
  {
    "id": "monthly-seed-2026-06-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 2154.57,
    "completes": 866,
    "publishedAt": "2026-07-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-SHANGHAI-USD"
  },
  {
    "id": "monthly-seed-2026-06-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 2171.88,
    "completes": 873,
    "publishedAt": "2026-07-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-06-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 2189.19,
    "completes": 880,
    "publishedAt": "2026-07-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-INDIA-USD"
  },
  {
    "id": "monthly-seed-2026-06-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 2206.5,
    "completes": 887,
    "publishedAt": "2026-07-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-INDIA-INR"
  },
  {
    "id": "monthly-seed-2026-06-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 2223.81,
    "completes": 894,
    "publishedAt": "2026-07-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-06-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 2241.12,
    "completes": 901,
    "publishedAt": "2026-07-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-06-01",
      "to": "2026-06-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-06.csv",
    "approvedAt": "2026-07-08T14:00:00Z",
    "invoiceNumber": "INV-202606-UK-EUR"
  },
  {
    "id": "monthly-seed-2026-07-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 2258.43,
    "completes": 908,
    "publishedAt": "2026-08-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-BRASIL-USD"
  },
  {
    "id": "monthly-seed-2026-07-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 2275.74,
    "completes": 915,
    "publishedAt": "2026-08-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-07-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 2293.05,
    "completes": 922,
    "publishedAt": "2026-08-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-US-USD"
  },
  {
    "id": "monthly-seed-2026-07-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 2310.36,
    "completes": 929,
    "publishedAt": "2026-08-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-US-EUR"
  },
  {
    "id": "monthly-seed-2026-07-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 2327.67,
    "completes": 936,
    "publishedAt": "2026-08-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-07-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": -2344.98,
    "completes": 0,
    "publishedAt": "2026-08-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-LP-CAD"
  },
  {
    "id": "monthly-seed-2026-07-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 2362.29,
    "completes": 950,
    "publishedAt": "2026-08-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-SRL-EUR"
  },
  {
    "id": "monthly-seed-2026-07-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 2379.6,
    "completes": 957,
    "publishedAt": "2026-08-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-07-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 2396.91,
    "completes": 964,
    "publishedAt": "2026-08-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-ARGENTINA-USD"
  },
  {
    "id": "monthly-seed-2026-07-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 2414.22,
    "completes": 971,
    "publishedAt": "2026-08-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-ARGENTINA-ARS"
  },
  {
    "id": "monthly-seed-2026-07-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 2431.53,
    "completes": 978,
    "publishedAt": "2026-08-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-07-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 2448.84,
    "completes": 985,
    "publishedAt": "2026-08-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-SHANGHAI-CNY"
  },
  {
    "id": "monthly-seed-2026-07-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 2466.15,
    "completes": 992,
    "publishedAt": "2026-08-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-INDIA-USD"
  },
  {
    "id": "monthly-seed-2026-07-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 2483.46,
    "completes": 999,
    "publishedAt": "2026-08-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-07-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 2500.77,
    "completes": 1006,
    "publishedAt": "2026-08-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-UK-GBP"
  },
  {
    "id": "monthly-seed-2026-07-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 2518.08,
    "completes": 1013,
    "publishedAt": "2026-08-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-07.csv",
    "approvedAt": "2026-08-08T14:00:00Z",
    "invoiceNumber": "INV-202607-UK-EUR"
  },
  {
    "id": "monthly-seed-2026-08-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 2535.39,
    "completes": 1020,
    "publishedAt": "2026-09-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-08-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 2552.7,
    "completes": 1027,
    "publishedAt": "2026-09-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-BRASIL-EUR"
  },
  {
    "id": "monthly-seed-2026-08-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 2570.01,
    "completes": 1034,
    "publishedAt": "2026-09-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-US-USD"
  },
  {
    "id": "monthly-seed-2026-08-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 2587.32,
    "completes": 1041,
    "publishedAt": "2026-09-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-08-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 2604.63,
    "completes": 1048,
    "publishedAt": "2026-09-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-LP-USD"
  },
  {
    "id": "monthly-seed-2026-08-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 2621.94,
    "completes": 1055,
    "publishedAt": "2026-09-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-LP-CAD"
  },
  {
    "id": "monthly-seed-2026-08-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 2639.25,
    "completes": 1062,
    "publishedAt": "2026-09-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-08-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 2656.56,
    "completes": 1069,
    "publishedAt": "2026-09-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-SRL-GBP"
  },
  {
    "id": "monthly-seed-2026-08-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": -2673.87,
    "completes": 0,
    "publishedAt": "2026-09-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-ARGENTINA-USD"
  },
  {
    "id": "monthly-seed-2026-08-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 2691.18,
    "completes": 1083,
    "publishedAt": "2026-09-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-08-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 2708.49,
    "completes": 1090,
    "publishedAt": "2026-09-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-SHANGHAI-USD"
  },
  {
    "id": "monthly-seed-2026-08-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 2725.8,
    "completes": 1097,
    "publishedAt": "2026-09-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-SHANGHAI-CNY"
  },
  {
    "id": "monthly-seed-2026-08-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 2743.11,
    "completes": 1104,
    "publishedAt": "2026-09-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-08-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 2760.42,
    "completes": 1111,
    "publishedAt": "2026-09-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-INDIA-INR"
  },
  {
    "id": "monthly-seed-2026-08-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 2777.73,
    "completes": 1118,
    "publishedAt": "2026-09-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z",
    "invoiceNumber": "INV-202608-UK-GBP"
  },
  {
    "id": "monthly-seed-2026-08-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 2795.04,
    "completes": 1125,
    "publishedAt": "2026-09-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-08-01",
      "to": "2026-08-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-08.csv",
    "approvedAt": "2026-09-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-09-brasil-usd",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "USD",
    "total": 2812.35,
    "completes": 1132,
    "publishedAt": "2026-10-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-09.csv",
    "approvedAt": "2026-10-08T14:00:00Z",
    "invoiceNumber": "INV-202609-BRASIL-USD"
  },
  {
    "id": "monthly-seed-2026-09-brasil-eur",
    "billingEntity": "IPSOS BRASIL PESQUISAS DE MERCADO LTDA",
    "currency": "EUR",
    "total": 2829.66,
    "completes": 1139,
    "publishedAt": "2026-10-01T09:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/brasil-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-us-usd",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "USD",
    "total": 2846.97,
    "completes": 1146,
    "publishedAt": "2026-10-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-us-eur",
    "billingEntity": "Ipsos Interactive Services US",
    "currency": "EUR",
    "total": 2864.28,
    "completes": 1153,
    "publishedAt": "2026-10-02T10:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/us-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 2881.59,
    "completes": 1160,
    "publishedAt": "2026-10-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 2898.9,
    "completes": 1167,
    "publishedAt": "2026-10-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-09.csv",
    "approvedAt": "2026-10-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-09-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 2916.21,
    "completes": 1174,
    "publishedAt": "2026-10-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-09.csv",
    "approvedAt": "2026-10-08T14:00:00Z",
    "invoiceNumber": "INV-202609-SRL-EUR"
  },
  {
    "id": "monthly-seed-2026-09-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 2933.52,
    "completes": 1181,
    "publishedAt": "2026-10-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 2950.83,
    "completes": 1188,
    "publishedAt": "2026-10-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 2968.14,
    "completes": 1195,
    "publishedAt": "2026-10-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 2985.45,
    "completes": 1202,
    "publishedAt": "2026-10-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": -3002.76,
    "completes": 0,
    "publishedAt": "2026-10-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-09.csv",
    "approvedAt": "2026-10-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-09-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 3020.07,
    "completes": 1216,
    "publishedAt": "2026-10-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-09.csv",
    "approvedAt": "2026-10-08T14:00:00Z",
    "invoiceNumber": "INV-202609-INDIA-USD"
  },
  {
    "id": "monthly-seed-2026-09-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 3037.38,
    "completes": 1223,
    "publishedAt": "2026-10-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 3054.69,
    "completes": 1230,
    "publishedAt": "2026-10-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-09-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 3072.0,
    "completes": 1237,
    "publishedAt": "2026-10-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-09-01",
      "to": "2026-09-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-09.csv"
  },
  {
    "id": "monthly-seed-2026-10-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 3158.55,
    "completes": 1272,
    "publishedAt": "2026-11-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-10.csv"
  },
  {
    "id": "monthly-seed-2026-10-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 3175.86,
    "completes": 1279,
    "publishedAt": "2026-11-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-10.csv",
    "approvedAt": "2026-11-08T14:00:00Z",
    "invoiceNumber": "INV-202610-LP-CAD"
  },
  {
    "id": "monthly-seed-2026-10-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 3193.17,
    "completes": 1286,
    "publishedAt": "2026-11-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-10.csv",
    "approvedAt": "2026-11-08T14:00:00Z",
    "invoiceNumber": "INV-202610-SRL-EUR"
  },
  {
    "id": "monthly-seed-2026-10-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 3210.48,
    "completes": 1293,
    "publishedAt": "2026-11-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-10.csv"
  },
  {
    "id": "monthly-seed-2026-10-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 3227.79,
    "completes": 1300,
    "publishedAt": "2026-11-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-10.csv"
  },
  {
    "id": "monthly-seed-2026-10-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 3245.1,
    "completes": 1307,
    "publishedAt": "2026-11-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-10.csv"
  },
  {
    "id": "monthly-seed-2026-10-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 3262.41,
    "completes": 1314,
    "publishedAt": "2026-11-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-10.csv"
  },
  {
    "id": "monthly-seed-2026-10-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 3279.72,
    "completes": 1321,
    "publishedAt": "2026-11-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-10.csv",
    "approvedAt": "2026-11-08T14:00:00Z",
    "invoiceNumber": "INV-202610-SHANGHAI-CNY"
  },
  {
    "id": "monthly-seed-2026-10-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 3297.03,
    "completes": 1328,
    "publishedAt": "2026-11-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-10.csv",
    "approvedAt": "2026-11-08T14:00:00Z",
    "invoiceNumber": "INV-202610-INDIA-USD"
  },
  {
    "id": "monthly-seed-2026-10-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 3314.34,
    "completes": 1335,
    "publishedAt": "2026-11-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-10.csv"
  },
  {
    "id": "monthly-seed-2026-10-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": -3331.65,
    "completes": 0,
    "publishedAt": "2026-11-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-10.csv"
  },
  {
    "id": "monthly-seed-2026-10-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 3348.96,
    "completes": 1349,
    "publishedAt": "2026-11-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-10-01",
      "to": "2026-10-31"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-10.csv"
  },
  {
    "id": "monthly-seed-2026-11-lp-usd",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "USD",
    "total": 3435.51,
    "completes": 1384,
    "publishedAt": "2026-12-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-11.csv"
  },
  {
    "id": "monthly-seed-2026-11-lp-cad",
    "billingEntity": "Ipsos Interactive Services LP",
    "currency": "CAD",
    "total": 3452.82,
    "completes": 1391,
    "publishedAt": "2026-12-03T11:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/lp-2026-11.csv",
    "approvedAt": "2026-12-08T14:00:00Z",
    "invoiceNumber": "INV-202611-LP-CAD"
  },
  {
    "id": "monthly-seed-2026-11-srl-eur",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "EUR",
    "total": 3470.13,
    "completes": 1398,
    "publishedAt": "2026-12-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-11.csv",
    "approvedAt": "2026-12-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-11-srl-gbp",
    "billingEntity": "Ipsos Interactive Services SRL",
    "currency": "GBP",
    "total": 3487.44,
    "completes": 1405,
    "publishedAt": "2026-12-04T12:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/srl-2026-11.csv"
  },
  {
    "id": "monthly-seed-2026-11-argentina-usd",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "USD",
    "total": 3504.75,
    "completes": 1412,
    "publishedAt": "2026-12-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-11.csv"
  },
  {
    "id": "monthly-seed-2026-11-argentina-ars",
    "billingEntity": "Ipsos Argentina SA",
    "currency": "ARS",
    "total": 3522.06,
    "completes": 1419,
    "publishedAt": "2026-12-01T13:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/argentina-2026-11.csv"
  },
  {
    "id": "monthly-seed-2026-11-shanghai-usd",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "USD",
    "total": 3539.37,
    "completes": 1426,
    "publishedAt": "2026-12-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-11.csv"
  },
  {
    "id": "monthly-seed-2026-11-shanghai-cny",
    "billingEntity": "Shen Zhen Ipsos Radar Market Consulting Company Limited Shanghai Branch",
    "currency": "CNY",
    "total": 3556.68,
    "completes": 1433,
    "publishedAt": "2026-12-02T14:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/shanghai-2026-11.csv",
    "approvedAt": "2026-12-08T14:00:00Z",
    "invoiceNumber": "INV-202611-SHANGHAI-CNY"
  },
  {
    "id": "monthly-seed-2026-11-india-usd",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "USD",
    "total": 3573.99,
    "completes": 1440,
    "publishedAt": "2026-12-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "history",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-11.csv",
    "approvedAt": "2026-12-08T14:00:00Z"
  },
  {
    "id": "monthly-seed-2026-11-india-inr",
    "billingEntity": "Ipsos Research Pvt.Ltd",
    "currency": "INR",
    "total": 3591.3,
    "completes": 1447,
    "publishedAt": "2026-12-03T15:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/india-2026-11.csv"
  },
  {
    "id": "monthly-seed-2026-11-uk-gbp",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "GBP",
    "total": 3608.61,
    "completes": 1454,
    "publishedAt": "2026-12-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-11.csv"
  },
  {
    "id": "monthly-seed-2026-11-uk-eur",
    "billingEntity": "Ipsos MORI UK Limited",
    "currency": "EUR",
    "total": 3625.92,
    "completes": 1461,
    "publishedAt": "2026-12-04T16:30:00Z",
    "billingPeriod": {
      "from": "2026-11-01",
      "to": "2026-11-30"
    },
    "status": "pending",
    "reportUrl": "/mock-reports/monthly-billing/uk-2026-11.csv"
  }
];

export const monthlyBillingPreview: MonthlyBillingRecord[] = [...monthlyBillingBaseRecords, ...monthlyBillingAdditionalRecords];
