import React from 'react';
import type { Metadata } from 'next';
import { projectsData } from '@/data/projects.json';
import { UiUxView } from '@/components/uiux/UiUxView';

export const metadata: Metadata = {
  title: 'UI/UX & Product Design | Manish R Shetty',
  description:
    'Curated UI/UX engineering showcase featuring Sparkorama, Tulunadu Diaries, Thaniya Technologies, ToadUI, Trailbit, and interactive design systems built by Manish R Shetty.',
};

const UIUX_INCLUDE_MATCHES = [
  'sparkorama',
  'tulunadu diaries',
  'thaniya technologies',
  'thaniya certificate',
  'toadui',
  'trailbit',
  'campus spatial ai',
  'tracelab',
  'webp wizard',
  'candlecrush',
  'atlast',
  // 'aqualedger',
];

export default function UiUxPage() {
  const uiuxProjects = projectsData.filter((project) => {
    const title = project.title.toLowerCase();
    return UIUX_INCLUDE_MATCHES.some((key) => title.includes(key));
  });

  return <UiUxView initialProjects={uiuxProjects} />;
}
