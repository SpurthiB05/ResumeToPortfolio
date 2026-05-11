import React from 'react';

const TEMPLATES = [
  {
    id: 'nexus',
    name: 'Nexus',
    desc: 'Dark glassmorphism with animated particles and a futuristic terminal feel',
    tags: ['Dark', 'Futuristic', 'Particles'],
    colors: ['#00f5d4', '#7b5ea7', '#0c0e0c'],
    gradient: 'from-cyan-500 to-violet-600',
    preview: (
      <div className="w-full h-full bg-[#050810] rounded-lg overflow-hidden p-3 relative">
        <div className="absolute inset-0 opacity-20" style={{background:'radial-gradient(ellipse at 30% 40%, rgba(0,245,212,0.3), transparent 60%))'}} />
        <div className="h-2 w-20 bg-cyan-400/30 rounded mb-2" />
        <div className="h-8 w-36 bg-gradient-to-r from-white/80 to-cyan-400/60 rounded mb-2" style={{background:'linear-gradient(90deg,rgba(255,255,255,0.7),rgba(0,245,212,0.5))'}} />
        <div className="h-1.5 w-24 bg-white/10 rounded mb-4" />
        <div className="flex gap-1.5 mb-4">
          <div className="h-6 w-16 bg-cyan-400/80 rounded" />
          <div className="h-6 w-16 bg-white/10 rounded border border-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[1,2,3].map(i => <div key={i} className="h-12 bg-white/4 rounded border border-white/8" />)}
        </div>
      </div>
    )
  },
  {
    id: 'aurora',
    name: 'Aurora',
    desc: 'Editorial magazine style with a bold split-screen hero and serif typography',
    tags: ['Light', 'Editorial', 'Serif'],
    colors: ['#f8f5f0', '#c4622d', '#1a1510'],
    gradient: 'from-orange-400 to-rose-500',
    preview: (
      <div className="w-full h-full rounded-lg overflow-hidden flex">
        <div className="flex-1 bg-[#1a1510] p-3 flex flex-col justify-end">
          <div className="h-1 w-10 bg-[#c4622d] rounded mb-2" />
          <div className="h-6 w-20 bg-white/80 rounded mb-1" style={{fontFamily:'serif'}} />
          <div className="h-4 w-16 bg-white/20 rounded mb-3" />
          <div className="h-5 w-14 bg-[#c4622d] rounded" />
        </div>
        <div className="flex-1 bg-[#c4622d] p-3 flex flex-col justify-center">
          <div className="h-4 w-16 bg-white/80 rounded mb-2" />
          <div className="h-2 w-12 bg-white/40 rounded mb-1" />
          <div className="h-2 w-14 bg-white/30 rounded mb-3" />
          <div className="flex gap-1">
            <div className="h-5 w-12 bg-white rounded" />
            <div className="h-5 w-12 bg-transparent border border-white/50 rounded" />
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'prism',
    name: 'Prism',
    desc: 'Colorful bento grid layout with vibrant gradients — modern SaaS aesthetic',
    tags: ['Dark', 'Bento', 'Colorful'],
    colors: ['#0f0a1e', '#6366f1', '#c084fc'],
    gradient: 'from-purple-500 to-pink-500',
    preview: (
      <div className="w-full h-full bg-[#0f0a1e] rounded-lg overflow-hidden p-3">
        <div className="flex items-center justify-center mb-3">
          <div className="h-6 w-28 bg-gradient-to-r from-[#818cf8] via-[#c084fc] to-[#f472b6] rounded" style={{background:'linear-gradient(90deg,#818cf8,#c084fc,#f472b6)'}} />
        </div>
        <div className="grid grid-cols-2 gap-1.5 mb-1.5">
          <div className="h-16 bg-gradient-to-br from-indigo-500/30 to-purple-500/20 rounded border border-white/8 p-2">
            <div className="h-1.5 w-8 bg-white/20 rounded mb-1" />
            <div className="h-2 w-12 bg-white/40 rounded" />
          </div>
          <div className="h-16 bg-gradient-to-br from-pink-500/20 to-orange-500/20 rounded border border-white/8" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {['from-indigo-500/30','from-violet-500/30','from-cyan-500/30'].map((g,i) => (
            <div key={i} className={`h-10 bg-gradient-to-br ${g} to-transparent rounded border border-white/8`} />
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'mono',
    name: 'Mono',
    desc: 'Terminal / code aesthetic with syntax highlighting — perfect for developers',
    tags: ['Dark', 'Terminal', 'Dev'],
    colors: ['#0c0e0c', '#4ade80', '#22d3ee'],
    gradient: 'from-green-500 to-emerald-400',
    preview: (
      <div className="w-full h-full bg-[#0c0e0c] rounded-lg overflow-hidden p-3 font-mono">
        <div className="flex gap-1.5 mb-3">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        </div>
        <div className="space-y-1.5">
          <div className="flex gap-1.5"><span style={{color:'#4ade80',fontSize:'10px'}}>$ </span><div className="h-2 w-16 bg-[#22d3ee]/40 rounded" /></div>
          <div className="h-2 w-24 bg-white/20 rounded" />
          <div className="flex gap-1"><div className="h-2 w-10 bg-[#c084fc]/60 rounded" /><div className="h-2 w-14 bg-[#22d3ee]/40 rounded" /></div>
          <div className="h-2 w-20 bg-[#fbbf24]/40 rounded" />
          <div className="flex gap-1"><div className="h-2 w-8 bg-[#c084fc]/60 rounded" /><div className="h-2 w-12 bg-white/20 rounded" /></div>
        </div>
      </div>
    )
  },
  {
    id: 'slate',
    name: 'Slate',
    desc: 'Swiss grid minimalism with stark typography — understated, precise, timeless',
    tags: ['Light', 'Minimal', 'Swiss'],
    colors: ['#f4f2ee', '#d4450c', '#0d0d0d'],
    gradient: 'from-slate-400 to-zinc-600',
    preview: (
      <div className="w-full h-full rounded-lg overflow-hidden">
        <div className="bg-[#0d0d0d] p-3 h-1/2">
          <div className="h-1 w-8 bg-[#d4450c] rounded mb-2" />
          <div className="h-5 w-24 bg-white/80 rounded mb-1" />
          <div className="h-2 w-16 bg-white/20 rounded mb-2" />
          <div className="flex gap-1.5">
            <div className="h-5 w-12 bg-[#d4450c] rounded" />
            <div className="h-5 w-12 bg-transparent border border-white/20 rounded" />
          </div>
        </div>
        <div className="bg-[#f4f2ee] p-2 h-1/2 grid grid-cols-2 gap-1.5">
          <div className="bg-white rounded p-1.5">
            <div className="h-1 w-8 bg-[#d4450c] mb-1 rounded" />
            <div className="h-1.5 w-12 bg-black/20 rounded mb-1" />
            <div className="h-1.5 w-10 bg-black/10 rounded" />
          </div>
          <div className="bg-[#0d0d0d] rounded p-1.5">
            <div className="h-1 w-6 bg-[#d4450c]/60 mb-1 rounded" />
            <div className="flex flex-wrap gap-0.5">{[1,2,3,4].map(i=><div key={i} className="h-2 w-4 bg-white/15 rounded" />)}</div>
          </div>
        </div>
      </div>
    )
  },
];

export default function TemplateGrid({ currentTemplate, onChange, compact = false }) {
  return (
    <div>
      {!compact && (
        <div className="mb-6">
          <h2 className="font-sans text-2xl font-bold mb-1">Choose Your Template</h2>
          <p className="text-white/40 text-sm">All templates are fully responsive and export as a single HTML file</p>
        </div>
      )}
      <div className={`grid gap-4 ${compact ? 'grid-cols-5' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'}`}>
        {TEMPLATES.map(tpl => (
          <button
            key={tpl.id}
            onClick={() => onChange(tpl.id)}
            className={`group relative rounded-2xl border-2 transition-all duration-300 text-left overflow-hidden ${
              currentTemplate === tpl.id
                ? 'border-violet-400/70 shadow-lg shadow-violet-500/20 scale-[1.02]'
                : 'border-white/8 hover:border-white/20 hover:-translate-y-1'
            }`}
          >
            {/* Preview */}
            <div className="aspect-video w-full overflow-hidden bg-[#111] relative">
              {tpl.preview}
              {currentTemplate === tpl.id && (
                <div className="absolute inset-0 bg-violet-500/10 flex items-center justify-center">
                  <div className="bg-violet-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">✓ Active</div>
                </div>
              )}
            </div>

            {!compact && (
              <div className="p-4 bg-white/3">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-sans font-bold text-sm">{tpl.name}</h3>
                  </div>
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${tpl.gradient} flex-shrink-0 opacity-80`} />
                </div>
                <p className="text-xs text-white/40 leading-relaxed mb-3">{tpl.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {tpl.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-white/6 border border-white/8 rounded-full px-2 py-0.5 text-white/50">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
