export const THEME = {
  light: {
    bg: "#F7F6F3",
    card: "#FFFFFF",
    sidebar: "#FFFFFF",
    text: "#1A1917",
    sub: "#6B6A66",
    border: "#E5E3DC",
    accent: "#D4A853",
    accentText: "#92700E",
    accentBg: "#FDF4E3",
    danger: "#C0392B",
    dangerBg: "#FDEDEC",
    success: "#27AE60",
    successBg: "#EAFAF1",
    nav: "#2C2B28",
    navText: "#FFFFFF",
    input: "#FFFFFF",
    inputBorder: "#D4D2CA",
    tag: "#EDE9DE",
    tagText: "#5C5A53",
    pinned: "#FFF8ED",
    shadow: "0 2px 12px rgba(0,0,0,0.08)",
  },
  dark: {
    bg: "#1A1917",
    card: "#242320",
    sidebar: "#1F1E1B",
    text: "#F0EEE8",
    sub: "#9B9891",
    border: "#333230",
    accent: "#D4A853",
    accentText: "#F0C060",
    accentBg: "#2A2418",
    danger: "#E74C3C",
    dangerBg: "#2C1810",
    success: "#2ECC71",
    successBg: "#0E2318",
    nav: "#141412",
    navText: "#F0EEE8",
    input: "#2A2926",
    inputBorder: "#3A3835",
    tag: "#2E2D29",
    tagText: "#A09D96",
    pinned: "#261F0E",
    shadow: "0 2px 12px rgba(0,0,0,0.4)",
  },
};

export const INITIAL_NOTES = [
  {
    id: "n1",
    title: "Project Kickoff",
    content:
      "Discussed goals for Q3. Focus on user retention metrics and dashboard improvements.\n\nNext steps:\n- Design mockups by Friday\n- Backend API review next week",
    tags: ["work", "planning"],
    pinned: true,
    favorite: false,
    createdAt: Date.now() - 86400000 * 5,
    updatedAt: Date.now() - 86400000 * 2,
  },
  {
    id: "n2",
    title: "Book Recommendations",
    content:
      "1. Atomic Habits - James Clear\n2. Deep Work - Cal Newport\n3. The Psychology of Money - Morgan Housel\n\nAll available at the local library.",
    tags: ["personal", "reading"],
    pinned: false,
    favorite: true,
    createdAt: Date.now() - 86400000 * 3,
    updatedAt: Date.now() - 86400000 * 3,
  },
  {
    id: "n3",
    title: "Recipe: Pasta al Limone",
    content:
      "Ingredients:\n- 400g spaghetti\n- 2 lemons (zest + juice)\n- 100ml heavy cream\n- Parmesan, fresh basil\n\nCook pasta, reduce cream with lemon, toss together.",
    tags: ["personal", "food"],
    pinned: false,
    favorite: true,
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000 * 1,
  },
  {
    id: "n4",
    title: "React Performance Tips",
    content:
      "- Use React.memo for expensive components\n- useMemo for computed values\n- useCallback for stable function refs\n- Virtualize long lists with react-window\n- Code-split with React.lazy()",
    tags: ["work", "dev"],
    pinned: true,
    favorite: false,
    createdAt: Date.now() - 86400000 * 1,
    updatedAt: Date.now() - 3600000,
  },
  {
    id: "n5",
    title: "Weekend Plans",
    content:
      "Saturday: Farmers market in the morning, gym at 3pm.\nSunday: Visit parents, movie night.\n\nDon't forget to pick up coffee beans!",
    tags: ["personal"],
    pinned: false,
    favorite: false,
    createdAt: Date.now() - 7200000,
    updatedAt: Date.now() - 7200000,
  },
];

export const DEMO_USER = {
  id: "u1",
  name: "Alex Morgan",
  email: "alex@example.com",
  password: "demo1234",
  avatar: null,
  bio: "Product designer & developer. Love coffee and clean code.",
  joinedAt: "January 2024",
};

export const STORAGE_KEY = "smart_notes_state";
export const USERS_STORAGE_KEY = "smart_notes_users";
export const DEMO_USER_STORAGE_KEY = "smart_notes_demo_user";
