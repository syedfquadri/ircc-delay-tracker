export type MarketPositioning = {
  headline: string;
  primaryAudience: string;
  summary: string;
  differentiators: string[];
  publicPromises: string[];
};

export function getMarketPositioning(): MarketPositioning {
  return {
    headline: "Delayed PR verification tracker",
    primaryAudience:
      "For Express Entry, PNP, and non-Express Entry PR applicants stuck around CV, additional verification, or enhanced security.",
    summary:
      "A free, open-source community dataset for hard-to-see verification delays, built from self-reported timelines and privacy-first moderation.",
    differentiators: [
      "Self-reported timelines from people in the same delayed verification situation",
      "Aggregate public insight with login-gated member timeline detail",
      "Not official processing-time tables or a general immigration news app",
      "Security-conscious moderation and audit trails to keep the dataset credible"
    ],
    publicPromises: [
      "Public pages stay aggregate-only; member timelines are login-gated",
      "Minimum-count thresholds before filtered stats appear",
      "No UCI, application number, passport details, DOB, address, or documents"
    ]
  };
}
