export const profile = {
  name: "Thirumurugan S",
  role: "Computer Science Engineer",
  focus: "Robotics · Embedded Systems · Full-Stack Development",
  tagline:
    "I build things that sense, move and respond — from obstacle-avoiding rovers to full-stack systems that keep records straight.",
  bio:
    "Third-year Computer Science & Engineering student at Dr. N.G.P. Institute of Technology, Coimbatore. Quick learner and strong problem solver who works well in collaborative teams — currently splitting time between embedded robotics builds and full-stack web development, with an eye on where the two meet.",
  location: "Tirupur, Tamil Nadu, India",
  email: "thirumurugansubramanian2007@gmail.com",
  phone: "+91 9025840983",
  socials: {
    linkedin: "https://www.linkedin.com/in/thirumurugan-subramanian-aa5583389/",
    github: "https://github.com/Thirumurugansubramanian",
    leetcode: "https://leetcode.com/u/Thiru_murugan/git",
  },
};

export const stats = [
  { label: "CGPA", value: "7.7", unit: "/10", note: "through 4th semester" },
  { label: "Graduating", value: "2028", unit: "", note: "B.E. Computer Science" },
  { label: "NPTEL — IoT", value: "75", unit: "%", note: "certification score" },
  { label: "Projects Shipped", value: "02", unit: "", note: "hardware + software" },
];

export const projects = [
  {
    id: "aqua-explorer-rov",
    code: "PRJ / 01",
    name: "Aqua Explorer ROV",
    tag: "Remotely Operated Vehicle",
    period: "Feb 2026",
    summary:
      "An advanced underwater robot designed for deep-sea exploration, presented at the Innovation Showcase — Project Expo 2026 under the Department of CSE, Dr. N.G.P. Institute of Technology.",
    description: [
      "Designed and presented Aqua Explorer, a remotely operated underwater vehicle concept built to survey depth, navigate submerged environments and relay sensor data back to an operator console.",
      "Covered the engineering fundamentals of buoyancy control, waterproof enclosure design and thruster-based navigation, alongside the electronics needed to pilot the vehicle in real time.",
      "Presented the working concept and build to a panel from the Institution's Innovation Council (MoE Innovation Cell) at the department-wide expo.",
    ],
    stack: ["Embedded Systems", "Sensors", "Motor Control", "Robotics"],
    meta: { status: "Presented", venue: "Project Expo 2026" },
  },
  {
    id: "sonic-rover",
    code: "PRJ / 02",
    name: "The Sonic Rover",
    tag: "Autonomous Obstacle-Avoiding Rover",
    period: "Personal Build",
    summary:
      "A self-driving rover that senses its surroundings and steers around obstacles in real time, built around an ultrasonic sensor and microcontroller.",
    description: [
      "Designed and built an autonomous rover that behaves like a miniature self-driving car — sensing distance to nearby objects and adjusting course without manual input.",
      "Used an ultrasonic sensor for real-time distance sensing paired with a microcontroller handling motor control logic for basic autonomous navigation.",
      "The build sharpened my hands-on understanding of embedded systems and hardware–software integration — reading sensor data, making decisions in code, and translating that into physical motion.",
    ],
    stack: ["Arduino", "Ultrasonic Sensor", "C", "Motor Control"],
    meta: { status: "Complete", venue: "Independent Project" },
  },
];

export const experience = {
  company: "Cyprus Innova Tech",
  role: "Full-Stack Development Intern",
  period: "Internship",
  summary:
    "Worked as a full-stack development intern, building a Student Management System end to end — from database design through the interface staff use every day.",
  points: [
    "Built a Student Management System to replace manual record-keeping with a structured, searchable web application for student data, attendance and academic records.",
    "Designed the MySQL schema for student, course and grade records, and wrote the queries behind the app's CRUD operations — creating, updating, searching and archiving student profiles.",
    "Implemented the application layer connecting the interface to the database, including form validation and role-based views so staff only see the actions relevant to them.",
    "Built the front end in HTML and CSS, focused on a clean data-entry flow so records could be added or corrected quickly without page clutter.",
    "Worked through the full cycle of a real internal tool — requirements, schema, backend logic and interface — rather than a single layer of the stack.",
  ],
  stack: ["Java", "MySQL", "HTML", "CSS"],
};

export const skills = {
  languages: [
    { name: "Java", level: 78 },
    { name: "Python", level: 72 },
    { name: "C", level: 75 },
  ],
  web: [
    { name: "HTML", level: 82 },
    { name: "CSS", level: 78 },
  ],
  data: [{ name: "MySQL", level: 70 }],
  tools: ["Git & GitHub", "Arduino / Embedded C", "LeetCode (DSA practice)"],
};

export const education = [
  {
    id: "ngpit",
    school: "Dr. N.G.P. Institute of Technology",
    location: "Coimbatore, Tamil Nadu",
    program: "B.E. — Computer Science and Engineering",
    period: "2024 — 2028",
    detail: "CGPA: 7.7 through 4th semester",
  },
  {
    id: "hsc",
    school: "Kongu Vellalar Matriculation Higher Secondary School",
    location: "Tirupur, Tamil Nadu",
    program: "Higher Secondary Certificate (HSC)",
    period: "2023 — 2024",
    detail: "83.3%",
  },
  {
    id: "sslc",
    school: "Kongu Vellalar Matriculation Higher Secondary School",
    location: "Tirupur, Tamil Nadu",
    program: "SSLC",
    period: "2021 — 2022",
    detail: "80%",
  },
];

export const achievements = [
  {
    id: "nptel-iot",
    title: "Internet of Things — NPTEL",
    issuer: "NPTEL",
    detail: "Completed with a score of 75%.",
  },
  {
    id: "praya-vr",
    title: "VR App Development with Unity",
    issuer: "Praya Labs, at Dr. N.G.P. Institute of Technology",
    detail: "One-week training program — Programmer level, AR & VR track.",
  },
  {
    id: "expo",
    title: "Innovation Showcase — Project Expo 2026",
    issuer: "Dept. of CSE, Dr. N.G.P. Institute of Technology",
    detail: "Presented Aqua Explorer ROV to the Institution's Innovation Council.",
  },
];
