/**
 * Single source of truth for all portfolio projects.
 *
 * To add a new project, just append an object to `projectsData` below:
 * - type: "production"  -> shown in the top Real-World Projects grid
 * - type: "school"      -> shown in the interactive CardSwap stack (labeled School)
 * - type: "personal"    -> shown in the interactive CardSwap stack (labeled Personal)
 *
 * Indices (01, 02, ...), counts, range labels, and "View More" toggles
 * are all calculated automatically—no UI edits needed.
 */

export const projectsData = [
  // --- Real-World Production Projects ---
  {
    id: "oh-good",
    type: "production",
    company: "TAM79",
    status: "Live",
    label: "SaaS Platform • TAM79",
    pname: "Oh Good — Influencer Marketing Platform",
    img: "https://www.dropbox.com/scl/fi/gcdatw5lo9rpklf4m8bvj/Pasted-image-copy-5.png?rlkey=kyw2wbwzwpoqmj0zn0yfnuze6&st=3j3m8nkd&raw=1",
    description:
      "Contributed at TAM79 to a multilingual (EN/KR/MM) influencer marketing platform featuring dual Advertiser and Creator portals, creator discovery filters, and campaign management workflows.",
    link: "https://oh-good.net/",
    icons: ["fa-brands fa-wordpress", "fa-brands fa-js", "fa-brands fa-php"],
  },
  {
    id: "hot-deal",
    type: "production",
    company: "TAM79",
    status: "Live",
    label: "E-Commerce • TAM79",
    pname: "Hot Deal — Flash Sale & Auction Marketplace",
    img: "https://www.dropbox.com/scl/fi/og5e65ixjltdahbx8pexr/Pasted-image-copy-4.png?rlkey=3pkndzc63c1i0szkdvhr23w54&st=qb4k25zg&raw=1",
    description:
      "Contributed at TAM79 to a production e-commerce storefront featuring limited-time flash deals, live product auctions, instant search filtering, and cart management.",
    link: "https://hot-deal.shop/",
    icons: ["fa-brands fa-wordpress", "fa-brands fa-js", "fa-brands fa-php"],
  },
  {
    id: "son-coop",
    type: "production",
    company: "TAM79",
    status: "Live",
    label: "Cultural Platform • TAM79",
    pname: "Pogeunhanson Cooperative — Local Culture Network",
    img: "https://www.dropbox.com/scl/fi/cavjxbv7g1edbpfyd1aun/Pasted-image-copy-6.png?rlkey=uig6g261ibdmtcjkqqnsisyps&st=mn3zlkzy&raw=1",
    description:
      "Contributed at TAM79 to the web platform for Pogeunhanson Cooperative in Daejeon, uniting six local heritage brands—from cafes and craft studios to galleries and travel experiences—under a cohesive brand showcase and interactive space explorer.",
    link: "https://son-coop.kr/",
    icons: ["fa-brands fa-wordpress", "fa-brands fa-react", "fa-brands fa-js"],
  },
  // --- School & Personal Projects (CardSwap Stack) ---
  {
    id: "ai-chatbot",
    type: "personal",
    label: "Chatbot",
    pname: "AI Chatbot",
    img: "https://www.dropbox.com/scl/fi/pltg67e1mb8n01rjpua09/Pasted-image.png?rlkey=msrzd0wni6apult5akhn7tf5c&st=75ljtzmy&raw=1",
    description:
      "A modern AI-powered chatbot built for personal Q&A and workflows. All core algorithms are implemented; live API responses are paused due to API hosting limits.",
    link: "https://teal-chebakia-4bab69.netlify.app/",
    icons: ["fab fa-html5", "fab fa-css3-alt", "fab fa-node-js"],
  },
  {
    id: "food-donation",
    type: "school",
    label: "System Design",
    pname: "Food Donation Matching System",
    img: "https://www.dropbox.com/scl/fi/k04bwm5m7115hpzzstl29/Pasted-image-copy.png?rlkey=ueiltmnp5q83snup9xzmtw0ec&st=qyeclj6m&raw=1",
    description:
      "An algorithm-based platform that connects food donors with local charities to minimize food waste and streamline distribution.",
    link: "https://stalwart-pavlova-fea142.netlify.app/",
    icons: ["fab fa-js", "fab fa-html5", "fab fa-css3-alt"],
  },
  {
    id: "game-leaderboard",
    type: "personal",
    label: "Dashboard Design",
    pname: "Game Leaderboard Ranking Dashboard",
    img: "https://www.dropbox.com/scl/fi/cd1zh58ieq3xkfqnrnhcc/Pasted-image-copy-2.png?rlkey=s9ekj3u60aym07hhtgnzwnwnm&st=q8hjxys1&raw=1",
    description:
      "A real-time competitive ranking system featuring live score updates, player statistics tracking, and dynamic data filtering powered by Supabase.",
    link: "https://phyopoke-hln200ihg-saw-bone-htets-projects.vercel.app/",
    icons: ["fa-brands fa-react"],
  },
  {
    id: "multi-notepad",
    type: "school",
    label: "Full-Stack",
    pname: "Multi-Notepad Cloud Platform",
    img: "https://www.dropbox.com/scl/fi/ouzl4hnj237s1sdlcrgpc/Pasted-image-copy-3.png?rlkey=zq2j4g0lqkq61eae904u7e1sf&st=2c4oys1r&raw=1",
    description:
      "A type-safe productivity tool built with React.ts and Express.js. Features secure Firebase Authentication and a flexible MongoDB schema for organized, persistent note management.",
    link: "https://mutinotepad.netlify.app/",
    icons: ["fa-brands fa-react", "fab fa-node-js"],
  },
];
