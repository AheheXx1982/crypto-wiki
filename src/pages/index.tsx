import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--crypto button--lg"
            to="/docs/intro">
            🚀 开始学习加密知识
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to="/markdown-page"
            style={{marginLeft: '1rem'}}>
            📊 实用指南
          </Link>
        </div>
        <div className={styles.quickLinks}>
          <Link to="/markdown-page#exchanges" className={styles.quickLink}>
            💱 交易所
          </Link>
          <Link to="/markdown-page#coins" className={styles.quickLink}>
            🪙 币种百科
          </Link>
          <Link to="/markdown-page#strategies" className={styles.quickLink}>
            ⚙️ 玩法策略
          </Link>
          <Link to="/markdown-page#safety" className={styles.quickLink}>
            🔒 安全风控
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} - 专业加密知识库`}
      description="Crypto Wiki 是专业的加密知识库，提供区块链技术、加密货币、DeFi协议等全面的学习资源">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
