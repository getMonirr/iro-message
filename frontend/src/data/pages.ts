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
        value: 300,
        suffix: "+",
        label: { en: "Books in our open library", bn: "ওপেন লাইব্রেরির বই" },
      },
      {
        id: "s2",
        value: 350,
        suffix: "+",
        label: {
          en: "Families received winter clothing",
          bn: "শীতবস্ত্রপ্রাপ্ত পরিবার",
        },
      },
      {
        id: "s3",
        value: 300,
        suffix: "+",
        label: {
          en: "Students in knowledge competitions",
          bn: "জ্ঞান প্রতিযোগিতায় শিক্ষার্থী",
        },
      },
    ],
  },
};

const homeAchievementStats = {
  id: "home-achievements",
  visible: true,
  type: "stats" as const,
  data: {
    layout: "achievement-grid" as const,
    items: [
      {
        id: "library-books",
        value: 300,
        suffix: "+",
        label: { en: "Books in the open library", bn: "ওপেন লাইব্রেরির বই" },
        description: {
          en: "Islamic books and references across several languages.",
          bn: "বিভিন্ন ভাষার ইসলামিক বই ও রেফারেন্স।",
        },
        icon: "bookOpen" as const,
      },
      {
        id: "library-readers",
        value: 100,
        prefix: "~",
        label: { en: "Regular library readers", bn: "নিয়মিত পাঠক" },
        description: {
          en: "Readers who regularly use the open library.",
          bn: "ওপেন লাইব্রেরির নিয়মিত পাঠক।",
        },
        icon: "readers" as const,
      },
      {
        id: "quran-learners",
        value: 100,
        suffix: "+",
        label: {
          en: "Quran and Fard 'Ayn learners",
          bn: "কুরআন ও ফরযে 'আইন শিক্ষার্থী",
        },
        description: {
          en: "Reached through Ramadan learning sessions.",
          bn: "রমাদানের শিক্ষা কার্যক্রমের মাধ্যমে অংশ নিয়েছেন।",
        },
        icon: "learners" as const,
      },
      {
        id: "learning-centers",
        value: 3,
        label: { en: "Ramadan learning centers", bn: "রমাদান শিক্ষা কেন্দ্র" },
        description: {
          en: "Quran and Fard 'Ayn lessons were held during Ramadan.",
          bn: "রমাদানে কুরআন ও ফরযে 'আইন শিক্ষা কার্যক্রম অনুষ্ঠিত হয়েছে।",
        },
        icon: "centers" as const,
        image: "/images/placeholder-landscape.svg",
        imageAlt: {
          en: "Illustrative placeholder for IRO learning activities",
          bn: "IRO-র শিক্ষা কার্যক্রমের জন্য অস্থায়ী চিত্র",
        },
      },
    ],
  },
};

