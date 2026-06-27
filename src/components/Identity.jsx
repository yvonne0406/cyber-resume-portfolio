import CyberCard from './CyberCard.jsx';
import RevealSection from './RevealSection.jsx';
import SectionTitle from './SectionTitle.jsx';
import { identityProfile, sections } from '../data/profileData.js';

function Identity() {
  return (
    <RevealSection id="identity" className="section-spacing page-shell">
      <SectionTitle
        eyebrow={sections.identity.eyebrow}
        title={sections.identity.title}
        description={sections.identity.description}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <CyberCard className="lg:col-span-2">
          <h3 className="font-display text-xl font-bold text-cyber-text">{identityProfile.title}</h3>
          <div className="mt-4 space-y-4">
            {identityProfile.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-8 text-cyber-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </CyberCard>
        <CyberCard>
          <h3 className="font-display text-xl font-bold text-cyber-text">{identityProfile.tagsTitle}</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {identityProfile.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 px-3 py-2 text-xs text-cyber-cyan"
              >
                {tag}
              </span>
            ))}
          </div>
        </CyberCard>
      </div>
    </RevealSection>
  );
}

export default Identity;
