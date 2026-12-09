import React, { Component, useEffect, useState } from 'react';
import GitHubCalendar from 'react-github-calendar';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolioData';

class CalendarErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="calendar-fallback">
          Live contribution graph unavailable offline.{' '}
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            View activity on GitHub ↗
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

const CALENDAR_THEME = {
  dark: ['#172442', '#115e59', '#0d9488', '#14b8a6', '#5eead4']
};

export default function GitHubActivity() {
  const [ghRepos, setGhRepos] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${profile.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setGhRepos(data.public_repos);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    {
      value: ghRepos !== null ? String(ghRepos) : 'GitHub',
      label: 'Public repositories'
    },
    {
      value: '3',
      label: 'Deployed projects'
    },
    {
      value: '80+',
      label: 'LeetCode problems solved'
    }
  ];

  return (
    <section id="github" className="section-wrap content-section">
      <div className="github-head">
        <h2 className="section-heading">GitHub Stats</h2>
        <a
          className="github-profile-link"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          @{profile.githubUsername} <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="gh-stats-row">
        {cards.map((item) => (
          <div className="gh-stat-card interactive-card" key={item.label}>
            <span className="gh-stat-value">{item.value}</span>
            <span className="gh-stat-label">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="calendar-panel interactive-card">
        <div className="calendar-scroll">
          <CalendarErrorBoundary>
            <GitHubCalendar
              username={profile.githubUsername}
              colorScheme="dark"
              theme={CALENDAR_THEME}
              blockSize={12}
              blockMargin={4}
              fontSize={12}
              throwOnError={false}
              errorMessage="Contribution graph could not be loaded right now."
            />
          </CalendarErrorBoundary>
        </div>
        <p className="calendar-caption">
          Contribution calendar for @{profile.githubUsername} over the last 12 months.
        </p>
      </div>
    </section>
  );
}
