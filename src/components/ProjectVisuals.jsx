import React, { useState } from 'react';
import { CheckSquare, Film, Sparkles } from 'lucide-react';

function FallbackVisual({ type }) {
  if (type === 'skillbridge') {
    return (
      <div className="pv pv-skillbridge" aria-hidden="true">
        <div className="pv-window">
          <div className="pv-bar">
            <span className="pv-dots">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="pv-content pv-sb-layout">
            <div className="pv-sb-ring">92%</div>
            <div className="pv-sb-lines">
              <div className="pv-pill-group">
                <span className="pv-chip teal">Python ✓</span>
                <span className="pv-chip indigo">React ✓</span>
              </div>
              <div className="pv-mini-note">
                <Sparkles size={12} /> Gemini AI Interview Prep
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'intellidesk') {
    return (
      <div className="pv pv-intellidesk" aria-hidden="true">
        <div className="pv-window">
          <div className="pv-bar">
            <span className="pv-dots">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="pv-content pv-id-layout">
            <div className="pv-id-row">
              <CheckSquare size={13} />
              <span>API Integration</span>
              <em>High · 45m</em>
            </div>
            <div className="pv-id-row">
              <CheckSquare size={13} />
              <span>SQLite Persistence</span>
              <em>Ollama AI</em>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pv pv-cinescope" aria-hidden="true">
      <div className="pv-window">
        <div className="pv-bar">
          <span className="pv-dots">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="pv-content pv-cs-layout">
          <div className="pv-cs-card">
            <Film size={14} />
            <span>8.6 ★</span>
          </div>
          <div className="pv-cs-card">
            <Film size={14} />
            <span>8.2 ★</span>
          </div>
          <div className="pv-cs-card">
            <Film size={14} />
            <span>7.9 ★</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectVisuals({ type, imageUrl, name }) {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <div className={`pv pv-shot pv-${type}`}>
        <div className="pv-shot-frame">
          <img
            src={imageUrl}
            alt={`${name} homepage preview`}
            className="pv-shot-img"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        </div>
      </div>
    );
  }

  return <FallbackVisual type={type} />;
}
