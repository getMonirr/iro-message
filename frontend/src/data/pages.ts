import type { Page } from "@/types/content";

const seo = (en: string, bn: string) => ({
  title: { en, bn },
  description: {
    en: "Islamic Research Organization (IRO)",
    bn: "ইসলামিক রিসার্চ অর্গানাইজেশন (IRO)",
  },
});

const aboutSection = {
  id: "about-main",
  visible: true,
  type: "about" as const,
  data: {
    eyebrow: { en: "Welcome to IRO", bn: "IRO-তে স্বাগতম" },
    title: { en: "A center for authentic Islamic knowledge", bn: "খাঁটি ইসলামী জ্ঞানের একটি কেন্দ্র" },
    description: {
      en: "Placeholder: write the organization introduction here from the prospectus.\n\nWe spread authentic Islamic knowledge and carry out social activities for the benefit of people.",
      bn: "প্লেসহোল্ডার: প্রসপেক্টাস থেকে প্রতিষ্ঠানের পরিচিতি এখানে লিখুন।\n\nআমরা খাঁটি ইসলামী জ্ঞান ছড়িয়ে দিই এবং মানুষের কল্যাণে সামাজিক কার্যক্রম পরিচালনা করি।",
    },
    image: "/images/placeholder-landscape.svg",
    imageAlt: { en: "IRO activities", bn: "IRO-র কার্যক্রম" },
    points: [
      {
        id: "vision",
        icon: "vision" as const,
        title: { en: "Our Vision", bn: "আমাদের ভিশন" },
        text: { en: "Placeholder vision statement.", bn: "প্লেসহোল্ডার ভিশন বিবরণ।" },
      },
      {
        id: "mission",
        icon: "mission" as const,
        title: { en: "Our Mission", bn: "আমাদের মিশন" },
        text: { en: "Placeholder mission statement.", bn: "প্লেসহোল্ডার মিশন বিবরণ।" },
      },
    ],
    cta: { label: { en: "Learn more about us", bn: "আমাদের সম্পর্কে আরও জানুন" }, href: "/about" },
  },
};

const statsSection = {
  id: "stats-main",
  visible: true,
  type: "stats" as const,
  data: {
    items: [
      { id: "s1", value: 0, suffix: "+", label: { en: "Placeholder statistic", bn: "প্লেসহোল্ডার পরিসংখ্যান" } },
      { id: "s2", value: 0, suffix: "+", label: { en: "Placeholder statistic", bn: "প্লেসহোল্ডার পরিসংখ্যান" } },
      { id: "s3", value: 0, suffix: "+", label: { en: "Placeholder statistic", bn: "প্লেসহোল্ডার পরিসংখ্যান" } },
    ],
  },
};

