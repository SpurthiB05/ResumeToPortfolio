import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../hooks/usePortfolio.jsx';

const FEATURES = [
  { icon: '🧠', title: 'AI-Powered Parsing', desc: 'Extracts every detail from PDF or DOCX resumes' },
  { icon: '✨', title: 'Smart Enhancement', desc: 'GPT rewrites your about & projects to impress' },
  { icon: '📊', title: 'Resume Score', desc: 'ATS score, section grades, and improvement tips' },
  { icon: '🎨', title: '5 Unique Templates', desc: 'Nexus, Aurora, Prism, Mono, Slate — all free' },
  { icon: '📦', title: 'Download as ZIP', desc: 'Single HTML file — no dependencies, deploys anywhere' },
  { icon: '🚀', title: 'GitHub Pages Ready', desc: 'Live portfolio in under 5 minutes, totally free' },
];

export default function UploadPage() {
  const navigate = useNavigate();
  const { uploadResume, parseResume, scoreResume, enhanceContent, generatePortfolio, error, setError, loading, loadingMsg } = usePortfolio();

  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);
  const [phase, setPhase] = useState(0); // 0=idle 1=uploading 2=parsing 3=scoring 4=enhancing 5=done
  const fileRef = useRef();

  const validate = (f) => {
    const ext = f.name.split('.').pop().toLowerCase();
    if (!['pdf', 'docx'].includes(ext)) { setError('Only PDF or DOCX files are supported.'); return false; }
    if (f.size > 10 * 1024 * 1024) { setError('File must be under 10MB.'); return false; }
    setError(null); return true;
  };

  const pick = (f) => { if (f && validate(f)) setFile(f); };

  const handleDrop = useCallback((e) => {
    e.preventDefault(); setDrag(false);
    pick(e.dataTransfer.files[0]);
  }, []);

  const handleProcess = async () => {
    if (!file) { setError('Please select your resume first.'); return; }
    try {
      setError(null);

      setPhase(1);
      const up = await uploadResume(file);

      setPhase(2);
      const parsed = await parseResume(up.file.filename, up.file.mimeType);

      setPhase(3);
      await scoreResume(parsed);

      setPhase(4);
      const enhanced = await enhanceContent(parsed);

      setPhase(5);
      await generatePortfolio({ parsedData: parsed, enhancedData: enhanced });

      navigate('/build');
    } catch (e) {
      setPhase(0);
    }
  };

  const phases = [
    { label: 'Upload', icon: '📤' },
    { label: 'Parse', icon: '🔍' },
    { label: 'Score', icon: '📊' },
    { label: 'Enhance', icon: '✨' },
    { label: 'Generate', icon: '🚀' },
  ];

  return (
    <div className="min-h-screen bg-[#06060f] text-white">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-700/10 blur-[120px]" />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full bg-indigo-700/8 blur-[120px]" />
        <div className="absolute -bottom-40 left-1/3 w-[400px] h-[400px] rounded-full bg-purple-700/8 blur-[120px]" />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-sm font-bold">P</div>
          <span className="font-sans font-bold text-lg tracking-tight">Portfolio <span className="text-violet-400">Pro</span></span>
        </div>
        <div className="flex items-center gap-2 text-xs text-white/40 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Free & Open Source
        </div>
      </nav>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-24">
        {/* Hero text */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-violet-300 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-2 mb-8">
            <span>✦</span> 5 stunning templates · Resume scoring · AI enhancement
          </div>
          <h1 className="font-sans text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] mb-6">
            Your resume deserves<br />
            <span className="text-grad">a real portfolio</span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            Upload your resume. We'll parse it, score it, enhance it with AI, and generate a beautiful deployable portfolio website — completely free.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Upload card */}
          <div className="space-y-4">
            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={handleDrop}
              onClick={() => !loading && fileRef.current?.click()}
              className={`relative rounded-2xl p-10 cursor-pointer transition-all duration-300 select-none ${
                drag
                  ? 'bg-violet-500/15 border-2 border-violet-400/60 scale-[1.01]'
                  : file
                  ? 'border-2 border-emerald-400/40 bg-emerald-500/5'
                  : 'border-2 border-dashed border-white/10 hover:border-white/20 hover:bg-white/[0.02]'
              }`}
            >
              <input ref={fileRef} type="file" accept=".pdf,.docx" className="hidden"
                onChange={e => pick(e.target.files[0])} />
              <div className="text-center">
                <div className={`text-6xl mb-5 transition-transform duration-500 ${drag ? 'scale-125' : 'animate-float'}`}>
                  {file ? '📄' : '📂'}
                </div>
                {file ? (
                  <div>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="font-semibold text-emerald-400">Ready to process</span>
                    </div>
                    <p className="text-sm text-white/60 font-mono break-all">{file.name}</p>
                    <p className="text-xs text-white/30 mt-1">{(file.size / 1024).toFixed(0)} KB</p>
                    {!loading && (
                      <button onClick={(e) => { e.stopPropagation(); setFile(null); }}
                        className="mt-3 text-xs text-white/30 hover:text-red-400 transition-colors">
                        × Remove
                      </button>
                    )}
                  </div>
                ) : (
                  <div>
                    <p className="font-semibold text-lg mb-2">Drop your resume here</p>
                    <p className="text-sm text-white/40">or click to browse files</p>
                    <p className="text-xs text-white/20 mt-4">PDF or DOCX · Max 10MB</p>
                  </div>
                )}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl p-4 bg-red-500/8 border border-red-500/20 text-red-400 text-sm flex items-start gap-2">
                <span className="text-base mt-0.5">⚠</span>
                <span>{error}</span>
              </div>
            )}

            {/* Progress phases */}
            {loading && (
              <div className="glass rounded-2xl p-5">
                <p className="text-xs text-white/40 mb-4 font-mono uppercase tracking-widest">Processing</p>
                <div className="flex items-center gap-2">
                  {phases.map((p, i) => (
                    <React.Fragment key={i}>
                      <div className={`flex flex-col items-center gap-1.5 transition-all duration-500 ${
                        phase > i + 1 ? 'opacity-100' : phase === i + 1 ? 'opacity-100 scale-110' : 'opacity-25'
                      }`}>
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all ${
                          phase > i + 1 ? 'bg-emerald-500/20 ring-1 ring-emerald-500/40' :
                          phase === i + 1 ? 'bg-violet-500/20 ring-2 ring-violet-500/60' : 'bg-white/5'
                        }`}>
                          {phase > i + 1 ? '✓' : p.icon}
                        </div>
                        <span className="text-[10px] text-white/50">{p.label}</span>
                      </div>
                      {i < phases.length - 1 && (
                        <div className={`flex-1 h-px transition-all duration-700 ${phase > i + 1 ? 'bg-emerald-500/40' : 'bg-white/8'}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <p className="text-xs text-white/40 mt-3 text-center font-mono">{loadingMsg}</p>
              </div>
            )}

            {/* CTA Button */}
            <button
              onClick={handleProcess}
              disabled={!file || loading}
              className={`w-full py-4 rounded-2xl font-bold text-base tracking-wide transition-all duration-300 relative overflow-hidden ${
                !file || loading
                  ? 'bg-white/5 text-white/25 cursor-not-allowed'
                  : 'bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white hover:from-violet-500 hover:via-purple-500 hover:to-indigo-500 hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5 active:translate-y-0'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  {loadingMsg || 'Processing...'}
                </span>
              ) : '🚀 Build My Portfolio'}
            </button>

            <p className="text-center text-xs text-white/25">
              Free forever · No account required · Your data stays local
            </p>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-2 gap-3">
            {FEATURES.map((f, i) => (
              <div key={i} className="glass rounded-xl p-5 hover:border-white/15 transition-all hover:-translate-y-0.5 duration-200" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-sm mb-1 text-white/90">{f.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Template preview strip */}
        <div className="mt-20">
          <p className="text-center text-xs text-white/30 uppercase tracking-widest font-mono mb-8">5 Unique Templates</p>
          <div className="flex gap-4 justify-center flex-wrap">
            {[
              { id: 'nexus', label: 'Nexus', color: 'from-cyan-500 to-violet-600', tags: 'Dark · Particles' },
              { id: 'aurora', label: 'Aurora', color: 'from-orange-400 to-rose-500', tags: 'Editorial · Split' },
              { id: 'prism', label: 'Prism', color: 'from-purple-500 to-pink-500', tags: 'Bento · Gradient' },
              { id: 'mono', label: 'Mono', color: 'from-green-500 to-emerald-400', tags: 'Terminal · Code' },
              { id: 'slate', label: 'Slate', color: 'from-slate-400 to-zinc-500', tags: 'Swiss · Grid' },
            ].map(t => (
              <div key={t.id} className="glass rounded-xl p-4 w-36 text-center hover:-translate-y-1 transition-all cursor-default">
                <div className={`w-full h-16 rounded-lg bg-gradient-to-br ${t.color} mb-3 opacity-80`} />
                <p className="font-bold text-sm font-sans">{t.label}</p>
                <p className="text-[10px] text-white/35 mt-0.5">{t.tags}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
