import CyberCard from './CyberCard.jsx';
import RevealSection from './RevealSection.jsx';
import SectionTitle from './SectionTitle.jsx';
import { sections, signalStation } from '../data/profileData.js';

function SignalStation() {
  return (
    <RevealSection id="signal" className="section-spacing page-shell">
      <SectionTitle
        eyebrow={sections.signal.eyebrow}
        title={sections.signal.title}
        description={sections.signal.description}
      />
      <CyberCard className="relative overflow-hidden">
        <div className="absolute right-8 top-8 hidden h-28 w-28 rounded-full border border-cyber-cyan/20 sm:block" />
        <div className="absolute right-14 top-14 hidden h-16 w-16 rounded-full border border-cyber-pink/20 sm:block" />
        <div className="absolute right-20 top-20 hidden h-4 w-4 rounded-full bg-cyber-cyan shadow-cyber sm:block" />
        <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-cyber-yellow">
          {signalStation.status}
        </p>
        <h3 className="mt-4 max-w-3xl font-display text-2xl font-bold text-cyber-text sm:text-3xl">
          {signalStation.headline}
        </h3>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-cyber-muted sm:text-base">{signalStation.description}</p>
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
          {signalStation.actions.map((action, index) => (
            <a
              key={action.label}
              href={action.href}
              target={action.external ? '_blank' : undefined}
              rel={action.external ? 'noreferrer' : undefined}
              download={action.download}
              className={`cyber-button ${
                index === 0
                  ? 'cyber-button-primary'
                  : 'cyber-button-secondary'
              }`}
            >
              {action.label}
            </a>
          ))}
        </div>
      </CyberCard>
    </RevealSection>
  );
}

export default SignalStation;
