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
      "For Express Entry and non-Express Entry PR applicants stuck around CV, additional verification, or enhanced security.",
    summary:
      "A community dataset for hard-to-see verification delays, built from self-reported timelines and shown only as aggregate insight.",
    differentiators: [
      "Self-reported timelines from people in the same delayed verification situation",
      "Aggregate community insight instead of public case browsing",
      "Not official processing-time tables or a general immigration news app",
      "Moderation and audit trails to keep the dataset credible"
    ],
    publicPromises: [
      "No public aliases or row-level timelines",
      "Minimum-count thresholds before filtered stats appear",
      "No UCI, application number, passport details, DOB, address, or documents"
    ]
  };
}
