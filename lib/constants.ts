export type Event = {
  id: string;
  title: string;
  slug?: string;
  date: string; // ISO or readable date
  time?: string; // optional time string
  location?: string;
  description?: string;
  image: string; // path under public/images (e.g. /images/xxx.jpg)
  tags?: string[];
  url?: string;
};

export const events: Event[] = [
  {
    id: "react-summit-2026",
    title: "React Summit",
    slug: "react-summit-2026",
    date: "2026-04-12",
    time: "09:00",
    location: "Amsterdam, NL",
    description: "A two-day conference for React developers covering performance, patterns, and new React features.",
    image: "/images/event1.png",
    tags: ["react", "frontend", "web"],
    url: "https://reactsummit.com",
  },
  {
    id: "nextjs-conf-2026",
    title: "Next.js Conf",
    slug: "nextjs-conf-2026",
    date: "2026-05-20",
    time: "10:00",
    location: "San Francisco, CA & Online",
    description: "Official Next.js conference with talks from the Vercel team and community on building modern web apps.",
    image: "/images/event2.png",
    tags: ["nextjs", "react", "ssr"],
    url: "https://nextjs.org/conf",
  },
  {
    id: "jsconf-eu-2026",
    title: "JSConf EU",
    slug: "jsconf-eu-2026",
    date: "2026-03-14",
    time: "09:30",
    location: "Berlin, Germany",
    description: "Independent JavaScript conference focusing on the ecosystem, language features, and tooling.",
    image: "/images/event3.png",
    tags: ["javascript", "web"],
    url: "https://jsconf.eu",
  },
  {
    id: "node-summit-2026",
    title: "Node.js Interactive (Node Summit)",
    slug: "node-summit-2026",
    date: "2026-06-02",
    time: "09:00",
    location: "London, UK",
    description: "Community-driven conference for Node.js developers focusing on backend, performance, and ecosystem tools.",
    image: "/images/event4.png",
    tags: ["nodejs", "backend", "server"],
    url: "https://nodejs.org",
  },
  {
    id: "hackmit-2026",
    title: "HackMIT",
    slug: "hackmit-2026",
    date: "2026-09-12",
    time: "18:00",
    location: "Cambridge, MA",
    description: "Large student hackathon with workshops, mentorship, and a strong developer community presence.",
    image: "/images/event5.png",
    tags: ["hackathon", "students", "mlh"],
    url: "https://hackmit.org",
  },
  {
    id: "pycon-us-2026",
    title: "PyCon US",
    slug: "pycon-us-2026",
    date: "2026-04-25",
    time: "09:00",
    location: "Pittsburgh, PA",
    description: "The largest annual gathering for the Python community with tutorials, talks, and sprints.",
    image: "/images/event6.png",
    tags: ["python", "backend", "data"],
    url: "https://us.pycon.org",
  },
];
