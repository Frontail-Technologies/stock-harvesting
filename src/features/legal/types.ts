export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export type LegalDocumentContent = {
  title: string;
  description: string;
  intro: string[];
  sections: LegalSection[];
};
