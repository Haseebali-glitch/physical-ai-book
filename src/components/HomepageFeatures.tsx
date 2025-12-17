// src/components/HomepageFeatures.tsx (FINAL FIXED)

import React, { type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './HomepageFeatures.module.css';
import Link from '@docusaurus/Link';

// Correct static/img imports
import DigitalBrainGif from '@site/static/img/pic22.jpg';
import EyeGif from '@site/static/img/pic3.jpg';
import CubeGif from '@site/static/img/pic4.webp';

type FeatureItem = {
  title: string;
  image: string;
  description: ReactNode;
  link: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Deep Reinforcement Learning (DRL)',
    image: DigitalBrainGif,
    link: '/docs/intro',
    description: (
      <>Learn how humanoids acquire locomotion and complex skills using advanced DRL policies.</>
    ),
  },
  {
    title: 'Vision-Language-Action (VLA) Pipeline',
    image: EyeGif,
    link: '/docs/module-4-vla-capstone/4.4-vla-pipeline',
    description: (
      <>Explore how LLMs, perception, and action combine for cognitive robotic planning.</>
    ),
  },
  {
    title: 'NVIDIA Isaac Sim Deployment',
    image: CubeGif,
    link: '/docs/module-3-nvidia-isaac/3.4-sim-to-real',
    description: (
      <>Master training, Sim-to-Real transfer, and deployment using NVIDIA Isaac Sim.</>
    ),
  },
];

function Feature({ title, image, description, link }: FeatureItem) {
  return (
    <div className={clsx('col col--4', styles.featureWrapper)}>
      <Link to={link} className={styles.cardLink}>
        <div className={clsx(styles.featureCard, 'card-glow')}>
          <div className="text--center">
            <img src={image} alt={title} className={styles.featureImage} />
          </div>
          <div className="text--center padding-vert--md padding-horiz--md">
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
