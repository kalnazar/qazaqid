import type { ImageMetadata } from 'astro';

import type { TeamMemberId } from '@/i18n/types';

import khan from './khan.png';
import kalnazar from './kalnazar.png';
import zhukabayeva from './zhukabayeva.png';

export const teamPhotos: Record<TeamMemberId, ImageMetadata> = {
  kalnazar,
  zhukabayeva,
  khan,
};
