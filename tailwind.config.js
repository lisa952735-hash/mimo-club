/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,js,jsx,ts,tsx}',
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "secondary-container": "#294773",
        "on-tertiary-container": "#710006",
        "surface-container-highest": "#343625",
        "on-surface-variant": "#d3c4b6",
        "on-secondary-fixed-variant": "#294773",
        "secondary-fixed-dim": "#aac8fb",
        "primary-container": "#bf9663",
        "on-error": "#690005",
        "tertiary-fixed": "#ffdad6",
        "primary": "#ecbf88",
        "on-primary": "#462b02",
        "error": "#ffb4ab",
        "surface-tint": "#ecbf88",
        "surface-container-high": "#2a2b1b",
        "secondary": "#aac8fb",
        "on-tertiary": "#690005",
        "on-secondary": "#0d305b",
        "on-error-container": "#ffdad6",
        "tertiary-fixed-dim": "#ffb4ab",
        "primary-fixed-dim": "#ecbf88",
        "on-surface": "#e4e4cc",
        "inverse-surface": "#e4e4cc",
        "secondary-fixed": "#d5e3ff",
        "inverse-primary": "#7a582b",
        "surface-dim": "#131407",
        "on-primary-fixed": "#2a1800",
        "background": "#131407",
        "outline-variant": "#4f453a",
        "outline": "#9b8f82",
        "on-primary-container": "#4b2f05",
        "on-background": "#e4e4cc",
        "tertiary-container": "#ff7063",
        "surface-container-low": "#1b1d0e",
        "surface": "#131407",
        "on-secondary-fixed": "#001b3c",
        "surface-container": "#1f2111",
        "primary-fixed": "#ffddb6",
        "on-tertiary-fixed": "#410002",
        "surface-container-lowest": "#0e0f03",
        "on-primary-fixed-variant": "#5f4116",
        "tertiary": "#ffb4ab",
        "surface-bright": "#393a29",
        "error-container": "#93000a",
        "on-secondary-container": "#99b6e9",
        "inverse-on-surface": "#303221",
        "surface-variant": "#343625",
        "on-tertiary-fixed-variant": "#93000b",
        // Keep these if used in some places, but try to transition away
        'mimo-primary': '#ecbf88',
        'mimo-on-surface': '#e4e4cc',
        'mimo-ivory': '#FFFFF0',
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      spacing: {
        "unit": "8px",
        "container-padding": "24px",
        "section-gap": "80px",
        "gutter": "16px"
      },
      fontFamily: {
        "body-md": ["Be Vietnam Pro", "sans-serif"],
        "body-lg": ["Be Vietnam Pro", "sans-serif"],
        "label-sm": ["Space Grotesk", "sans-serif"],
        "display-lg": ["Space Grotesk", "sans-serif"],
        "headline-md": ["Space Grotesk", "sans-serif"],
        "headline-lg": ["Space Grotesk", "sans-serif"],
        "space": ["Space Grotesk", "sans-serif"],
        "vietnam": ["Be Vietnam Pro", "sans-serif"],
      },
      fontSize: {
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "label-sm": ["12px", { "lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "700" }],
        "display-lg": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
        "headline-lg": ["32px", { "lineHeight": "1.2", "fontWeight": "600" }]
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(45deg, #ecbf88 0%, #bf9663 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
      },
      backdropBlur: {
        'mimo': '16px',
      },
      borderWidth: {
        '1': '1px',
      },
      boxShadow: {
        'glow-gold': '0 0 20px rgba(236, 191, 136, 0.3)',
        'glow-forest': '0 0 30px rgba(34, 139, 34, 0.4)',
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  }
}
