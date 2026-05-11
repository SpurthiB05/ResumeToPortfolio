import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../hooks/usePortfolio.jsx';
import TemplateGrid from '../components/TemplateGrid.jsx';

export default function PreviewPage() {
  const navigate = useNavigate();
  const {
    portfolioData, previewHtml, template, setTemplate,
    fetchPreview, exportPortfolio, loading, error, setError,
    exportSessionId, sessionId, generatePortfolio
  } = usePortfolio();

  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);
  const [iframeSize, setIframeSize] = useState('desktop');
  const [showTemplates, setShowTemplates] = useState(false);
  const iframeRef = useRef();

  useEffect(() => { if (!portfolioData) navigate('/'); }, [portfolioData]);

  useEffect(() => {
    if (iframeRef.current && previewHtml) {
      const doc = iframeRef.current.contentDocument;
      doc.open(); doc.write(previewHtml); doc.close();
    }
  }, [previewHtml]);

  if (!portfolioData) return null;

  const sizes = {
    desktop: 'w-full',
    tablet: 'w-[768px] mx-auto',
    mobile: 'w-[390px] mx-auto',
  };

  const handleExport = async () => {
    setExporting(true); setError(null);
    try {
      await exportPortfolio(portfolioData, template, sessionId);
      setExported(true);
    } catch (e) { setError(e.message); }
    finally { setExporting(false); }
  };

  const handleDownload = () => {
    const sid = exportSessionId || sessionId;
    if (!sid) return;
    window.open(`/api/export/download/${sid}`, '_blank');
  };

  const handleTemplateChange = async (tplId) => {
    setTemplate(tplId);
    setShowTemplates(false);
    setExported(false);
    try {
      const pd = await generatePortfolio({ template: tplId });
      await fetchPreview(pd, tplId);
    } catch (e) { setError(e.message); }
  };

  return (
    <div className="min-h-screen bg-[#06060f] text-white flex flex-col">
      {/* Top bar */}
      <header className="flex-shrink-0 sticky top-0 z-50 bg-[#06060f]/90 backdrop-blur-xl border-b border-white/6">
        <div className="px-4 py-3 flex items-center gap-3 flex-wrap">
          <button onClick={() => navigate('/build')}
            className="text-white/40 hover:text-white transition-colors text-sm flex items-center gap-1.5 flex-shrink-0">
            ← Edit
          </button>
          <div className="h-4 w-px bg-white/10" />

          {/* Viewport switcher */}
          <div className="flex bg-white/5 rounded-lg p-0.5 border border-white/6">
            {[['desktop','🖥'], ['tablet','📱'], ['mobile','📲']].map(([s, icon]) => (
              <button key={s} onClick={() => setIframeSize(s)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${iframeSize === s ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white/60'}`}>
                {icon} {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          {/* Template switcher */}
          <button onClick={() => setShowTemplates(!showTemplates)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/8 text-sm font-medium hover:bg-white/10 transition-all text-white/70">
            🎨 <span className="hidden sm:inline capitalize">{template}</span>
            <span className="text-white/30">▾</span>
          </button>

          <div className="flex-1" />

          {/* Error */}
          {error && <span className="text-red-400 text-xs">⚠ {error}</span>}

          {/* GitHub Pages instructions */}
          {exported && (
            <div className="hidden md:flex items-center gap-2 text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg px-3 py-1.5">
              ✓ Exported · Drag index.html to <a href="https://app.netlify.com/drop" target="_blank" rel="noreferrer" className="underline hover:text-emerald-300">Netlify Drop</a> for instant deploy
            </div>
          )}

          <div className="flex gap-2">
            {exported ? (
              <button onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-sm transition-all">
                ⬇ Download ZIP
              </button>
            ) : (
              <button onClick={handleExport} disabled={exporting || loading}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 font-bold text-sm transition-all disabled:opacity-50">
                {exporting ? (
                  <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Exporting...</>
                ) : '📦 Export & Download'}
              </button>
            )}
          </div>
        </div>

        {/* Deploy instructions banner */}
        {exported && (
          <div className="bg-emerald-900/20 border-t border-emerald-500/20 px-4 py-3">
            <p className="text-xs text-emerald-300 font-semibold mb-1">🚀 Deploy Free in seconds:</p>
            <div className="flex flex-wrap gap-4 text-xs text-white/60">
              <span>① <a href="https://app.netlify.com/drop" target="_blank" rel="noreferrer" className="text-violet-400 underline">Netlify Drop</a> — drag &amp; drop index.html → instant URL</span>
              <span>② GitHub Pages — push to <code className="bg-white/8 px-1 rounded">username.github.io</code> repo → Settings → Pages</span>
              <span>③ <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-violet-400 underline">Vercel</a> — connect GitHub repo → auto deploy</span>
            </div>
          </div>
        )}
      </header>

      {/* Template switcher dropdown */}
      {showTemplates && (
        <div className="relative z-40 bg-[#0d0d1a] border-b border-white/6 px-6 py-4">
          <TemplateGrid currentTemplate={template} onChange={handleTemplateChange} compact />
        </div>
      )}

      {/* Preview iframe */}
      <div className="flex-1 bg-[#111] overflow-auto p-4">
        <div className={`transition-all duration-300 ${sizes[iframeSize]} h-full min-h-[600px]`}>
          {previewHtml ? (
            <iframe
              ref={iframeRef}
              className="w-full h-full rounded-xl border border-white/10 bg-white"
              style={{ minHeight: '800px' }}
              title="Portfolio Preview"
              sandbox="allow-scripts allow-same-origin"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white/30 rounded-xl border border-white/10">
              <div className="text-center">
                <div className="text-4xl mb-4 animate-float">👁</div>
                <p className="text-sm">No preview yet — go back and generate</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
