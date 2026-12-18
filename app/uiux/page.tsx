import React from 'react';
import type { Metadata } from 'next';
import { getProjects } from '@/lib/notion';
import { UiUxView } from '@/components/uiux/UiUxView';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'UI/UX & Product Design | Manish R Shetty',
  description:
    'Curated UI/UX engineering showcase featuring Sparkorama, Arena, Tode UI, Trailbit, TraceLab, and interactive design systems built by Manish R Shetty.',
};

export default async function UiUxPage() {
  const projects = await getProjects();

  return <UiUxView initialProjects={projects} />;
}
