import type { Page } from "@/types/content";

const seo = (en: string, bn: string) => ({
  title: { en, bn },
  description: {
    en: "Islamic Research Organization (IRO), a non-political, non-profit institution for education, research, dawah and humanitarian service.",
    bn: "IRO একটি অরাজনৈতিক, অলাভজনক প্রতিষ্ঠান; শিক্ষা, গবেষণা, দাওয়াহ ও মানবকল্যাণে নিবেদিত।",
  },
});

const aboutSection = {
  id: "about-main",
  visible: true,
  type: "about" as const,
  data: {
    eyebrow: { en: "About IRO", bn: "IRO পরিচিতি" },
    title: {
      en: "A long-term platform for knowledge and society",
      bn: "জ্ঞান ও সমাজ গঠনের দীর্ঘমেয়াদি উদ্যোগ",
    },
    description: {
      en: "Founded in 2016, Islamic Research Organization (IRO) is a non-political, non-profit Islamic institution dedicated to education, research, dawah and humanitarian service. We believe the Quran and authentic Sunnah provide a complete way of life.\n\nThrough Islamic learning, research, education, dawah, publishing and welfare work, we seek positive change for individuals, families and society. IRO is a long-term platform that aims to nurture a generation grounded in knowledge, character, leadership and social responsibility.",
      bn: "২০১৬ সালে প্রতিষ্ঠিত ইসলামিক রিসার্চ অর্গানাইজেশন (IRO) একটি অরাজনৈতিক, অলাভজনক এবং শিক্ষা, গবেষণা, দাওয়াহ ও মানবকল্যাণে নিবেদিত ইসলামী প্রতিষ্ঠান। আমরা বিশ্বাস করি, পবিত্র কুরআন ও সহীহ সুন্নাহ মানবজাতির জন্য আল্লাহ প্রদত্ত পরিপূর্ণ জীবনব্যবস্থা।\n\nবিশুদ্ধ ইসলামী জ্ঞানচর্চা, গবেষণা, শিক্ষা, দাওয়াহ, প্রকাশনা ও মানবকল্যাণমূলক কার্যক্রমের মাধ্যমে ব্যক্তি, পরিবার ও সমাজে ইতিবাচক পরিবর্তন আনাই আমাদের অঙ্গীকার। IRO জ্ঞান, চরিত্র, নেতৃত্ব ও সামাজিক দায়িত্ববোধসম্পন্ন মুসলিম প্রজন্ম গড়ে তোলার একটি দীর্ঘমেয়াদি প্ল্যাটফর্ম।",
    },
    image: "/images/logo-mark.svg",
    imageAlt: {
      en: "IRO mark; organization photograph [TODO]",
      bn: "IRO-এর প্রতীক; প্রতিষ্ঠানের ছবি [TODO]",
    },
    points: [
      {
        id: "vision",
        icon: "vision" as const,
        title: { en: "Our Vision", bn: "আমাদের ভিশন" },
        text: {
          en: "Building an ideal society in the light of pure knowledge. We seek to establish faith, knowledge, morality, justice and human welfare in individual, family and community life.",
          bn: "বিশুদ্ধ জ্ঞানের আলোয় একটি আদর্শ সমাজ নির্মাণ। ব্যক্তি, পরিবার ও সমাজের প্রতিটি স্তরে ঈমান, ইলম, নৈতিকতা, ন্যায়বিচার ও মানবকল্যাণের মূল্যবোধ প্রতিষ্ঠায় আমরা ভূমিকা রাখতে চাই।",
        },
      },
      {
        id: "mission",
        icon: "mission" as const,
        title: { en: "Our Mission", bn: "আমাদের মিশন" },
        text: {
          en: "Through education, research, dawah, publishing, training and humanitarian work, we bring pure Islamic knowledge to people and work for lasting change in individuals and society.",
          bn: "শিক্ষা, গবেষণা, দাওয়াহ, প্রকাশনা, প্রশিক্ষণ ও মানবকল্যাণমূলক কার্যক্রমের মাধ্যমে মানুষের কাছে বিশুদ্ধ ইসলামী জ্ঞান পৌঁছে দেওয়া এবং ব্যক্তি ও সমাজে টেকসই পরিবর্তন আনাই আমাদের মিশন।",
        },
      },
    ],
    cta: {
      label: { en: "Learn more about us", bn: "আমাদের সম্পর্কে আরও জানুন" },
      href: "/about",
    },
  },
};

