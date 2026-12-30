import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/content",
    "@nuxt/image",
    "@nuxt/fonts",
    "@nuxtjs/color-mode",
    "@nuxt/eslint",
  ],

  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  colorMode: {
    preference: "light",
    fallback: "light",
    classSuffix: "",
    storageKey: "kenjimmy-color-mode",
  },

  fonts: {
    families: [
      {
        name: "Roboto",
        provider: "google",
        weights: [400, 500, 700],
        styles: ["normal", "italic"],
        subsets: ["latin"],
        preload: true,
      },
    ],
  },

  image: {
    domains: ["res.cloudinary.com", "cdn.cdnlogo.com"],
    format: ["webp"],
    quality: 80,
  },

  content: {
    build: {
      markdown: {
        highlight: {
          theme: {
            default: "github-light",
            dark: "github-dark",
          },
          langs: [
            "js",
            "javascript",
            "ts",
            "typescript",
            "json",
            "bash",
            "sh",
            "shell",
            "vue",
            "html",
            "css",
            "yaml",
            "yml",
            "dockerfile",
            "md",
          ],
        },
      },
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      link: [
        { rel: "icon", type: "image/png", href: "/favicon.png" },
        { rel: "icon", type: "image/x-icon", href: "/favicon.png" },
        {
          rel: "alternate",
          type: "application/rss+xml",
          title: "Omonigho Kenneth Jimmy — Shelf RSS Feed",
          href: "https://kenjimmy.xyz/rss.xml",
        },
      ],
      meta: [
        { property: "og:site_name", content: "Omonigho Kenneth Jimmy" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "theme-color", content: "#f2f0ee" },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
  },

  hooks: {
    "nitro:build:before"(nitro) {
      // Ensure Netlify serves the prerendered error page at /404.html instead of the empty SPA fallback
      nitro.hooks.hook("close", () => {
        const publicDir = nitro.options.output.publicDir;
        const prerendered404 = join(publicDir, "404", "index.html");
        const target404 = join(publicDir, "404.html");
        if (existsSync(prerendered404)) {
          copyFileSync(prerendered404, target404);
        }
      });
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      ignore: ["/resume.pdf"],
      routes: [
        "/",
        "/portfolio/",
        "/resume/",
        "/shelf/",
        "/sitemap.xml",
        "/rss.xml",
        "/404.html",
      ],
    },
  },

  // TODO(security): Static Nuxt prerender emits inline hydration and color-mode bootstrap scripts,
  // so a strict nonce-based Content-Security-Policy must be injected at the server/edge layer.
  routeRules: {
    "/**": {
      headers: {
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "SAMEORIGIN",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      },
    },
  },
});
