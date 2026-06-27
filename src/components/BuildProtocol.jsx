import CyberCard from './CyberCard.jsx';
import RevealSection from './RevealSection.jsx';
import SectionTitle from './SectionTitle.jsx';
import { buildProtocol, sections } from '../data/profileData.js';

function BuildProtocol() {
  return (
    <RevealSection id="protocol" className="section-spacing page-shell">
      <SectionTitle
        eyebrow={sections.protocol.eyebrow}
        title={sections.protocol.title}
        description={sections.protocol.description}
      />
      <CyberCard className="relative overflow-hidden">
        <div className="flow-line absolute left-8 right-8 top-[4.35rem] hidden h-px md:block" />
        <div className="absolute bottom-8 left-10 top-10 w-px bg-gradient-to-b from-cyber-cyan via-cyber-violet to-cyber-pink shadow-cyber md:hidden" />
        <div className="grid gap-4 md:grid-cols-5">
          {buildProtocol.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded border border-cyber-line bg-black/20 p-4 pl-14 transition hover:border-cyber-cyan/70 hover:bg-cyber-cyan/5 hover:shadow-hover md:pl-4"
            >
              <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-cyber-cyan bg-cyber-bg text-cyber-cyan shadow-cyber md:static md:mb-4">
                {String(index + 1).padStart(2, '0')}
              </div>
              <p className="font-display font-semibold text-cyber-text">{step.title}</p>
              <p className="mt-3 text-sm leading-6 text-cyber-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </CyberCard>
    </RevealSection>
  );
}

export default BuildProtocol;
