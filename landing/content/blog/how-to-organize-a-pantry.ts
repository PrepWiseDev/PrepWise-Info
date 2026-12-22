import type { BlogPostDraft } from "@/lib/blog";
import { OG_IMAGE } from "@/lib/constants";

// Cluster 14 (references/keyword-clusters.md). Primary from Google
// autocomplete 2026-07-26, claimed in references/used-keywords.md #20.
// Topic-queue entry 5 (entries 1 to 4 are live).
//
// SERP read 2026-12-15 through a search summary only; no ranking page could be
// opened from the build machine (Consumer Reports is paywalled). Seen in the
// results: Consumer Reports, This Old House, Crate & Barrel, Food Network,
// HGTV, Wayfair, Do it Best, True Value, Macy's guides.
//   - Format: how-to guides, mostly retailer or home-magazine, built around
//     shelving, containers and labels.
//   - Length: NOT measured. This post targets about 1,300 words. Trent: check
//     the SERP before merge.
//   - Topics all cover: empty and clean, take inventory, discard and donate,
//     group by category, put what you use most within reach, containers and
//     labels, deep-shelf tricks, weekly tidy.
//   - What none does (per the summary): treats the pantry as something you
//     cook from. Organizing for looks vs organizing so you can find food and
//     use it before it goes off. This post is about finding food again.
//
// Cluster note: the tails are shelving intent. This post deliberately does not
// chase baskets or product picks. It answers the how-to, then ties the system
// to cooking.
//
// NO NUMBER about waste, savings or time appears. Storage times are linked
// (FoodKeeper), never quoted. Item counts are counts of lists on this page.
// Plan limits are left out: the App Store page does not state them.
export const post: BlogPostDraft = {
  slug: "how-to-organize-a-pantry",
  title: "How to Organize a Pantry So You Can Find the Food Fast",
  h1: "How to organize a pantry so you can find the food again",
  description:
    "How to organize a pantry: empty it, sort by how you cook, put daily items at eye level, and keep a list you can check before each trip to the grocery store.",
  ogDescription:
    "A pantry is organized when you can find dinner in it. Five steps that start with the food, not the baskets.",
  primaryKeyword: "how to organize a pantry",
  secondaryKeywords: [
    "how to organize a pantry closet",
    "how to organize a pantry cabinet",
    "pantry organization ideas",
    "how to organize a pantry with deep shelves",
    "pantry tracker",
  ],
  hero: {
    src: OG_IMAGE.url,
    alt: "PrepWise: a pantry list that shows what is in your kitchen",
    width: OG_IMAGE.width,
    height: OG_IMAGE.height,
  },

  intro: [
    "To organize a pantry, take everything out, set aside what you will not eat, group the rest by how you cook, and put the things you use most at eye level. Then write down what you own, and check that list before you shop.",
    "The goal on this page is not matching jars. It is opening the door and knowing what dinner can be.",
  ],

  sections: [
    {
      id: "empty-it",
      heading: "Start by taking everything out",
      body: [
        "Clear a counter or the table and empty the pantry completely. It feels like more work than shifting things around. It is the only way to see what you own, and you will find the duplicates immediately.",
        "Wipe the shelves while they are bare. Then sort the food into three piles: keep, use up first, and throw out.",
      ],
    },
    {
      id: "check-dates",
      heading: "Decide what stays",
      body: [
        "If you are unsure how a food should be stored, look it up in [FoodKeeper](https://www.foodsafety.gov/keep-food-safe/foodkeeper-app). It was developed by the USDA's Food Safety and Inspection Service, with Cornell University and the Food Marketing Institute.",
        "Be honest about the rest. The spice you bought for one recipe, the can that arrived in a gift box, the pasta shape nobody likes. If you have not used it in a year, it is taking up the space that your actual food needs.",
        "The [EPA](https://www.epa.gov/recycle/preventing-wasted-food-home) notes that nutritious, safe and untouched food can be donated to food banks. Ask what they accept before you drop anything off.",
      ],
    },
    {
      id: "group-by-cooking",
      heading: "Group by how you cook, not by category",
      body: [
        "You can sort by type: grains, cans, baking, snacks. Another way is to sort by the meals you make.",
        "Try zones that match what you do. Everything for breakfast in one place. The things that make a weeknight dinner (rice, pasta, canned tomatoes, beans, stock) together. Baking in its own corner, since you reach for it less often.",
        "If you are building the dinner zone from scratch, our [pantry staples list](/blog/pantry-staples-list) is a short place to start.",
      ],
    },
    {
      id: "eye-level",
      heading: "Put what you use most where you can see it",
      body: [
        "Give eye level and waist level to the food you reach for weekly. Put occasional things on the top shelf, and heavy things you use less often on a low one.",
        "Keep like with like and put the newer packet behind the older one. That one habit does more than any bin, because the old food ends up in front.",
      ],
    },
    {
      id: "deep-shelves",
      heading: "Deep shelves, closets and cabinets",
      body: [
        "The trouble with a deep shelf is the back. Food goes there and is forgotten. Keep tall, narrow things at the back and short things in front so you can see over them, or use a pull-out tray or lazy Susan if you want to buy one.",
        "In a small cabinet, the same rule holds: one layer deep where you can manage it. If you cannot see it without moving something, you will not remember you own it.",
        "Sort the food first, then add labels and clear containers where you want them. The [EPA](https://www.epa.gov/recycle/preventing-wasted-food-home) advises storing grains, and food bought in bulk, in airtight, labeled containers.",
      ],
    },
    {
      id: "write-it-down",
      heading: "Write down what you own",
      body: [
        "Before anything goes back, make a list of what is staying. A note on your phone is enough.",
        "The list is what makes the pantry useful when you are at the shop. You check it before you buy, so you stop picking up a second jar of cumin. It also shows what to cook next. If you have three cans of chickpeas and nothing planned for them, that is dinner on Thursday. The [EPA's page on preventing wasted food at home](https://www.epa.gov/recycle/preventing-wasted-food-home) makes the same point: know what you have before you shop.",
        "The catch is keeping the list true. Update it when you use something up and when you bring something new home.",
      ],
    },
    {
      id: "keep-it-that-way",
      heading: "Keeping it organized after week one",
      body: [
        "Put new food in when you unpack the shopping, with the oldest at the front. Take two minutes before each big shop to look at the shelves and cross things off your list.",
        "Do a quick reset every few months. Not a full empty-out, just a look at the back of each shelf. If your cooking changes, so should your zones. See [how to reduce food waste at home](/blog/how-to-reduce-food-waste-at-home) for the habits that go with it.",
      ],
    },
    {
      id: "where-prepwise-fits",
      heading: "Where PrepWise fits, honestly",
      body: [
        "You can do everything above with a notes app. If your pantry is small and you cook the same things, you should.",
        "[PrepWise](/pantry-tracker) is for when the list keeps going stale. It keeps your pantry as a list you can load from a photo of a shelf or a receipt, shows which recipes you can cook from what is there, and reserves the ingredients when you plan a meal. The shopping list is whatever is missing between the plan and the shelf. [How to meal plan from your pantry](/blog/how-to-meal-plan-from-your-pantry) walks through that side.",
        "PrepWise is on iPhone and free to download, with in-app purchases.",
      ],
    },
    {
      id: "not-for-you",
      heading: "Who can skip this",
      body: [
        "If you shop for the day and cook what you buy, you have no pantry to organize, and a tracker would be extra work. The same goes if you do not want to keep any list at all.",
        "And if you are on Android, PrepWise is not available to you yet. The steps above work without it.",
      ],
    },
  ],

  faqs: [
    {
      question: "What is the best way to organize a pantry?",
      answer:
        "Take everything out, clean the shelves, set aside what you will not eat, then group the rest by how you cook and put the items you use most at eye level. Finish by writing down what you own so you can check it before you shop.",
    },
    {
      question: "How do I organize a pantry with deep shelves?",
      answer:
        "Put tall items at the back and short ones in front so everything is visible, and keep one layer where you can. A pull-out tray or lazy Susan helps if you want one, but is not required.",
    },
    {
      question: "How do I organize a small pantry closet?",
      answer:
        "Use the same order: empty it, keep only what you cook with, and give eye level to the daily items. Heavy things go low and the occasional things go high. Fewer items matter more than extra containers.",
    },
    {
      question: "How do I organize a pantry cabinet?",
      answer:
        "Keep it one layer deep where possible, so you can see everything without moving anything. Group by how you cook, such as breakfast, weeknight dinner and baking.",
    },
    {
      question: "Do I need containers and labels to organize a pantry?",
      answer:
        "Start by sorting the food, putting the newest behind the oldest and keeping a list. For grains and food bought in bulk, the EPA advises airtight, labeled containers. Past that, add containers and labels where they help you.",
    },
    {
      question: "How often should I reorganize my pantry?",
      answer:
        "Try a quick look at the back of each shelf every few months. Do a full empty-out when the pantry stops working for you, or when your cooking changes.",
    },
  ],

  internalLinks: [
    {
      href: "/pantry-tracker",
      label: "PrepWise pantry tracker",
      note: "A pantry list that stays true, and what you can cook from it.",
    },
    {
      href: "/blog/pantry-staples-list",
      label: "Pantry staples list",
      note: "The short core of food worth keeping on the shelf.",
    },
    {
      href: "/blog/how-to-meal-plan-from-your-pantry",
      label: "How to meal plan from your pantry",
      note: "Planning that starts from the shelf, so the food you own gets used first.",
    },
  ],
};
