import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [copiedKey, setCopiedKey] = useState('');

  const copyValue = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      setCopiedKey('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _replyto: form.email,
          _subject: `Portfolio message from ${form.name}`,
          message: form.message
        })
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success !== 'false' && data.success !== false) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const contactLinks = [
    {
      key: 'linkedin',
      label: 'LINKEDIN',
      value: profile.linkedinDisplay,
      href: profile.linkedin,
      external: true
    },
    {
      key: 'github',
      label: 'GITHUB',
      value: profile.githubDisplay,
      href: profile.github,
      external: true
    },
    {
      key: 'leetcode',
      label: 'LEETCODE',
      value: profile.leetcodeDisplay,
      href: profile.leetcode,
      external: true
    },
    {
      key: 'email',
      label: 'EMAIL',
      value: profile.email,
      href: `mailto:${profile.email}`,
      copyable: true
    },
    {
      key: 'phone',
      label: 'PHONE',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, '')}`,
      copyable: true
    }
  ];

  return (
    <section id="contact" className="section-wrap glass-section">
      <div>
          <h2 className="section-heading">Contact</h2>
          <p className="section-subtitle">
            Open to Python Developer and Full-Stack roles. Reach out any time.
          </p>
        </div>

      <div className="contact-grid">
        <div className="contact-list">
          {contactLinks.map((item) => (
            <div className="contact-row interactive-card" key={item.key}>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="contact-row-link"
              >
                <small>{item.label}</small>
                <span>{item.value}</span>
              </a>
              {item.copyable ? (
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyValue(item.value, item.key)}
                  aria-label={`Copy ${item.label.toLowerCase()}`}
                >
                  {copiedKey === item.key ? <Check size={14} /> : <Copy size={14} />}
                </button>
              ) : (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-arrow"
                  aria-label={`Open ${item.label}`}
                >
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          ))}
        </div>

        <form className="contact-form interactive-card" onSubmit={handleSubmit}>
          <h3>Send a message</h3>

          <label>
            Name
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                if (status !== 'idle') setStatus('idle');
              }}
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                if (status !== 'idle') setStatus('idle');
              }}
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => {
                setForm({ ...form, message: e.target.value });
                if (status !== 'idle') setStatus('idle');
              }}
            />
          </label>

          <button
            type="submit"
            className="btn btn-primary submit-btn"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="form-feedback">
              Message sent successfully! Thank you for reaching out.
            </p>
          )}

          {status === 'error' && (
            <p className="form-feedback form-feedback-error">
              Could not send right now. Please email{' '}
              <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
