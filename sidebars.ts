import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // 加密知识主侧边栏
  cryptoSidebar: [
    {
      type: 'category',
      label: '🏠 总览',
      items: ['intro'],
      collapsed: false,
    },
    {
      type: 'category',
      label: '📈 交易与平台',
      items: [
        {type: 'link', label: '主流交易所', href: '/markdown-page#exchanges'},
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: '💰 币种百科',
      items: [
        {type: 'link', label: '主流币种', href: '/markdown-page#coins'},
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: '⚙️ 玩法策略',
      items: [
        {type: 'link', label: '常用玩法与策略', href: '/markdown-page#strategies'},
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: '🔒 安全风控',
      items: [
        {type: 'link', label: '风险与安全提示', href: '/markdown-page#safety'},
      ],
      collapsed: false,
    },
  ],

  // 区块链基础模块
  blockchainBasicsSidebar: [
    {
      type: 'category',
      label: '🔗 区块链基础',
      items: [
        'blockchain-basics/blockchain-fundamentals',
        'blockchain-basics/consensus-mechanisms',
        'blockchain-basics/cryptography-fundamentals',
      ],
      collapsed: false,
    },
  ],

  // 加密货币模块
  cryptocurrencySidebar: [
    {
      type: 'category',
      label: '💰 加密货币',
      items: [
        'cryptocurrency-guide/bitcoin-whitepaper',
        'cryptocurrency-guide/ethereum-basics',
      ],
      collapsed: false,
    },
  ],

  // DeFi协议模块
  defiSidebar: [
    {
      type: 'category',
      label: '🏦 DeFi协议',
      items: [
        'defi-protocols/decentralized-exchanges',
      ],
      collapsed: false,
    },
  ],
};

export default sidebars;
