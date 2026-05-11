const { generateNexus } = require('./templates/nexus');
const { generateAurora } = require('./templates/aurora');
const { generatePrism } = require('./templates/prism');
const { generateMono } = require('./templates/mono');
const { generateSlate } = require('./templates/slate');

const TEMPLATES = {
  nexus: {
    id: 'nexus',
    name: 'Nexus',
    desc: 'Dark glassmorphism with particle effects',
    preview: '🌌',
    tags: ['Dark', 'Futuristic', 'Tech'],
    generate: generateNexus
  },
  aurora: {
    id: 'aurora',
    name: 'Aurora',
    desc: 'Editorial magazine split-layout',
    preview: '📰',
    tags: ['Light', 'Editorial', 'Professional'],
    generate: generateAurora
  },
  prism: {
    id: 'prism',
    name: 'Prism',
    desc: 'Colorful bento grid with gradients',
    preview: '🎨',
    tags: ['Dark', 'Colorful', 'Modern'],
    generate: generatePrism
  },
  mono: {
    id: 'mono',
    name: 'Mono',
    desc: 'Terminal / code aesthetic for developers',
    preview: '💻',
    tags: ['Dark', 'Terminal', 'Dev'],
    generate: generateMono
  },
  slate: {
    id: 'slate',
    name: 'Slate',
    desc: 'Swiss grid minimalism with bold type',
    preview: '⬛',
    tags: ['Light', 'Minimal', 'Grid'],
    generate: generateSlate
  }
};

const generateFromTemplate = (templateId, portfolioData) => {
  const tpl = TEMPLATES[templateId] || TEMPLATES['nexus'];
  return tpl.generate(portfolioData);
};

const getTemplateList = () => Object.values(TEMPLATES).map(t => ({
  id: t.id, name: t.name, desc: t.desc, preview: t.preview, tags: t.tags
}));

module.exports = { generateFromTemplate, getTemplateList, TEMPLATES };
