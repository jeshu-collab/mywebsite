export const experiences = [
  {
    title: "Open Source Community: VIT-AP",
    role: "Technical Department Member",
    date: "2026 – Present",
    stats: [
      ["Role", "Tech Dept"],
      ["Focus", "Open Source"],
      ["Community", "Student-Led"],
      ["Campus", "VIT-AP"],
    ],
    text: "Active member collaborating on student-led technical initiatives, open-source tooling, and developer community activities at VIT-AP.",
  },
  {
    title: "Stardance",
    role: "Builder",
    date: "Aug 2026",
    stats: [
      ["Format", "Online Event"],
      ["Focus", "Build & Ship"],
      ["Track", "Tech Projects"],
      ["Output", "Prototype"],
    ],
    text: "I logged hands-on build hours and shipped rapid technical prototypes during the Hack Club Stardance challenge.",
  },
  {
    title: "Google Developer Solutions Hackathon",
    role: "Frontend Developer",
    date: "Apr 2026",
    stats: [
      ["Team", "3 Members"],
      ["Role", "Frontend"],
      ["Project", "Dispatch UI"],
      ["Domain", "Safety"],
    ],
    text: "I built the frontend web dispatch dashboard for a personal safety distress-signal detection system with a three-person team.",
  },
  {
    title: "VIT-AP Entrepreneurship Club Hackathon",
    role: "Prototype Developer",
    date: "Sep 2025",
    stats: [
      ["Team", "4 Members"],
      ["Project", "Autobuddy"],
      ["Deliverable", "Spec + Concept"],
      ["Use Case", "Ride-Pooling"],
    ],
    text: "I designed the specification and prototype concept for Autobuddy, a two-sided app connecting VIT-AP students with auto drivers for slot-based ride-pooling.",
  },
];
export const skills = [
  [
    "Current Experience",
    [
      "Java",
      "Python",
      "JavaScript",
      "HTML/CSS",
      "Node.js",
      "Express.js",
      "Electron",
      "Three.js",
      "Web Serial API",
      "Git / GitHub",
      "ESP32",
      "Raspberry Pi 3B+",
      "LoRa SX1278",
      "KiCad",
      "Autodesk Fusion 360",
      "OpenSCAD",
      "KMK Firmware",
      "Arduino IDE",
    ],
  ],
  [
    "Actively Learning",
    [
      "C++",
      "DSA & Competitive Programming",
      "React",
      "Tailwind CSS",
      "Backend Architecture",
      "AI/ML Fundamentals",
      "RAG",
      "Docker",
      "AWS",
      "CI/CD",
      "Open Source",
    ],
  ],
  [
    "Exploring Next",
    ["AI Systems", "LLM Inference", "vLLM", "PagedAttention", "Distributed Systems", "GPU Computing"],
  ],
];
export const logs = [
  {
    title: "Designing SixPad: KiCad PCB Routing & Fusion 360 Enclosure Tolerances",
    text: "SixPad’s six switches have two addresses: a footprint on the PCB and an opening in the case. Moving a switch in KiCad changes where the corresponding opening needs to sit in Fusion 360.",
    note: "Start with the same reference point in both drawings. Check the keycap travel and USB opening separately from the board outline. A board can fit while a keycap still catches the case.",
  },
  {
    title: "Streaming Live ESP32 Telemetry to Three.js via the Web Serial API",
    text: "The ESP32 sends sensor readings over USB. Web Serial gives the browser a stream of bytes, while Three.js needs an orientation each time it draws the model. Those two clocks run independently.",
    note: "A serial read can end halfway through a message. Keep the partial bytes for the next read and render from the most recent complete reading.",
  },
  {
    title: "Zero-Config Windows SMTC Widgets & Synced Lyrics in Electron",
    text: "For the Spotify Glass Widget, Windows System Media Transport Controls (SMTC) supply playback details without a Spotify API key. LRCLIB supplies lyrics with timestamps. The useful link between them is the playback position.",
    note: "To follow a seek, find the latest line whose timestamp is at or before the new position. Simply advancing a timer would leave the lyrics behind.",
  },
  {
    title: "Building AquaMesh: Multi-Node LoRa Flood Telemetry & Decision Tree Risk Scoring",
    text: "AquaMesh connects multiple sensor nodes to a Raspberry Pi gateway over LoRa. A pressure sensor and a tipping-bucket rain gauge describe different parts of the same weather event. OpenCV adds a way to check the scene visually.",
    note: "A Decision Tree follows a sequence of threshold checks to assign a risk class. Keep the original readings alongside that class so a person can trace what the label means.",
  },
];
