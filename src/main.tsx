import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import ContactForm from './pages/ContactForm.tsx';
import ThankYou from './pages/ThankYou.tsx';
import TermsAndPrivacy from './pages/TermsAndPrivacy.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/terms-and-privacy" element={<TermsAndPrivacy />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
