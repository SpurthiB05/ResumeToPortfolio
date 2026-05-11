import React, { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';

const api = axios.create({ 
  baseURL: 'https://resumetoportfolio.onrender.com/api', 
  timeout: 60000 
});
const Ctx = createContext(null);

export function PortfolioProvider({ children }) {
  const [sessionId, setSessionId] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [parsedData, setParsedData] = useState(null);
  const [enhancedData, setEnhancedData] = useState(null);
  const [scoreResult, setScoreResult] = useState(null);
  const [portfolioData, setPortfolioData] = useState(null);
  const [previewHtml, setPreviewHtml] = useState('');
  const [template, setTemplate] = useState('nexus');
  const [templates, setTemplates] = useState([]);
  const [githubRepos, setGithubRepos] = useState([]);
  const [selectedRepos, setSelectedRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [error, setError] = useState(null);
  const [exportSessionId, setExportSessionId] = useState(null);

  const run = useCallback(async (fn, msg) => {
    setLoading(true); setLoadingMsg(msg || ''); setError(null);
    try { return await fn(); }
    catch (e) {
      const msg = e.response?.data?.message || e.message || 'Something went wrong';
      setError(msg); throw new Error(msg);
    }
    finally { setLoading(false); setLoadingMsg(''); }
  }, []);

  const uploadResume = useCallback((file) => run(async () => {
    const fd = new FormData();
    fd.append('resume', file);
    const { data } = await api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    setSessionId(data.sessionId);
    setUploadedFile(data.file);
    return data;
  }, 'Uploading resume...'), [run]);

  const parseResume = useCallback((filename, mimeType) => run(async () => {
    const { data } = await api.post('/parse', { filename, mimeType });
    setParsedData(data.parsedData);
    return data.parsedData;
  }, 'Parsing resume...'), [run]);

  const scoreResume = useCallback((pd) => run(async () => {
    const { data } = await api.post('/score', { parsedData: pd });
    setScoreResult(data.scoreResult);
    return data.scoreResult;
  }, 'Scoring resume...'), [run]);

  const enhanceContent = useCallback((pd) => run(async () => {
    const { data } = await api.post('/enhance', { parsedData: pd });
    setEnhancedData(data.enhancedData);
    return data.enhancedData;
  }, 'AI enhancing content...'), [run]);

  const generatePortfolio = useCallback((opts = {}) => run(async () => {
    const { data } = await api.post('/generate', {
      parsedData: opts.parsedData || parsedData,
      enhancedData: opts.enhancedData || enhancedData,
      template: opts.template || template,
      githubRepos: opts.githubRepos !== undefined ? opts.githubRepos : selectedRepos
    });
    setPortfolioData(data.portfolioData);
    if (data.templates) setTemplates(data.templates);
    return data.portfolioData;
  }, 'Generating portfolio...'), [run, parsedData, enhancedData, template, selectedRepos]);

  const fetchPreview = useCallback((pd, tpl) => run(async () => {
    const { data } = await api.post('/export/preview', {
      portfolioData: pd || portfolioData,
      template: tpl || template
    });
    setPreviewHtml(data.html);
    return data.html;
  }, 'Rendering preview...'), [run, portfolioData, template]);

  const exportPortfolio = useCallback((pd, tpl, sid) => run(async () => {
    const { data } = await api.post('/export', {
      portfolioData: pd || portfolioData,
      template: tpl || template,
      sessionId: sid || sessionId
    });
    setExportSessionId(data.sessionId);
    return data;
  }, 'Exporting portfolio...'), [run, portfolioData, template, sessionId]);

  const fetchGithubRepos = useCallback((username) => run(async () => {
    const { data } = await api.get(`/github/repos/${username}`);
    setGithubRepos(data.repos);
    return data.repos;
  }, 'Fetching GitHub repos...'), [run]);

  const updatePortfolioData = useCallback((updates) => {
    setPortfolioData(prev => prev ? { ...prev, ...updates } : updates);
  }, []);

  const reset = useCallback(() => {
    setSessionId(null); setUploadedFile(null); setParsedData(null);
    setEnhancedData(null); setScoreResult(null); setPortfolioData(null);
    setPreviewHtml(''); setTemplate('nexus'); setGithubRepos([]);
    setSelectedRepos([]); setError(null); setExportSessionId(null);
  }, []);

  return (
    <Ctx.Provider value={{
      sessionId, uploadedFile, parsedData, setParsedData,
      enhancedData, setEnhancedData, scoreResult, portfolioData,
      setPortfolioData, previewHtml, template, setTemplate,
      templates, githubRepos, selectedRepos, setSelectedRepos,
      loading, loadingMsg, error, setError, exportSessionId,
      uploadResume, parseResume, scoreResume, enhanceContent,
      generatePortfolio, fetchPreview, exportPortfolio,
      fetchGithubRepos, updatePortfolioData, reset
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const usePortfolio = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('usePortfolio must be inside PortfolioProvider');
  return ctx;
};
