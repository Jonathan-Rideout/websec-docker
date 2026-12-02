import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import App from './app';
import Dashboard from './dashboard';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link> | <Link to="/about">About</Link>
            </nav>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/dashboard/:userId" element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>
);