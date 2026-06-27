import CyberCard from './CyberCard.jsx';
import RevealSection from './RevealSection.jsx';
import SectionTitle from './SectionTitle.jsx';
import { sections, trajectoryLog } from '../data/profileData.js';

function TrajectoryLog() {
  return (
    <RevealSection id="log" className="section-spacing page-shell">
      <SectionTitle
        eyebrow={sections.log.eyebrow}
        title={sections.log.title}
        description={sections.log.description}
      />
      <div className="relative space-y-5 pl-5 before:absolute before:bottom-0 before:left-0 before:top-0 before:w-px before:bg-gradient-to-b before:from-cyber-cyan before:via-cyber-violet before:to-cyber-pink before:shadow-cyber">
        {trajectoryLog.map((log, index) => (
          <CyberCard key={`${log.period}-${log.title}`} className="relative">
            <span className="absolute -left-[1.8rem] top-8 h-3 w-3 rounded-full border border-cyber-cyan bg-cyber-bg shadow-cyber" />
            <div className="grid gap-3 md:grid-cols-[160px_1fr]">
              <p className="font-display text-sm font-bold text-cyber-cyan">
                [{String(index + 1).padStart(2, '0')}] {log.period}
              </p>
              <div>
                <h3 className="font-display text-lg font-bold text-cyber-text">{log.title}</h3>
                <p className="mt-1 text-cyber-pink">{log.subtitle}</p>
                <p className="mt-2 leading-7 text-cyber-muted">{log.description}</p>
              </div>
            </div>
          </CyberCard>
        ))}
      </div>
    </RevealSection>
  );
}

export default TrajectoryLog;
