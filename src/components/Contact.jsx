
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  return (
    <div className="profile-section" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 className="section-title">Connect</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Let's connect and explore opportunities to work together.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a
            href={portfolioData.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link-github"
          >
            GitHub
          </a>
          <a
            href={portfolioData.profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link-linkedin"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
