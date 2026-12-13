export default defineAppConfig({
  ui: {
    colors: {
      primary: "emerald",
      neutral: "zinc",
    },
    contentToc: {
      slots: {
        root: "lg:overflow-visible",
        link: "min-w-0",
        linkText: "min-w-0 truncate",
        content: "lg:overflow-visible lg:min-h-0",
      },
    },
    footer: {
      slots: {
        root: "border-t border-default",
        left: "text-sm text-muted",
      },
    },
  },
  seo: {
    siteName: "llms.txt فارسی",
  },
  header: {
    title: "llms.txt",
    to: "/",
    logo: {
      alt: "llms.txt",
      light: "",
      dark: "",
    },
    search: true,
    colorMode: true,
    links: [
      {
        icon: "i-simple-icons-github",
        to: "https://github.com/AnswerDotAI/llms-txt",
        target: "_blank",
        "aria-label": "مخزن اصلی مشخصات",
      },
    ],
  },
  footer: {
    credits: `ساخته‌شده با Nuxt UI • © ${new Date().getFullYear()} llmstxt.ir`,
    colorMode: false,
    links: [
      {
        icon: "i-lucide-globe",
        to: "https://llmstxt.org/",
        target: "_blank",
        "aria-label": "سایت اصلی llmstxt.org",
      },
      {
        icon: "i-simple-icons-github",
        to: "https://github.com/AnswerDotAI/llms-txt",
        target: "_blank",
        "aria-label": "GitHub",
      },
    ],
  },
  toc: {
    title: "در این صفحه",
    bottom: {
      title: "منابع",
      edit: "",
      links: [
        {
          icon: "i-lucide-book-open",
          label: "منبع",
          to: "https://llmstxt.org/",
          target: "_blank",
        },
        {
          icon: "i-lucide-file-text",
          label: "llms.txt این سایت",
          to: "/llms.txt",
          target: "_blank",
        },
      ],
    },
  },
});
