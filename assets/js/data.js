/**
 * Structured portfolio, creator, and writing data for deepakdeon.in
 * Authentic inventory gathered from live pages.
 */

export const PROFILE = {
  brand: "DEON.",
  name: "Deepak Deon",
  location: "Kochi, Kerala, India",
  roles: ["Tech enthusiast", "Android developer", "Bot developer", "Content creator", "Photographer"],
  tagline: "I build practical Android apps, privacy-first web tools, and share Malayalam & English tech content.",
  bio: [
    "I'm a tech enthusiast and content creator from Kochi, Kerala — helping people solve everyday tech problems with simple tools and clear explanations is something I truly love.",
    "My journey began years ago writing tech posts for Android Community on Facebook. Today, I build Android apps & web utilities, share tech reels on Instagram, and run the DeonWrites community on Telegram.",
    "I also love photographing everyday moments — and when a photo isn't enough, I write short stories and memoirs in Malayalam and English."
  ],
  stats: [
    { value: "50K+", label: "Instagram followers", accent: "pink", href: "https://instagram.com/deepak.deon" },
    { value: "15K+", label: "Telegram subscribers", accent: "cyan", href: "https://t.me/DeonWrites" },
    { value: "17+", label: "Android & Web builds", accent: "lime", href: "/apps/" },
    { value: "380K+", label: "Article & story reads", accent: "violet", href: "/articles/" }
  ]
};

