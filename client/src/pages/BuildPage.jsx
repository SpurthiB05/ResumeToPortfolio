import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../hooks/usePortfolio.jsx';
import ScorePanel from '../components/ScorePanel.jsx';
import TemplateGrid from '../components/TemplateGrid.jsx';
import EditPanel from '../components/EditPanel.jsx';
import GitHubPanel from '../components/GitHubPanel.jsx';

const TABS = [
  { id: 'score', label: '📊 Resume Score', desc: 'ATS & quality analysis' },
  { id: 'template', label: '🎨 Template', desc: 'Choose your style' },
  { id: 'edit', label: '✏️ Edit', desc: 'Customize content' },
  { id: 'github', label: '📦 GitHub', desc: 'Import projects' },
];

export default function BuildPage() {
  const navigate = useNavigate();
  const {
    portfolioData, scoreResult, template, setTemplate,
    generatePortfolio, fetchPreview, loading, loadingMsg, error, setError, reset
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState('score');
  const [generating, setGenerating] = useState(false);

  useEffect(() => { if (!portfolioData) navigate('/'); }, [portfolioData]);

  if (!portfolioData) return null;

  const handleGoToPreview = async () => {
    setGenerating(true);
    try {
      await fetchPreview(portfolioData, template);
      navigate('/preview');
    } catch (e) {
      setError(e.message);
    } finally {
      setGenerating(false);
    }
  };

  const handleTemplateChange = async (tplId) => {
    setTemplate(tplId);
    try {
      await generatePortfolio({ template: tplId });
    } catch (e) { /* ignore */ }
  };

  return (
    <div className="min-h-screen bg-[#06060f] text-white">
      {/* Fixed ambient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-800/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-800/6 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative z-20 sticky top-0 bg-[#06060f]/80 backdrop-blur-xl border-b border-white/6">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => { reset(); navigate('/'); }}
              className="text-white/40 hover:text-white transition-colors text-sm flex items-center gap-1.5">
              ← Back
            </button>
            <div className="h-4 w-px bg-white/10" />
            <span className="font-sans font-bold">
              {portfolioData.personal?.name || 'Portfolio'}
              <span className="text-white/30 font-normal text-sm ml-2">Builder</span>
            </span>
          </div>
          <button
            onClick={handleGoToPreview}
            disabled={generating || loading}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 font-bold text-sm transition-all disabled:opacity-50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/25"
          >
            {generating ? (
              <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Rendering...</>
            ) : 'Preview & Export →'}
          </button>
        </div>
      </header>

      {error && (
        <div className="max-w-7xl mx-auto px-6 pt-4">
          <div className="rounded-xl p-3 bg-red-500/8 border border-red-500/20 text-red-400 text-sm">⚠ {error}</div>
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-6">
        {/* Tab bar */}
        <div className="flex gap-1 bg-white/4 rounded-2xl p-1 mb-8 border border-white/6 overflow-x-auto">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-max flex flex-col items-center gap-0.5 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white/10 text-white shadow-lg'
                  : 'text-white/40 hover:text-white/70'
              }`}>
              <span>{tab.label}</span>
              <span className="text-[10px] opacity-50 hidden sm:block">{tab.desc}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 'score' && <ScorePanel />}
        {activeTab === 'template' && <TemplateGrid currentTemplate={template} onChange={handleTemplateChange} />}
        {activeTab === 'edit' && <EditPanel />}
        {activeTab === 'github' && <GitHubPanel />}
      </div>
    </div>
  );
}
