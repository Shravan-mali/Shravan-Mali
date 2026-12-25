const projects = [
  {
    id: "sos-arena",
    indexLabel: "01",
    badge: "Flutter Game",
    badgeColor: "#2563EB",
    metaLine: "Mobile · Offline & Online",
    name: "SOS Arena",
    cursorName: "SOS Arena",
    subtitle:
      "The classic pen-and-paper SOS game rebuilt for phones, with offline play and online matches.",
    description:
      "Quick offline games when you have no signal, online multiplayer when you want a real match, and progress tracking that saves as you win.",
    tags: ["Flutter", "Dart", "Multiplayer", "Game State"],
    role: "Developer",
    platform: "Android / Flutter",
    stack: "Flutter · Dart",
    linkLabel: "Try mini board below",
    linkUrl: "",
    problem: [
      "Most mobile SOS games feel clunky, bury the board under ads, or only let two people pass one phone back and forth.",
      "I wanted one that opens straight into a game offline and still works smoothly for online matches.",
    ],
    approach: [
      "Built a Dart board engine that detects S-O-S lines in every direction after each move.",
      "Kept offline play instant with no sign-up, and wired up online sync for head-to-head rounds.",
      "Added player progression so matches carry forward instead of resetting every time.",
      "Sized buttons and tiles carefully so quick turns feel easy on smaller screens.",
    ],
    result: [
      "A clean, fast SOS game that works anywhere offline and holds up nicely in live matches.",
      "You can test the basic S-O-S rule right inside the 3×3 board above.",
    ],
    metrics: [
      { value: "2 Modes", label: "Offline & Online", color: "#161618" },
      { value: "Flutter", label: "Mobile UI", color: "#f97316" },
      { value: "Instant", label: "Line Checks", color: "#10B981" },
      { value: "Saved", label: "Player Progress", color: "#161618" },
    ],
  },
  {
    id: "feedcrafts",
    indexLabel: "02",
    badge: "AI Video & Automation",
    badgeColor: "#f97316",
    metaLine: "FeedCrafts · YouTube Automation",
    name: "FeedCrafts",
    cursorName: "FeedCrafts",
    subtitle:
      "One platform to draft, edit, automate, and publish YouTube videos.",
    description:
      "Combines AI-assisted video creation, editing controls, YouTube publishing automation, and basic channel stats in a single web workspace.",
    tags: ["React", "Python", "YouTube API", "AI Video", "Publishing"],
    role: "Developer",
    platform: "Web App",
    stack: "React · Python · YouTube API",
    linkLabel: "feedcrafts.in",
    linkUrl: "https://feedcrafts.in",
    problem: [
      "Putting out regular YouTube videos means juggling separate tools for scripts, clips, captions, editing, upload metadata, and checking stats later.",
      "FeedCrafts brings the video studio and YouTube publishing automation together in one place.",
    ],
    approach: [
      "Linked drafting, AI video generation, quick edits, and upload scheduling into one clear flow.",
      "Hooked up the YouTube Data API to handle titles, tags, descriptions, and publishing automatically.",
      "Added preview steps and visible render progress so you can inspect videos before posting.",
      "Pulled basic channel stats back in to see which topics keep viewers watching.",
    ],
    result: [
      "One shorter path from rough topic to ready-to-post YouTube video instead of bouncing across five tabs.",
      "The live site is embedded above if you want to try feedcrafts.in directly.",
    ],
    metrics: [
      { value: "1 Hub", label: "Create to Upload", color: "#161618" },
      { value: "API", label: "YouTube Publishing", color: "#f97316" },
      { value: "4 Steps", label: "Auto Pipeline", color: "#10B981" },
      { value: "Live", label: "feedcrafts.in", color: "#161618" },
    ],
  },
  {
    id: "ip-recon-tool",
    indexLabel: "03",
    badge: "Python CLI · v5.2",
    badgeColor: "#EF4444",
    metaLine: "Kali Linux · IP, ASN, WHOIS & Reputation",
    name: "IP Recon Tool",
    cursorName: "IP Recon",
    subtitle:
      "Menu-driven Python 3 cyber intelligence toolkit (v5.2) for public IP lookup, ASN mapping, Reverse DNS, Domain WHOIS, Domain Reputation, risk scoring, and TXT/JSON reports.",
    description:
      "Built in Python 3 for Kali Linux—validates public IPs, runs IP2Location, Reverse DNS, WhoisXML WHOIS and Reputation v2 checks, scores IP risk (0–100), and saves null-safe TXT & JSON reports.",
    tags: ["Python 3", "Kali Linux", "IP2Location API", "WhoisXML API v2", "Reverse DNS", "JSON / TXT"],
    role: "Author",
    platform: "Kali Linux / Cross-Platform CLI",
    stack: "Python 3 · requests · IP2Location · WhoisXML",
    linkLabel: "github.com/Shravan-mali/IP-Recon-Tool",
    linkUrl: "https://github.com/Shravan-mali/IP-Recon-Tool",
    problem: [
      "Checking a public IP's location, ASN owner, proxy status, PTR hostname, domain WHOIS, and domain reputation usually means opening multiple sites and copying notes by hand.",
      "I built this toolkit (v5.2) to run all five checks from one terminal menu with clean error handling and automatic report exports.",
    ],
    approach: [
      "Auto-detects your public IP via api.ipify.org or takes any manual IP, rejecting private, loopback, multicast, reserved, and unspecified ranges via Python's ipaddress module.",
      "Pulls location, coordinates, time zone, ASN, AS name, ISP, usage type, proxy flag, and response time from IP2Location.",
      "Adds Reverse DNS (socket.gethostbyaddr), Domain WHOIS, and Domain Reputation Check v2 (defaults to fast mode to preserve API credits) with null-safe output formatting.",
      "Scores IP risk (0–100, LOW / MEDIUM / HIGH), exports TXT and JSON reports, and keeps API keys out of Git via config.example.py and .gitignore.",
    ],
    result: [
      "Tested on public IPs like 1.1.1.1 (AS13335, CloudFlare Inc, one.one.one.one, 0.51s response time, LOW risk 10/100) with automatic TXT and JSON reports.",
      "Sanitized repository excludes config.py keys, compiled __pycache__ bytecode, and personal scan logs.",
    ],
    metrics: [
      { value: "v5.2", label: "6-Option Menu", color: "#161618" },
      { value: "3 APIs", label: "ipify · IP2Loc · WhoisXML", color: "#f97316" },
      { value: "0–100", label: "Risk Scoring", color: "#10B981" },
      { value: "TXT+JSON", label: "Safe Reports", color: "#EF4444" },
    ],
  },
];

export default projects;
