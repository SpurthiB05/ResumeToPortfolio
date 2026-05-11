import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PortfolioProvider } from './hooks/usePortfolio.jsx';
import UploadPage from './pages/UploadPage.jsx';
import BuildPage from './pages/BuildPage.jsx';
import PreviewPage from './pages/PreviewPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioProvider>
        <Routes>
          <Route path="/" element={<UploadPage />} />
          <Route path="/build" element={<BuildPage />} />
          <Route path="/preview" element={<PreviewPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PortfolioProvider>
    </BrowserRouter>
  );
}
