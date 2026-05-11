import React, { useState } from 'react';
import { usePortfolio } from '../hooks/usePortfolio.jsx';

export default function GitHubPanel() {
  const { githubRepos, selectedRepos, setSelectedRepos, fetchGithubRepos, loading, generatePortfolio, template, portfolioData } = usePortfolio();
  const [username, setUsername] = useState(portfolioData?.personal?.github?.replace('https://github.com/', '') || '');
  const [fetching, setFetching] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleFetch = async () => {
    if (!username.trim()) return;
    setFetching(true); setFetchError('');
    try { await fetchGithubRepos(username.trim()); }
    catch (e) { setFetchError(e.message); }
    finally { setFetching(false); }
  };

  const toggleRepo = (repo) => {
    setSelectedRepos(prev =>
      prev.find(r => r.id === repo.id) ? prev.filter(r => r.id !== repo.id) : [...prev, repo]
    );
  };

  const handleApply = async () => {
    setApplying(true);
    try {
      await generatePortfolio({ template, githubRepos: selectedRepos });
      setApplied(true); setTimeout(() => setApplied(false), 2500);
    } catch (e) { /* handled by context */ }
    finally { setApplying(false); }
  };

  const langColors = {
    JavaScript: '#f7df1e', TypeScript: '#3178c6', Python: '#3776ab',
    Java: '#b07219', 'C++': '#00599c', Go: '#00add8', Rust: '#dea584',
    Ruby: '#701516', PHP: '#777bb4', Swift: '#fa7343', Kotlin: '#7f52ff',
    HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051', Vue: '#42b883',
    React: '#61dafb', Dart: '#00b4ab', default: '#6b7280'
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h2 className="font-sans text-xl font-bold mb-1">Import GitHub Projects</h2>
        <p className="text-white/35 text-sm">Add your public repos as portfolio projects</p>
      </div>

      {/* Username input */}
      <div className="glass rounded-2xl p-5 mb-4">
        <label className="block text-xs uppercase tracking-widest text-white/30 mb-3 font-mono">GitHub Username</label>
        <div className="flex gap-3">
          <div className="flex-1 flex items-center bg-white/4 border border-white/8 rounded-xl overflow-hidden focus-within:border-violet-400/50 transition-colors">
            <span className="pl-4 text-white/30 font-mono text-sm">github.com/</span>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleFetch()}
              placeholder="yourusername"
              className="flex-1 bg-transparent px-2 py-2.5 text-sm focus:outline-none text-white placeholder-white/15"
            />
          </div>
          <button
            onClick={handleFetch}
            disabled={fetching || !username.trim()}
            className="px-5 py-2.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/8 text-sm font-semibold transition-all disabled:opacity-40 flex items-center gap-2"
          >
            {fetching ? (
              <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Fetching...</>
            ) : '🔍 Fetch Repos'}
          </button>
        </div>
        {fetchError && <p className="text-red-400 text-xs mt-2">⚠ {fetchError}</p>}
        <p className="text-white/25 text-xs mt-2">⚡ No auth needed for public repos · Add GITHUB_TOKEN to .env to avoid rate limits</p>
      </div>

      {/* Repo list */}
      {githubRepos.length > 0 && (
        <div className="glass rounded-2xl p-5 mb-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold">
              {githubRepos.length} repos found
              <span className="text-white/30 font-normal ml-2">· {selectedRepos.length} selected</span>
            </p>
            <div className="flex gap-2">
              <button onClick={() => setSelectedRepos(githubRepos.slice(0, 6))}
                className="text-xs text-violet-400 hover:text-violet-300 transition-colors">Select top 6</button>
              <span className="text-white/20">·</span>
              <button onClick={() => setSelectedRepos([])}
                className="text-xs text-white/30 hover:text-white/60 transition-colors">Clear all</button>
            </div>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto thin-scroll pr-1">
            {githubRepos.map(repo => {
              const selected = !!selectedRepos.find(r => r.id === repo.id);
              const langColor = langColors[repo.language] || langColors.default;
              return (
                <button
                  key={repo.id}
                  onClick={() => toggleRepo(repo)}
                  className={`w-full text-left rounded-xl p-4 border transition-all duration-200 ${
                    selected
                      ? 'border-violet-400/40 bg-violet-500/8 hover:bg-violet-500/12'
                      : 'border-white/6 bg-white/2 hover:border-white/15 hover:bg-white/4'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                      selected ? 'bg-violet-500 border-violet-500' : 'border-white/20 bg-transparent'
                    }`}>
                      {selected && <span className="text-white text-xs leading-none">✓</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-sm truncate">{repo.name}</p>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {repo.stargazers_count > 0 && (
                            <span className="text-xs text-white/30">⭐ {repo.stargazers_count}</span>
                          )}
                          {repo.forks_count > 0 && (
                            <span className="text-xs text-white/25">🍴 {repo.forks_count}</span>
                          )}
                        </div>
                      </div>
                      {repo.description && (
                        <p className="text-xs text-white/45 mt-1 line-clamp-2 leading-relaxed">{repo.description}</p>
                      )}
                      <div className="flex items-center gap-3 mt-2 flex-wrap">
                        {repo.language && (
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ background: langColor }} />
                            <span className="text-xs text-white/40">{repo.language}</span>
                          </div>
                        )}
                        {repo.topics?.slice(0, 3).map(t => (
                          <span key={t} className="text-[10px] bg-white/5 border border-white/8 rounded-full px-2 py-0.5 text-white/35">{t}</span>
                        ))}
                        {repo.homepage && (
                          <a href={repo.homepage} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                            className="text-xs text-violet-400 hover:text-violet-300 transition-colors">↗ Live</a>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Apply button */}
      {selectedRepos.length > 0 && (
        <div className="glass rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="font-semibold text-sm">{selectedRepos.length} repos selected</p>
            <p className="text-xs text-white/35 mt-0.5">Will be added to your Projects section</p>
          </div>
          <button
            onClick={handleApply}
            disabled={applying}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              applied
                ? 'bg-emerald-600/80 text-white'
                : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white hover:-translate-y-0.5'
            } disabled:opacity-50`}
          >
            {applying ? 'Applying...' : applied ? '✓ Applied!' : '✓ Apply to Portfolio'}
          </button>
        </div>
      )}

      {githubRepos.length === 0 && !fetching && (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="text-5xl mb-4 animate-float">📦</div>
          <p className="font-semibold text-white/60 mb-2">No repos loaded yet</p>
          <p className="text-sm text-white/30">Enter your GitHub username above and click Fetch Repos</p>
        </div>
      )}
    </div>
  );
}