export const APPS = [
  {
    id: "deonism",
    name: "DEONISM",
    version: "v1.8v7",
    category: "Social & Media",
    short: "First Malayalam WhatsApp sticker pack app",
    description: "Launched in Nov 2018 with RedLizard and crossed 1 lakh+ downloads. Features 46 curated sticker packs and 1,186 Malayalam stickers.",
    highlights: ["1 Lakh+ Downloads", "46 Packs · 1,186 Stickers", "2018 Pioneer"],
    accent: "lime",
    initials: "DN",
    featured: true,
    github: "https://github.com/D30N/DEONISM",
    apk: "https://github.com/D30N/DEONISM/releases/download/v1.8v7/DEONISM-1.8v7.apk"
  },
  {
    id: "tap-expense",
    name: "Tap Expense",
    version: "v1.0",
    category: "Finance",
    short: "Double-tap back of phone to log expenses to Google Sheets",
    description: "Trigger a floating quick-expense form by double-tapping the back of your phone. Entries save directly into monthly tabs of your own Google Sheet — zero ads.",
    highlights: ["Back-Tap Gesture", "Google Sheets Sync", "Ad-Free"],
    accent: "violet",
    initials: "TE",
    featured: true,
    github: "https://github.com/D30N/TapExpense",
    apk: "https://github.com/D30N/TapExpense/releases/download/v1.0/TapExpense-1.0.apk"
  },
  {
    id: "group-xpense",
    name: "Group Xpense",
    version: "v1.0.3",
    category: "Finance",
    short: "100% offline group trip & roommate bill splitter",
    description: "Split expenses effortlessly on trips, in hostels, or at events. Supports custom currencies, equal or custom splits, and an instant settle-up list with no account needed.",
    highlights: ["100% Offline", "Custom Splits", "No Account Needed"],
    accent: "cyan",
    initials: "GX",
    featured: true,
    github: "https://github.com/D30N/GroupXpense",
    apk: "https://github.com/D30N/GroupXpense/releases/download/v1.0.3/GroupXpense-1.0.3.apk"
  },
  {
    id: "borrowtrack",
    name: "BorrowTrack",
    version: "v1.3.6",
    category: "Finance",
    short: "Offline IOU tracker for lent (കൊടുത്തത്) & borrowed (വാങ്ങിയത്)",
    description: "Track lent and borrowed money completely offline with dedicated home-screen widgets, partial repayment logs, due-date reminders, and full history.",
    highlights: ["Home Widgets", "Malayalam Support", "Due Reminders"],
    accent: "amber",
    initials: "BT",
    featured: true,
    github: "https://github.com/D30N/BorrowTrack",
    apk: "https://github.com/D30N/BorrowTrack/releases/download/v1.3.5/BorrowTrack-1.3.5.apk"
  },
  {
    id: "pdftoword",
    name: "PdfToWord",
    version: "v1.0.25",
    category: "Utilities",
    short: "Local Malayalam PDF to .docx converter",
    description: "Converts text-based Malayalam PDFs into editable Word (.docx) documents locally on device, preserving line spacing and applying clean Malayalam fonts automatically.",
    highlights: ["Malayalam Fonts", "On-Device Local", "Preserves Spacing"],
    accent: "pink",
    initials: "PW",
    featured: false,
    github: "https://github.com/D30N/PdfToWord",
    apk: "https://github.com/D30N/PdfToWord/releases/download/v1.0.25/PdfToWord-1.0.25.apk"
  },
  {
    id: "instaw-live",
    name: "InstaW Live",
    version: "v1.2.4",
    category: "Widgets",
    short: "Live Instagram follower counter home-screen widget",
    description: "Clean home-screen widget showing your live Instagram follower count with ~15-minute auto-refresh, tap-to-refresh, light/dark system theme, and weekly growth pill.",
    highlights: ["Auto-Refresh Widget", "Weekly Growth Pill", "Light & Dark"],
    accent: "pink",
    initials: "IW",
    featured: false,
    github: "https://github.com/D30N/InstaW-Live",
    apk: "https://github.com/D30N/InstaW-Live/releases/download/v1.2.4/InstaWLive-1.2.4.apk"
  },
  {
    id: "youtuw-live",
    name: "YoutuW Live",
    version: "v1.0.3",
    category: "Widgets",
    short: "Live YouTube subscriber tracker & milestone widget",
    description: "Powered by YouTube Data API v3 with an in-app 1-minute live counter, daily gain/loss tracking, milestone progress bar, and auto-refreshing home widget.",
    highlights: ["Data API v3", "Milestone Bar", "1-Min In-App"],
    accent: "amber",
    initials: "YW",
    featured: false,
    github: "https://github.com/D30N/YoutuWLive",
    apk: "https://github.com/D30N/YoutuWLive/releases/download/v1.0.3/YoutuWLive-1.0.3.apk"
  },
  {
    id: "choplight",
    name: "ChopLight",
    version: "v1.0.3",
    category: "Utilities",
    short: "Moto-style chop gesture flashlight toggle",
    description: "Toggle your phone's flashlight with a single or double chop gesture. Features accelerometer tuning, sensitivity slider, screen-off listening, and live motion meter.",
    highlights: ["Chop Gesture", "Screen-Off Mode", "Live Motion Meter"],
    accent: "lime",
    initials: "CL",
    featured: false,
    github: "https://github.com/D30N/ChopLight",
    apk: "https://github.com/D30N/ChopLight/releases/download/v1.0.3/ChopLight-1.0.3.apk"
  },
  {
    id: "dns-toggle",
    name: "DNS Toggle",
    version: "v1.3.6",
    category: "Utilities",
    short: "One-tap Private DNS ON/OFF tile & widgets",
    description: "Switch Private DNS with a single tap via square/round home widgets or Quick Settings tile. Supports custom hostnames plus AdGuard, Cloudflare, Google, and Quad9 presets.",
    highlights: ["Quick Settings Tile", "AdGuard & Cloudflare", "1-Tap Toggle"],
    accent: "cyan",
    initials: "DS",
    featured: false,
    github: "https://github.com/D30N/DNSToggle",
    apk: "https://github.com/D30N/DNSToggle/releases/download/v1.3.6/DNSToggle-1.3.6.apk"
  },
  {
    id: "mollywood-search",
    name: "MollywoodSearchApp",
    version: "v2.3.2",
    category: "Social & Media",
    short: "Search, stream & download from @MollywoodSearchBot",
    description: "Dedicated Telegram client for browsing, streaming, and downloading Malayalam movies via @MollywoodSearchBot with phone/OTP/2FA login and pause/resume downloads.",
    highlights: ["Stream & Download", "Pause / Resume", "Notifications"],
    accent: "violet",
    initials: "MS",
    featured: false,
    github: null,
    apk: "https://deepakdeon.in/mollywoodsearchbot/MollywoodSearchApp-2.3.2.apk"
  }
];

