const router = require('express').Router();
const { getTemplateList } = require('../utils/templateIndex');

router.post('/', (req, res) => {
  try {
    const { parsedData, enhancedData, template = 'nexus', githubRepos = [] } = req.body;
    if (!parsedData) return res.status(400).json({ success: false, message: 'parsedData required' });

    const portfolioData = {
      personal: {
        name: parsedData.name || '',
        email: parsedData.email || '',
        phone: parsedData.phone || '',
        location: parsedData.location || '',
        linkedin: parsedData.linkedin || '',
        github: parsedData.github || '',
        website: parsedData.website || '',
        title: parsedData.experience?.[0]?.title || 'Software Developer'
      },
      about: enhancedData?.about || parsedData.summary || '',
      skills: enhancedData?.skillsWithLevels || (parsedData.skills || []).map(s => ({ name: s, level: Math.floor(Math.random() * 20) + 76 })),
      skillCategories: enhancedData?.skillCategories || [],
      experience: enhancedData?.experience || parsedData.experience || [],
      projects: [
        ...(enhancedData?.projects || parsedData.projects || []),
        ...githubRepos.map(r => ({
          name: r.name,
          description: [r.description || 'A project built with passion.'],
          technologies: r.topics || (r.language ? [r.language] : []),
          link: r.homepage || '',
          github: r.html_url || '',
          stars: r.stargazers_count
        }))
      ].slice(0, 12),
      education: parsedData.education || [],
      certifications: parsedData.certifications || [],
      template
    };

    res.json({ success: true, portfolioData, templates: getTemplateList() });
  } catch (e) {
    console.error('Generate error:', e.message);
    res.status(500).json({ success: false, message: e.message });
  }
});

// GET available templates
router.get('/templates', (_, res) => {
  res.json({ success: true, templates: getTemplateList() });
});

module.exports = router;
