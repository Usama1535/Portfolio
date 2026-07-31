import { Project } from "./types";

// ============================================================================
// PROJECT CONFIG
// This is the single file to edit when adding, removing, or updating projects.
// Each object below drives: the homepage card, the /projects/[slug] detail
// page, and the "related projects" suggestions. Drop real screenshots into
// /public/images/projects/<slug>/ and update the paths below.
// ============================================================================

export const PROJECTS: Project[] = [
  {
    slug: "merabill",
    title: "MeraBill",
    tagline: "Point-of-sale billing for local shops, in the language they speak",
    category: "software",
    status: "Live",
    year: "2026",
    role: "Solo developer: product design, billing engine, i18n system, print layout",
    coverImage: "/images/projects/merabill/cover.jpg",
    thumbnail: "/images/projects/merabill/thumb.jpg",
    logo: "/images/projects/merabill/logo.png",
    hasRealScreenshots: true,
    githubUrl: "",
    liveUrl: "",
    shortDescription:
      "A lightweight billing and inventory app built for small shop owners who need fast, printable receipts without expensive POS software.",
    overview:
      "MeraBill is a point-of-sale and billing tool built for small retail shops, the kind of store that currently writes receipts by hand or uses a notebook ledger. It lets an owner set up their shop profile once, keep a product catalog, build a bill by picking items, and print a clean receipt in seconds. The whole interface is available in English, Urdu, and Punjabi, so it works for the person actually behind the counter, not just an English-speaking manager.",
    problem:
      "Most billing software sold in Pakistan is either priced for medium-sized businesses, requires an internet connection and subscription, or is only available in English. A shopkeeper running a single counter needs something that opens instantly, works offline, and prints a receipt that looks professional, without a training manual.",
    targetUsers:
      "Independent shop owners and counter staff running general stores, pharmacies, or small retail outlets, particularly those more comfortable working in Urdu or Punjabi than English.",
    keyFeatures: [
      "One-time shop setup: name, currency symbol, phone, and address baked into every receipt",
      "Product catalog with instant search while building a bill",
      "Cart-style bill builder with live subtotal and grand total",
      "One-click bill generation with a print-ready receipt layout",
      "Full bill history: reprint or review any past sale",
      "Interface fully translated into English, Urdu, and Punjabi",
    ],
    workflow: [
      { label: "Sign up", detail: "Create an account with an email and password." },
      { label: "Set up shop", detail: "Enter shop name, currency, and contact details once; this becomes the receipt header." },
      { label: "Add products", detail: "Build a catalog of items with names and prices." },
      { label: "Build a bill", detail: "Search and add products to a running cart with quantities." },
      { label: "Generate & print", detail: "Confirm the bill, print the receipt, and it's saved to history automatically." },
    ],
    techStack: [
      { group: "Frontend", items: ["Vanilla JavaScript", "HTML5", "CSS3", "Custom i18n dictionary system"] },
      { group: "Database", items: ["Browser local storage (offline-first, single device)"] },
      { group: "Other", items: ["Print-optimized CSS for receipt layout"] },
    ],
    architecture:
      "MeraBill runs entirely client-side as a single-page app with no backend dependency. State (account, products, bills) lives in local storage, which keeps the app instant and fully usable offline, a deliberate choice for shop counters with unreliable internet. A lightweight state machine drives screen transitions (login → setup → dashboard tabs), and a translation-key system (t(L, key)) swaps every string based on the active language.",
    challenges: [
      {
        problem: "Printed receipts needed to look correct in both left-to-right (English/Punjabi) and right-to-left-influenced Urdu text within the same layout engine.",
        solution: "Built a dedicated print stylesheet and receipt template that adapts text alignment per language rather than relying on the on-screen layout, so the printed output stays clean regardless of active language.",
      },
      {
        problem: "Non-technical users needed to trust the app with sensitive sales data without a server in the loop.",
        solution: "Kept all data local to the device by design, removing an entire category of sync/security concerns for a first version, at the cost of multi-device access.",
      },
    ],
    performance: [
      "No network round-trips for core billing actions: every interaction is instant",
      "Minimal single-file footprint keeps load time near-zero even on low-end devices",
    ],
    security: [
      "All shop and sales data stored locally on-device, never transmitted",
      "Basic credential validation on login/signup with clear inline error messaging",
    ],
    responsive: "Layout adapts from a single-column counter view on mobile to a two-column catalog + bill view on tablets and desktops used at a checkout counter.",
    timeline: [
      { label: "Week 1", detail: "Core billing flow and product catalog" },
      { label: "Week 2", detail: "Print-ready receipt layout and bill history" },
      { label: "Week 3", detail: "Urdu and Punjabi translation system" },
    ],
    futureImprovements: [
      "Optional cloud sync for multi-device shops",
      "Basic inventory alerts when stock runs low",
      "Daily/weekly sales summary reports",
    ],
    gallery: [
      { src: "/images/projects/merabill/screen-1.jpg", alt: "MeraBill login screen" },
      { src: "/images/projects/merabill/screen-2.jpg", alt: "MeraBill product catalog management" },
      { src: "/images/projects/merabill/screen-3.jpg", alt: "MeraBill new bill tab" },
      { src: "/images/projects/merabill/screen-4.jpg", alt: "MeraBill bill builder with items in cart" },
      { src: "/images/projects/merabill/screen-5.jpg", alt: "MeraBill generated receipt" },
      { src: "/images/projects/merabill/screen-6.jpg", alt: "MeraBill bill history" },
      { src: "/images/projects/merabill/screen-7.jpg", alt: "MeraBill settings and language switcher" },
    ],
    uiWalkthrough: [
      {
        screen: "Shop setup",
        purpose: "Capture the shop's identity once so it appears on every receipt.",
        interaction: "Owner enters shop name, currency, phone, and address on first login.",
        behindTheScenes: "Saved to local storage and merged into the print template header for every future bill.",
      },
      {
        screen: "Bill builder",
        purpose: "Assemble a sale quickly at the counter.",
        interaction: "Owner searches the catalog, adds items with quantities, and watches the total update live.",
        behindTheScenes: "Cart state is held in memory and validated against the product catalog before it can be confirmed.",
      },
      {
        screen: "Receipt & history",
        purpose: "Produce a professional printed receipt and keep a record of every sale.",
        interaction: "Owner confirms the bill, prints it, and can reopen any past bill from history to reprint.",
        behindTheScenes: "A print-specific stylesheet renders the receipt layout; the finalized bill is appended to local bill history.",
      },
    ],
  },

  {
    slug: "pakistan-law-assistant",
    title: "Pakistan Law Assistant",
    tagline: "An AI legal assistant that speaks Pakistan's own languages",
    category: "software",
    status: "Prototype",
    year: "2026",
    role: "Solo build (Final Year Project): front-end architecture, chat UI, OTP auth flow, admin dashboard & analytics",
    coverImage: "/images/projects/lawassist/cover.jpg",
    thumbnail: "/images/projects/lawassist/thumb.jpg",
    logo: "/images/projects/lawassist/logo.png",
    hasRealScreenshots: true,
    githubUrl: "",
    liveUrl: "",
    shortDescription:
      "A multilingual AI legal-guidance chat assistant with OTP-verified accounts and a full admin analytics dashboard, built as a final year project.",
    overview:
      "Pakistan Law Assistant is a conversational tool that gives everyday citizens a starting point for legal questions in the language they actually think in: English, Urdu, Punjabi, Pashto, Sindhi, Balochi, or Seraiki. Users register with OTP email verification, then chat with the assistant using text, voice, or by attaching a document or image for context. A companion admin dashboard gives the project owner visibility into how the tool is actually being used: total users, daily logins, daily searches, and full history tables that export to CSV.",
    problem:
      "Legal guidance in Pakistan is often expensive, slow, or simply inaccessible to people who aren't comfortable navigating legal or bureaucratic English. A first-response tool that understands regional languages lowers the barrier to just asking the question.",
    targetUsers:
      "Everyday citizens seeking preliminary legal guidance in their own language, and, via the admin dashboard, the project maintainer monitoring adoption and usage patterns.",
    keyFeatures: [
      "OTP-verified email registration with a countdown-and-resend flow",
      "Chat assistant available in seven languages",
      "Voice input via microphone for hands-free questions",
      "Document (PDF) and image upload for adding context to a question",
      "Admin dashboard with live stats: total users, today's logins, today's searches",
      "Full login and search history tables with CSV export and log clearing",
    ],
    workflow: [
      { label: "Register", detail: "Sign up with name, email, city, and password." },
      { label: "Verify", detail: "Enter the OTP sent to email, with a resend option if it expires." },
      { label: "Choose language", detail: "Pick from seven supported languages for the whole interface." },
      { label: "Ask", detail: "Type, speak, or attach a document/image to ask a legal question." },
      { label: "Admin review", detail: "Project owner logs into a separate dashboard to review usage stats and history." },
    ],
    techStack: [
      { group: "Frontend", items: ["HTML5", "CSS3", "Vanilla JavaScript"] },
      { group: "Auth", items: ["Email + OTP verification flow"] },
      { group: "Other", items: ["Web Speech API (microphone input)", "Client-side file/image attachment handling"] },
    ],
    architecture:
      "The app is split into two shells behind one auth layer: a user-facing chat experience and an admin dashboard. Registration writes to a shared login/search log that the admin panel reads from to render its stat cards and history tables, keeping analytics decoupled from the chat experience itself.",
    challenges: [
      {
        problem: "Supporting seven languages, several with different scripts, inside one consistent chat UI.",
        solution: "Built a language-switching layer around a single interaction model, so every screen (auth, chat, attachments) reads from the same translation system rather than maintaining parallel UIs per language.",
      },
      {
        problem: "OTP verification needed to feel trustworthy and fast, not like a hurdle.",
        solution: "Added a visible countdown timer and a resend action directly in the OTP screen, so users always know what to do next instead of guessing whether the code expired.",
      },
    ],
    performance: [
      "Lightweight vanilla JS front end keeps first load fast even on modest connections",
      "Attachment handling processes files client-side before submission",
    ],
    security: [
      "Two-step registration via OTP reduces fake or mistyped-email accounts",
      "Separate authenticated admin route, isolated from the general user chat flow",
    ],
    responsive: "Chat interface collapses to a single-column mobile layout with a slide-out sidebar; the admin dashboard reflows its stat cards and tables for smaller screens.",
    timeline: [
      { label: "Phase 1", detail: "Auth flow: registration, OTP verification, login" },
      { label: "Phase 2", detail: "Multilingual chat interface with voice and attachments" },
      { label: "Phase 3", detail: "Admin dashboard, analytics, and CSV export" },
    ],
    futureImprovements: [
      "Connect to a real legal-knowledge backend/LLM for live answers",
      "Add role-based access for multiple admins",
      "Expand analytics with language-usage breakdowns",
    ],
    gallery: [
      { src: "/images/projects/lawassist/screen-1.jpg", alt: "Pakistan Law Assistant login screen" },
      { src: "/images/projects/lawassist/screen-2.jpg", alt: "Pakistan Law Assistant registration form" },
      { src: "/images/projects/lawassist/screen-3.jpg", alt: "Admin dashboard overview" },
      { src: "/images/projects/lawassist/screen-4.jpg", alt: "Email OTP verification screen" },
      { src: "/images/projects/lawassist/screen-5.jpg", alt: "Legal assistant chat conversation" },
      { src: "/images/projects/lawassist/screen-6.jpg", alt: "Admin login & search activity logs" },
    ],
    uiWalkthrough: [
      {
        screen: "Registration & OTP",
        purpose: "Create a verified account before using the assistant.",
        interaction: "User fills name, email, city, password, then enters the 6-digit code sent to their email.",
        behindTheScenes: "An OTP is generated and tied to the email with a countdown; login/registration events are logged for the admin dashboard.",
      },
      {
        screen: "Chat assistant",
        purpose: "Ask a legal question and get a response in the chosen language.",
        interaction: "User types, taps the mic to speak, or attaches a PDF/image, then sends.",
        behindTheScenes: "The message and any attachment are packaged and logged as a 'search' event, feeding the admin's search-history table.",
      },
      {
        screen: "Admin dashboard",
        purpose: "Give the maintainer visibility into real usage.",
        interaction: "Admin logs in separately, views stat cards, filters history tables, exports CSV, or clears logs.",
        behindTheScenes: "Reads directly from the shared login/search logs rather than a separate analytics pipeline.",
      },
    ],
  },

  {
    slug: "resumeforge-pro",
    title: "ResumeForge Pro",
    tagline: "20 professional resume templates, one clean editor",
    category: "software",
    status: "Live",
    year: "2026",
    role: "Solo developer: template system architecture, editor UX, export pipeline",
    coverImage: "/images/projects/resumeforge/cover.jpg",
    thumbnail: "/images/projects/resumeforge/thumb.jpg",
    logo: "/images/projects/resumeforge/logo.png",
    hasRealScreenshots: true,
    githubUrl: "",
    liveUrl: "",
    shortDescription:
      "A resume and CV builder with 20+ professional templates spanning academic, medical, creative, and corporate styles, all driven by one structured editor.",
    overview:
      "ResumeForge Pro lets someone build a resume once and preview it instantly across more than twenty distinct templates, from ATS-safe minimal layouts to academic CVs to bold creative portfolios, without re-entering their information. A single structured editor handles experience, education, awards, certifications, and skills, and every template renders that same data in its own visual language.",
    problem:
      "Many resume builders either lock their best templates behind a paywall, or produce visually appealing resumes that fail applicant tracking systems. Job seekers in different fields also need genuinely different formats: a medical CV and a creative portfolio resume shouldn't look the same.",
    targetUsers:
      "Job seekers across industries: corporate applicants who need ATS-safe formatting, academics who need a research-style CV, medical professionals who need board-certification sections, and creatives who want a bolder visual resume.",
    keyFeatures: [
      "20+ templates: Modern, Academic, Medical, Creative, Executive, ATS-safe, and more",
      "Live template switching: content persists as the visual style changes",
      "Structured editor for experience, education, awards, certifications, and skills",
      "Category filters to browse templates by style or use case",
      "One-click export to a downloadable resume",
    ],
    workflow: [
      { label: "Choose a template", detail: "Browse 20+ templates, filterable by category." },
      { label: "Fill the editor", detail: "Enter experience, education, skills, awards, and certifications once." },
      { label: "Preview live", detail: "See the resume render in the selected template in real time." },
      { label: "Switch freely", detail: "Change templates at any point; the same data re-renders instantly." },
      { label: "Download", detail: "Export the finished resume." },
    ],
    techStack: [
      { group: "Frontend", items: ["HTML5", "CSS3", "Vanilla JavaScript"] },
      { group: "Other", items: ["Modular template-rendering engine", "Client-side PDF export"] },
    ],
    architecture:
      "A single data model (name, experience, education, skills, awards, certifications) is kept independent of presentation. Each of the 20+ templates is a rendering function that maps that same data model onto its own layout and styling, so adding a new template never touches the editor, and editing content never touches template code.",
    challenges: [
      {
        problem: "Twenty visually distinct templates all needed to stay correct as the underlying data model evolved.",
        solution: "Strictly separated data from presentation so every template consumes the same shape of data; new fields update all templates at once instead of requiring twenty separate edits.",
      },
      {
        problem: "Some templates needed to remain strictly ATS-safe (no columns, no icons-as-content) while others were intentionally bold and visual.",
        solution: "Tagged templates by category (e.g. 'ATS Clean' vs 'Creative') so users can filter for the constraint that matters to their application instead of guessing from a thumbnail.",
      },
    ],
    performance: [
      "Client-side rendering keeps template switching instant with no server round-trip",
      "Templates are lightweight DOM/CSS layouts rather than heavy image-based renders",
    ],
    security: [
      "All resume content stays in the browser during editing; nothing is sent to a third party",
    ],
    responsive: "Editor and template gallery reflow to a single-column view on mobile; the live preview scales to remain readable at any screen size.",
    timeline: [
      { label: "Phase 1", detail: "Data model and structured editor" },
      { label: "Phase 2", detail: "First 10 templates and category filtering" },
      { label: "Phase 3", detail: "Remaining templates and export pipeline" },
    ],
    futureImprovements: [
      "Cloud save so users can return to a resume later",
      "AI-assisted bullet point suggestions",
      "Cover letter templates using the same data model",
    ],
    gallery: [
      { src: "/images/projects/resumeforge/screen-1.jpg", alt: "ResumeForge Pro landing page" },
      { src: "/images/projects/resumeforge/screen-2.jpg", alt: "Resume template gallery" },
      { src: "/images/projects/resumeforge/screen-3.jpg", alt: "Structured resume editor" },
      { src: "/images/projects/resumeforge/screen-4.jpg", alt: "CV template gallery" },
      { src: "/images/projects/resumeforge/screen-5.jpg", alt: "Editor filled with sample details" },
    ],
    uiWalkthrough: [
      {
        screen: "Template gallery",
        purpose: "Browse and choose a starting visual style.",
        interaction: "User filters by category (Academic, Creative, ATS-safe, etc.) and selects a template.",
        behindTheScenes: "Selecting a template only changes which rendering function is active; no data is lost or reset.",
      },
      {
        screen: "Structured editor",
        purpose: "Enter resume content once, independent of visual style.",
        interaction: "User fills sections for experience, education, skills, awards, and certifications.",
        behindTheScenes: "Input updates a single shared data object that every template reads from.",
      },
      {
        screen: "Live preview & export",
        purpose: "See the final resume and download it.",
        interaction: "User reviews the rendered template and clicks download.",
        behindTheScenes: "The current template's DOM output is captured and converted into a downloadable file.",
      },
    ],
  },

  {
    slug: "zombie-dash",
    title: "Zombie Dash: Neon Apocalypse",
    tagline: "A neon endless-runner built for one more run",
    category: "software",
    status: "Live",
    year: "2026",
    role: "Solo developer: game design, canvas engine, progression & shop systems",
    coverImage: "/images/projects/zombiedash/cover.jpg",
    thumbnail: "/images/projects/zombiedash/thumb.jpg",
    logo: "/images/projects/zombiedash/logo.png",
    hasRealScreenshots: true,
    githubUrl: "",
    liveUrl: "",
    shortDescription:
      "A Canvas-based neon endless-runner with combo scoring, a cosmetic trail shop, leaderboards, and account progression, built to demonstrate game-loop engineering in the browser.",
    overview:
      "Zombie Dash is a fast, neon-lit endless runner built entirely with HTML5 Canvas. Players chain combos to rack up score, earn coins for surviving longer and playing better, and spend those coins in a trail shop to unlock cosmetic effects. Progress is tracked through an account system (guest, email, or Google sign-in) with a leaderboard, achievements, and lifetime stats.",
    problem:
      "This project exists to prove out a full browser-game loop end to end: rendering, input, difficulty scaling, a progression economy, and account/leaderboard systems: the pieces that separate a tech demo from something people would actually keep playing.",
    targetUsers:
      "Casual browser gamers looking for short, replayable sessions, and, as a portfolio piece, anyone evaluating front-end game engineering skills.",
    keyFeatures: [
      "Custom Canvas-based game loop with combo scoring",
      "Coin economy: earn during runs, spend in the trail shop",
      "Cosmetic trail shop for visual customization",
      "Leaderboard and achievement tracking",
      "Guest, email, or Google sign-in with cloud-style progress sync",
      "Accessibility and performance settings: motion blur, screen shake, sound, FPS display",
    ],
    workflow: [
      { label: "Sign in or play as guest", detail: "Choose an account method or jump straight into a run." },
      { label: "Run", detail: "Dodge and dash through the neon apocalypse, chaining combos." },
      { label: "Earn coins", detail: "Survival time and combos convert into coins at the end of a run." },
      { label: "Spend in the shop", detail: "Unlock new trail cosmetics with earned coins." },
      { label: "Climb the leaderboard", detail: "Best scores and lifetime stats are tracked and compared." },
    ],
    techStack: [
      { group: "Frontend", items: ["HTML5 Canvas", "Vanilla JavaScript", "CSS3"] },
      { group: "Auth", items: ["Guest mode", "Email sign-in", "Google sign-in"] },
      { group: "Other", items: ["Custom game loop & particle/trail rendering"] },
    ],
    architecture:
      "The game runs on a custom loop separating update (physics, spawning, difficulty scaling) from render (Canvas drawing, particle/trail effects), with a settings layer (motion blur, screen shake, FPS counter) that can dial down visual load on request. Progression (coins, unlocks, stats) is tracked independently of the run loop so a game-over screen can settle scores without interrupting gameplay code.",
    challenges: [
      {
        problem: "Keeping the game loop smooth at 60fps while rendering trail and particle effects.",
        solution: "Added performance toggles (motion blur, screen shake) and an FPS display so the game degrades gracefully on lower-end devices instead of just stuttering silently.",
      },
      {
        problem: "Designing a progression loop that feels rewarding in short, replayable sessions.",
        solution: "Tied coin rewards directly to combo performance and built a cosmetic-only shop, so upgrades feel earned without affecting core difficulty or fairness.",
      },
    ],
    performance: [
      "Optional motion blur and screen shake toggles for lower-end hardware",
      "Built-in FPS counter for transparent performance monitoring",
    ],
    security: [
      "Guest mode available with no account required to play",
      "Standard email/Google sign-in isolated from core game state",
    ],
    responsive: "Canvas and HUD scale to fit both desktop and mobile viewports, with touch-friendly controls on smaller screens.",
    timeline: [
      { label: "Phase 1", detail: "Core game loop, movement, and obstacle spawning" },
      { label: "Phase 2", detail: "Combo scoring, coins, and trail shop" },
      { label: "Phase 3", detail: "Accounts, leaderboard, achievements, and settings" },
    ],
    futureImprovements: [
      "Daily challenge runs with fixed seeds for fair leaderboard comparison",
      "More trail and character cosmetics",
      "Mobile-native touch control tuning",
    ],
    gallery: [
      { src: "/images/projects/zombiedash/screen-1.jpg", alt: "Zombie Dash main menu" },
      { src: "/images/projects/zombiedash/screen-2.jpg", alt: "Zombie Dash live gameplay" },
      { src: "/images/projects/zombiedash/screen-3.jpg", alt: "Zombie Dash trail shop" },
      { src: "/images/projects/zombiedash/screen-4.jpg", alt: "Zombie Dash leaderboard" },
      { src: "/images/projects/zombiedash/screen-5.jpg", alt: "Zombie Dash achievements" },
      { src: "/images/projects/zombiedash/screen-6.jpg", alt: "Zombie Dash settings" },
      { src: "/images/projects/zombiedash/screen-7.jpg", alt: "Zombie Dash game over screen" },
    ],
  },
  {
    slug: "ecommerce-platform-management",
    title: "E-commerce Platform Management",
    tagline: "3 years managing seller and vendor accounts across Walmart, eBay, Amazon, and more, coordinated through SellerCloud",
    category: "ecommerce",
    status: "In Progress",
    year: "2023 - 2026",
    role: "E-commerce operations & account manager: order fulfillment, listing optimization, pricing, and seller performance across multiple marketplace platforms",
    coverImage: "/images/projects/ecommerce-platform-management/sellercloud-dashboard.jpg",
    thumbnail: "/images/projects/ecommerce-platform-management/ecommerce-illustration.jpg",
    thumbnailFit: "contain",
    platformsImage: "/images/projects/ecommerce-platform-management/platforms-overview.png",
    hasRealScreenshots: true,
    githubUrl: "",
    liveUrl: "",
    shortDescription:
      "Three years of hands-on e-commerce account management across Walmart, eBay, and Amazon Vendor Central: order operations, listing quality, pricing, and seller performance, coordinated through SellerCloud.",
    overview:
      "This isn't a single app; it's three years of operational e-commerce work managing seller and vendor accounts across multiple marketplaces: Walmart Marketplace, eBay (multiple stores), and Amazon Vendor Central, with day-to-day order and inventory operations tied together through SellerCloud, a multi-channel commerce platform. The work spans processing and tracking orders, resolving returns and disputes, coordinating fulfillment and purchase orders, keeping listings compliant and competitively priced, and monitoring the seller-health metrics each platform uses to gate visibility and badges.",
    problem:
      "Every marketplace grades sellers on hard numbers: on-time delivery, cancellation rate, response rate, content quality, price competitiveness, and getting all of them into the green, on every platform at once, takes daily attention most brands don't have time to give. Running several marketplaces simultaneously also means several different dashboards, fee structures, and inventory pipelines to reconcile, which is exactly what a multi-channel tool like SellerCloud is built to unify.",
    targetUsers:
      "Brands and sellers running stores across multiple marketplaces (Walmart, eBay, Amazon) who need day-to-day, cross-platform account and inventory management rather than one-off consulting.",
    keyFeatures: [
      "Full order lifecycle tracking across Unshipped, Shipped, and Cancelled queues on every platform",
      "Multi-channel order and inventory coordination through SellerCloud (new orders, shipped orders, purchase orders, FBA inbound shipments, restock alerts)",
      "Returns, disputes, and claims resolution across marketplaces",
      "Daily monitoring of seller performance metrics against each platform's own seller-tier thresholds",
      "Listing quality and pricing competitiveness audits (Walmart Content Quality & Price Competitiveness scores)",
      "Vendor-side retail analytics on Amazon Vendor Central (shipped COGS, sellable/unsellable units, customer returns)",
    ],
    workflow: [
      { label: "Audit", detail: "Review each platform account's current standing against its own seller-health metrics." },
      { label: "Fix", detail: "Resolve catalog, pricing, and compliance issues dragging metrics down, platform by platform." },
      { label: "Operate", detail: "Manage day-to-day orders, returns, disputes, and purchase orders, unified through SellerCloud where possible." },
      { label: "Monitor", detail: "Track on-time delivery, cancellation rate, response rate, and content quality daily on every platform." },
      { label: "Grow", detail: "Layer in pricing and advertising adjustments to push each account toward its next seller tier." },
    ],
    techStack: [
      { group: "Other", items: ["Walmart Seller Center", "eBay Seller Hub", "Amazon Vendor Central", "SellerCloud (multi-channel order & inventory management)", "Listing & pricing tools", "Advertising & growth dashboards"] },
    ],
    architecture:
      "Day-to-day operations run through SellerCloud, which centralizes new orders, shipped orders, purchase orders, FBA inbound shipments, and restock alerts across channels in one dashboard. Each individual marketplace (Walmart Seller Center, eBay Seller Hub, Amazon Vendor Central) is still monitored directly for its own seller-health metrics and analytics, since tier scoring and vendor analytics aren't fully exposed through the aggregator, so operations run on two layers: SellerCloud for unified fulfillment and inventory, and native dashboards for platform-specific compliance and growth metrics.",
    challenges: [
      {
        problem: "On Walmart Marketplace, Content Quality Score and Price Competitiveness Score were sitting below the thresholds needed for the next seller tier (77.67% and 80.05% against a 75% Pro Seller bar, with other metrics still short).",
        solution: "Ran systematic listing audits (tightening content and adjusting pricing), which moved Walmart's own Historical Price Performance tracking up to 80.34% price competitiveness.",
      },
      {
        problem: "Running several marketplaces at once means reconciling inventory and orders across systems that don't talk to each other natively.",
        solution: "Used SellerCloud as the coordination layer for orders, purchase orders, and inventory restocking, while still tracking each platform's native seller-health dashboard directly for compliance.",
      },
    ],
    performance: [
      "Maintained 100% on-time delivery and 0% cancellation rate on Walmart Marketplace",
      "Held eBay seller status at Top Rated across multiple stores, with 99.7% positive feedback on one store (14,890 ratings)",
      "Managed Amazon Vendor Central retail analytics with a 12,818-unit sellable inventory position and only 8 customer returns in a 10-day window",
    ],
    security: [
      "Access to seller and vendor accounts kept within each platform's own permission model",
      "Order, inventory, and customer data handled only within each platform or SellerCloud, never exported off-platform",
    ],
    responsive: "All account management is done through each platform's own web dashboard (Walmart Seller Center, eBay Seller Hub, Amazon Vendor Central, SellerCloud) across desktop and tablet.",
    timeline: [
      { label: "2023", detail: "Took over account operations and stabilized order management" },
      { label: "2024", detail: "Brought multi-channel operations onto SellerCloud; focused on Walmart listing quality and pricing audits" },
      { label: "2025 - 2026", detail: "Ongoing performance monitoring across eBay, Walmart, and Amazon Vendor Central" },
    ],
    futureImprovements: [
      "Expand advertising spend efficiency analysis across all platforms",
      "Automate recurring listing-quality audits",
      "Bring on additional marketplace and vendor accounts",
    ],
    gallery: [
      { src: "/images/projects/ecommerce-platform-management/walmart-pro-seller-metrics.jpg", alt: "Walmart Seller Center: Pro Seller tier metrics" },
      { src: "/images/projects/ecommerce-platform-management/walmart-performance.jpg", alt: "Walmart Seller Center: performance standards dashboard" },
      { src: "/images/projects/ecommerce-platform-management/walmart-listing-quality.jpg", alt: "Walmart Seller Center: listing quality trends" },
      { src: "/images/projects/ecommerce-platform-management/ebay-manage-orders.jpg", alt: "eBay Seller Hub: manage all orders" },
      { src: "/images/projects/ecommerce-platform-management/ebay-seller-hub-overview.jpg", alt: "eBay Seller Hub: overview dashboard" },
      { src: "/images/projects/ecommerce-platform-management/ebay-seller-level-top-rated.jpg", alt: "eBay: Top Rated seller level" },
      { src: "/images/projects/ecommerce-platform-management/ebay-ads-impact.jpg", alt: "eBay: advertising campaign impact" },
      { src: "/images/projects/ecommerce-platform-management/sellercloud-dashboard.jpg", alt: "SellerCloud: multi-channel operations dashboard" },
      { src: "/images/projects/ecommerce-platform-management/amazon-vendor-central-retail-analytics.jpg", alt: "Amazon Vendor Central: retail analytics" },
      { src: "/images/projects/ecommerce-platform-management/amazon-vendor-central-growth-opportunities.jpg", alt: "Amazon Vendor Central: growth opportunities" },
      { src: "/images/projects/ecommerce-platform-management/amazon-vendor-central-report.jpg", alt: "Amazon Vendor Central: shipped revenue report" },
    ],
    commerceFeatures: [
      "Order management (Unshipped, Shipped, Cancelled, All) across every platform",
      "Multi-channel inventory and purchase order coordination via SellerCloud",
      "Returns, disputes, and claims handling",
      "Seller performance & tier metrics monitoring (Walmart, eBay)",
      "Pricing competitiveness management",
      "Listing content quality optimization",
      "Advertising and growth oversight",
      "Analytics and performance reporting",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: Project["category"]) {
  return PROJECTS.filter((p) => p.category === category);
}

export function getRelatedProjects(currentSlug: string, count = 2) {
  return PROJECTS.filter((p) => p.slug !== currentSlug).slice(0, count);
}