export const WEBSITES = [
  {
    id: "palaikari",
    name: "Palaikari Fish Farm",
    type: "Booking Website",
    category: "Client & Business",
    short: "Matsyafed aqua-tourism booking & showcase (Govt. of Kerala)",
    description: "Official online booking portal for Palaikari Fish Farm & Aqua Tourism Centre. Includes photo showcase, EN/ML language switch, ticket & add-on booking, and WhatsApp UPI verification.",
    tags: ["EN / ML", "Booking Flow", "Tourism"],
    url: "https://palaikari.deepakdeon.in",
    displayUrl: "palaikari.deepakdeon.in",
    featured: true,
    previewTheme: "linear-gradient(135deg, #0b3b49 0%, #0f172a 100%)",
    previewAccent: "#38bdf8",
    previewHeadline: "പാലായ്ക്കരി ഫിഷ് ഫാം"
  },
  {
    id: "followcheck",
    name: "Instagram Follow Back Checker",
    type: "Privacy Web Tool",
    category: "Privacy Web Tools",
    short: "Client-side ZIP analyzer to find who doesn't follow you back",
    description: "Drop your Instagram data export ZIP to spot non-followers in seconds. 100% browser-side — zero server uploads, no IG login required, CSV/TXT export, and EN/ML switch.",
    tags: ["100% Client-Side", "ZIP Parser", "EN / ML"],
    url: "https://followcheck.deepakdeon.in/",
    displayUrl: "followcheck.deepakdeon.in",
    featured: true,
    previewTheme: "linear-gradient(135deg, #1e132f 0%, #12121a 100%)",
    previewAccent: "#ff7ad9",
    previewHeadline: "Who doesn't follow you back?"
  },
  {
    id: "ejtt",
    name: "EJ Table Tennis Tournament",
    type: "Live Points Table",
    category: "Live & Feeds",
    short: "Real-time tournament standings backed by Google Sheets",
    description: "Built for EJ's Fitness 7th Anniversary tournament. Auto-refreshes every 15 seconds from Google Sheets with group-stage standings and points difference.",
    tags: ["15s Live Sync", "Google Sheets", "Sports"],
    url: "https://ejtt.deepakdeon.in/",
    displayUrl: "ejtt.deepakdeon.in",
    featured: true,
    previewTheme: "linear-gradient(135deg, #0c2218 0%, #10141d 100%)",
    previewAccent: "#c8f542",
    previewHeadline: "Group A · Live Standings"
  },
  {
    id: "pdftools",
    name: "PDF Editor",
    type: "Privacy Web Tool",
    category: "Privacy Web Tools",
    short: "Edit text inside PDFs or build PDFs from photos locally",
    description: "Browser-based PDF toolkit to modify existing text, add annotations, or merge photos into a PDF without uploading files to any server. Includes EN/ML toggle & dark mode.",
    tags: ["No Upload", "EN / ML", "Dark Mode"],
    url: "https://pdftools.deepakdeon.in/",
    displayUrl: "pdftools.deepakdeon.in",
    featured: false,
    previewTheme: "linear-gradient(135deg, #271a12 0%, #12121a 100%)",
    previewAccent: "#fbbf24",
    previewHeadline: "Client-side PDF Studio"
  },
  {
    id: "phototools",
    name: "Image Compressor",
    type: "Privacy Web Tool",
    category: "Privacy Web Tools",
    short: "Target-KB compression & batch resize for JPG, PNG, WebP",
    description: "Compress images to an exact KB target, resize by width/height/percentage, and download singly or as a ZIP — all locally in your browser with EN/ML support.",
    tags: ["Target KB", "Batch ZIP", "Browser-Only"],
    url: "https://phototools.deepakdeon.in/",
    displayUrl: "phototools.deepakdeon.in",
    featured: false,
    previewTheme: "linear-gradient(135deg, #17182c 0%, #0f1017 100%)",
    previewAccent: "#8b7bff",
    previewHeadline: "JPG · PNG · WebP Optimizer"
  },
  {
    id: "oldbridge",
    name: "Old Bridge Cafe",
    type: "Menu Website",
    category: "Client & Business",
    short: "Weather-reactive cafe menu & location showcase",
    description: "Interactive cafe website featuring a weather-reactive header background, EN/ML language switch, photo+price category grid, swipeable detail cards, and Google review links.",
    tags: ["Weather Header", "EN / ML", "Menu UI"],
    url: "https://oldbridgecafe.deepakdeon.in/",
    displayUrl: "oldbridgecafe.deepakdeon.in",
    featured: false,
    previewTheme: "linear-gradient(135deg, #1f1916 0%, #111015 100%)",
    previewAccent: "#fbbf24",
    previewHeadline: "Old Bridge Cafe · Menu"
  },
  {
    id: "deondeals",
    name: "Deon's Deals",
    type: "Deals Feed",
    category: "Live & Feeds",
    short: "Auto-updated daily Amazon & Flipkart deals with bank offers",
    description: "Curated affiliate deals tracker refreshed daily via GitHub Pages automation, featuring SBI/Axis/ICICI bank-offer strips and live sale countdown timers.",
    tags: ["Auto-Updated", "Bank Offers", "Countdowns"],
    url: "https://deondeals.deepakdeon.in/",
    displayUrl: "deondeals.deepakdeon.in",
    featured: false,
    previewTheme: "linear-gradient(135deg, #251120 0%, #111118 100%)",
    previewAccent: "#ff7ad9",
    previewHeadline: "Daily Deals & Bank Strips"
  }
];

