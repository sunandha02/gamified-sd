
export type LibraryResource = {
  id: string;
  title: string;
  description: string;
  topic: 'Renewable Energy' | 'Ocean Conservation' | 'Forest Ecosystem' | 'Climate Change';
  type: 'Article' | 'Video' | 'Infographic';
  content: string;
  xp: number;
};

export const libraryResources: LibraryResource[] = [
  {
    id: 'renewable-basics',
    title: 'Basics of Renewable Energy',
    description: 'An introductory article on solar, wind, and hydropower.',
    topic: 'Renewable Energy',
    type: 'Article',
    content: 'This is the full content of the article about the basics of renewable energy...',
    xp: 20,
  },
  {
    id: 'ocean-plastic-video',
    title: 'The Problem with Plastics',
    description: 'A short video explaining the impact of plastic on marine life.',
    topic: 'Ocean Conservation',
    type: 'Video',
    content: 'This is where a video embed would go, explaining the problem with plastics in our oceans.',
    xp: 30,
  },
  {
    id: 'forest-infographic',
    title: 'Value of Our Forests',
    description: 'An infographic showcasing the vital role of forests in our ecosystem.',
    topic: 'Forest Ecosystem',
    type: 'Infographic',
    content: 'This is the full content of an infographic about the value of forests...',
    xp: 15,
  },
  {
    id: 'climate-change-intro',
    title: 'Understanding Climate Change',
    description: 'A beginner\'s guide to the causes and effects of climate change.',
    topic: 'Climate Change',
    type: 'Article',
    content: 'This is the full content of the article about understanding climate change...',
    xp: 25,
  },
    {
    id: 'solar-power-deep-dive',
    title: 'Solar Power Deep Dive',
    description: 'Explore the technology behind photovoltaic cells and solar thermal energy.',
    topic: 'Renewable Energy',
    type: 'Article',
    content: 'This article takes a deeper look into the science of solar power...',
    xp: 25,
  },
  {
    id: 'coral-bleaching-explained',
    title: 'Coral Bleaching Explained',
    description: 'Learn what coral bleaching is, why it happens, and what we can do to stop it.',
    topic: 'Ocean Conservation',
    type: 'Article',
    content: 'An in-depth explanation of the phenomenon of coral bleaching and its consequences for marine biodiversity.',
    xp: 20,
  },
  {
    id: 'deforestation-causes',
    title: 'Causes of Deforestation',
    description: 'A video examining the primary drivers of deforestation worldwide.',
    topic: 'Forest Ecosystem',
    type: 'Video',
    content: 'This is where a video would be embedded, showing the main causes of deforestation.',
    xp: 30,
  },
  {
    id: 'greenhouse-gases-infographic',
    title: 'Greenhouse Gases Infographic',
    description: 'A visual guide to the most common greenhouse gases and their sources.',
    topic: 'Climate Change',
    type: 'Infographic',
    content: 'This infographic breaks down the different types of greenhouse gases.',
    xp: 15,
  },
];
