/**
 * Resume Scorer - Calculates ATS Score, Quality Score, and Section Scores
 * All logic is free / no external API needed
 */

const POWER_VERBS = [
  'achieved','built','created','delivered','designed','developed','engineered',
  'established','executed','generated','implemented','improved','increased',
  'launched','led','managed','optimized','produced','reduced','spearheaded',
  'streamlined','transformed','architected','automated','collaborated','deployed',
  'enhanced','integrated','mentored','migrated','scaled','shipped','solved'
];

const ATS_KEYWORDS = {
  frontend: ['react','vue','angular','html','css','javascript','typescript','next.js','webpack','responsive'],
  backend: ['node','express','python','django','flask','java','spring','rest','api','graphql','microservices'],
  database: ['mongodb','postgresql','mysql','redis','sql','nosql','firebase','dynamodb','elasticsearch'],
  devops: ['docker','kubernetes','aws','gcp','azure','ci/cd','jenkins','github actions','terraform','linux'],
  soft: ['agile','scrum','communication','leadership','teamwork','problem-solving','collaboration']
};

const scoreResume = (parsedData) => {
  const scores = {};
  const tips = [];
  const strengths = [];

  // ── Contact completeness ──────────────────────────────────────────────────
  let contactScore = 0;
  if (parsedData.name) contactScore += 20;
  if (parsedData.email) contactScore += 25;
  if (parsedData.phone) contactScore += 20;
  if (parsedData.linkedin) { contactScore += 20; strengths.push('LinkedIn profile linked'); }
  else tips.push('Add your LinkedIn URL for recruiter outreach');
  if (parsedData.github) { contactScore += 10; strengths.push('GitHub profile linked'); }
  if (parsedData.website) contactScore += 5;
  scores.contact = Math.min(100, contactScore);

  // ── Summary / About ───────────────────────────────────────────────────────
  let summaryScore = 0;
  if (parsedData.summary) {
    const words = parsedData.summary.split(' ').length;
    if (words >= 30) summaryScore += 40;
    else { summaryScore += 15; tips.push('Expand your summary to at least 30 words'); }
    if (words <= 120) summaryScore += 20;
    const hasPower = POWER_VERBS.some(v => parsedData.summary.toLowerCase().includes(v));
    if (hasPower) { summaryScore += 40; strengths.push('Summary uses strong action verbs'); }
    else tips.push('Use action verbs in your summary (e.g., Led, Built, Delivered)');
  } else {
    tips.push('Add a professional summary section — it dramatically increases ATS hits');
  }
  scores.summary = Math.min(100, summaryScore);

  // ── Skills ────────────────────────────────────────────────────────────────
  let skillScore = 0;
  const skillCount = parsedData.skills?.length || 0;
  if (skillCount >= 15) { skillScore += 50; strengths.push(`Strong skills section with ${skillCount} skills`); }
  else if (skillCount >= 8) skillScore += 30;
  else if (skillCount > 0) { skillScore += 10; tips.push('Add more skills — aim for at least 10-15 relevant technologies'); }
  else tips.push('Add a dedicated Skills section with at least 8-10 technologies');

  const skillsLower = (parsedData.skills || []).map(s => s.toLowerCase()).join(' ');
  let categoryHits = 0;
  for (const [cat, kws] of Object.entries(ATS_KEYWORDS)) {
    if (kws.some(kw => skillsLower.includes(kw))) categoryHits++;
  }
  skillScore += Math.min(50, categoryHits * 10);
  scores.skills = Math.min(100, skillScore);

  // ── Experience ────────────────────────────────────────────────────────────
  let expScore = 0;
  const expCount = parsedData.experience?.length || 0;
  if (expCount >= 3) { expScore += 30; strengths.push('Good work experience depth'); }
  else if (expCount >= 1) expScore += 15;
  else tips.push('Add at least one work experience entry');

  let bulletCount = 0;
  let powerVerbCount = 0;
  let hasMetrics = false;
  for (const exp of parsedData.experience || []) {
    const bullets = exp.description || [];
    bulletCount += bullets.length;
    for (const b of bullets) {
      const bl = b.toLowerCase();
      if (POWER_VERBS.some(v => bl.startsWith(v))) powerVerbCount++;
      if (/\d+%|\$\d+|\d+x|\d+ (users?|customers?|million|thousand|clients?)/i.test(b)) hasMetrics = true;
    }
    if (!exp.duration) tips.push(`Add date range for "${exp.title || 'a job'}"`);
  }

  if (bulletCount >= 10) expScore += 25;
  else if (bulletCount >= 5) expScore += 15;
  else tips.push('Add 3-5 bullet points per job describing your impact');

  if (powerVerbCount >= 5) { expScore += 25; strengths.push('Experience uses strong action verbs'); }
  else tips.push('Start each bullet with an action verb (Built, Delivered, Improved...)');

  if (hasMetrics) { expScore += 20; strengths.push('Experience includes quantified achievements'); }
  else tips.push('Add numbers/metrics (e.g., "Improved performance by 40%", "Served 10K users")');

  scores.experience = Math.min(100, expScore);

  // ── Education ─────────────────────────────────────────────────────────────
  let eduScore = 0;
  if ((parsedData.education || []).length > 0) {
    eduScore += 60;
    if (parsedData.education[0].degree) eduScore += 25;
    if (parsedData.education[0].year) eduScore += 15;
  } else {
    tips.push('Add your education history');
  }
  scores.education = Math.min(100, eduScore);

  // ── Projects ──────────────────────────────────────────────────────────────
  let projScore = 0;
  const projCount = parsedData.projects?.length || 0;
  if (projCount >= 4) { projScore += 50; strengths.push(`${projCount} projects showcase breadth`); }
  else if (projCount >= 2) projScore += 30;
  else if (projCount === 1) projScore += 15;
  else tips.push('Add personal/open-source projects to stand out');

  let hasTech = 0;
  let hasLinks = 0;
  for (const p of parsedData.projects || []) {
    if (p.technologies?.length > 0) hasTech++;
    if (p.link || p.github) hasLinks++;
  }
  if (hasTech >= 2) projScore += 30;
  if (hasLinks >= 1) { projScore += 20; strengths.push('Projects include live/code links'); }
  else if (projCount > 0) tips.push('Add GitHub/live links to your projects');
  scores.projects = Math.min(100, projScore);

  // ── ATS Score (overall keyword hit rate) ─────────────────────────────────
  const fullText = parsedData.rawText?.toLowerCase() || '';
  let atsHits = 0;
  let atsTotalChecked = 0;
  for (const kws of Object.values(ATS_KEYWORDS)) {
    for (const kw of kws) {
      atsTotalChecked++;
      if (fullText.includes(kw)) atsHits++;
    }
  }
  const atsScore = Math.round((atsHits / atsTotalChecked) * 100);
  scores.ats = Math.min(100, atsScore);
  if (atsScore >= 60) strengths.push('Strong keyword coverage for ATS systems');
  else tips.push('Include more industry keywords matching your target role');

  // ── Overall score ─────────────────────────────────────────────────────────
  const weights = { contact: 0.10, summary: 0.15, skills: 0.20, experience: 0.30, education: 0.10, projects: 0.15 };
  const overall = Math.round(
    Object.entries(weights).reduce((acc, [k, w]) => acc + (scores[k] || 0) * w, 0)
  );

  // Grade
  const grade = overall >= 90 ? 'A+' : overall >= 80 ? 'A' : overall >= 70 ? 'B' : overall >= 60 ? 'C' : overall >= 50 ? 'D' : 'F';
  const label = overall >= 80 ? 'Excellent' : overall >= 65 ? 'Good' : overall >= 50 ? 'Fair' : 'Needs Work';

  return {
    overall,
    grade,
    label,
    scores,
    ats: scores.ats,
    tips: tips.slice(0, 8),
    strengths: strengths.slice(0, 6)
  };
};

module.exports = { scoreResume };
