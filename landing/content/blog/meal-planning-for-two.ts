import type { BlogPostDraft } from "@/lib/blog";
import { OG_IMAGE } from "@/lib/constants";

// Cluster 8 (references/keyword-clusters.md). Primary from Google autocomplete
// 2026-07-26, claimed in references/used-keywords.md #19. Topic-queue entry 4.
//
// SERP: PARTLY read, 2026-12-01. Search results only (titles and the search
// tool's summaries). The ranking pages could not be opened from the build
// machine, so format detail and length were NOT measured.
//   - Seen ranking: Weight Watchers (sample plans for two), The Knot, Simple
//     and Savory, The Dinner Daily, Plan to Eat, Nebraska Extension.
//   - Format, from titles and summaries: tips articles and sample plans.
//   - Length: not measured. This post follows the cluster's 1,500-1,900 target.
//   - Recurring topics in the summaries: planning ahead, cutting recipes down,
//     leftovers and freezing, overbuying and waste.
//   - Angle (the cluster's, not a measured gap): the distinct problem is pack
//     size, so the post plans around the package and shows one worked week.
//
// NO NUMBER about spend, waste or savings appears. Day and dinner counts are
// counts of the sample week printed on this page. Storage times are linked
// (USDA FSIS, FoodKeeper), never quoted. The sample week is an illustration,
// not a story about anyone. PrepWise facts are from references/stats.md.
// "No shared household feature": no such table in the app's PROD schema, read
// 2026-12-01.
export const post: BlogPostDraft = {
  slug: "meal-planning-for-two",
  title: "Meal Planning for Two: Plan Around the Whole Package",
  h1: "Meal planning for two without a fridge full of half-used bags",
  description:
    "Meal planning for two works when you plan around the whole package, not one recipe. A sample week of dinners, a short shopping list and a place for leftovers.",
  ogDescription:
    "Cooking for two is mostly a package size problem. Plan the second use before you shop.",
  primaryKeyword: "meal planning for two",
  secondaryKeywords: [
    "meal planning for two adults",
    "meal planning for two on a budget",
    "meal planning for two people",
    "meal planning ideas for two",
  ],
  hero: {
    src: OG_IMAGE.url,
    alt: "PrepWise: a meal planner that starts from what is already in your kitchen",
    width: OG_IMAGE.width,
    height: OG_IMAGE.height,
  },

  intro: [
    "Meal planning for two works when you plan around the whole package instead of one recipe. Pick four dinners that share their fresh ingredients, give the leftovers a night, keep the other evenings open, then buy only what you are short of.",
    "The difficulty is size. Plenty of recipes feed a bigger table than yours, and stores decide how much spinach comes in a bag. This page covers what to agree on first, how to give each package a second use, and a sample week you can copy.",
  ],

  sections: [
    {
      id: "why-it-goes-wrong",
      heading: "Why cooking for two leaves half a bag of everything",
      body: [
        "Halving a recipe does not halve what you buy. You still bring home a whole bunch of cilantro, a whole tub of yogurt and a whole bag of greens. If the plan uses each one once, the rest sits there waiting for an idea.",
        "Planning seven separate dinners makes it worse. Each new recipe adds its own half-used items, and two people rarely get through them all.",
        "The second problem is the calendar. One of you works late, the other eats out with a friend, and a dinner planned for two becomes food for later. A plan with no slack has nowhere to put it.",
      ],
    },
    {
      id: "agree-first",
      heading: "Agree on the week before you pick recipes",
      body: [
        "Meal planning for two people is a short conversation before it is a list. Settle these before you shop.",
      ],
      list: {
        ordered: true,
        items: [
          "Which nights you are both home, and which nights one of you is out",
          "Who cooks on each of those nights",
          "One dinner each of you actually wants to eat",
          "Anything either of you will not eat, or will not eat twice",
          "What is already in the fridge and needs using first",
        ],
      },
    },
    {
      id: "whole-package",
      heading: "Plan around the whole package",
      body: [
        "Start with the things that spoil and come in a fixed amount: greens, herbs, dairy, fresh meat and fish. Rice, pasta and unopened cans can wait, because they keep.",
        "For each of those packages, name the second use before you buy it. Spinach goes into one dinner raw or wilted and into another cooked down. A tub of plain yogurt becomes a sauce on one night and a topping on another. A pack of meat is split on shopping day, and the part without a night on the plan goes into the freezer.",
        "If you cannot name a second use or freeze the rest, buy a smaller amount or pick a different dinner.",
        "This sits inside an ordinary weekly routine. If you do not have one yet, start with [how to meal plan for the week](/blog/how-to-meal-plan-for-the-week) and add the package check to it.",
      ],
    },
    {
      id: "sample-week",
      heading: "A sample week of dinners for two",
      body: [
        "Four dinners, built from one pack of chicken thighs, a bag of spinach, a few peppers, a tub of plain yogurt, a bunch of cilantro, onions, eggs, rice, tortillas, a can of tomatoes and a can of chickpeas. It assumes oil, salt, spices and soy sauce are already on the shelf. On shopping day, half the chicken goes straight into the freezer.",
      ],
      list: {
        items: [
          "**Monday:** roast the other half of the chicken with peppers and onion, with rice and a yogurt and cilantro sauce. Cook extra rice and chill it promptly",
          "**Tuesday:** fried rice with the extra rice, eggs, the remaining peppers and a few handfuls of spinach",
          "**Wednesday:** open",
          "**Thursday:** chickpeas simmered in the tomatoes with onion and the rest of the spinach, eggs cooked in the sauce, extra set aside before serving",
          "**Friday:** tortillas filled with the set-aside chickpeas, topped with the last of the yogurt and cilantro. Freeze any spare tortillas",
          "**Weekend:** open, for eating out, leftovers or whatever you feel like",
        ],
      },
    },
    {
      id: "why-it-holds",
      heading: "Why four dinners are enough",
      body: [
        "The open nights are part of the plan. They absorb a late shift or a takeout night without stranding any food. If both of you are home and hungry on Wednesday, eggs and rice or a pot of pasta covers it.",
        "Swap anything you do not eat. Tofu can take the place of the chicken, and any leafy green can stand in for spinach. Keep the shape: each fresh item appears at least twice or goes in the freezer.",
      ],
    },
    {
      id: "leftovers",
      heading: "Give leftovers a night before you cook them",
      body: [
        "Leftovers get eaten when they have a job. Decide while you plan which dinner is cooked big and when the second round happens. Box that portion before you serve, so it does not disappear into seconds or get left in the pan.",
        "Repeating a dinner is fine if you both like it. If one of you does not, change its form: Thursday's chickpeas become Friday's filling.",
        "Check how long cooked food keeps before you plan it later in the week. The USDA's guide to [leftovers and food safety](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety) covers chilling, reheating and freezing, and [FoodKeeper](https://www.foodsafety.gov/keep-food-safe/foodkeeper-app) lists storage times by food.",
      ],
    },
    {
      id: "recipe-size",
      heading: "Cut a recipe down only when it saves food",
      body: [
        "Quick dinners are easy to shrink: pasta, stir-fries and anything built per person. Soups, stews and chili are usually worth cooking at full size, with the extra frozen in meal-sized portions.",
        "Baking and anything bound with a single egg takes more care, because pan size and timing change too. Nebraska Extension has a short guide to [reducing the size of recipes](https://food.unl.edu/article/reducing-size-recipes/).",
        "If you would like the cooking done in fewer sessions, the [meal prep page](/meal-prep-app) covers planning meals that share one round of cooking.",
      ],
    },
    {
      id: "on-a-budget",
      heading: "Meal planning for two on a budget",
      body: [
        "The larger pack is cheaper only if you eat it. Before buying it, point to the night or the freezer space that takes the rest. If you cannot, the smaller one costs less in practice.",
        "Buy loose vegetables where the store sells them, so you can take one pepper instead of a bag. Then write the list as the gap between your plan and your shelves. A [shopping list built from the plan](/grocery-list-app) keeps the second jar of cumin out of the cart.",
        "For setting a spending limit and planning to it, see [how to meal plan on a budget](/blog/how-to-meal-plan-on-a-budget).",
      ],
    },
    {
      id: "ideas",
      heading: "Dinner ideas for two that use up what is open",
      body: [
        "Keep a few flexible dinners that accept whatever is half used. These suit the open nights.",
      ],
      list: {
        items: [
          "Fried rice with eggs and the vegetables nearest their end",
          "A frittata with cooked potatoes, greens and the last of the cheese",
          "Quesadillas or tacos with leftover beans or meat",
          "Pasta with garlic, oil and whatever needs cooking",
          "A grain bowl with roasted vegetables and a yogurt sauce",
          "Soup from soft vegetables, stock and a can of beans",
        ],
      },
    },
    {
      id: "where-prepwise-fits",
      heading: "Where PrepWise fits, honestly",
      body: [
        "Four dinners for two will fit on a note on the fridge door. The part that slips is remembering what is open, what is frozen and what the plan has already spoken for.",
        "[PrepWise](/) keeps that pantry for you and shows which recipes you can cook from it. When you plan a meal it reserves the ingredients, and the shopping list is what the plan is still missing. You can load the pantry from a photo of a shelf or a grocery receipt.",
        "PrepWise is on iPhone and free to download. The free tier holds 15 saved recipes and 20 assistant messages a day. PrepWise Pro is $6.99 a month or $39.99 a year. The yearly plan has a 7-day free trial and the monthly plan has none.",
      ],
    },
    {
      id: "not-for-you",
      heading: "Who PrepWise will not suit",
      body: [
        "PrepWise has no shared household feature that links two accounts to one pantry and list. If you both need to edit the same list from your own phones, a shared notes or list app will serve you better.",
        "It is also not for you if you are on Android, or if neither of you wants to keep a pantry roughly current. And if you shop each evening and cook what you bought, you have little left over to plan around.",
        "To try the method first, take one package you often waste and give it two dinners on your next plan.",
      ],
    },
  ],

  faqs: [
    {
      question: "How do you meal plan for two people?",
      answer:
        "Agree which nights you are both eating at home, choose a few dinners that share fresh ingredients, give any leftovers a night, and shop only for what you are missing. Keep a couple of evenings open for changes.",
    },
    {
      question: "How many dinners should you plan for two adults?",
      answer:
        "Four is a workable starting point, with the remaining nights left open for leftovers, eating out or a quick meal from the pantry. Plan fewer if your evenings change often, and more if food keeps running out.",
    },
    {
      question: "How do you meal plan for two on a budget?",
      answer:
        "Check what you already have, plan dinners that share the same fresh items, and buy a large pack only when the rest has a planned meal or room in the freezer. A short list built from the plan helps you avoid duplicates.",
    },
    {
      question: "What are some easy meal planning ideas for two?",
      answer:
        "Fried rice, frittatas, tacos or quesadillas, simple pasta, grain bowls and vegetable soup all take whatever is already open, so they work well on unplanned nights.",
    },
    {
      question: "How do you cook for two without wasting food?",
      answer:
        "Give every perishable package a second use before you buy it. Freeze whatever has no night on the plan, and set the extra portion aside before serving so it is ready for its planned night.",
    },
    {
      question: "What if the two of you eat differently?",
      answer:
        "Plan a shared base and split at the end. Rice, roasted vegetables or tortillas can carry a different protein or sauce for each person, so you still cook once and shop from one list.",
    },
  ],

  internalLinks: [
    {
      href: "/pantry-tracker",
      label: "PrepWise pantry tracker",
      note: "Knowing what is already open before you plan the next dinner.",
    },
    {
      href: "/blog/what-can-i-make-with-what-i-have",
      label: "What can I make with what I have",
      note: "A way to decide dinner on the open nights.",
    },
    {
      href: "/blog/how-to-reduce-food-waste-at-home",
      label: "How to reduce food waste at home",
      note: "What gets thrown out, why, and what to change first.",
    },
  ],
};
