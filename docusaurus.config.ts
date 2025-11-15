import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Crypto Wiki',
  tagline: '专业的加密知识库 - 区块链技术学习平台',
  favicon: 'img/crypto-favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://crypto.silentxx.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'AheheXx1982', // Usually your GitHub org/user name.
  projectName: 'crypto-wiki', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/AheheXx1982/crypto-wiki/tree/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/AheheXx1982/crypto-wiki/tree/main/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/crypto-social-card.svg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    metadata: [
      {name: 'keywords', content: '区块链, 加密货币, 比特币, 以太坊, DeFi, 智能合约, Web3, 加密知识库'},
      {name: 'description', content: 'Crypto Wiki 是专业的加密知识库，提供区块链技术、加密货币、DeFi协议等全面的学习资源'},
      {name: 'author', content: 'Crypto Wiki Team'},
      {name: 'viewport', content: 'width=device-width, initial-scale=1'},
      {property: 'og:type', content: 'website'},
      {property: 'og:site_name', content: 'Crypto Wiki'},
      {property: 'og:locale', content: 'zh_CN'},
      {property: 'og:url', content: 'https://crypto.silentxx.com'},
      {property: 'og:title', content: 'Crypto Wiki - 专业加密知识库'},
      {property: 'og:description', content: 'Crypto Wiki 是专业的区块链和加密货币知识学习平台，提供全面的加密知识、技术教程和最佳实践指南'},
      {property: 'og:image', content: 'https://crypto.silentxx.com/img/crypto-social-card.svg'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:site', content: '@cryptowiki'},
      {name: 'twitter:title', content: 'Crypto Wiki - 专业加密知识库'},
      {name: 'twitter:description', content: '专业的区块链和加密货币知识学习平台'},
      {name: 'twitter:image', content: 'https://crypto.silentxx.com/img/crypto-social-card.svg'},
      {name: 'baidu-site-verification', content: 'codeva-1234567890'},
      {name: 'google-site-verification', content: '1234567890abcdef'},
    ],
    navbar: {
      title: 'Crypto Wiki',
      logo: {
        alt: 'Crypto Wiki Logo',
        src: 'img/crypto-logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'cryptoSidebar',
          position: 'left',
          label: '加密知识',
        },
        {
          to: '/docs/blockchain-basics/blockchain-fundamentals',
          label: '区块链基础',
          position: 'left'
        },
        {
          to: '/docs/cryptocurrency-guide/bitcoin-whitepaper',
          label: '加密货币',
          position: 'left'
        },
        {
          to: '/docs/defi-protocols/decentralized-exchanges',
          label: 'DeFi协议',
          position: 'left'
        },
        {to: '/blog', label: '博客', position: 'left'},
        {
          href: 'https://github.com/AheheXx1982/crypto-wiki',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '加密知识',
          items: [
            {
              label: '区块链基础',
              to: '/docs/blockchain-basics/blockchain-fundamentals',
            },
            {
              label: '加密货币',
              to: '/docs/cryptocurrency-guide/bitcoin-whitepaper',
            },
            {
              label: 'DeFi协议',
              to: '/docs/defi-protocols/decentralized-exchanges',
            },
          ],
        },
        {
          title: '开发资源',
          items: [
            {
              label: '智能合约',
              to: '/docs/smart-contracts/smart-contract-basics',
            },
            {
              label: 'Web3开发',
              to: '/docs/web3-development/web3-basics',
            },
            {
              label: '安全指南',
              to: '/docs/security-guide/blockchain-security',
            },
          ],
        },
        {
          title: '社区',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/AheheXx1982/crypto-wiki',
            },
            {
              label: '问题反馈',
              href: 'https://github.com/AheheXx1982/crypto-wiki/issues',
            },
            {
              label: '贡献指南',
              to: '/docs/intro',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Crypto Wiki. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    algolia: {
      appId: 'YOUR_ALGOLIA_APP_ID',
      apiKey: 'YOUR_ALGOLIA_API_KEY',
      indexName: 'crypto_wiki',
      contextualSearch: true,
      searchParameters: {
        facetFilters: ['language:zh', 'version:current'],
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
