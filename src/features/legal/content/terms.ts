import { SUPPORT_EMAIL } from "../constants";
import type { LegalDocumentContent } from "../types";

export const TERMS_OF_USE: LegalDocumentContent = {
  title: "Terms of Use",
  description: "The terms that apply when you use Stock Harvesting, its website and web app.",
  intro: [
    "These Terms of Use (\"Terms\") govern your use of stockharvesting.com, its web app and related services (together, the \"Service\"), operated by Stock Harvesting (\"we\", \"us\"). By using the Service or creating an account, you agree to these Terms. If you do not agree, do not use the Service.",
  ],
  sections: [
    {
      heading: "1. What the Service is",
      paragraphs: [
        "Stock Harvesting is a stock research and chart-review tool. It shows market data, charts, screening results and historical backtests so that you can do your own research. It is not a broker, does not execute trades, does not hold your money or securities, and does not provide investment advice. Please read our Disclaimer, which forms part of these Terms.",
      ],
    },
    {
      heading: "2. Eligibility and your account",
      items: [
        "You must be at least 18 years old and able to enter into a binding contract to create an account.",
        "Give accurate information when you register, and keep your password confidential. You are responsible for activity under your account.",
        "Tell us promptly at " + SUPPORT_EMAIL + " if you suspect unauthorised use of your account.",
      ],
    },
    {
      heading: "3. Acceptable use",
      paragraphs: ["You agree not to:"],
      items: [
        "Scrape, crawl, download in bulk or otherwise extract data from the Service by automated means, except as allowed by our robots.txt for search engines.",
        "Resell, redistribute, republish or commercially exploit market data, screening results or backtests obtained from the Service.",
        "Attempt to reverse engineer, copy or reproduce our screening methodology, or to access parts of the Service you are not authorised to use.",
        "Interfere with the security or operation of the Service, overload it, or bypass any access or rate limit.",
        "Use the Service for anything unlawful, including market manipulation or misleading others about securities.",
      ],
    },
    {
      heading: "4. Market data",
      paragraphs: [
        "Market data is supplied by third-party providers. It may be delayed, incomplete or contain errors, and it may be unavailable at times. We do not guarantee its accuracy, completeness or timeliness, and you should verify any information with an official source before relying on it.",
      ],
    },
    {
      heading: "5. Intellectual property",
      paragraphs: [
        "The Service, including its software, design, text, graphics, logos and screening methodology, belongs to us or our licensors and is protected by law. We give you a personal, non-exclusive, non-transferable right to use the Service for your own research under these Terms. Content you create, such as watchlists and chart drawings, remains yours.",
      ],
    },
    {
      heading: "6. Free features and changes",
      paragraphs: [
        "Some features are available without an account and some require a free account. We may add, change or remove features, or change which features need an account, at any time. We will try to give notice of significant changes.",
      ],
    },
    {
      heading: "7. Third-party links and advertising",
      paragraphs: [
        "The Service may show advertisements and link to third-party websites. We are not responsible for their content, products or practices.",
      ],
    },
    {
      heading: "8. Suspension and termination",
      paragraphs: [
        "You may stop using the Service and ask us to delete your account at any time. We may suspend or close an account that breaks these Terms or puts the Service or other users at risk.",
      ],
    },
    {
      heading: "9. No warranties",
      paragraphs: [
        "The Service is provided \"as is\" and \"as available\", without warranties of any kind, express or implied, including fitness for a particular purpose, accuracy, or uninterrupted availability.",
      ],
    },
    {
      heading: "10. Limitation of liability",
      paragraphs: [
        "To the fullest extent permitted by law, we are not liable for any trading or investment losses, lost profits, or indirect, incidental or consequential damages arising from your use of, or inability to use, the Service or any information in it. Any investment decision you make is your own responsibility.",
      ],
    },
    {
      heading: "11. Indemnity",
      paragraphs: [
        "You agree to indemnify us against claims, losses and expenses arising from your misuse of the Service or your breach of these Terms.",
      ],
    },
    {
      heading: "12. Changes to these Terms",
      paragraphs: [
        "We may update these Terms. The \"Last updated\" date shows the latest version. If you keep using the Service after a change, you accept the updated Terms.",
      ],
    },
    {
      heading: "13. Governing law",
      paragraphs: [
        "These Terms are governed by the laws of India, and the courts of India have jurisdiction over any dispute arising from them.",
      ],
    },
    {
      heading: "14. Contact",
      paragraphs: [`Questions about these Terms can be sent to ${SUPPORT_EMAIL}.`],
    },
  ],
};
