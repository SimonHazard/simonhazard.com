export const translations = {
  // Site
  "site.name": "Simon Hazard",
  "site.role": "Full-stack software engineer",
  "site.skipToContent": "Skip to content",
  "site.home": "Simon Hazard — Home",

  // Navigation
  "nav.label": "Main navigation",
  "nav.breadcrumb": "Breadcrumb",
  "nav.home": "Home",
  "nav.projects": "Projects",
  "nav.articles": "Articles",
  "nav.about": "About",
  "nav.devblog": "Devblog",
  "nav.menu": "Menu",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",

  // Links shared by the header menu, the footer and the pages
  "links.github": "GitHub",
  "links.kofi": "Ko-fi",
  "links.resume": "Resume",
  "links.downloadResume": "Download my resume",
  "links.opensInNewTab": "opens in a new tab",

  // Languages of the articles
  "lang.fr": "French",
  "lang.en": "English",

  // Home
  "home.description":
    "Simon Hazard’s projects, technical articles and resume. Simon is a full-stack software engineer working mainly in TypeScript.",
  "home.exploreWork": "See my work",
  "home.selectedWork": "Selected work",
  "home.allProjects": "All projects",
  "home.articles": "Articles",
  "home.allArticles": "All articles",

  // Projects
  "projects.title": "Projects",
  "projects.description": "Projects by Simon Hazard: desktop apps, web apps and multiplayer games.",
  "projects.visit": "Website",
  "projects.download": "Download",
  "projects.source": "Source code",
  "projects.technologies": "technologies",
  "projects.decommissioned": "Decommissioned",

  // Articles
  "articles.title": "Articles",
  "articles.description": "Technical articles by Simon Hazard, in English and French.",
  "articles.all": "All",
  "articles.filterCategory": "Filter by category",
  "articles.filterTag": "Filter by tag",
  "articles.clearFilters": "Clear filters",
  "articles.noResults": "No articles found.",
  "articles.countOne": "1 article",
  "articles.countOther": "{count} articles",
  "articles.back": "All articles",
  "articles.aiAssisted": "AI-assisted",
  "articles.aiAssistedDescription": "I wrote this article and used AI to help with the wording.",

  // Devblog
  "devblog.title": "Devblog",
  "devblog.description": "Simon Hazard’s notes on building his projects.",
  "devblog.subtitle": "Notes on what I’m building.",
  "devblog.empty": "No posts yet.",
  "devblog.readArticles": "Read articles",

  // About
  "about.title": "About",
  "about.description":
    "Simon Hazard is a full-stack software engineer who works mainly in TypeScript.",
  "about.p1":
    "I’m Simon, a full-stack software engineer. I work mostly in TypeScript, and I especially enjoy building interfaces.",
  "about.p2":
    "I built a browser version of Undercover to play with friends. My desktop app MemeOver lets friends send memes straight to each other’s screens through Discord.",
  "about.p3": "I’m into video games and board games.",

  // Theme
  "theme.label": "Theme",
  "theme.toDark": "Switch to dark theme",
  "theme.toLight": "Switch to light theme",

  // Meta
  "meta.defaultDescription":
    "Portfolio of Simon Hazard, full-stack software engineer: projects, articles and resume.",
} as const;

export type TranslationKey = keyof typeof translations;
