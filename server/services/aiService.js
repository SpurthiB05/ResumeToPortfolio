/**
 * AI Service — Uses FREE Groq API (llama3-8b-8192)
 * Fallback: Smart template-based generation (no API needed)
 * 
 * Get free Groq API key: https://console.groq.com
 */
const https = require('https');

const groqRequest = (prompt, maxTokens = 600) => {
  return new Promise((resolve, reject) => {
    if (!process.env.GROQ_API_KEY) {
      return reject(new Error('No Groq API key'));
    }

    const body = JSON.stringify({
      model: 'llama3-8b-8192',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: maxTokens,
      temperature: 0.7
    });

    const options = {
      hostname: 'api.groq.com',
      path: '/openai/v1/chat/completions',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body)
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.error) return reject(new Error(parsed.error.message));
          resolve(parsed.choices?.[0]?.message?.content?.trim() || '');
        } catch (e) { reject(e); }
      });
    });

    req.on('error', reject);
    req.setTimeout(15000, () => { req.destroy(); reject(new Error('Timeout')); });
    req.write(body);
    req.end();
  });
};

const generateAboutMe = async (data) => {
  const prompt = `Write a compelling 2-paragraph professional "About Me" in first person (150-200 words) for a portfolio website.

Name: ${data.name || 'the professional'}
Summary: ${data.summary || ''}
Top Skills: ${(data.skills || []).slice(0, 10).join(', ')}
Latest Role: ${data.experience?.[0]?.title || ''} at ${data.experience?.[0]?.company || ''}
Education: ${data.education?.[0]?.degree || ''} from ${data.education?.[0]?.institution || ''}

Write ONLY the about text, no labels, no quotes. Make it warm, authentic, and achievement-focused.`;

  try {
    return await groqRequest(prompt, 400);
  } catch {
    return fallbackAbout(data);
  }
};

const enhanceProjects = async (projects) => {
  if (!projects?.length) return projects;

  const prompt = `Rewrite these project descriptions to be more impactful for a portfolio. Return ONLY a JSON array.
Each object must have: "name" (string) and "description" (string, 2 sentences max).

Projects:
${projects.slice(0, 5).map((p, i) => `${i + 1}. ${p.name}: ${[...(p.description || [])].join(' ').substring(0, 200)}`).join('\n')}

Return ONLY valid JSON array, no markdown, no explanation.`;

  try {
    const raw = await groqRequest(prompt, 600);
    const clean = raw.replace(/```json|```/g, '').trim();
    const enhanced = JSON.parse(clean);
    return projects.map((p, i) => ({
      ...p,
      description: [enhanced[i]?.description || (Array.isArray(p.description) ? p.description.join(' ') : p.description || '')]
    }));
  } catch {
    return projects;
  }
};

const enhanceExperience = async (experience) => {
  if (!experience?.length) return experience;

  const prompt = `Improve these job description bullets to use action verbs and show impact. Return ONLY a JSON array.
Each object: "title" (string), "company" (string), "duration" (string), "description" (array of 3-4 bullet strings).

Jobs:
${experience.slice(0, 4).map((e, i) => `${i + 1}. ${e.title} at ${e.company}: ${(e.description || []).slice(0, 3).join('; ')}`).join('\n')}

Return ONLY valid JSON array, no markdown.`;

  try {
    const raw = await groqRequest(prompt, 700);
    const clean = raw.replace(/```json|```/g, '').trim();
    const enhanced = JSON.parse(clean);
    return experience.map((e, i) => ({
      ...e,
      ...(enhanced[i] || {})
    }));
  } catch {
    return experience;
  }
};

const categorizeSkills = (skills) => {
  const categories = {
    'Frontend': ['react','vue','angular','html','css','javascript','typescript','next','svelte','tailwind','bootstrap','sass','redux','webpack'],
    'Backend': ['node','express','python','django','flask','java','spring','ruby','rails','php','laravel','go','rust','fastapi','graphql'],
    'Database': ['mongodb','postgresql','mysql','redis','sqlite','firebase','supabase','dynamodb','cassandra','elasticsearch'],
    'DevOps/Cloud': ['docker','kubernetes','aws','gcp','azure','terraform','jenkins','github actions','ci/cd','linux','nginx'],
    'Mobile': ['react native','flutter','swift','kotlin','android','ios','expo'],
    'Languages': ['python','java','javascript','typescript','c++','c#','go','rust','ruby','php','kotlin','swift'],
    'Tools': ['git','github','jira','figma','postman','vscode','linux','bash','agile','scrum']
  };

  const categorized = {};
  for (const skill of skills) {
    const sl = skill.toLowerCase();
    let placed = false;
    for (const [cat, kws] of Object.entries(categories)) {
      if (kws.some(kw => sl.includes(kw) || kw.includes(sl))) {
        if (!categorized[cat]) categorized[cat] = [];
        categorized[cat].push(skill);
        placed = true;
        break;
      }
    }
    if (!placed) {
      if (!categorized['Other']) categorized['Other'] = [];
      categorized['Other'].push(skill);
    }
  }

  return Object.entries(categorized)
    .filter(([_, skills]) => skills.length > 0)
    .map(([category, skills]) => ({ category, skills }));
};

const enhanceAll = async (parsedData) => {
  console.log('🤖 Starting AI enhancement...');
  const useAI = !!process.env.GROQ_API_KEY;

  const [about, projects, experience] = await Promise.all([
    generateAboutMe(parsedData),
    useAI ? enhanceProjects(parsedData.projects || []) : parsedData.projects || [],
    useAI ? enhanceExperience(parsedData.experience || []) : parsedData.experience || []
  ]);

  const skillCategories = categorizeSkills(parsedData.skills || []);
  const skillsWithLevels = (parsedData.skills || []).map(s => ({
    name: s,
    level: Math.floor(Math.random() * 20) + 75,
    category: skillCategories.find(c => c.skills.includes(s))?.category || 'Other'
  }));

  console.log(`✅ Enhancement done (${useAI ? 'Groq AI' : 'Smart fallback'})`);
  return { about, projects, experience, skillCategories, skillsWithLevels };
};

// Fallback — no API needed
const fallbackAbout = (data) => {
  const name = data.name?.split(' ')[0] || 'I';
  const role = data.experience?.[0]?.title || 'software professional';
  const skills = (data.skills || []).slice(0, 5).join(', ');
  const edu = data.education?.[0];

  return `${name} is a passionate ${role} with a deep love for building software that makes a real difference. With expertise in ${skills || 'modern technologies'}, ${name.toLowerCase()} brings both technical depth and creative problem-solving to every challenge.

${edu ? `Holding a ${edu.degree || 'degree'} from ${edu.institution || 'a leading institution'}, ${name.toLowerCase()} combines academic rigor with hands-on experience to deliver solutions that scale. ` : ''}Always eager to learn, collaborate, and push the boundaries of what's possible, ${name.toLowerCase()} thrives in fast-paced environments where innovation and impact go hand in hand.`;
};

module.exports = { enhanceAll, generateAboutMe, categorizeSkills };
