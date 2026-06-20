import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPython,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visit Website
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  reactNative: {
    title: "React Native",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <span>Expo</span>,
  },
  redux: {
    title: "Redux",
    bg: "black",
    fg: "white",
    icon: <span>Redux</span>,
  },
  pandas: {
    title: "Pandas",
    bg: "black",
    fg: "white",
    icon: <span>Pandas</span>,
  },
  numpy: {
    title: "NumPy",
    bg: "black",
    fg: "white",
    icon: <span>NumPy</span>,
  },
  matplotlib: {
    title: "Matplotlib",
    bg: "black",
    fg: "white",
    icon: <span>Matplotlib</span>,
  },
  powerBi: {
    title: "Power BI",
    bg: "black",
    fg: "white",
    icon: <span>PowerBI</span>,
  },
  stripe: {
    title: "Stripe",
    bg: "black",
    fg: "white",
    icon: <span>Stripe</span>,
  },
  jwt: {
    title: "JWT",
    bg: "black",
    fg: "white",
    icon: <span>JWT</span>,
  },
  chartjs: {
    title: "Chart.js",
    bg: "black",
    fg: "white",
    icon: <span>ChartJS</span>,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "explore-connect",
    category: "Full Stack",
    title: "Explore Connect",
    src: `${BASE_PATH}/exploreconnect.jpg`,
    screenshots: ["exploreconnect.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.mongo,
        PROJECT_SKILLS.jwt,
        PROJECT_SKILLS.stripe,
      ],
    },
    live: "https://github.com/adil-hussa1n/explore-connect",
    github: "https://github.com/adil-hussa1n/explore-connect",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Explore Connect — Travel Booking Web Application
          </TypographyP>
          <TypographyP className="font-mono">
            Explore Connect is a comprehensive full-stack travel booking platform specifically designed for exploring tourism in Bangladesh. It features secure user authentication, online payment processing, and dynamic admin and client dashboards to manage profiles, bookings, and trips efficiently.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Highlights</TypographyH3>
          <p className="font-mono mb-2">
            Features dynamic booking tables, Stripe checkout integration, custom authentication layers, and responsive client profiles.
          </p>
          <SlideShow images={[`${BASE_PATH}/exploreconnect.jpg`]} />
        </div>
      );
    },
  },
  {
    id: "jobnest",
    category: "Mobile",
    title: "JobNest",
    src: `${BASE_PATH}/jobnest.jpg`,
    screenshots: ["jobnest.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.reactNative, PROJECT_SKILLS.expo, PROJECT_SKILLS.redux],
      backend: [PROJECT_SKILLS.firebase],
    },
    live: "https://github.com/adil-hussa1n/JobNest",
    github: "https://github.com/adil-hussa1n/JobNest",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            JobNest — Mobile Job Portal App
          </TypographyP>
          <TypographyP className="font-mono">
            JobNest is a highly responsive, cross-platform mobile application that connects job seekers and employers. Built with React Native and Expo, it enables seamless job searching, posting, and real-time dashboard analytics powered by Firebase.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Application Previews</TypographyH3>
          <p className="font-mono mb-2">
            Features custom job filters, saved postings, notifications, and employer dashboard analytics.
          </p>
          <SlideShow images={[`${BASE_PATH}/jobnest.jpg`]} />
        </div>
      );
    },
  },
  {
    id: "sports-academy",
    category: "Full Stack",
    title: "Sports Academy",
    src: `${BASE_PATH}/sports_academy.png`,
    screenshots: ["sports_academy.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.mongo,
        PROJECT_SKILLS.jwt,
        PROJECT_SKILLS.stripe,
      ],
    },
    live: "https://github.com/adil-hussa1n/sports-academy",
    github: "https://github.com/adil-hussa1n/sports-academy",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Sports Academy Management Portal
          </TypographyP>
          <TypographyP className="font-mono">
            A full-stack sports class registration and management portal. Includes dynamic scheduling for classes, role-based dashboards (Admin, Instructor, Student), secure payment gateways with Stripe, and real-time class registration states.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Dashboard Overview</TypographyH3>
          <p className="font-mono mb-2">
            Visual tracking of classes, students registration details, payment receipts, and schedule listings.
          </p>
          <SlideShow images={[`${BASE_PATH}/sports_academy.png`]} />
        </div>
      );
    },
  },
  {
    id: "ac-tech",
    category: "Full Stack",
    title: "AC-TECH Institute",
    src: `${BASE_PATH}/1.png`,
    screenshots: ["1.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.mongo,
        PROJECT_SKILLS.jwt,
      ],
    },
    live: "https://github.com/adil-hussa1n/AC-TECH",
    github: "https://github.com/adil-hussa1n/AC-TECH",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            AC-TECH Institute Official Web Portal
          </TypographyP>
          <TypographyP className="font-mono">
            A custom-built educational portal for the AC-TECH Institute where I work as an IT Instructor. It handles course catalogs, admissions query handling, instructor portfolios, student announcements, and contains an intuitive admin CMS dashboard.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">System Previews</TypographyH3>
          <SlideShow images={[`${BASE_PATH}/1.png`]} />
        </div>
      );
    },
  },
  {
    id: "data-dashboard",
    category: "Data Analysis",
    title: "Data Analysis Dashboard",
    src: `${BASE_PATH}/data_dashboard.jpg`,
    screenshots: ["data_dashboard.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.powerBi],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.pandas,
        PROJECT_SKILLS.numpy,
        PROJECT_SKILLS.matplotlib,
      ],
    },
    live: "https://github.com/adil-hussa1n",
    github: "https://github.com/adil-hussa1n",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Business Intelligence Data Dashboard
          </TypographyP>
          <TypographyP className="font-mono">
            An interactive data visualization and analytics dashboard designed for monitoring sales, operations, and business performance KPIs. Uses Python for intensive backend data processing/aggregation and Power BI for front-end report rendering.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Dashboard Layout</TypographyH3>
          <SlideShow images={[`${BASE_PATH}/data_dashboard.jpg`]} />
        </div>
      );
    },
  },
  {
    id: "personal-account-assistant",
    category: "Full Stack",
    title: "Personal Account Assistant AI",
    src: `${BASE_PATH}/2.png`,
    screenshots: ["2.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.chartjs],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.mongo],
    },
    live: "https://github.com/adil-hussa1n/Personal-Account-Assistant-AI",
    github: "https://github.com/adil-hussa1n/Personal-Account-Assistant-AI",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Personal Account Assistant AI
          </TypographyP>
          <TypographyP className="font-mono">
            A comprehensive financial management dashboard featuring automated category tagging, real-time transaction tracking, budgeting rules, account integrations, and detailed visual data reporting.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Financial Overview</TypographyH3>
          <SlideShow images={[`${BASE_PATH}/2.png`]} />
        </div>
      );
    },
  },
  {
    id: "bloodify247",
    category: "Full Stack",
    title: "Bloodify247",
    src: `${BASE_PATH}/3.png`,
    screenshots: ["3.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.mongo],
    },
    live: "https://github.com/adil-hussa1n/Bloodify247",
    github: "https://github.com/adil-hussa1n/Bloodify247",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Bloodify247 Community Blood Network
          </TypographyP>
          <TypographyP className="font-mono">
            A real-time community emergency blood donor matching network. Features emergency blood request publishing, geolocation search by donor blood group, SMS alerts integration, and verification panels.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Network Landing</TypographyH3>
          <SlideShow images={[`${BASE_PATH}/3.png`]} />
        </div>
      );
    },
  },
];

export default projects;
