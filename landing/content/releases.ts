// Patch notes for /whats-new. ONE entry per release, all in this file.
//
// A new release adds an object to RELEASES and changes no page code: the page,
// its structured data and the sitemap date are all built from this list.
//
// RULES
// - Use only the release's approved What's New text (ops DB `releases.whats_new`)
//   or what the App Store's version history showed. Add nothing to it.
// - Say what was new THEN, in the past tense or as "you could now". A feature
//   may have changed since.
// - Headings say what a person can now do. Plain words, no prices, no promises
//   about later releases, no em dashes.
// - `date` is the America/New_York day the release went live.
// - A release with little to say keeps its one line. Do not pad it.
//
// `source` is not shown on the page. It records where the words came from.

export type ReleaseLink = { label: string; href: string };

export type ReleaseGroup = {
  heading: string;
  items: string[];
  links?: ReleaseLink[];
};

export type Release = {
  version: string;
  /** YYYY-MM-DD */
  date: string;
  source: "releases.whats_new" | "app-store-version-history";
  /** What the release was about, shown beside the version. */
  title?: string;
  summary?: string;
  groups?: ReleaseGroup[];
};

/** Newest first. src/lib/releases.ts fails the build if the order is wrong. */
export const RELEASES: readonly Release[] = [
  {
    version: "1.7.0",
    date: "2026-12-30",
    source: "releases.whats_new",
    title: "Cook one step at a time",
    summary:
      "The AI assistant got a lot more useful, and cooking got a calmer, step-by-step mode.",
    groups: [
      {
        heading: "Follow a recipe one step at a time",
        items: [
          "Cooking Mode showed one step at a time, so you only saw what you needed right then.",
          "An optional \"Gather first\" button on step 1 let you collect everything before you started.",
          "Steps that use ingredients showed the amounts.",
          "The finish screen listed what came out of your pantry, and you could edit it before tapping Done.",
          "The screen stayed awake while you cooked, and you could pick up an active session where you left off.",
          "Starting the same meal twice no longer subtracted the ingredients twice.",
        ],
        links: [{ label: "Meal prep for beginners", href: "/blog/meal-prep-for-beginners" }],
      },
      {
        heading: "Ask the assistant to change a recipe or tidy your pantry",
        items: [
          "Open a recipe and ask the assistant to change it right there: link ingredients, adjust amounts, add timers or update macros. You saw a preview before anything was saved.",
          "A Reorganize pantry action suggested category moves. Nothing was applied until you ticked it, and you could undo.",
          "Quick actions adapted to you: the ones you used most, a few suggestions, and one gentle nudge per screen to improve your data.",
          "Recipes the assistant imported arrived with ingredients linked to their steps.",
        ],
        links: [{ label: "How to organize a pantry", href: "/blog/how-to-organize-a-pantry" }],
      },
      {
        heading: "Keep your pantry and recipes tidy",
        items: [
          "Your pantry stayed up to date as you planned and cooked meals.",
          "Imported recipes came in cleaner: creator credit, tidier ingredient names, merged duplicates, section headings and fewer stray steps.",
          "Featured recipes showed a \"Recipe by\" credit that linked to the original post.",
          "Recipe availability became more accurate when a pantry item appeared on more than one line.",
          "An Undo on the Skipped and Cooked badge let you re-open a meal.",
        ],
        links: [{ label: "Pantry tracker app", href: "/pantry-tracker" }],
      },
      {
        heading: "Fixes",
        items: [
          "Fixed freezes when a link opened over certain pop-ups.",
          "Dropdowns stayed put when the keyboard appeared.",
          "Fixed multi-day meals collapsing to one day after editing both dates.",
          "Opening the app offline with an expired sign-in no longer signed you out on other devices.",
          "Signed-in users no longer saw the welcome screen when their profile could not load at launch.",
          "Fixed a Create Recipe freeze after keeping an ingredient unlinked.",
          "Add Meal showed a clear message when you reached your daily AI limit.",
        ],
      },
    ],
  },
  {
    version: "1.6.1",
    date: "2026-10-30",
    source: "releases.whats_new",
    summary: "Several bug fixes.",
  },
  {
    version: "1.6.0",
    date: "2026-10-28",
    source: "releases.whats_new",
    title: "See what to do next",
    groups: [
      {
        heading: "Know your next step from the Home screen",
        items: [
          "A new Up Next card at the top of Home pointed to one next step: cooking a meal, planning one, or shopping for what you were missing.",
          "After an update, a short pop-up showed the new features once, with buttons that took you straight to each one.",
        ],
        links: [
          { label: "How to meal plan for the week", href: "/blog/how-to-meal-plan-for-the-week" },
        ],
      },
      {
        heading: "Add expiration dates with less typing",
        items: [
          "After you added an item, PrepWise suggested an expiration date, and it learned how long things usually last for you.",
          "If you skipped a suggestion, it remembered.",
          "You could snap a photo of a package and have PrepWise read the date.",
        ],
        links: [
          { label: "How to reduce food waste at home", href: "/blog/how-to-reduce-food-waste-at-home" },
        ],
      },
      {
        heading: "Ask what you can cook",
        items: [
          "Ask \"what can I cook?\" and the answer came from what was in your pantry, ingredient by ingredient.",
          "You could adjust pantry amounts, update a meal's status or edit a planned meal just by asking.",
          "You could ask the assistant to open a screen or start a timer.",
        ],
        links: [
          { label: "What can I make with what I have?", href: "/blog/what-can-i-make-with-what-i-have" },
        ],
      },
      {
        heading: "Reset your shopping cart",
        items: [
          "Two new buttons for your cart, Clear list and Return all to list, looked clearly different so you would not mix them up.",
        ],
        links: [{ label: "Grocery list app", href: "/grocery-list-app" }],
      },
      {
        heading: "Fixes and polish",
        items: [
          "Buttons on shared recipes no longer led nowhere.",
          "Your light or dark theme choice stayed where you put it.",
          "Opening the app in the background on a locked phone no longer signed you out or forgot your consent choice.",
          "Unit conversions and quantity checks in your pantry became more accurate in edge cases.",
          "Large pantries, recipe collections and shopping lists loaded completely.",
          "Photos in assistant chats were handled more efficiently.",
          "Several assistant reliability and stability improvements.",
        ],
      },
    ],
  },
  {
    version: "1.5.0",
    date: "2026-10-01",
    source: "releases.whats_new",
    title: "A cleaner pantry and help that fits the screen",
    groups: [
      {
        heading: "Get help that fits the screen you are on",
        items: [
          "Quick action suggestions showed up based on the screen you were on.",
          "The assistant remembered unit conversions it had worked out before.",
          "Asking it to add expiring items to your list worked instantly and reliably.",
        ],
      },
      {
        heading: "Sort and check your pantry faster",
        items: [
          "The redesigned Pantry had clearer sort options, including by expiration, and simpler buttons.",
          "A swipe previewed an item's details.",
          "Duplicate items were flagged automatically, with no separate cleanup step.",
        ],
        links: [{ label: "Pantry tracker app", href: "/pantry-tracker" }],
      },
      {
        heading: "Check off your shopping",
        items: [
          "Items scanned from receipts were sorted into categories instead of landing in \"Other\".",
          "A new full-width button made it easy to check off what you picked up.",
        ],
        links: [{ label: "Grocery list app", href: "/grocery-list-app" }],
      },
      {
        heading: "Schedule a meal and cook the right amount",
        items: [
          "You could schedule a meal in a couple of taps from an empty calendar slot.",
          "Cooking Mode scaled ingredient amounts to the meal's portion size.",
        ],
        links: [{ label: "Meal prep app", href: "/meal-prep-app" }],
      },
      {
        heading: "Fixes and polish",
        items: [
          "Undone meals were no longer counted twice.",
          "Deleted recipes and items could no longer reappear.",
          "Typing in the shopping list or scan screens was no longer interrupted by preview text.",
          "The onboarding tutorial became shorter and easier to get through or skip.",
          "Shopping day reminders updated when you changed your shopping day in Preferences.",
          "The unused \"snack\" meal type was removed.",
          "Onboarding visuals were polished, and returning users could clear out sample data.",
        ],
      },
    ],
  },
  {
    version: "1.4.1",
    date: "2026-08-31",
    source: "releases.whats_new",
    summary: "Various security updates and performance improvements.",
  },
  {
    version: "1.4.0",
    date: "2026-08-25",
    source: "releases.whats_new",
    title: "Easier shopping, cooking and pantry keeping",
    groups: [
      {
        heading: "Scan items in and get the right purchase size",
        items: [
          "PrepWise remembered what you actually buy, such as a dozen eggs or a 5 lb bag of rice, and suggested that size next time. It learned from your habits and a curated catalog of common staples.",
          "You could scan a barcode to add a pantry item, and matching items on your shopping list checked themselves off.",
          "A redesigned capture flow and photo scanning could add several items at once.",
          "A weekly Pantry Refresh reminder helped you keep expiring items in check.",
        ],
        links: [
          { label: "Pantry tracker app", href: "/pantry-tracker" },
          { label: "Pantry staples list", href: "/blog/pantry-staples-list" },
        ],
      },
      {
        heading: "Keep your place while you cook",
        items: [
          "Cooking Mode got a section rail that showed where you were in a recipe, a combined Done and Next control, and an ingredients sheet you could open without losing your place.",
          "Lock Screen Live Activities matched, for both cooking and shopping trips.",
        ],
      },
      {
        heading: "Bring in recipes from more places",
        items: [
          "You could import recipes from YouTube video descriptions and TikTok captions, not just the video.",
          "If a recipe was missing ingredients or instructions, PrepWise could fill in the gaps.",
          "A photo editor let you pinch, drag and reposition a recipe picture, with a live preview. Recipes without a photo got a clean placeholder.",
          "Imported Instagram photos no longer showed the reel play button.",
        ],
      },
      {
        heading: "Plan your list, then shop it",
        items: [
          "The rebuilt Shopping List had two modes, Plan and Shop: one for building your list and one for shopping with it.",
        ],
        links: [{ label: "Grocery list app", href: "/grocery-list-app" }],
      },
      {
        heading: "Smaller improvements",
        items: [
          "The assistant became more careful about what it told you about your pantry, and you could type longer messages to it without losing text.",
          "Fixed a bug where editing a meal you had already eaten could count the ingredients twice.",
          "Cleaned up spacing, wording and confirmation dialogs.",
        ],
      },
    ],
  },
  {
    version: "1.3.0",
    date: "2026-07-27",
    source: "app-store-version-history",
    title: "Recipe imports, sharing and step timers",
    groups: [
      {
        heading: "Time your steps and keep track from the lock screen",
        items: [
          "Timers were built into recipe steps.",
          "A Lock Screen widget kept you on track.",
        ],
      },
      {
        heading: "Import and share recipes",
        items: [
          "You could import recipes from the web or social media.",
          "You could share recipes with friends and family.",
        ],
        links: [{ label: "How to meal plan from your pantry", href: "/blog/how-to-meal-plan-from-your-pantry" }],
      },
      {
        heading: "Pantry and assistant",
        items: [
          "The AI assistant remembered your preferences.",
          "Smart ingredient links worked across your pantry.",
          "The pantry ingredient pop-up was updated.",
          "Various fixes.",
        ],
      },
    ],
  },
  {
    version: "1.2.4",
    date: "2026-06-19",
    source: "app-store-version-history",
    title: "Send the assistant a photo",
    summary: "The AI assistant got smarter and the whole app more reliable.",
    groups: [
      {
        heading: "Ask about a photo of food",
        items: [
          "You could snap or pick a photo, add a caption or question, and send them together.",
          "Share a food photo and ask for a recipe to get a recipe card you could save.",
        ],
      },
      {
        heading: "Adjust a recipe by saying what you want",
        items: [
          "Feedback like \"make it spicier\" refined your existing recipe instead of starting over.",
        ],
      },
      {
        heading: "Fixes",
        items: [
          "Recipe and macro generation retried automatically after network hiccups.",
          "Email confirmation and password reset worked correctly, with a new screen to set a fresh password.",
          "Smoother assistant conversations, clearer error messages and a range of stability fixes.",
        ],
      },
    ],
  },
  {
    version: "1.0",
    date: "2026-06-17",
    source: "app-store-version-history",
    summary: "The first version of PrepWise on the App Store.",
  },
];