export const REELS = [
  { title: "How to add Malayalam handwritten text on Instagram stories & reels", likes: "221.5K", tag: "Instagram", url: "https://www.instagram.com/reel/C4fuEIXPA3p/" },
  { title: "Music composition using Suno AI", likes: "131.3K", tag: "AI Tools", url: "https://www.instagram.com/reel/C9FQuuvO8Dx/" },
  { title: "Customised notebooks from Classmate by ITC", likes: "114.9K", tag: "Lifestyle", url: "https://www.instagram.com/reel/C7JegXOvkmK/" },
  { title: "Let's steal the vibe", likes: "111.7K", tag: "Creative", url: "https://www.instagram.com/reel/DdgEYzQNYDp/" },
  { title: "WhatsApp View Once saving using Userbot - Part 1", likes: "96.7K", tag: "Userbot", url: "https://www.instagram.com/reel/DLZHUG-yGgL/" },
  { title: "Configure an NFC tag / NFC sticker", likes: "70.1K", tag: "Hardware", url: "https://www.instagram.com/reel/CvjtMtsMzAW/" },
  { title: "Expense calculator", likes: "51.5K", tag: "Productivity", url: "https://www.instagram.com/reel/CwFcZqFNPjF/" },
  { title: "Instagram trending cutout-collage using PicsArt", likes: "50.5K", tag: "Editing", url: "https://www.instagram.com/reel/C-c4Jmiy2NO/" },
  { title: "Speed up Nearby Share", likes: "43.5K", tag: "Android", url: "https://www.instagram.com/reel/CwsEsA-Pw8g/" },
  { title: "Telegram restricted in India? Use a proxy to get access", likes: "40.0K", tag: "Telegram", url: "https://www.instagram.com/reel/DZpRkQPSRYU/" },
  { title: "Turn off these Facebook settings immediately!", likes: "30.9K", tag: "Privacy", url: "https://www.instagram.com/reel/C7_x2Cjvsr-/" },
  { title: "Restore deleted WhatsApp chats from backup", likes: "27.4K", tag: "WhatsApp", url: "https://www.instagram.com/reel/DCWSVVtymG3/" },
  { title: "Crazy website to watch series, movies & animes", likes: "14.4K", tag: "Web", url: "https://www.instagram.com/reel/Db7sZBNNJFh/" },
  { title: "See your pending follow requests on Instagram", likes: "14.2K", tag: "Instagram", url: "https://www.instagram.com/reel/DBT_c8iuBCO/" },
  { title: "ഇന്നൊരു ഉടായിപ്പ് പരിചയപ്പെടാം!", likes: "10.3K", tag: "Awareness", url: "https://www.instagram.com/reel/DDuGUKxNZyi/" },
  { title: "Google Pay Pocket Money (UPI Circle) explained", likes: "7.2K", tag: "Fintech", url: "https://www.instagram.com/reel/DW57NS9Es_p/" },
  { title: "Connect a Bluetooth device via WiFi from PC", likes: "6.2K", tag: "PC Tips", url: "https://www.instagram.com/reel/C50OeEHPK6w/" },
  { title: "Free alternatives to Microsoft & Adobe paid software", likes: "5.2K", tag: "Freeware", url: "https://www.instagram.com/reel/DebL82Bta4L/" },
  { title: "The Instagram feature everyone needs", likes: "4.9K", tag: "Instagram", url: "https://www.instagram.com/reel/C4aojCTvb8b/" },
  { title: "ChatGPT's new voice update feels like a real person - Part 2", likes: "4.5K", tag: "AI", url: "https://www.instagram.com/reel/Db47yPjSUYM/" },
  { title: "Find the people you follow who don't follow you back", likes: "3.1K", tag: "Web Tool", url: "https://www.instagram.com/reel/DYmEpV2yx0r/" },
  { title: "Free unlimited photo & video backup on Google Photos", likes: "3.0K", tag: "Cloud", url: "https://www.instagram.com/reel/C_srJYcS3s1/" },
  { title: "Video editor for Android", likes: "2.9K", tag: "Android", url: "https://www.instagram.com/reel/C9hd9oQC_OC/" },
  { title: "Lalettan welcoming your callers", likes: "2.8K", tag: "Fun", url: "https://www.instagram.com/reel/C5r8IjcPsSk/" },
  { title: "List & cancel all auto-pays linked to your number", likes: "2.8K", tag: "Fintech", url: "https://www.instagram.com/reel/DZZ6O98yWUb/" }
];

