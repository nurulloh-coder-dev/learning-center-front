import type { FaqItem } from '@/types/landing'

/** Sahifaning `<title>`, description va menyu/breadcrumb'dagi qisqa nomi. */
export interface PageMeta {
  title: string
  description: string
  label: string
}

export interface ProblemBenefit {
  title: string
  text: string
}

export interface ProblemSection {
  heading: string
  paragraphs: string[]
}

/** Muammo sahifasi: H1 — muammo, keyin yechim. Faqat ilovada bor imkoniyat yoziladi. */
export interface ProblemPageContent {
  badge: string
  h1: string
  intro: string
  /** Namuna ekranning matnli tavsifi — rasm `alt` i o'rnida. */
  mockupAlt: string
  benefitsHeading: string
  benefits: [ProblemBenefit, ProblemBenefit, ProblemBenefit]
  sections: ProblemSection[]
  faqs: FaqItem[]
  /** Boshqa sahifalardagi havola kartasi uchun. */
  cardTitle: string
  cardText: string
}

export interface FaqTopic {
  id: string
  label: string
  faqs: FaqItem[]
}

/** Sahifalarda takrorlanadigan qisqa matnlar. */
export interface PageUiTranslations {
  home: string
  breadcrumbLabel: string
  seeAll: string
  freeDemo: string
  solutions: string
  solutionsHeading: string
  solutionsSubheading: string
  relatedHeading: string
  allFeatures: string
  faqHeading: string
  benefitsBadge: string
  featuresBadge: string
  featuresHeading: string
  featuresSubheading: string
  pricingPreviewHeading: string
  pricingPreviewSubheading: string
  allPlans: string
  faqPreviewHeading: string
  allQuestions: string
  teamPreviewHeading: string
  teamPreviewSubheading: string
  meetTeam: string
  faqPageBadge: string
  faqPageHeading: string
  faqPageSubheading: string
  faqTopicsLabel: string
  faqStillHaveQuestion: string
  askQuestion: string
  pricingPageBadge: string
  pricingPageHeading: string
  pricingPageSubheading: string
  teamPageHeading: string
  contactPageBadge: string
  contactPageHeading: string
  contactPageSubheading: string
  notFoundTitle: string
  notFoundText: string
  backHome: string
}
