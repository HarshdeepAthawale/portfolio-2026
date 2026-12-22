/**
 * The projects shown by a real-looking photograph (scripts/photograph): each one's photo,
 * square, the device and its soft shadow on a transparent background (--transparent), so it
 * sits on a card or a panel, over its dots. These projects have a page of their own,
 * /work/<slug>/: the homepage's card opens it, and the photo grows from the card into the
 * page's panel.
 */
import type { ImageMetadata } from 'astro';
import { projects, type Project } from '@/data/projects';
import wafPhoto from '@/assets/photos/ai-waf-pipeline-browser-transparent.webp';
import deepfakePhoto from '@/assets/photos/deepfake-detection-browser-transparent.webp';
import harnessPhoto from '@/assets/photos/security-harness-browser-transparent.webp';
import dnaPhoto from '@/assets/photos/behavior-dna-browser-transparent.webp';
import wafArchitecture from '@/assets/scrapbook/waf-architecture.jpg';
import wafPipeline from '@/assets/scrapbook/waf-ml-pipeline.png';

export interface Photograph {
  image: ImageMetadata;
  /** Where in the photo to keep if a frame crops it (CSS object-position) */
  focus: string;
}

export const PHOTOGRAPHS: Record<string, Photograph> = {
  'security-harness': { image: harnessPhoto, focus: '50% 50%' },
  'behavior-dna': { image: dnaPhoto, focus: '50% 50%' },
  'deepfake-detection': { image: deepfakePhoto, focus: '50% 50%' },
  'ai-waf-pipeline': { image: wafPhoto, focus: '50% 50%' },
};

/** The projects with a page, in data/projects.ts's order (newest first), for the pages'
 *  previous and next */
export const workPages: Project[] = projects.filter((project) => PHOTOGRAPHS[project.slug]);

/** A project's page, or none when it has no photograph */
export const workPageHref = (slug: string) => (PHOTOGRAPHS[slug] ? `${import.meta.env.BASE_URL}work/${slug}/` : undefined);

/** The name the photo shares between the card and the page, so it grows from one into the other */
export const workTransitionName = (slug: string) => `work-${slug}`;

/**
 * More of a project, shown on its page beside its photograph (the first cell, which grows
 * from the card): pictures, or videos (muted, looping, playing only for visitors who don't
 * ask for less motion). The page lays them out in a grid by how many there are. A video is a
 * file in public/ (src: its path from the site's root), with a poster: the picture it shows
 * before it plays, and to visitors who ask for less motion.
 */
export type ProjectMedia =
  | {
      kind: 'image';
      image: ImageMetadata;
      alt: string;
      /** Where to keep if its cell crops it (CSS object-position) */
      focus?: string;
      /** 'contain' for a logo, an icon or a device on a transparent background: shown whole,
       *  with room round it, on the cell's own colour (not cropped to fill the cell). Where
       *  it sits is its focus (centred if left out) */
      fit?: 'contain';
      /** With 'contain', the room round it (CSS padding; 18% if left out). A device cut off
       *  at its bottom edge stands on the cell's bottom: no room there, and focus 50% 100% */
      pad?: string;
    }
  | {
      kind: 'video';
      src: string;
      poster?: ImageMetadata;
      alt: string;
      /** The flat colour round the video's picture, if it has one: given, the video shows
       *  whole (not cropped to its cell), on that colour, so the colour runs on to the
       *  cell's edges */
      background?: string;
    };

export const MEDIA: Record<string, ProjectMedia[]> = {
  'ai-waf-pipeline': [
    { kind: 'image', image: wafArchitecture, alt: 'The architecture: the reverse-proxy gateway, the DistilBERT service and the protected apps', fit: 'contain', pad: '6%' },
    { kind: 'image', image: wafPipeline, alt: 'The machine-learning pipeline, from labelled requests to the fine-tuned model', fit: 'contain', pad: '6%' },
  ],
};

