// ผลงานและโปรเจกต์
// รูปภาพ: public/images/projects
// เอกสาร PDF: public/documents/projects
// ทุกข้อมูลของหน้า Case Study อยู่ใน details ของโปรเจกต์นั้น
// สีของหน้า Project เลือกด้วย tone: "blue", "violet" หรือ "slate"
// แก้ชุดสีของแต่ละ tone ได้ที่ app/case-study.css
export const projects = [
  {
    number: "01",
    slug: "giewbu-ai-project",
    title: "GIEWBU AI Project",
    course: "Award-winning AI Project",
    description: "Helping teams turn customer call recordings into structured insights about issues, solutions, and service quality.",
    responsibility: "Contributed UI components, test execution, bug tracking, and project documentation.",
    outcome: "Best AI Prototype for Real-World Impact Award at Bangkok University.",
    tags: ["Customer insights", "Testing", "Documentation", "AI analytics"],
    github: "",
    demo: "",
    figma: "",
    documentation: "/images/projects/giewbu.pdf",
    image: "/images/projects/giewbu-cover.jpg", // รูปหน้าปกใน public/images/projects
    video: "",
    tone: "blue",
    featured: true,
    details: {
      highlight: "AWARD-WINNING AI PROJECT",
      overviewLabel: "OVERVIEW",
      headline: "Making customer conversations easier to analyze and act on.",
      overview: [
        "Customer call recordings contain useful signals, but reviewing each one manually is slow. The team built a voice analytics prototype that transcribes calls and organizes key information.",
        "The output surfaces products, reported problems, suggested solutions, and employee performance signals so the information can support follow-up decisions.",
      ],
      role: "UI, Testing & Documentation",
      roleDescription: "Contributed interface components, executed tests, tracked bugs, and supported project documentation.",
      features: [
        { number: "01", title: "Business problem", description: "Important customer issues were buried in unstructured call recordings." },
        { number: "02", title: "Solution workflow", description: "Calls are transcribed, analyzed, and presented as structured fields for review." },
        { number: "03", title: "My contribution", description: "Built UI components, tested the flow, recorded bugs, and helped document the project." },
      ],
      gallery: [
        { image: "/images/projects/giewbu-cover2.jpg", caption: "Automated Insights & CRM Linking: Displays real-time call data, AI scores (CSAT/QA), and active customer warranties instantly.", wide: false, fit: "contain" },
        { image: "/images/projects/giewbu-award.jpg", caption: "Best AI Prototype for Real-World Impact Award at IT Empowering Day 2026.", wide: false, fit: "cover" },
    
      ],
      collaborators: ['เขมเดช เหนียวแน่น', 'เอื้ออวัช เตชะวีรพงศ์', 'กัญญ์วรา บ่นหา', 'จีระเดช มักเจริญ'], // ตัวอย่าง: ["Name One", "Name Two"]
      recognition: {
        title: "Best AI Prototype for Real-World Impact Award",
        organization: "Bangkok University",
      },
    },
  },
  {
    number: "02",
    slug: "findty",
    title: "Findty Mobile App",
    course: "Web Application Development",
    description: "A mobile product designed around a clear user journey: find a gaming party, join a room, and connect with teammates.",
    responsibility: "Worked on the app design and database connection as part of the full-stack team.",
    outcome: "Delivered core flows for room creation, discovery, real-time chat, and member ratings.",
    tags: ["User journey", "App design", "Firebase", "Flutter"],
    github: "https://github.com/vachiravitz/findty_v3.git",
    demo: "",
    figma: "",
    documentation: "/images/projects/Findty.pdf",
    image: "/images/projects/findty1.jpg",
    video: "https://www.youtube-nocookie.com/embed/f78LjvoEWTc?autoplay=1&mute=1&loop=1&playlist=f78LjvoEWTc&controls=1&rel=0&playsinline=1",
    tone: "violet",
    featured: false,
    details: {
      highlight: "",
      overviewLabel: "OVERVIEW",
      headline: "Helping gamers find the right team at the right time.",
      overview: [
        "Players need a simple way to find teammates without switching between scattered channels. FindTy brings room discovery, joining, chat, and ratings into one mobile experience.",
      ],
      role: "Full Stack",
      roleDescription: "Worked on the app design and database connection within the development team.",
      features: [
        { number: "01", title: "Party System", description: "Discover, create, and join gaming rooms to connect with teammates in real-time." },
        { number: "02", title: "Real-time Chat", description: "Communicate with members inside the game room instantly without refreshing the screen." },
        { number: "03", title: "Review & Profile", description: "Manage personal profiles and rate gaming experiences with fellow players." },
      ],
      gallery: [
        { image: "/images/projects/findty3.jpg", caption: "Discovery and search interface.", wide: false, fit: "contain" },
        { image: "/images/projects/findty2.jpg", caption: "Map and place-detail experience.", wide: false, fit: "contain" },
      ],
      collaborators: ['เขมเดช เหนียวแน่น', 'เอื้ออวัช เตชะวีรพงศ์', 'กัญญ์วรา บ่นหา'],
      recognition: { title: "", organization: "" },
    },
  },
  {
    number: "03",
    slug: "phishing",
    title: "Phishing Website Detection",
    course: "Data Visualization",
    description: "A course project exploring how phishing websites can be identified using data mining and machine learning.",
    responsibility: "Structured the report and wrote the introduction, results discussion, conclusions, and recommendations.",
    outcome: "Delivered a documented analysis of the project’s approach and findings.",
    tags: ["Research synthesis", "Report writing", "Data Mining", "Machine Learning"],
    github: "",
    demo: "",
    figma: "",
    documentation: "/images/projects/DataMining.pdf", // ตัวอย่าง: "/documents/projects/signal-analytics.pdf"
    image: "/images/projects/datamine1.jpg",
    video: "",
    tone: "slate",
    featured: false,
    details: {
      highlight: "",
      overviewLabel: "OVERVIEW",
      headline: "Explaining phishing detection findings clearly.",
      overview: [
        "This data mining project examined phishing website detection using the PhiUSiiL dataset, Weka, and a Random Forest model.",
        "My documented contribution focused on structuring the report and communicating the results, conclusions, and recommendations in a way readers could follow.",
      ],
      role: "Document Editor",
      roleDescription: "Managed report structure, authored the introduction and results discussion.",
      features: [
        { number: "01", title: "Report Structuring", description: "Organized the project report structure according to the designated template." },
        { number: "02", title: "Content Authoring", description: "Authored critical sections including the introduction, results discussion, conclusions, and recommendations." },
        { number: "03", title: "Bibliography Management", description: "Compiled and formatted the comprehensive bibliography for the research sources." },
      ],
      gallery: [
        { image: "/images/projects/datamine2.jpg", caption: "Dashboard overview and key metrics.", wide: false, fit: "contain" },
        { image: "/images/projects/datamine3.jpg", caption: "Interactive charts, filters, and detailed analysis.", wide: false, fit: "contain" },
      ],
      collaborators: ['เขมเดช เหนียวแน่น', 'เอื้ออวัช เตชะวีรพงศ์', 'กัญญ์วรา บ่นหา'],
      recognition: { title: "", organization: "" },
    },
  },
];

export type Project = (typeof projects)[number];
