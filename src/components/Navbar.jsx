import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Mail, Zap } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/" className="brand-link">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Zap fill="currentColor" /> ViteProject
                    </span>
                </Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className={`nav-link ${isActive('/')}`}>
                    <Home size={18} />
                    <span>Home</span>
                </Link>
                <Link to="/about" className={`nav-link ${isActive('/about')}`}>
                    <User size={18} />
                    <span>About</span>
                </Link>
                <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>
                    <Mail size={18} />
                    <span>Contact</span>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
