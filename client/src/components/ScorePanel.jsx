import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '../hooks/usePortfolio.jsx';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

const SECTION_COLORS = {
  contact: '#818cf8', summary: '#c084fc', skills: '#34d399',
  experience: '#f59e0b', education: '#60a5fa', projects: '#f472b6'
};
const GRADE_COLORS = { 'A+': '#10b981', A: '#34d399', B: '#60a5fa', C: '#f59e0b', D: '#f97316', F: '#ef4444' };

function ScoreRing({ score, grade, label, size = 140 }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const color = score >= 80 ? '#10b981' : score >= 65 ? '#60a5fa' : score >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ - dash}`}
          className="score-ring"
          style={{ transition: 'stroke-dasharray 1.5s ease' }} />
        <text x="60" y="54" textAnchor="middle" fill="white" fontSize="22" fontWeight="800" fontFamily="Syne,sans-serif">{score}</text>
        <text x="60" y="70" textAnchor="middle" fill={color} fontSize="11" fontWeight="700">{grade}</text>
        <text x="60" y="84" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="8">{label}</text>
      </svg>
    </div>
  );
}

function MiniBar({ value, color }) {
  return (
    <div className="flex items-center gap-2 flex-1">
      <div className="flex-1 bg-white/6 rounded-full h-1.5 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${value}%`, background: color }} />
      </div>
      <span className="text-xs font-mono text-white/50 w-8 text-right">{value}%</span>
    </div>
  );
}

export default function ScorePanel() {
  const { scoreResult } = usePortfolio();

  if (!scoreResult) {
    return (
      <div className="text-center py-20 text-white/30">
        <div className="text-4xl mb-4">📊</div>
        <p>Score data not available. Please re-upload your resume.</p>
      </div>
    );
  }

  const { overall, grade, label, scores, ats, tips, strengths } = scoreResult;
  const gradeColor = GRADE_COLORS[grade] || '#818cf8';

  const radarData = Object.entries(scores).map(([key, val]) => ({
    subject: key.charAt(0).toUpperCase() + key.slice(1),
    score: val
  }));

  return (
    <div className="space-y-6">
      {/* Top row — overall + ats + radar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Overall score */}
        <div className="glass rounded-2xl p-6 flex flex-col items-center text-center">
          <p className="text-xs uppercase tracking-widest text-white/30 mb-4 font-mono">Overall Score</p>
          <ScoreRing score={overall} grade={grade} label={label} size={160} />
          <p className="mt-4 text-sm text-white/50">Based on 6 sections</p>
        </div>

        {/* ATS Score */}
        <div className="glass rounded-2xl p-6 flex flex-col items-center text-center">
          <p className="text-xs uppercase tracking-widest text-white/30 mb-4 font-mono">ATS Score</p>
          <ScoreRing score={ats} grade={ats >= 70 ? 'Good' : ats >= 50 ? 'Fair' : 'Low'} label="Keyword Match" size={160} />
          <p className="mt-4 text-sm text-white/50">Applicant Tracking System</p>
          <div className="mt-3 px-3 py-1.5 rounded-lg text-xs font-mono" style={{
            background: ats >= 70 ? 'rgba(16,185,129,0.1)' : ats >= 50 ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
            color: ats >= 70 ? '#34d399' : ats >= 50 ? '#fbbf24' : '#f87171',
            border: `1px solid ${ats >= 70 ? 'rgba(16,185,129,0.2)' : ats >= 50 ? 'rgba(245,158,11,0.2)' : 'rgba(239,68,68,0.2)'}`
          }}>
            {ats >= 70 ? '✓ ATS Friendly' : ats >= 50 ? '⚠ Needs keywords' : '✗ Low keyword match'}
          </div>
        </div>

        {/* Radar chart */}
        <div className="glass rounded-2xl p-6">
          <p className="text-xs uppercase tracking-widest text-white/30 mb-4 font-mono">Section Breakdown</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} />
                <Radar name="Score" dataKey="score" stroke="#818cf8" fill="#818cf8" fillOpacity={0.25} strokeWidth={2} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Section scores */}
      <div className="glass rounded-2xl p-6">
        <p className="text-xs uppercase tracking-widest text-white/30 mb-5 font-mono">Section Scores</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(scores).map(([key, val]) => {
            const color = SECTION_COLORS[key] || '#818cf8';
            const sGrade = val >= 90 ? 'A+' : val >= 80 ? 'A' : val >= 70 ? 'B' : val >= 60 ? 'C' : val >= 50 ? 'D' : 'F';
            return (
              <div key={key} className="flex items-center gap-3 bg-white/3 rounded-xl p-3 border border-white/5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: `${color}20`, color }}>
                  {sGrade}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium capitalize mb-1">{key}</p>
                  <MiniBar value={val} color={color} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Strengths + Tips */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Strengths */}
        <div className="glass rounded-2xl p-6">
          <p className="text-xs uppercase tracking-widest text-white/30 mb-4 font-mono">💪 Strengths</p>
          {strengths?.length > 0 ? (
            <ul className="space-y-3">
              {strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">✓</span>
                  <span className="text-white/70">{s}</span>
                </li>
              ))}
            </ul>
          ) : <p className="text-white/30 text-sm">Keep improving your resume!</p>}
        </div>

        {/* Tips */}
        <div className="glass rounded-2xl p-6">
          <p className="text-xs uppercase tracking-widest text-white/30 mb-4 font-mono">💡 Improvement Tips</p>
          {tips?.length > 0 ? (
            <ul className="space-y-3">
              {tips.map((t, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-white/70">{t}</span>
                </li>
              ))}
            </ul>
          ) : <p className="text-emerald-400 text-sm">🎉 Great resume! No major improvements needed.</p>}
        </div>
      </div>
    </div>
  );
}
