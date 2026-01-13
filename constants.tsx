
import { StyleOption } from './types';

export const PRESET_STYLES: StyleOption[] = [
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    description: 'Neon lights, futuristic city vibes, and high-tech aesthetics.',
    prompt: 'Transform this image into a cyberpunk aesthetic. Add glowing neon lights (magenta, cyan), high-tech futuristic details, rainy reflective surfaces, and a dark urban atmosphere.',
    icon: 'fa-bolt',
    color: 'bg-purple-500'
  },
  {
    id: 'oil-painting',
    name: 'Van Gogh',
    description: 'Classic impressionist oil painting with swirling textures.',
    prompt: 'Convert this image into an impressionist oil painting in the style of Vincent van Gogh. Use expressive swirling brushstrokes, thick impasto textures, and vibrant emotional colors.',
    icon: 'fa-palette',
    color: 'bg-yellow-500'
  },
  {
    id: 'anime',
    name: 'Ghibli Style',
    description: 'Whimsical, hand-drawn Japanese animation style.',
    prompt: 'Reimagine this image in the Studio Ghibli anime style. Use soft hand-drawn lines, lush painterly backgrounds, warm natural lighting, and a whimsical, nostalgic atmosphere.',
    icon: 'fa-film',
    color: 'bg-green-500'
  },
  {
    id: 'sketch',
    name: 'Pencil Sketch',
    description: 'Detailed graphite pencil drawing on paper.',
    prompt: 'Transform this photo into a highly detailed pencil sketch. Focus on graphite textures, cross-hatching for shading, delicate line work, and realistic pencil-on-paper look.',
    icon: 'fa-pencil-alt',
    color: 'bg-gray-500'
  },
  {
    id: 'synthwave',
    name: 'Retro 80s',
    description: 'Vaporwave aesthetics with grid lines and sunsets.',
    prompt: 'Apply an 80s retro synthwave style. Include a wireframe grid landscape, a glowing digital sunset, VHS glitch effects, and a neon color palette of pink, purple, and blue.',
    icon: 'fa-music',
    color: 'bg-pink-500'
  }
];
