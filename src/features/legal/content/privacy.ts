import { SUPPORT_EMAIL } from "../constants";
import type { LegalDocumentContent } from "../types";

export const PRIVACY_POLICY: LegalDocumentContent = {
  title: "Privacy Policy",
  description:
    "How Stock Harvesting collects, uses, stores and protects your personal data, and the choices you have.",
  intro: [
    "This Privacy Policy explains what personal data Stock Harvesting (\"Stock Harvesting\", \"we\", \"us\") collects when you use stockharvesting.com and its web app, why we collect it, who we share it with, and the rights you have over it.",
    "We collect only what we need to run the service. We do not sell your personal data.",
  ],
  sections: [
    {
      heading: "1. Data you give us",
      items: [
        "Account details: your name, email address and a password, which we store only as a secure hash. If you sign in with Google, we receive your name, email address and profile picture from Google.",
        "Email verification: a one-time code sent to your email address when you register or reset your password.",
        "Your workspace: watchlists, chart drawings and saved chart layouts, price alerts, and dashboard or widget preferences you create in the app.",
        "Messages you send us, for example by email to support.",
      ],
    },
    {
      heading: "2. Data collected automatically",
      items: [
        "Sign-in session cookies that keep you logged in. They are set only for our own domain and are not used for advertising.",
        "Technical data in our server logs, such as IP address, browser type, device and the pages or features requested, used for security, debugging and abuse prevention.",
        "If you turn on browser notifications for price alerts, your browser's push subscription details and browser user-agent, so we can deliver the alert to that device.",
        "Preferences stored in your own browser (local storage), such as theme and chart settings. These stay on your device.",
      ],
    },
    {
      heading: "3. How we use your data",
      items: [
        "To create and secure your account and keep you signed in.",
        "To provide the service: show charts, save your watchlists and drawings, and send the price alerts you set.",
        "To protect the service against bots, fraud and misuse.",
        "To understand how the product is used and improve it, using aggregated analytics.",
        "To show advertising on public and free pages.",
        "To reply to you and to send essential service messages, such as verification codes. We do not send marketing email without your consent.",
      ],
    },
    {
      heading: "4. Third-party services we use",
      paragraphs: [
        "We rely on a small number of service providers, who process data on our behalf or under their own privacy policies:",
      ],
      items: [
        "Google Sign-In, if you choose to log in with Google.",
        "Cloudflare Turnstile, to check that sign-up and login requests come from a person and not a bot.",
        "Google Analytics, to measure aggregated usage of the site.",
        "Google AdSense, to show ads. Google and its partners may use cookies to show ads based on your visits to this and other websites. You can manage personalised advertising at https://adssettings.google.com.",
        "Google Gemini, when you use an AI chart review feature: the chart information needed to produce the review is sent to Google to generate it.",
        "Our hosting, database and email-delivery providers, who store and process data only to run the service.",
        "A licensed market-data provider supplies stock prices. We do not share your personal data with it.",
      ],
    },
    {
      heading: "5. Cookies",
      paragraphs: [
        "We use essential cookies for sign-in and security, and third-party cookies for analytics (Google Analytics) and advertising (Google AdSense). You can block or delete cookies in your browser settings; essential cookies are needed to stay signed in.",
      ],
    },
    {
      heading: "6. Sharing and disclosure",
      paragraphs: [
        "We do not sell or rent your personal data. We share it only with the service providers listed above, when the law requires us to, or to protect the rights, safety and security of our users and the service.",
      ],
    },
    {
      heading: "7. Storage, security and retention",
      paragraphs: [
        "Your data is stored with our cloud hosting providers and protected with industry-standard measures, including encrypted connections (HTTPS), hashed passwords and restricted access.",
        "We keep your account data for as long as your account is active. When you ask us to delete your account, we delete or anonymise your personal data, except where we must keep some of it to meet a legal obligation or resolve a dispute.",
      ],
    },
    {
      heading: "8. Your rights",
      paragraphs: [
        `Under applicable Indian law, including the Digital Personal Data Protection Act, 2023, you can ask to access, correct or erase your personal data, withdraw consent you have given, and raise a grievance about how we handle it. Write to ${SUPPORT_EMAIL} and we will respond within a reasonable time.`,
      ],
    },
    {
      heading: "9. Children",
      paragraphs: [
        "Stock Harvesting is meant for adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has given us personal data, contact us and we will delete it.",
      ],
    },
    {
      heading: "10. Changes to this policy",
      paragraphs: [
        "We may update this policy as the product changes. We will change the \"Last updated\" date at the top, and for significant changes we will tell signed-in users in the app or by email.",
      ],
    },
    {
      heading: "11. Contact and grievances",
      paragraphs: [
        `For any question, request or complaint about your personal data, email ${SUPPORT_EMAIL}.`,
      ],
    },
  ],
};