export const ARTICLE_CATEGORIES = [
  {
    id: "android",
    name: "Android / Tech",
    count: "51 articles & guides",
    reads: "188,432 reads",
    accent: "lime",
    description: "Deep-dives on Android internals, custom ROMs, APK teardowns, userbots, and everyday digital privacy.",
    articles: [
      {
        slug: "call-forwarding-info-missing",
        num: "01",
        title: "പുതിയ ജനറേഷൻ സ്മാർട്ട് ഫോണുകളിൽ Call Forwarding information എന്തുകൊണ്ട് ഒഴിവാക്കി?",
        date: "Nov 6, 2026",
        readTime: "2 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/android/",
        excerpt: "Why modern Android skins and dialers hide carrier call-forwarding status notifications, and what changed under the hood."
      },
      {
        slug: "android-custom-rom-pros-cons",
        num: "02",
        title: "എന്താണ് Android Custom Rom? കസ്റ്റം റോം ഇൻസ്റ്റാൾ ചെയ്യുന്നത് കൊണ്ടുള്ള ഗുണ-ദോഷങ്ങൾ എന്തൊക്കെയാണ്?",
        date: "Oct 2026",
        readTime: "4 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/android/",
        excerpt: "Unlocking bootloaders, Play Integrity trade-offs, extended software life, and whether custom ROMs still make sense today."
      },
      {
        slug: "apk-vs-play-store-size",
        num: "03",
        title: "Apk ഫയലുകൾക്ക് Play Store ആപ്പുകളെക്കാൾ size കൂടാനുള്ള കാരണം.",
        date: "Sep 2026",
        readTime: "3 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/android/",
        excerpt: "Understanding Android App Bundles (AAB), split APKs by ABI/density, and why universal APKs weigh more."
      },
      {
        slug: "what-is-a-userbot",
        num: "04",
        title: "എന്താണ് യൂസർബോട്ട്? ടെലഗ്രാമിലെയും വാട്സാപ്പിലെയും യൂസർബോട്ടിനെപ്പറ്റി അറിയാം...",
        date: "Aug 2026",
        readTime: "4 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/android/",
        excerpt: "How userbots differ from standard bot APIs, what automation they unlock, and account safety considerations."
      }
    ]
  },
  {
    id: "telegram",
    name: "Posts about Telegram",
    count: "34 articles",
    reads: "201,476 reads",
    accent: "cyan",
    description: "Everything from Telegram vs Telegram X comparisons to account recovery, proxies, and the DeonWrites community.",
    articles: [
      {
        slug: "deonwrites-overview",
        num: "00",
        title: "DeonWrites — Channel Overview (15K+ Community)",
        date: "Pinned",
        readTime: "2 min read",
        lang: "EN/ML",
        liveUrl: "https://deepakdeon.in/telegram/deonwrites-12-16/",
        excerpt: "The story behind DeonWrites on Telegram — daily app drops, tips, and tech discussions."
      },
      {
        slug: "telegram-vs-telegram-x",
        num: "01",
        title: "Telegram ഉം Telegram X ഉം, എന്താണ് വ്യത്യാസം? ഏതാണ് മികച്ചത്?",
        date: "2026",
        readTime: "3 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/telegram/",
        excerpt: "TDLib speed, animations, feature parity, and choosing the right client for your Android phone."
      },
      {
        slug: "is-telegram-complicated",
        num: "02",
        title: "ടെലഗ്രാം complicated ആണോ? വാട്സാപ്പ് പോലെ user friendly അല്ലേ?",
        date: "2026",
        readTime: "3 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/telegram/",
        excerpt: "Breaking down channels, supergroups, cloud drafts, and folders for first-time switchers."
      },
      {
        slug: "telegram-recovery-deletion",
        num: "04",
        title: "ടെലഗ്രാം അക്കൗണ്ട് റിക്കവറി & ഡിലീഷൻ",
        date: "Oct 2026",
        readTime: "3 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/telegram/",
        excerpt: "Step-by-step guide to 2FA recovery emails, lost SIM numbers, and clean account deletion."
      }
    ]
  },
  {
    id: "reels",
    name: "Read my Reels",
    count: "59 articles",
    reads: "Quick written guides",
    accent: "pink",
    description: "Short, readable companions to my Instagram Reels — links, steps, and app references in one place.",
    articles: [
      {
        slug: "voice-only-plans",
        num: "01",
        title: "Jio, Airtel, Vi Voice-Only Plans വന്നു!",
        date: "2026",
        readTime: "2 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/reels/",
        excerpt: "Comparing TRAI-mandated voice & SMS-only recharge plans across Indian telecom operators."
      },
      {
        slug: "tmplayer-telegram-stream",
        num: "02",
        title: "ടെലഗ്രാമിലെ Movies & Files Stream ചെയ്യാൻ Best Client - TMPlayer!",
        date: "2026",
        readTime: "2 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/reels/",
        excerpt: "Stream Telegram media smoothly without downloading full files first."
      },
      {
        slug: "3d-whatsapp-stickers",
        num: "03",
        title: "സ്വന്തം മുഖം വെച്ച് 3D WhatsApp Stickers ഉണ്ടാക്കാം!",
        date: "2026",
        readTime: "2 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/reels/",
        excerpt: "Turn portraits into expressive 3D-styled WhatsApp sticker packs."
      },
      {
        slug: "artcraft-free-suite",
        num: "05",
        title: "Photoshop-ഉം Premiere-ഉം ഇനി Free! ഒരാൾ ഒറ്റയ്ക്ക് ഉണ്ടാക്കിയ ArtCraft",
        date: "2026",
        readTime: "2 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/reels/",
        excerpt: "Exploring browser-based creative suites built as lightweight alternatives to heavy desktop apps."
      }
    ]
  },
  {
    id: "memories",
    name: "Memories",
    count: "45 stories & writings",
    reads: "15,640 reads",
    accent: "violet",
    description: "Personal short stories, nostalgia pieces, and memoirs written when photos alone weren't enough.",
    articles: [
      {
        slug: "school-nosta",
        num: "01",
        title: "സ്കൂൾ നൊസ്റ്റ (School നൊസ്റ്റ)",
        date: "May 7, 2021",
        readTime: "2 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/memories/school-nosta-05-07/",
        excerpt: "876+ reads · Includes audio narration & cover photography from schooldays in Kerala."
      },
      {
        slug: "cricket-nosta",
        num: "02",
        title: "ക്രിക്കറ്റ് നൊസ്റ്റ",
        date: "2021",
        readTime: "3 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/memories/",
        excerpt: "Paddy-field pitches, taped tennis balls, and monsoon evening matches."
      },
      {
        slug: "paris-flowers",
        num: "03",
        title: "പാരീസിലെ പൂക്കൾ",
        date: "2021",
        readTime: "3 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/memories/",
        excerpt: "A short reflective story on travel, quiet streets, and passing seasons."
      },
      {
        slug: "food-allergy",
        num: "04",
        title: "ഫുഡ് അലർജി",
        date: "2021",
        readTime: "2 min read",
        lang: "ML",
        liveUrl: "https://deepakdeon.in/memories/",
        excerpt: "A lighthearted personal tale around food, travel, and unexpected surprises."
      }
    ]
  }
];

