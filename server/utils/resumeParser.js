const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');

const extractText = async (filePath, mimeType) => {
  const ext = filePath.split('.').pop().toLowerCase();
  if (ext === 'pdf' || mimeType === 'application/pdf') {
    const buf = fs.readFileSync(filePath);
    const data = await pdfParse(buf);
    return data.text;
  } else if (ext === 'docx') {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  }
  throw new Error('Unsupported file type');
};

const parseResumeText = (text) => {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

  const out = {
    name: '', email: '', phone: '', location: '', linkedin: '',
    github: '', website: '', summary: '', skills: [],
    experience: [], education: [], projects: [], certifications: [],
    languages: [], rawText: text
  };

  // Extract contact info
  const emailM = text.match(/[\w.+\-]+@[\w\-]+\.[a-zA-Z]{2,}/);
  if (emailM) out.email = emailM[0];

  const phoneM = text.match(/(\+?[\d][\d\s\-().]{7,}\d)/);
  if (phoneM) out.phone = phoneM[0].trim();

  const liM = text.match(/linkedin\.com\/in\/([\w\-]+)/i);
  if (liM) out.linkedin = `https://linkedin.com/in/${liM[1]}`;

  const ghM = text.match(/github\.com\/([\w\-]+)/i);
  if (ghM) out.github = `https://github.com/${ghM[1]}`;

  const webM = text.match(/https?:\/\/(?!linkedin|github)[\w.\-]+\.[\w]{2,}(?:\/[\w.\-]*)?/i);
  if (webM) out.website = webM[0];

  // Name: first meaningful line
  for (const line of lines.slice(0, 6)) {
    if (line.length > 2 && line.length < 60 && !line.match(/[@+\d|•]/)) {
      out.name = line; break;
    }
  }

  // Section detection
  const sectionMap = {
    summary: /^(summary|objective|profile|about me|professional summary|career objective)/i,
    skills: /^(skills|technical skills|core competencies|technologies|tools|expertise|stack)/i,
    experience: /^(experience|work experience|employment|professional experience|career history)/i,
    education: /^(education|academic|qualifications)/i,
    projects: /^(projects|personal projects|key projects|notable projects|portfolio)/i,
    certifications: /^(certifications?|certificates?|awards|achievements|licenses?)/i,
    languages: /^(languages?|spoken)/i,
  };

  let currentSection = null;
  const sections = {};

  for (const line of lines) {
    let matched = false;
    for (const [sec, pat] of Object.entries(sectionMap)) {
      if (pat.test(line) && line.length < 70) {
        currentSection = sec;
        sections[sec] = sections[sec] || [];
        matched = true; break;
      }
    }
    if (!matched && currentSection) sections[currentSection].push(line);
  }

  // Parse skills
  if (sections.skills) {
    out.skills = sections.skills
      .join(' ').split(/[,|•·\n\t\/]+/)
      .map(s => s.trim()).filter(s => s.length > 1 && s.length < 40)
      .slice(0, 35);
  }

  if (sections.summary) out.summary = sections.summary.join(' ').substring(0, 1000);

  // Parse experience
  if (sections.experience) {
    let entry = null;
    for (const line of sections.experience) {
      const hasDate = /(\d{4}|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|present)/i.test(line);
      const isHeader = line.match(/^[A-Z]/) && line.length < 100 && !line.startsWith('•') && !line.startsWith('-');
      if (isHeader && (hasDate || line.length < 60)) {
        if (entry) out.experience.push(entry);
        const dur = line.match(/(\d{4}[\s–\-–]+(?:\d{4}|present))/i);
        entry = { title: line.replace(/\d{4}.*/, '').trim(), company: '', duration: dur ? dur[0] : '', description: [], location: '' };
      } else if (entry) {
        if (!entry.company && line.length < 80 && !line.startsWith('•')) entry.company = line;
        else entry.description.push(line.replace(/^[•\-\*]\s*/, ''));
      }
    }
    if (entry) out.experience.push(entry);
    out.experience = out.experience.slice(0, 8);
  }

  // Parse education
  if (sections.education) {
    let entry = null;
    for (const line of sections.education) {
      if (/university|college|institute|school|academy|iit|nit|bits/i.test(line)) {
        if (entry) out.education.push(entry);
        entry = { institution: line, degree: '', year: '', gpa: '', field: '' };
      } else if (entry) {
        if (/bachelor|master|phd|b\.s|m\.s|b\.e|b\.tech|m\.tech|mba|bsc|msc|be |me /i.test(line)) entry.degree = line;
        else if (/\d{4}/.test(line)) entry.year = line;
        else if (/gpa|cgpa|percentage/i.test(line)) entry.gpa = line;
      }
    }
    if (entry) out.education.push(entry);
  }

  // Parse projects
  if (sections.projects) {
    let entry = null;
    for (const line of sections.projects) {
      if (line.match(/^[A-Z]/) && line.length < 100 && !line.match(/^[•\-]/) && !line.match(/^\d/)) {
        if (entry) out.projects.push(entry);
        entry = { name: line, description: [], technologies: [], link: '', github: '' };
      } else if (entry) {
        const techM = line.match(/(?:built with|tech|stack|using|tools?):?\s*(.+)/i);
        const linkM = line.match(/https?:\/\/[\w.\-/]+/);
        if (techM) entry.technologies = techM[1].split(/[,|]/).map(t => t.trim()).filter(Boolean);
        else if (linkM) entry.link = linkM[0];
        else entry.description.push(line.replace(/^[•\-\*]\s*/, ''));
      }
    }
    if (entry) out.projects.push(entry);
    out.projects = out.projects.slice(0, 10);
  }

  // Certifications
  if (sections.certifications) {
    out.certifications = sections.certifications
      .filter(l => l.length > 3)
      .map(l => ({ name: l.replace(/^[•\-\*]\s*/, ''), issuer: '', year: '' }))
      .slice(0, 8);
  }

  return out;
};

module.exports = { extractText, parseResumeText };
