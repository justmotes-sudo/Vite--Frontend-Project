import React from 'react';

const About = () => {
    return (
        <div className="page-container">
            <h1>About Us</h1>
            <p style={{ fontSize: '1.2rem', color: '#ccc', maxWidth: '800px' }}>
                We are passionate about building performant web experiences. This project demonstrates the power of Vite combined with React's component-based architecture.
            </p>

            <div style={{ marginTop: '3rem' }}>
                <h2>Our Mission</h2>
                <div className="card">
                    <p>
                        To provide a seamless, starting point for modern web development. We believe in writing clean code, using modern tools, and prioritizing user experience above all else.
                    </p>
                </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
                <h2>The Team</h2>
                <div className="card-grid">
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#444', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>👨‍💻</div>
                        <h3>Abhijeet</h3>
                        <p>Lead Developer</p>
                    </div>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#444', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🚀</div>
                        <h3>Cortix</h3>
                        <p>Visionary</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
