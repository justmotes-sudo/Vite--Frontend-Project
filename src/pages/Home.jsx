import React from 'react';
import { ArrowRight, Code, Sparkles, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="page-container">
            <div className="hero">
                <h1>Welcome to the Future</h1>
                <p>A high-performance, responsive multi-page application built with Vite and React.</p>
                <Link to="/about" className="btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    Get Started <ArrowRight size={18} />
                </Link>
            </div>

            <div className="card-grid">
                <div className="card">
                    <Code size={40} color="#646cff" style={{ marginBottom: '1rem' }} />
                    <h3>Modern Stack</h3>
                    <p>Built with React, Vite, and standard CSS variables for a lightweight yet powerful foundation.</p>
                </div>
                <div className="card">
                    <Sparkles size={40} color="#42d392" style={{ marginBottom: '1rem' }} />
                    <h3>Beautiful UI</h3>
                    <p>Designed with attention to detail, featuring smooth animations and a sleek dark theme.</p>
                </div>
                <div className="card">
                    <Layers size={40} color="#ff647e" style={{ marginBottom: '1rem' }} />
                    <h3>Multi-Page</h3>
                    <p>Seamless client-side routing using React Router DOM for a native app-like experience.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
