// tailwind 3 runs as a postcss plugin, as @astrojs/tailwind set it up before
// (that integration does not support astro 6 or newer).
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
