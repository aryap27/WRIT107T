// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'UCSB Bicycle Theft White Paper',
  tagline: 'Addressing Bicycle Theft and Temporary Transportation Access at UC Santa Barbara',
  favicon: 'img/bicycle_icon.svg',

  future: {},

  url: 'https://aryap27.github.io',
  baseUrl: '/WRIT107T/',
  organizationName: 'aryap27',
  projectName: 'WRIT107T',
  trailingSlash: false,
  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'docs',
          routeBasePath: 'paper',
          sidebarPath: './sidebars.js',
          editUrl: undefined,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/bicycle_icon.svg',
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'WRIT107T White Paper',
        logo: {
          alt: 'IV Solutions',
          src: 'img/bicycle_icon.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Table of Contents',
          },
          {
            href: 'https://github.com/facebook/docusaurus',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
    }),
};

export default config;