const homeCurrentStats = {
  id: "home-current-stats",
  visible: true,
  type: "stats" as const,
  data: {
    layout: "icon-grid" as const,
    items: [
      {
        id: "winter-families",
        value: 350,
        suffix: "+",
        label: {
          en: "Families reached with winter clothing",
          bn: "শীতবস্ত্র পেয়েছেন যে পরিবারগুলো",
        },
        description: {
          en: "Blankets delivered directly to families.",
          bn: "পরিবারগুলোর হাতে সরাসরি কম্বল পৌঁছে দেওয়া হয়েছে।",
        },
        icon: "families" as const,
      },
      {
        id: "competition-participants",
        value: 300,
        suffix: "+",
        label: {
          en: "Knowledge competition participants",
          bn: "ইসলামি জ্ঞান প্রতিযোগিতায় অংশগ্রহণকারী",
        },
        description: {
          en: "Students from two educational institutions.",
          bn: "দুটি শিক্ষাপ্রতিষ্ঠানের শিক্ষার্থী।",
        },
        icon: "competition" as const,
      },
      {
        id: "trees-planted",
        value: 30,
        suffix: "+",
        label: { en: "Trees planted", bn: "রোপণ করা গাছ" },
        description: {
          en: "Tree planting is documented for the current year.",
          bn: "চলতি বছরের বৃক্ষরোপণ কার্যক্রমের তথ্য।",
        },
        icon: "trees" as const,
      },
      {
        id: "tree-planting-institutions",
        value: 10,
        label: {
          en: "Educational institutions reached",
          bn: "অংশ নেওয়া শিক্ষাপ্রতিষ্ঠান",
        },
        description: {
          en: "Institutions involved in the tree-planting program.",
          bn: "বৃক্ষরোপণ কর্মসূচিতে যুক্ত শিক্ষাপ্রতিষ্ঠান।",
        },
        icon: "institutions" as const,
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
        id: "home-achievements-starter",
        visible: true,
        type: "sectionStarter",
        data: {
          icon: "/images/section_start_shape.webp",
          eyebrow: { en: "Achievements so far", bn: "এ পর্যন্ত অর্জন" },
          title: {
            en: "Knowledge shared, people served",
            bn: "জ্ঞানচর্চা ও মানুষের কল্যাণে অর্জন",
          },
        },
      },
      homeAchievementStats,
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
        id: "home-programs-starter",
        visible: true,
        type: "sectionStarter",
        data: {
          icon: "/images/section_start_shape.webp",
          eyebrow: { en: "What we do", bn: "আমরা যা করি" },
          title: { en: "Our programs", bn: "আমাদের কার্যক্রম" },
        },
      },
      {
        id: "home-programs",
        visible: true,
        type: "programs",
        data: {
          intro: {
            en: "An integrated effort in education, knowledge, dawah and humanitarian service.",
            bn: "শিক্ষা, বিশুদ্ধ জ্ঞান, দাওয়াহ ও মানবকল্যাণের সমন্বিত উদ্যোগ।",
          },
          columns: 3,
          limit: 6,
          background: "ivory",
        },
      },
      {
        id: "home-current-stats-starter",
        visible: true,
        type: "sectionStarter",
        data: {
          icon: "/images/section_start_shape.webp",
          eyebrow: { en: "Current stats", bn: "বর্তমান পরিসংখ্যান" },
          title: { en: "Our work in numbers", bn: "সংখ্যায় আমাদের কার্যক্রম" },
        },
      },
      homeCurrentStats,
      {
        id: "home-events",
        visible: true,
        type: "events",
        data: {
          eyebrow: { en: "Gather, learn, serve", bn: "একসাথে শিখি, সেবা করি" },
          title: {
            en: "Events & regular activities",
            bn: "আয়োজন ও নিয়মিত কার্যক্রম",
          },
          intro: {
            en: "Explore IRO's recurring learning and community activities.",
            bn: "IRO-র নিয়মিত শিক্ষা ও সমাজসেবামূলক কার্যক্রম সম্পর্কে জানুন।",
          },
          limit: 4,
          viewAll: {
            label: { en: "View all events", bn: "সব আয়োজন দেখুন" },
            href: "/events",
          },
          background: "ivory",
        },
      },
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
      {
        id: "about-organization-profile",
        visible: true,
        type: "organizationProfile",
        data: {
          extendedIntroduction: {
            title: {
              en: "Extended introduction",
              bn: "বিস্তারিত পরিচিতি",
            },
            body: {
              en: "Islamic Research Organization is a non-political, non-profit institution devoted to education, dawah and humanitarian service. It follows the footsteps of Prophet Muhammad (peace be upon him) and works to spread the true message of Islam through the Quran and authentic Sunnah.\n\nIRO invites people to accept Islam as a complete solution in personal, family, social, cultural and spiritual life. It aims to establish mosques, madrasas and institutions, publish books and magazines, prepare skilled callers, scholars and researchers, and serve people through welfare initiatives.",
              bn: "ইসলামিক রিসার্চ অর্গানাইজেশন একটি শিক্ষা, দাওয়াহ ও মানবকল্যাণে নিবেদিত অরাজনৈতিক ও অলাভজনক ইসলামিক প্রতিষ্ঠান। এটি মানবতার সর্বোত্তম আদর্শ মহানবী মুহাম্মাদ (সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম)-এর পদাঙ্ক অনুসরণ করে পবিত্র কুরআন ও সহীহ সুন্নাহর আলোকে ইসলামের প্রকৃত বার্তা প্রচার ও প্রতিষ্ঠার জন্য কাজ করে।\n\nনির্ভেজাল তাওহীদের দাওয়াতের মাধ্যমে ব্যক্তিগত, পারিবারিক, সামাজিক, সাংস্কৃতিক ও আধ্যাত্মিক জীবনে ইসলামের পূর্ণাঙ্গ সমাধান গ্রহণের আহ্বান জানানো IRO-এর লক্ষ্য। মসজিদ, মাদরাসা ও প্রতিষ্ঠান স্থাপন, বই-পুস্তক ও ম্যাগাজিন প্রকাশ, দক্ষ দাঈ, আলেম ও গবেষক তৈরির উদ্যোগের পাশাপাশি মানুষের কল্যাণে সমাজসেবামূলক কার্যক্রম পরিচালনা করা হয়।",
            },
          },
          longTermCommitments: {
            title: {
              en: "Long-term commitments",
              bn: "দীর্ঘমেয়াদি অঙ্গীকার",
            },
            items: [
              {
                id: "commitment-1",
                text: {
                  en: "Promote pure Islamic learning and research",
                  bn: "বিশুদ্ধ ইসলামী জ্ঞানচর্চা ও গবেষণের প্রসার",
                },
              },
              {
                id: "commitment-2",
                text: {
                  en: "Help prepare skilled du'at, researchers, writers and social workers",
                  bn: "দক্ষ দাঈ, গবেষক, লেখক ও সমাজসেবক তৈরিতে ভূমিকা রাখা",
                },
              },
              {
                id: "commitment-3",
                text: {
                  en: "Deliver the correct message through education and publishing",
                  bn: "শিক্ষা ও প্রকাশনার মাধ্যমে দ্বীনের সঠিক বার্তা পৌঁছে দেওয়া",
                },
              },
              {
                id: "commitment-4",
                text: {
                  en: "Take effective initiatives in welfare and social development",
                  bn: "মানবকল্যাণ ও সামাজিক উন্নয়নে কার্যকর উদ্যোগ গ্রহণ",
                },
              },
              {
                id: "commitment-5",
                text: {
                  en: "Build a sustainable, knowledge-based Islamic institution",
                  bn: "একটি টেকসই ইসলামী জ্ঞানভিত্তিক প্রতিষ্ঠান গড়ে তোলা",
                },
              },
            ],
          },
          corePrinciples: {
            title: { en: "Core principles", bn: "মূলনীতি" },
            intro: {
              en: "Our work is guided by the Quran, authentic Sunnah and the methodology of the Salaf as-Salih.",
              bn: "পবিত্র কুরআন, সহীহ সুন্নাহ এবং সালাফে সালেহীনের বিশুদ্ধ মানহাজের আলোকে আমাদের সকল কার্যক্রম পরিচালিত হয়।",
            },
            items: [
              {
                id: "principle-1",
                title: {
                  en: "Supreme authority of the Quran and Sunnah",
                  bn: "কুরআন ও সুন্নাহর সর্বোচ্চ কর্তৃত্ব",
                },
                text: {
                  en: "Taking the Quran and authentic Sunnah as the final standard in every matter of life.",
                  bn: "জীবনের প্রতিটি বিষয়ে পবিত্র কুরআন ও সহীহ সুন্নাহকে চূড়ান্ত মানদণ্ড হিসেবে গ্রহণ।",
                },
              },
              {
                id: "principle-2",
                title: {
                  en: "Methodology of the Salaf",
                  bn: "সালাফে সালেহীনের মানহাজ",
                },
                text: {
                  en: "Following the pure creed, understanding and practice of the righteous predecessors.",
                  bn: "সাহাবায়ে কেরাম, তাবেঈন ও তাবে-তাবেঈনের বিশুদ্ধ আকীদা, বুঝ ও অনুসরণের ধারাকে পথনির্দেশক হিসেবে গ্রহণ।",
                },
              },
              {
                id: "principle-3",
                title: {
                  en: "Evidence-based knowledge",
                  bn: "দলীলভিত্তিক জ্ঞান ও গবেষণা",
                },
                text: {
                  en: "Thinking, teaching and deciding in the light of reliable evidence and research.",
                  bn: "নির্ভরযোগ্য দলীল, বিশুদ্ধ জ্ঞান ও গবেষণার আলোকে চিন্তা, শিক্ষা ও সিদ্ধান্ত গ্রহণ।",
                },
              },
              {
                id: "principle-4",
                title: {
                  en: "Truth and justice",
                  bn: "সত্য ও ন্যায়ের প্রতি অঙ্গীকার",
                },
                text: {
                  en: "Following truth above any person, group or opinion and striving for justice.",
                  bn: "ব্যক্তি, দল বা মতের ঊর্ধ্বে উঠে সত্য অনুসরণ এবং ন্যায় প্রতিষ্ঠায় সচেষ্ট থাকা।",
                },
              },
              {
                id: "principle-5",
                title: {
                  en: "Unity of the Muslim Ummah",
                  bn: "মুসলিম উম্মাহর ঐক্য",
                },
                text: {
                  en: "Strengthening brotherhood and cooperation on the basis of the Quran and Sunnah.",
                  bn: "কুরআন ও সুন্নাহর ভিত্তিতে মুসলিম উম্মাহর ভ্রাতৃত্ব, সহযোগিতা ও ঐক্য সুদৃঢ় করা।",
                },
              },
              {
                id: "principle-6",
                title: {
                  en: "Trustworthiness and accountability",
                  bn: "আমানতদারিতা ও জবাবদিহিতা",
                },
                text: {
                  en: "Managing responsibilities and resources with transparency, honesty and accountability.",
                  bn: "দায়িত্ব ও সম্পদকে আমানত হিসেবে বিবেচনা করে স্বচ্ছতা, সততা ও জবাবদিহিতার সঙ্গে পরিচালনা করা।",
                },
              },
            ],
          },
          programs: {
            title: { en: "Programs and activities", bn: "কার্যক্রম ও উদ্যোগ" },
            intro: {
              en: "An integrated effort of knowledge, dawah and humanitarian service.",
              bn: "জ্ঞান, দাওয়াহ ও মানবকল্যাণের সমন্বিত উদ্যোগ।",
            },
            items: [
              {
                id: "program-1",
                title: {
                  en: "Quran & Fard 'Ayn Education",
                  bn: "কুরআন ও ফরযে 'আইন শিক্ষা",
                },
                text: {
                  en: "Basic Quran, creed, worship and essential knowledge for children, young people and adults.",
                  bn: "শিশু, কিশোর, যুবক ও সাধারণ মানুষের জন্য কুরআন তিলাওয়াত, মৌলিক আকীদাহ, ইবাদত ও অপরিহার্য দ্বীনি শিক্ষা।",
                },
                status: "ongoing",
              },
              {
                id: "program-2",
                title: { en: "Dawah & Training", bn: "দাওয়াহ ও প্রশিক্ষণ" },
                text: {
                  en: "Wisdom-based outreach and preparation of skilled callers.",
                  bn: "হিকমাহ ও দলীলভিত্তিক আলোচনার মাধ্যমে সঠিক বার্তা পৌঁছে দেওয়া এবং দক্ষ দাঈ তৈরির উদ্যোগ।",
                },
                status: "planned",
              },
              {
                id: "program-3",
                title: {
                  en: "Islamic Open Library",
                  bn: "ইসলামিক ওপেন লাইব্রেরি",
                },
                text: {
                  en: "An open collection of reliable Islamic books, manuscripts and references.",
                  bn: "নির্ভরযোগ্য ইসলামিক বই, গবেষণাপত্র ও রেফারেন্স সংরক্ষণের উন্মুক্ত গ্রন্থাগার।",
                },
                status: "ongoing",
              },
              {
                id: "program-4",
                title: {
                  en: "Research & Publications",
                  bn: "গবেষণা ও প্রকাশনা",
                },
                text: {
                  en: "Evidence-based research, books, articles and magazines.",
                  bn: "ইসলামী গবেষণা, বই, প্রবন্ধ, ম্যাগাজিন ও দলীলভিত্তিক প্রকাশনা।",
                },
                status: "planned",
              },
              {
                id: "program-5",
                title: {
                  en: "Social Service & Humanitarian Work",
                  bn: "সমাজসেবা ও মানবকল্যাণ",
                },
                text: {
                  en: "Winter clothing, tree planting, educational support and relief.",
                  bn: "শীতবস্ত্র বিতরণ, বৃক্ষরোপণ, শিক্ষা সহায়তা ও ত্রাণ কার্যক্রম।",
                },
                status: "ongoing",
              },
              {
                id: "program-6",
                title: {
                  en: "Education & Talent Development",
                  bn: "শিক্ষা ও প্রতিভা বিকাশ",
                },
                text: {
                  en: "Competitions, seminars, workshops and study circles.",
                  bn: "জ্ঞান প্রতিযোগিতা, সেমিনার, কর্মশালা ও পাঠচক্র।",
                },
                status: "ongoing",
              },
            ],
          },
          achievements: {
            title: { en: "Achievements so far", bn: "এ পর্যন্ত অর্জন" },
            intro: {
              en: "Figures shown here should be rechecked before public publication.",
              bn: "প্রকাশের আগে এই সংখ্যাগুলো পুনরায় যাচাই করতে হবে।",
            },
            items: [
              {
                id: "achievement-1",
                value: 300,
                suffix: "+",
                label: {
                  en: "Books in the open library",
                  bn: "ওপেন লাইব্রেরির বই",
                },
              },
              {
                id: "achievement-2",
                value: 350,
                suffix: "+",
                label: {
                  en: "Families received winter clothing",
                  bn: "শীতবস্ত্রপ্রাপ্ত পরিবার",
                },
              },
              {
                id: "achievement-3",
                value: 300,
                suffix: "+",
                label: {
                  en: "Knowledge competition participants",
                  bn: "জ্ঞান প্রতিযোগিতায় অংশগ্রহণকারী",
                },
              },
              {
                id: "achievement-4",
                value: 100,
                suffix: "+",
                label: {
                  en: "Regular readers and learners",
                  bn: "নিয়মিত পাঠক ও শিক্ষার্থী",
                },
              },
            ],
          },
          socialActivities: {
            title: { en: "Social activities", bn: "সমাজসেবামূলক কার্যক্রম" },
            intro: {
              en: "Practical initiatives that stand beside people and meet community needs.",
              bn: "মানুষের পাশে দাঁড়ানো ও সমাজের প্রয়োজন পূরণের বাস্তব উদ্যোগ।",
            },
            items: [
              {
                id: "social-1",
                title: { en: "Winter clothing", bn: "শীতবস্ত্র বিতরণ" },
                text: {
                  en: "House-to-house blanket distribution to poor and vulnerable families.",
                  bn: "দরিদ্র ও অসহায় পরিবারের কাছে বাড়ি থেকে বাড়ি কম্বল বিতরণ।",
                },
              },
              {
                id: "social-2",
                title: { en: "Tree planting", bn: "বৃক্ষরোপণ" },
                text: {
                  en: "Timber, fruit and medicinal trees planted at educational institutions.",
                  bn: "শিক্ষাপ্রতিষ্ঠানে বনজ, ফলজ ও ঔষধি বৃক্ষরোপণ।",
                },
              },
              {
                id: "social-3",
                title: { en: "Disaster relief", bn: "দুর্যোগ ত্রাণ" },
                text: {
                  en: "Support for people affected by storms, floods and natural disasters.",
                  bn: "ঝড়, বন্যা ও প্রাকৃতিক দুর্যোগে ক্ষতিগ্রস্ত মানুষের সহায়তা।",
                },
              },
              {
                id: "social-4",
                title: { en: "Educational support", bn: "শিক্ষা সহায়তা" },
                text: {
                  en: "Assistance for students and families in need of learning support.",
                  bn: "অসহায় শিক্ষার্থী ও পরিবারকে শিক্ষা সহায়তা।",
                },
              },
              {
                id: "social-5",
                title: { en: "Eid welfare", bn: "ঈদকালীন কল্যাণ" },
                text: {
                  en: "Food and Qurbani meat distribution to needy people at Eid.",
                  bn: "ঈদ উপলক্ষে অভাবী ও দরিদ্র মানুষের মাঝে খাদ্য ও কুরবানির মাংস বিতরণ।",
                },
              },
              {
                id: "social-6",
                title: { en: "Social awareness", bn: "সামাজিক সচেতনতা" },
                text: {
                  en: "Awareness initiatives addressing timely social issues.",
                  bn: "সমসাময়িক সামাজিক সমস্যা চিহ্নিত করে সচেতনতামূলক কার্যক্রম।",
                },
              },
            ],
          },
        },
      },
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
