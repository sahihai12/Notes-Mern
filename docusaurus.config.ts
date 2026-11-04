import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const config: Config = {
  title: "Tech Stack",
  tagline: "Dinosaurs are cool",
  favicon: "img/favicon.ico",
  url: "https://your-docusaurus-site.example.com",
  baseUrl: "/",

  organizationName: "https://github.com/sahihai12",
  projectName: "tech-stack",

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  markdown: {
    mermaid: true,
  },
  themes: ["@docusaurus/theme-mermaid"],


  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: "dark",
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Tech Stack",
      logo: {
        alt: "tech-stack Logo",
        src: "img/logo.png",
      },
      items: [
        {
          to: "/docs/javascript/getting-started",
          label: "Javascript",
          position: "left",
        },
        {
          to: "/docs/typescript/ts-installation",
          label: "TypeScript",
          position: "left",
        },
        {
          to: "docs/react/getting-started-react",
          label: "React.js",
          position: "left",
        },
        {
          to: "/docs/next-js/getting-started",
          label: "Next.js",
          position: "left",
        },
        {
          to: "/docs/node-express/node-fundamental",
          label: "Node.js",
          position: "left",
        },
        {
          to: "docs/nest/nest-js",
          label: "Nest.js",
          position: "left",
        },

        {
          label: "Databases",
          position: "left",
          items: [
            {
              to: "/docs/databases/dm-recap",
              label: "Database Overview",
            },
            {
              to: "/docs/mysql/mysql-foundations",
              label: "MySql",
            },
            {
              to: "/docs/mongodb/01-getting-started",
              label: "MongoDB",
            },
            {
              to: "/docs/redis/intro",
              label: "Redis",
            },
            {
              to: "/docs/elasticsearch/elastic-stack-overview",
              label: "ElasticSearch",
            },
            {
              to: "docs/kafka/apache-kafka",
              label: "Apache Kafka",
            },
            {
              to: "docs/rabbitmq/rabbitmq-intro",
              label: "RabbitMQ",
            },
          ],
        },
        {
          label: "DevOps",
          position: "left",
          items: [
            {
              to: "/docs/devops/linux/fundamentals",
              label: "Linux Mastery",
            },
            {
              to: "/docs/devops/networking/osi-model",
              label: "Networking",
            },
            {
              to: "/docs/devops/docker/basics",
              label: "Docker Hero",
            },
            {
              to: "/docs/devops/git/vcs",
              label: "Git Mastery",
            },
            {
              to: "/docs/devops/pm2/intro",
              label: "PM2 Process Manager",
            },
            {
              to: "/docs/devops/shell-scripting/bash-basics",
              label: "Bash Scripting",
            },
          ],
        },
        {
          label: "Extra",
          position: "left",
          items: [
            {
              to: "/docs/Css/css-interview-questions",
              label: "CSS",
            },
            {
              to: "/docs/mini-projects/youtube-scraper",
              label: "Mini Projects",
            },
          ],
        },
        {
          to: "/docs/current-project/system-architecture",
          label: "Current Project",
          position: "left",
        },
        {
          to: "/docs/system-design/intro",
          label: "System Design",
          position: "left",
        },
        {
          to: "/docs/dsa/intro",
          label: "DSA",
          position: "left",
        },
        {
          href: "https://github.com/sahihai12",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      copyright: `Copyright © ${new Date().getFullYear()}`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