const statsSection = {
  id: "stats-main",
  visible: true,
  type: "stats" as const,
  data: {
    items: [
      {
        id: "s1",
        value: 300,
        suffix: "+",
        label: {
          en: "Library books [VERIFY current count]",
          bn: "লাইব্রেরির বই [বর্তমান সংখ্যা যাচাই করুন]",
        },
      },
      {
        id: "s2",
        value: 350,
        suffix: "+",
        label: {
          en: "Families reached with winter clothing [VERIFY count]",
          bn: "শীতবস্ত্র পেয়েছে এমন পরিবার [সংখ্যা যাচাই করুন]",
        },
      },
      {
        id: "s3",
        value: 300,
        suffix: "+",
        label: {
          en: "Students in knowledge competitions [VERIFY count]",
          bn: "জ্ঞানভিত্তিক প্রতিযোগিতায় অংশগ্রহণকারী শিক্ষার্থী [সংখ্যা যাচাই করুন]",
        },
      },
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
          backgroundImage: "/images/logo-mark.svg",
          bottomDecoration: "/images/shape1_hero_section_bottom_part.webp",
          slides: [
            {
              id: "slide-1",
              image: "/images/logo-mark.svg",
              imageAlt: {
                en: "IRO mark; hero photograph [TODO]",
                bn: "IRO-এর প্রতীক; হিরো ছবির জন্য [TODO]",
              },
              title: {
                en: "A commitment to a knowledge-based society",
                bn: "জ্ঞানভিত্তিক সমাজ গঠনের অঙ্গীকার",
              },
              subtitle: {
                en: "Education, research, dawah and humanitarian service in the light of the Quran and authentic Sunnah.",
                bn: "পবিত্র কুরআন ও সহীহ সুন্নাহর আলোকে শিক্ষা, গবেষণা, দাওয়াহ ও মানবকল্যাণ।",
              },
              cta: {
                label: { en: "Our programs", bn: "আমাদের কার্যক্রম" },
                href: "/programs",
              },
            },
            {
              id: "slide-2",
              image: "/images/logo-mark.svg",
              imageAlt: {
                en: "IRO mark; hero photograph [TODO]",
                bn: "IRO-এর প্রতীক; হিরো ছবির জন্য [TODO]",
              },
              title: {
                en: "Learning through the open library and Quran education",
                bn: "ওপেন লাইব্রেরি ও কুরআন শিক্ষার মাধ্যমে জ্ঞানচর্চা",
              },
              subtitle: {
                en: "The library holds about 300 books and has about 100 regular readers [VERIFY figures]. Quran and Fard 'Ayn classes have run during Ramadan.",
                bn: "লাইব্রেরিতে প্রায় ৩০০টি বই এবং প্রায় ১০০ জন নিয়মিত পাঠক রয়েছেন [সংখ্যা যাচাই করুন]। রমাদানে কুরআন ও ফরযে 'আইন শিক্ষা কার্যক্রম হয়েছে।",
              },
              cta: {
                label: { en: "Learn about IRO", bn: "IRO সম্পর্কে জানুন" },
                href: "/about",
              },
            },
            {
              id: "slide-3",
              image: "/images/logo-mark.svg",
              imageAlt: {
                en: "IRO mark; hero photograph [TODO]",
                bn: "IRO-এর প্রতীক; হিরো ছবির জন্য [TODO]",
              },
              title: {
                en: "Knowledge in service of the community",
                bn: "সমাজের কল্যাণে জ্ঞান ও কর্ম",
              },
              subtitle: {
                en: "IRO reports annual winter clothing distribution and tree planting; reported figures need confirmation [VERIFY].",
                bn: "IRO-র তথ্যে প্রতি বছর শীতবস্ত্র বিতরণ ও বৃক্ষরোপণ কার্যক্রমের কথা রয়েছে; উল্লেখিত সংখ্যা যাচাইসাপেক্ষ [VERIFY]।",
              },
              cta: {
                label: { en: "Get involved", bn: "যুক্ত হোন" },
                href: "/contact",
              },
            },
          ],
        },
      },
      {
        id: "home-section-starter",
        visible: true,
        type: "sectionStarter",
        data: {
          icon: "/images/section_start_shape.webp",
          eyebrow: { en: "Welcome to IRO", bn: "IRO-তে স্বাগতম" },
          title: {
            en: "Pure knowledge is the foundation of lasting change.",
            bn: "বিশুদ্ধ জ্ঞানই টেকসই পরিবর্তনের ভিত্তি।",
          },
        },
      },
      {
        ...aboutSection,
        data: { ...aboutSection.data, showHeading: false },
      },
      {
        id: "home-prayer",
        visible: true,
        type: "prayerTimes",
        data: {
          eyebrow: { en: "Prayer times", bn: "নামাজের সময়" },
          title: { en: "Daily prayer schedule", bn: "দৈনিক নামাজের সময়সূচি" },
          intro: {
            en: "Prayer times are not provided in the prospectus.",
            bn: "প্রসপেক্টাসে নামাজের সময়সূচি দেওয়া নেই।",
          },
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
            en: "Current and planned work includes Quran education, an open library, knowledge competitions, dawah training, research and publication, and social welfare.",
            bn: "চলমান ও পরিকল্পিত কাজের মধ্যে রয়েছে কুরআন শিক্ষা, ওপেন লাইব্রেরি, জ্ঞানভিত্তিক প্রতিযোগিতা, দাওয়াহ প্রশিক্ষণ, গবেষণা ও প্রকাশনা এবং সমাজকল্যাণ।",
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
          intro: {
            en: "No published articles or news items are included in the prospectus.",
            bn: "প্রসপেক্টাসে প্রকাশিত কোনো প্রবন্ধ বা সংবাদের তথ্য নেই।",
          },
          collection: "blog",
          limit: 3,
          viewAll: {
            label: { en: "View all articles", bn: "সব প্রবন্ধ দেখুন" },
            href: "/blog",
          },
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
          intro: {
            en: "Names, roles and biographies have not been provided.",
            bn: "নাম, পদবি ও জীবনীসংক্রান্ত তথ্য এখনো দেওয়া হয়নি।",
          },
          collection: "scholars",
          limit: 4,
          viewAll: {
            label: { en: "Meet everyone", bn: "সবাইকে দেখুন" },
            href: "/scholars",
          },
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
          title: {
            en: "We would love to hear from you",
            bn: "আপনার কথা শুনতে আমরা আগ্রহী",
          },
          intro: {
            en: "[TODO: official phone number, email and full postal address are not provided.]",
            bn: "[TODO: অফিসিয়াল ফোন নম্বর, ইমেইল ও পূর্ণ ডাক-ঠিকানা দেওয়া হয়নি।]",
          },
        },
      },
    ],
  },
  {
    id: "page-blog",
    slug: "blog",
    title: { en: "Blog", bn: "ব্লগ" },
    seo: seo("Blog", "ব্লগ"),
    sections: [],
  },
  {
    id: "page-news",
    slug: "news",
    title: { en: "News", bn: "সংবাদ" },
    seo: seo("News", "সংবাদ"),
    sections: [],
  },
  {
    id: "page-events",
    slug: "events",
    title: { en: "Events", bn: "আয়োজন" },
    seo: seo("Events", "আয়োজন"),
    sections: [],
  },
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
