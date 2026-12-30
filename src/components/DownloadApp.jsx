import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PLAY_STORE_URL } from '../constants/links';
import '../styles/download.css';

export default function DownloadApp() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="download" className="download-section" ref={ref}>
      <div className="container">
        <motion.div className="glass-card download-card-split"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="download-info-side">
            <span className="section-tag" style={{ marginBottom: '16px' }}>App Installation</span>
            <h2 className="download-heading">Modern Outing Operations in Your Pocket</h2>
            <p className="download-paragraph">
              Get the SISTec Digital Gate Pass mobile application directly on your phone. Experience swift requests, review histories, and check out instantly at the gate.
            </p>
            <div className="app-tech-specs">
              <div className="app-spec-item"><span className="spec-label">Version</span><span className="spec-val">v2.1.4 (Latest)</span></div>
              <div className="app-spec-item"><span className="spec-label">Package Size</span><span className="spec-val">21.3 MB</span></div>
              <div className="app-spec-item"><span className="spec-label">Platform</span><span className="spec-val">Android 8.0+</span></div>
            </div>
            <div className="download-feature-checklist">
              <div className="checklist-item"><span className="check-icon">✓</span><span>10-Second Quick Outing Pass Creation</span></div>
              <div className="checklist-item"><span className="check-icon">✓</span><span>Face Profile Verification at Main Gate</span></div>
              <div className="checklist-item"><span className="check-icon">✓</span><span>Automatic Parent Notification Sync</span></div>
            </div>
          </div>

          <div className="download-action-side">
            <div className="installer-box">
              <div className="installer-app-info">
                <div className="installer-icon-wrapper">
                  <img src={`${import.meta.env.BASE_URL}app-logo.jpeg`} alt="SISTec Digital Pass Logo" loading="lazy" decoding="async" />
                </div>
                <div>
                  <strong className="installer-app-title">SISTec DIGITAL PASS</strong>
                  <div className="installer-app-meta">Sagar Group of Institutions</div>
                  <div className="installer-rating">⭐⭐⭐⭐⭐ 5.0 Rating</div>
                </div>
              </div>

              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="installer-btn"
              >
                <span className="btn-text">Get it on Google Play</span>
                <span className="btn-subtext">Official Android App • Play Store</span>
              </a>

              <div className="installer-security-info">
                <span>🔒 Verified Safe by Google Play Protect</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