export const WHATS_NEW = [
  {
    tag: "Recently Added Website",
    accent: "violet",
    title: "Instagram Follow Back Checker",
    date: "Latest Web Tool",
    summary: "100% browser-based IG ZIP analyzer — check non-followers safely with CSV/TXT export.",
    ctaLabel: "Open Tool",
    href: "https://followcheck.deepakdeon.in/"
  },
  {
    tag: "App Release",
    accent: "lime",
    title: "MollywoodSearchApp v2.3.2",
    date: "Updated Release",
    summary: "Added notifications support, pause/resume downloads, and smoother streaming via @MollywoodSearchBot.",
    ctaLabel: "Download APK",
    href: "https://deepakdeon.in/mollywoodsearchbot/MollywoodSearchApp-2.3.2.apk"
  },
  {
    tag: "Smartphone Picks",
    accent: "amber",
    title: "Handpicked Smartphone Recommendations",
    date: "Updated Nov 2026",
    summary: "Curated budget & mid-range phone recommendation sheet updated regularly for Kerala buyers.",
    ctaLabel: "View Apps & Picks",
    href: "/apps/"
  },
  {
    tag: "New Articles",
    accent: "cyan",
    title: "Call Forwarding Info & Telegram Account Recovery",
    date: "Nov 2026",
    summary: "Two fresh Malayalam deep-dives covering new-gen Android dialer changes and Telegram 2FA recovery.",
    ctaLabel: "Read Articles",
    href: "/articles/"
  },
  {
    tag: "Latest Reels",
    accent: "pink",
    title: "TMPlayer Streaming & Voice-Only Telecom Plans",
    date: "Instagram Reels",
    summary: "Quick Malayalam breakdowns on streaming Telegram files and saving on voice-only recharges.",
    ctaLabel: "Watch on IG",
    href: "https://instagram.com/deepak.deon"
  }
];

