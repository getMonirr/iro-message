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
    eyebrow: { en: "About IRO", bn: "IRO পরিচিতি" },
    title: {
      en: "A long-term platform for knowledge and society",
      bn: "জ্ঞান ও সমাজ গঠনের দীর্ঘমেয়াদি উদ্যোগ",
    },
    description: {
      en: "Islamic Research Organization (IRO) is a non-political, non-profit Islamic institution dedicated to education, research, dawah and humanitarian service. We believe the Quran and authentic Sunnah provide a complete way of life.\n\nThrough Islamic learning, research, education, dawah, publishing and welfare work, we seek positive change for individuals, families and society. IRO is a long-term platform that aims to nurture a generation grounded in knowledge, character, leadership and social responsibility.",
      bn: "ইসলামিক রিসার্চ অর্গানাইজেশন (IRO) একটি অরাজনৈতিক, অলাভজনক এবং শিক্ষা, গবেষণা, দাওয়াহ ও মানবকল্যাণে নিবেদিত ইসলামী প্রতিষ্ঠান। আমরা বিশ্বাস করি, পবিত্র কুরআন ও সহীহ সুন্নাহ মানবজাতির জন্য আল্লাহ প্রদত্ত পরিপূর্ণ জীবনব্যবস্থা।\n\nবিশুদ্ধ ইসলামী জ্ঞানচর্চা, গবেষণা, শিক্ষা, দাওয়াহ, প্রকাশনা ও মানবকল্যাণমূলক কার্যক্রমের মাধ্যমে ব্যক্তি, পরিবার ও সমাজে ইতিবাচক পরিবর্তন আনাই আমাদের অঙ্গীকার। IRO জ্ঞান, চরিত্র, নেতৃত্ব ও সামাজিক দায়িত্ববোধসম্পন্ন মুসলিম প্রজন্ম গড়ে তোলার একটি দীর্ঘমেয়াদি প্ল্যাটফর্ম।",
    },
    image: "/images/iro-about-placeholder.png",
    imageAlt: {
      en: "Islamic Research Organization logo, used as an image placeholder",
      bn: "ইসলামিক রিসার্চ অর্গানাইজেশনের লোগো, অস্থায়ী ছবি হিসেবে ব্যবহৃত",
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
        value: 0,
        suffix: "+",
        label: { en: "Placeholder statistic", bn: "প্লেসহোল্ডার পরিসংখ্যান" },
      },
      {
        id: "s2",
        value: 0,
        suffix: "+",
        label: { en: "Placeholder statistic", bn: "প্লেসহোল্ডার পরিসংখ্যান" },
      },
      {
        id: "s3",
        value: 0,
        suffix: "+",
        label: { en: "Placeholder statistic", bn: "প্লেসহোল্ডার পরিসংখ্যান" },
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
          backgroundImage: "/images/hero_bg.jpg.webp",
          bottomDecoration: "/images/shape1_hero_section_bottom_part.webp",
          slides: [
            {
              id: "slide-1",
              image: "/images/hero_image_1.png.webp",
              imageAlt: {
                en: "Placeholder photo for the first hero slide",
                bn: "হিরোর প্রথম স্লাইডের জন্য অস্থায়ী ছবি",
              },
              title: {
                en: "Building an ideal society in the light of pure knowledge",
                bn: "বিশুদ্ধ জ্ঞানের আলোয় একটি আদর্শ সমাজ নির্মাণ",
              },
              subtitle: {
                en: "Dedicated to education, research, dawah and service, in the light of the Quran and authentic Sunnah.",
                bn: "কুরআন ও সহীহ সুন্নাহর আলোকে শিক্ষা, গবেষণা, দাওয়াহ ও মানবকল্যাণে নিবেদিত।",
              },
              cta: {
                label: { en: "Our programs", bn: "আমাদের কার্যক্রম" },
                href: "/programs",
              },
            },
            {
              id: "slide-2",
              image: "/images/hero_image_2.png.webp",
              imageAlt: {
                en: "Placeholder photo for the second hero slide",
                bn: "হিরোর দ্বিতীয় স্লাইডের জন্য অস্থায়ী ছবি",
              },
              title: {
                en: "Spreading authentic Islamic knowledge to mankind",
                bn: "মানবজাতির কাছে বিশুদ্ধ ইসলামী জ্ঞান পৌঁছে দেওয়া",
              },
              subtitle: {
                en: "Study circles, an open library, Quran and Fard 'Ayn classes: for everyone.",
                bn: "পাঠচক্র, ওপেন লাইব্রেরি, কুরআন ও ফরযে 'আইন শিক্ষা: সবার জন্য।",
              },
              cta: {
                label: { en: "Learn about IRO", bn: "IRO সম্পর্কে জানুন" },
                href: "/about",
              },
            },
            {
              id: "slide-3",
              image: "/images/hero_image_3.png.webp",
              imageAlt: {
                en: "Placeholder photo for the third hero slide",
                bn: "হিরোর তৃতীয় স্লাইডের জন্য অস্থায়ী ছবি",
              },
              title: {
                en: "Let knowledge become action and serve society",
                bn: "জ্ঞান আমলে রূপ নিক, সমাজ কল্যাণে এগিয়ে যাক",
              },
              subtitle: {
                en: "Winter clothing, tree planting and educational support: standing with people.",
                bn: "শীতবস্ত্র বিতরণ, বৃক্ষরোপণ ও শিক্ষা সহায়তা: মানুষের পাশে আমরা।",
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
            en: "Placeholder times. Update them in the admin.",
            bn: "প্লেসহোল্ডার সময়। অ্যাডমিন থেকে হালনাগাদ করুন।",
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
            en: "Send us a message and we will reply as soon as we can.",
            bn: "আমাদের বার্তা পাঠান, আমরা যত দ্রুত সম্ভব উত্তর দেব।",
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
