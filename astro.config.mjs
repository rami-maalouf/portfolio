import { defineConfig } from 'astro/config';
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import icon from "astro-icon";

import solidJs from "@astrojs/solid-js";

// https://astro.build/config
export default defineConfig({
  site: 'https://www.ramimaalouf.com',
  redirects:
  {
    "/simplify": "/reflections/simplify-application"
  },
  integrations: [
    react(),
    solidJs({
      include: ["**/NavLinks.tsx"]
    }),
    icon()
  ],
  devOverlay: true,
  // astro 7 changed the default to 'jsx', which removes spaces between inline elements.
  // true keeps the whitespace handling the site had before.
  compressHTML: true,
  output: 'server',
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  server: {
    port: 3000
  },

});