export const SOCIALS = [
  { name: "Instagram", handle: "@deepak.deon", meta: "50K+ followers", url: "https://instagram.com/deepak.deon" },
  { name: "Telegram", handle: "@DeonWrites", meta: "15K+ subscribers", url: "https://t.me/DeonWrites" },
  { name: "GitHub", handle: "@d30n", meta: "Open-source APKs & tools", url: "https://github.com/d30n" },
  { name: "YouTube", handle: "Deon Talks", meta: "Tech videos", url: "https://www.youtube.com/@deepak-deon" },
  { name: "Twitter / X", handle: "@iDeeepak", meta: "Quick thoughts", url: "https://twitter.com/iDeeepak" },
  { name: "Facebook", handle: "@iDeeepak", meta: "Community roots", url: "https://facebook.com/iDeeepak" },
  { name: "Spotify", handle: "my playlists", meta: "Music & chill", url: "https://open.spotify.com/user/31oocahzy76wkoagz7qx5pqhyorm" },
  { name: "Snapchat", handle: "@deepak.deon", meta: "Daily snaps", url: "https://snapchat.com/add/deepak.deon" }
];

export const CONTACTS = [
  { title: "WhatsApp", sub: "Quick chat for projects & collabs", action: "Message", url: "https://wa.me/919995376638?text=Hi%20Deon" },
  { title: "Telegram", sub: "Direct DM at @Deonnn", action: "Open TG", url: "https://t.me/Deonnn?text=Hi%20Deon" },
  { title: "Email", sub: "deepakdeon@yahoo.com", action: "Send Mail", url: "mailto:deepakdeon@yahoo.com" },
  { title: "Anonymous Message", sub: "Drop feedback, questions, or ideas", action: "Open Form", url: "https://forms.gle/ByYMNTRxcHeC2mDz5" }
];