export const pages: Page[] = [
  {
    id: "page-home",
    slug: "home",
    title: { en: "Home", bn: "হোম" },
    seo: seo("Home", "হোম"),
    sections: [
      {
        id: "home-hero",
        visible: true,
        type: "hero",
        data: {
          slides: [
            {
              id: "slide-1",
              image: "/images/placeholder-portrait.svg",
              imageAlt: { en: "Placeholder photo", bn: "প্লেসহোল্ডার ছবি" },
              title: {
                en: "Spreading authentic Islamic knowledge to mankind",
                bn: "মানবজাতির কাছে খাঁটি ইসলামী জ্ঞান পৌঁছে দেওয়া",
              },
              subtitle: {
                en: "IRO is a center for research, education and community service.",
                bn: "IRO গবেষণা, শিক্ষা ও সমাজসেবার একটি কেন্দ্র।",
              },
              cta: { label: { en: "Explore our programs", bn: "আমাদের কার্যক্রম দেখুন" }, href: "/programs" },
            },
            {
              id: "slide-2",
              image: "/images/placeholder-portrait.svg",
              imageAlt: { en: "Placeholder photo", bn: "প্লেসহোল্ডার ছবি" },
              title: { en: "Learn, reflect and grow together", bn: "একসাথে শিখি, ভাবি ও এগিয়ে যাই" },
              subtitle: {
                en: "Join our classes, study circles and public lectures.",
                bn: "আমাদের ক্লাস, স্টাডি সার্কেল ও প্রকাশ্য আলোচনায় যোগ দিন।",
              },
              cta: { label: { en: "See upcoming events", bn: "আসন্ন আয়োজন দেখুন" }, href: "/events" },
            },
            {
              id: "slide-3",
              image: "/images/placeholder-portrait.svg",
              imageAlt: { en: "Placeholder photo", bn: "প্লেসহোল্ডার ছবি" },
              title: { en: "Serving people through social activities", bn: "সামাজিক কার্যক্রমের মাধ্যমে মানুষের সেবা" },
              subtitle: {
                en: "Read about our recent work in the community.",
                bn: "সমাজে আমাদের সাম্প্রতিক কাজ সম্পর্কে পড়ুন।",
              },
              cta: { label: { en: "Read our news", bn: "আমাদের সংবাদ পড়ুন" }, href: "/news" },
            },
          ],
        },
      },
      aboutSection,
      {
        id: "home-prayer",
        visible: true,
        type: "prayerTimes",
        data: {
          eyebrow: { en: "Prayer times", bn: "নামাজের সময়" },
          title: { en: "Daily prayer schedule", bn: "দৈনিক নামাজের সময়সূচি" },
          intro: { en: "Placeholder times. Update them in the admin.", bn: "প্লেসহোল্ডার সময়। অ্যাডমিন থেকে হালনাগাদ করুন।" },
        },
      },
      {
        id: "home-programs",
        visible: true,
        type: "cardGrid",
        data: {
          eyebrow: { en: "What we do", bn: "আমরা যা করি" },
          title: { en: "Our programs", bn: "আমাদের কার্যক্রম" },
          intro: {
            en: "Placeholder: a short introduction to the programs.",
            bn: "প্লেসহোল্ডার: কার্যক্রমের সংক্ষিপ্ত পরিচিতি।",
          },
          columns: 4,
          source: "programs",
          limit: 4,
          background: "ivory",
        },
      },
      { ...statsSection, id: "home-stats" },
      {
        id: "home-articles",
        visible: true,
        type: "collectionFeed",
        data: {
          eyebrow: { en: "Latest from IRO", bn: "IRO-র সর্বশেষ" },
          title: { en: "Recent articles", bn: "সাম্প্রতিক প্রবন্ধ" },
          collection: "blog",
          limit: 3,
          viewAll: { label: { en: "View all articles", bn: "সব প্রবন্ধ দেখুন" }, href: "/blog" },
          background: "light",
        },
      },
    ],
  },
  {
    id: "page-about",
    slug: "about",
    title: { en: "About Us", bn: "আমাদের সম্পর্কে" },
    seo: seo("About Us", "আমাদের সম্পর্কে"),
    sections: [
      { ...aboutSection, id: "about-main" },
      { ...statsSection, id: "about-stats" },
      {
        id: "about-scholars",
        visible: true,
        type: "collectionFeed",
        data: {
          eyebrow: { en: "Our people", bn: "আমাদের মানুষ" },
          title: { en: "Scholars and team", bn: "আলেম ও দল" },
          collection: "scholars",
          limit: 4,
          viewAll: { label: { en: "Meet everyone", bn: "সবাইকে দেখুন" }, href: "/scholars" },
          background: "ivory",
        },
      },
    ],
  },
  {
    id: "page-contact",
    slug: "contact",
    title: { en: "Contact", bn: "যোগাযোগ" },
    seo: seo("Contact", "যোগাযোগ"),
    sections: [
      {
        id: "contact-main",
        visible: true,
        type: "contact",
        data: {
          eyebrow: { en: "Get in touch", bn: "যোগাযোগ করুন" },
          title: { en: "We would love to hear from you", bn: "আপনার কথা শুনতে আমরা আগ্রহী" },
          intro: {
            en: "Send us a message and we will reply as soon as we can.",
            bn: "আমাদের বার্তা পাঠান, আমরা যত দ্রুত সম্ভব উত্তর দেব।",
          },
        },
      },
    ],
  },
  { id: "page-blog", slug: "blog", title: { en: "Blog", bn: "ব্লগ" }, seo: seo("Blog", "ব্লগ"), sections: [] },
  { id: "page-news", slug: "news", title: { en: "News", bn: "সংবাদ" }, seo: seo("News", "সংবাদ"), sections: [] },
  { id: "page-events", slug: "events", title: { en: "Events", bn: "আয়োজন" }, seo: seo("Events", "আয়োজন"), sections: [] },
  {
    id: "page-scholars",
    slug: "scholars",
    title: { en: "Scholars", bn: "আলেম ও গবেষক" },
    seo: seo("Scholars", "আলেম ও গবেষক"),
    sections: [],
  },
  {
    id: "page-programs",
    slug: "programs",
    title: { en: "Programs", bn: "কার্যক্রম" },
    seo: seo("Programs", "কার্যক্রম"),
    sections: [],
  },
];
