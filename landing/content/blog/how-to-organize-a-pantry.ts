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
export const post: BlogPostDraft = {
  slug: "how-to-organize-a-pantry",
  title: "How to Organize a Pantry So You Can Find the Food Fast",
  h1: "How to organize a pantry so you can find the food again",
  description:
    "How to organize a pantry in one afternoon: empty it, sort by how you cook, put daily items at eye level, and keep a list so nothing is bought twice. No bins.",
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
    "To organize a pantry, take everything out, throw away what is expired, group what is left by how you cook, and put the things you use most at eye level. Then write down what you own. The shelves are the easy part. The list is what keeps the pantry organized in week six.",
    "Most guides lead with baskets and matching jars. That makes a pantry look good on the day. It does not stop you buying a third bag of rice because you could not see the first two. This page is about the other goal: opening the door and knowing what dinner can be.",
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
        "Check anything that looks old. A date on a package is not always a safety line, so for how long different foods keep, use the USDA's [FoodKeeper](https://www.foodsafety.gov/keep-food-safe/foodkeeper-app) instead of guessing.",
        "Be honest about the rest. The spice you bought for one recipe, the can that arrived in a gift box, the pasta shape nobody likes. If you have not used it in a year, it is taking up the space that your actual food needs.",
        "Usable food you will not eat can go to a food pantry. Ask before you drop it off, since they have their own rules on what they accept.",
      ],
    },
    {
      id: "group-by-cooking",
      heading: "Group by how you cook, not by category",
      body: [
        "Most guides say sort into categories: grains, cans, baking, snacks. That works, but it is the filing system of a shop. A kitchen is used in meals.",
        "Try zones that match what you do. Everything for breakfast in one place. The things that make a weeknight dinner (rice, pasta, canned tomatoes, beans, stock) together. Baking in its own corner, since you reach for it less often.",
        "If you are building the dinner zone from scratch, our [pantry staples list](/blog/pantry-staples-list) is a short place to start.",
      ],
    },
    {
      id: "eye-level",
      heading: "Put what you use most where you can see it",
      body: [
        "Eye level and waist level are the best real estate. Give them to the food you reach for weekly. The top shelf is for the occasional things, and the floor is for heavy items you do not need often, such as a big bag of rice.",
        "Keep like with like and put the newer packet behind the older one. That one habit does more than any bin, because the old food ends up in front.",
      ],
    },
    {
      id: "deep-shelves",
      heading: "Deep shelves, closets and cabinets",
      body: [
        "The trouble with a deep shelf is the back. Food goes there and is forgotten. Keep tall, narrow things at the back and short things in front so you can see over them, or use a pull-out tray or lazy Susan if you want to buy one.",
        "In a small cabinet, the same rule holds: one layer deep where you can manage it. If you cannot see it without moving something, you will not remember you own it.",
        "Labels and clear containers help if you like them. They are a finish, not the system. A well-sorted pantry in the original packaging works fine.",
      ],
    },
    {
      id: "write-it-down",
      heading: "Write down what you own",
      body: [
        "Before anything goes back, make a list of what is staying. A note on your phone is enough. It takes ten minutes and it is the step most guides mention once and move on from.",
        "The list is what makes the pantry useful when you are at the shop. You check it before you buy, so you stop picking up a second jar of cumin. It also shows what to cook next. If you have three cans of chickpeas and nothing planned for them, that is dinner on Thursday. The [EPA's page on preventing wasted food at home](https://www.epa.gov/recycle/preventing-wasted-food-home) makes the same point: know what you have before you shop.",
        "The catch is keeping the list true. A list written on Sunday is wrong by Friday unless you update it, and most people stop. That is the real reason pantries drift back into a mess.",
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
        "PrepWise is on iPhone and free to download. The free tier holds 15 saved recipes and 20 assistant messages a day.",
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
        "Take everything out, clean the shelves, throw away what is expired, then group the food by how you cook and put the items you use most at eye level. Finish by writing down what you own so you can check it before you shop.",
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
        "No. They help some people find things and they make a pantry look neat, but sorting, putting the newest food behind the oldest and keeping a list do more. Start with those.",
    },
    {
      question: "How often should I reorganize my pantry?",
      answer:
        "A quick look at the back of each shelf every few months is enough for most kitchens. Do a full empty-out when the pantry stops working, or when your cooking changes.",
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
