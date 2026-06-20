const config = {
  title: "adilhussa1n.com",
  description: {
    long: "Explore the portfolio of Adil Hussain, an IT Instructor & Full-Stack Developer specializing in interactive web experiences, robust backend architectures, and innovative projects. Discover my latest work, including Explore Connect, JobNest, Sports Academy, and more. Let's build something amazing together!",
    short:
      "Discover the portfolio of Adil Hussain, an IT Instructor & Full-Stack Developer creating interactive web experiences and robust web applications.",
  },
  keywords: [
    "Adil Hussain",
    "portfolio",
    "IT Instructor",
    "full-stack developer",
    "creative technologist",
    "web development",
    "interactive websites",
    "Explore Connect",
    "JobNest",
    "Sports Academy",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
  ],
  author: "Adil Hussain",
  email: "hussainadil981@gmail.com",
  site: "https://github.com/adil-hussa1n",

  // for github stars button
  githubUsername: "adil-hussa1n",
  githubRepo: "react_portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/adil_hussa1n",
    linkedin: "https://www.linkedin.com/in/adil-hussa1n/",
    instagram: "",
    facebook: "https://www.facebook.com/Adil.hussain2345/",
    github: "https://github.com/adil-hussa1n",
  },
};
export { config };
