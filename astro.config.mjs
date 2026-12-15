// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://jaydev-1510.github.io",
  base: "/doomsday",
  vite: {
    plugins: [tailwindcss()],
  },
});
