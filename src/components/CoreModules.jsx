import CyberCard from './CyberCard.jsx';
import RevealSection from './RevealSection.jsx';
import SectionTitle from './SectionTitle.jsx';
import { coreModules, sections } from '../data/profileData.js';

function CoreModules() {
  return (
    <RevealSection id="modules" className="section-spacing page-shell">
      <SectionTitle
        eyebrow={sections.modules.eyebrow}
        title={sections.modules.title}
        description={sections.modules.description}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {coreModules.map((module, index) => (
          <CyberCard key={module.title}>
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="font-display text-lg font-bold text-cyber-text">{module.title}</h3>
              <span className="font-display text-sm font-bold text-cyber-faint transition group-hover:text-cyber-yellow">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="neon-line mb-5 w-16 opacity-70" />
            <div className="mt-5 flex flex-wrap gap-2">
              {module.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyber-line bg-black/20 px-3 py-2 text-sm text-cyber-muted transition group-hover:border-cyber-cyan/50 group-hover:text-cyber-text"
                >
                  {item}
                </span>
              ))}
            </div>
          </CyberCard>
        ))}
      </div>
    </RevealSection>
  );
}

export default CoreModules;
