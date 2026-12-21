// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages project site: https://shanifsheikh18.github.io/Portfolio/
// If you move to a custom domain, change `site` to it and set `base` to "/".
export default defineConfig({
  site: "https://shanifsheikh18.github.io",
  base: "/Portfolio",
  trailingSlash: "always",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
