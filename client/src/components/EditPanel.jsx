import React, { useState } from 'react';
import { usePortfolio } from '../hooks/usePortfolio.jsx';

const Accordion = ({ title, icon, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="glass rounded-2xl overflow-hidden border border-white/6">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/3 transition-all">
        <span className="flex items-center gap-2.5 font-semibold text-sm">{icon} {title}</span>
        <span className={`text-white/30 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open && <div className="px-5 pb-5 border-t border-white/5">{children}</div>}
    </div>
  );
};

const Field = ({ label, value, onChange, type = 'text', rows = 3, placeholder = '' }) => (
  <div className="mb-4">
    <label className="block text-xs font-medium text-white/40 mb-1.5 uppercase tracking-wider">{label}</label>
    {type === 'textarea' ? (
      <textarea value={value || ''} onChange={e => onChange(e.target.value)} rows={rows} placeholder={placeholder}
        className="w-full bg-white/4 border border-white/8 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 text-white placeholder-white/15 resize-none transition-colors" />
    ) : (
      <input type={type} value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full bg-white/4 border border-white/8 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-violet-400/50 text-white placeholder-white/15 transition-colors" />
    )}
  </div>
);

export default function EditPanel() {
  const { portfolioData, updatePortfolioData, generatePortfolio, template, loading } = usePortfolio();
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!portfolioData) return null;
  const { personal = {}, about = '', skills = [], experience = [], projects = [], education = [] } = portfolioData;

  const up = (section, field, value) => {
    if (section === 'root') updatePortfolioData({ [field]: value });
    else updatePortfolioData({ [section]: { ...portfolioData[section], [field]: value } });
  };

  const upArr = (section, idx, field, value) => {
    const arr = [...(portfolioData[section] || [])];
    arr[idx] = { ...arr[idx], [field]: value };
    updatePortfolioData({ [section]: arr });
  };

  const removeArr = (section, idx) => {
    const arr = [...(portfolioData[section] || [])];
    arr.splice(idx, 1);
    updatePortfolioData({ [section]: arr });
  };

  const addArr = (section, template) => {
    updatePortfolioData({ [section]: [...(portfolioData[section] || []), template] });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await generatePortfolio({ template });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) { /* error handled by context */ }
    finally { setSaving(false); }
  };

  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-sans text-xl font-bold">Edit Portfolio</h2>
          <p className="text-white/35 text-sm mt-0.5">Changes apply when you click Save & Regenerate</p>
        </div>
        <button onClick={handleSave} disabled={saving || loading}
          className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-50 ${
            saved
              ? 'bg-emerald-600/80 text-white'
              : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white hover:-translate-y-0.5'
          }`}>
          {saving ? 'Saving...' : saved ? '✓ Saved & Regenerated!' : '💾 Save & Regenerate'}
        </button>
      </div>

      {/* Personal Info */}
      <Accordion title="Personal Info" icon="👤" defaultOpen>
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <Field label="Full Name" value={personal.name} onChange={v => up('personal', 'name', v)} />
          <Field label="Professional Title" value={personal.title} onChange={v => up('personal', 'title', v)} />
          <Field label="Email" value={personal.email} onChange={v => up('personal', 'email', v)} type="email" />
          <Field label="Phone" value={personal.phone} onChange={v => up('personal', 'phone', v)} />
          <Field label="Location" value={personal.location} onChange={v => up('personal', 'location', v)} />
          <Field label="Website" value={personal.website} onChange={v => up('personal', 'website', v)} />
          <Field label="LinkedIn URL" value={personal.linkedin} onChange={v => up('personal', 'linkedin', v)} />
          <Field label="GitHub URL" value={personal.github} onChange={v => up('personal', 'github', v)} />
        </div>
      </Accordion>

      {/* About */}
      <Accordion title="About Me" icon="📝">
        <div className="pt-4">
          <Field label="About Me" value={about} onChange={v => up('root', 'about', v)} type="textarea" rows={6}
            placeholder="Write a compelling bio that showcases your personality and strengths..." />
        </div>
      </Accordion>

      {/* Skills */}
      <Accordion title={`Skills (${skills.length})`} icon="⚡">
        <div className="pt-4 space-y-2">
          {skills.map((skill, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input value={skill.name || skill} onChange={e => upArr('skills', i, 'name', e.target.value)}
                placeholder="Skill name"
                className="flex-1 bg-white/4 border border-white/8 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400/50 text-white" />
              <div className="flex items-center gap-1">
                <input type="range" min="10" max="100" value={skill.level || 80}
                  onChange={e => upArr('skills', i, 'level', parseInt(e.target.value))}
                  className="w-20 accent-violet-500" />
                <span className="text-xs text-white/40 font-mono w-8">{skill.level || 80}%</span>
              </div>
              <button onClick={() => removeArr('skills', i)}
                className="text-white/20 hover:text-red-400 transition-colors text-xl leading-none flex-shrink-0">×</button>
            </div>
          ))}
          <button onClick={() => addArr('skills', { name: '', level: 80 })}
            className="w-full mt-2 py-2.5 rounded-xl border border-dashed border-white/12 text-sm text-white/35 hover:text-white/60 hover:border-white/20 transition-all">
            + Add Skill
          </button>
        </div>
      </Accordion>

      {/* Projects */}
      <Accordion title={`Projects (${projects.length})`} icon="🛠">
        <div className="pt-4 space-y-5">
          {projects.map((proj, i) => (
            <div key={i} className="rounded-xl border border-white/8 bg-white/2 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-white/30 font-mono">Project {i + 1}</span>
                <button onClick={() => removeArr('projects', i)} className="text-xs text-red-400/50 hover:text-red-400 transition-colors">Remove</button>
              </div>
              <Field label="Project Name" value={proj.name} onChange={v => upArr('projects', i, 'name', v)} />
              <Field label="Description" type="textarea" rows={3}
                value={Array.isArray(proj.description) ? proj.description.join('\n') : (proj.description || '')}
                onChange={v => upArr('projects', i, 'description', v.split('\n'))} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Live URL" value={proj.link} onChange={v => upArr('projects', i, 'link', v)} />
                <Field label="GitHub URL" value={proj.github} onChange={v => upArr('projects', i, 'github', v)} />
              </div>
              <Field label="Technologies (comma-separated)"
                value={Array.isArray(proj.technologies) ? proj.technologies.join(', ') : (proj.technologies || '')}
                onChange={v => upArr('projects', i, 'technologies', v.split(',').map(s => s.trim()).filter(Boolean))} />
            </div>
          ))}
          <button onClick={() => addArr('projects', { name: '', description: [''], technologies: [], link: '', github: '' })}
            className="w-full py-2.5 rounded-xl border border-dashed border-white/12 text-sm text-white/35 hover:text-white/60 hover:border-white/20 transition-all">
            + Add Project
          </button>
        </div>
      </Accordion>

      {/* Experience */}
      <Accordion title={`Experience (${experience.length})`} icon="💼">
        <div className="pt-4 space-y-5">
          {experience.map((exp, i) => (
            <div key={i} className="rounded-xl border border-white/8 bg-white/2 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-white/30 font-mono">Job {i + 1}</span>
                <button onClick={() => removeArr('experience', i)} className="text-xs text-red-400/50 hover:text-red-400 transition-colors">Remove</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Job Title" value={exp.title} onChange={v => upArr('experience', i, 'title', v)} />
                <Field label="Company" value={exp.company} onChange={v => upArr('experience', i, 'company', v)} />
              </div>
              <Field label="Duration" value={exp.duration} onChange={v => upArr('experience', i, 'duration', v)} placeholder="e.g. Jan 2022 – Mar 2024" />
              <Field label="Responsibilities (one per line)" type="textarea" rows={4}
                value={Array.isArray(exp.description) ? exp.description.join('\n') : (exp.description || '')}
                onChange={v => upArr('experience', i, 'description', v.split('\n').filter(Boolean))} />
            </div>
          ))}
          <button onClick={() => addArr('experience', { title: '', company: '', duration: '', description: [] })}
            className="w-full py-2.5 rounded-xl border border-dashed border-white/12 text-sm text-white/35 hover:text-white/60 hover:border-white/20 transition-all">
            + Add Job
          </button>
        </div>
      </Accordion>

      {/* Education */}
      <Accordion title={`Education (${education.length})`} icon="🎓">
        <div className="pt-4 space-y-4">
          {education.map((edu, i) => (
            <div key={i} className="rounded-xl border border-white/8 bg-white/2 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-white/30 font-mono">Entry {i + 1}</span>
                <button onClick={() => removeArr('education', i)} className="text-xs text-red-400/50 hover:text-red-400 transition-colors">Remove</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Degree / Certificate" value={edu.degree} onChange={v => upArr('education', i, 'degree', v)} />
                <Field label="Institution" value={edu.institution} onChange={v => upArr('education', i, 'institution', v)} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Year" value={edu.year} onChange={v => upArr('education', i, 'year', v)} />
                <Field label="GPA / Score (optional)" value={edu.gpa} onChange={v => upArr('education', i, 'gpa', v)} />
              </div>
            </div>
          ))}
          <button onClick={() => addArr('education', { degree: '', institution: '', year: '', gpa: '' })}
            className="w-full py-2.5 rounded-xl border border-dashed border-white/12 text-sm text-white/35 hover:text-white/60 hover:border-white/20 transition-all">
            + Add Education
          </button>
        </div>
      </Accordion>
    </div>
  );
}
