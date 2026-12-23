// Data contract shared by the frontend now and the Express backend later.
// Every editable text is bilingual.

export type Locale = "en" | "bn";

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface NavLink {
  label: LocalizedText;
  href: string;
}

export interface NavItem {
  id: string;
  label: LocalizedText;
  href: string;
  children?: NavItem[];
}

export type SocialPlatform =
  | "facebook"
  | "x"
  | "linkedin"
  | "instagram"
  | "youtube";

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
}

export interface PrayerTime {
  id: string;
  name: LocalizedText;
  begins: string; // "05:10 AM"
  iqamah: string;
}

// ---------- Site settings ----------
export interface SiteSettings {
  orgName: LocalizedText;
  orgShortName: string;
  tagline: LocalizedText;
  logo: string;
  contact: {
    phone: string;
    email: string;
    address: LocalizedText;
    shortAddress: LocalizedText;
  };
  social: SocialLink[];
  nav: NavItem[];
  prayerTimes: { visible: boolean; items: PrayerTime[] };
  footer: {
    about: LocalizedText;
    quickLinks: NavLink[];
    copyright: LocalizedText;
  };
  footerCta: {
    visible: boolean;
    eyebrow: LocalizedText;
    title: LocalizedText;
    buttonLabel: LocalizedText;
    href: string;
  };
  seo: {
    siteTitle: LocalizedText;
    description: LocalizedText;
    ogImage: string;
  };
}

// ---------- Collections ----------
export type PostType = "blog" | "news";

export interface Post {
  id: string;
  slug: string;
  type: PostType;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText; // paragraphs separated by a blank line
  category: LocalizedText;
  coverImage: string;
  author: string;
  publishedAt: string; // ISO date
  isPublished: boolean;
}

export interface EventItem {
  id: string;
  slug: string;
  status: EventStatus;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  gallery: EventGalleryImage[];
  startsAt?: string; // ISO date-time; omit until a date is confirmed
  time?: LocalizedText;
  schedule?: LocalizedText;
  location?: LocalizedText;
  isPublished: boolean;
}

export type EventStatus = "ongoing" | "closed" | "upcoming";

export interface EventGalleryImage {
  image: string;
  alt: LocalizedText;
}

export interface Person {
  id: string;
  name: string;
  role: LocalizedText;
  photo: string;
  email?: string;
  social: SocialLink[];
}

export interface Program {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  description: LocalizedText;
  status: "ongoing" | "planned";
  image: string;
  imageAlt: LocalizedText;
}

// ---------- Pages and sections ----------
export interface CtaLink {
  label: LocalizedText;
  href: string;
}

export interface HeroData {
  backgroundImage: string;
  bottomDecoration: string;
  slides: {
    id: string;
    image: string;
    imageAlt: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    cta: CtaLink;
  }[];
}

export interface SectionStarterData {
  eyebrow: LocalizedText;
  title: LocalizedText;
  icon: string;
}

export interface AboutData {
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText; // paragraphs separated by a blank line
  showHeading?: boolean;
  image: string;
  imageAlt: LocalizedText;
  videoUrl?: string; // YouTube embed URL
  points: {
    id: string;
    icon: "vision" | "mission" | "values";
    title: LocalizedText;
    text: LocalizedText;
  }[];
  cta?: CtaLink;
}

export type StatIcon =
  | "bookOpen"
  | "readers"
  | "learners"
  | "centers"
  | "families"
  | "competition"
  | "trees"
  | "institutions";

export interface StatsData {
  layout?: "strip" | "achievement-grid" | "icon-grid";
  items: {
    id: string;
    value: number;
    prefix?: string;
    suffix?: string;
    label: LocalizedText;
    description?: LocalizedText;
    icon?: StatIcon;
    image?: string;
    imageAlt?: LocalizedText;
  }[];
}

export interface CardGridData {
  eyebrow: LocalizedText;
  title: LocalizedText;
  intro?: LocalizedText;
  columns: 3 | 4;
  source: "programs";
  limit: number;
  background: "light" | "ivory";
}

export interface ProgramsSectionData {
  intro: LocalizedText;
  columns: 2 | 3 | 4;
  limit: number;
  background: "light" | "ivory";
}

export interface PrayerTimesData {
  eyebrow: LocalizedText;
  title: LocalizedText;
  intro?: LocalizedText;
}

export type FeedCollection =
  | "blog"
  | "news"
  | "events"
  | "scholars"
  | "programs";

export interface CollectionFeedData {
  eyebrow: LocalizedText;
  title: LocalizedText;
  intro?: LocalizedText;
  collection: FeedCollection;
  limit: number;
  viewAll?: CtaLink;
  background: "light" | "ivory";
}

export interface EventsSectionData {
  eyebrow: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  limit: number;
  viewAll: CtaLink;
  background: "light" | "ivory";
}

export interface RichTextData {
  title?: LocalizedText;
  body: LocalizedText;
}

export interface OrganizationProfileData {
  extendedIntroduction: {
    title: LocalizedText;
    body: LocalizedText;
  };
  longTermCommitments: {
    title: LocalizedText;
    items: { id: string; text: LocalizedText }[];
  };
  corePrinciples: {
    title: LocalizedText;
    intro: LocalizedText;
    items: { id: string; title: LocalizedText; text: LocalizedText }[];
  };
  programs: {
    title: LocalizedText;
    intro: LocalizedText;
    items: {
      id: string;
      title: LocalizedText;
      text: LocalizedText;
      status: "ongoing" | "planned";
    }[];
  };
  achievements: {
    title: LocalizedText;
    intro: LocalizedText;
    items: {
      id: string;
      value: number;
      suffix?: string;
      label: LocalizedText;
    }[];
  };
  socialActivities: {
    title: LocalizedText;
    intro: LocalizedText;
    items: { id: string; title: LocalizedText; text: LocalizedText }[];
  };
}

export interface ContactData {
  eyebrow: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
}

interface BaseSection {
  id: string;
  visible: boolean;
}

export type Section =
  | (BaseSection & { type: "hero"; data: HeroData })
  | (BaseSection & { type: "sectionStarter"; data: SectionStarterData })
  | (BaseSection & { type: "about"; data: AboutData })
  | (BaseSection & { type: "stats"; data: StatsData })
  | (BaseSection & { type: "cardGrid"; data: CardGridData })
  | (BaseSection & { type: "programs"; data: ProgramsSectionData })
  | (BaseSection & { type: "prayerTimes"; data: PrayerTimesData })
  | (BaseSection & { type: "events"; data: EventsSectionData })
  | (BaseSection & { type: "collectionFeed"; data: CollectionFeedData })
  | (BaseSection & { type: "richText"; data: RichTextData })
  | (BaseSection & {
      type: "organizationProfile";
      data: OrganizationProfileData;
    })
  | (BaseSection & { type: "contact"; data: ContactData });

export type SectionType = Section["type"];

export interface PageSeo {
  title: LocalizedText;
  description: LocalizedText;
  image?: string;
}

export interface Page {
  id: string;
  slug: string; // "home", "about", "contact", "blog", ...
  title: LocalizedText;
  seo: PageSeo;
  sections: Section[];
}
