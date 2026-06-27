import { useState } from 'react';
import CyberCard from './CyberCard.jsx';
import RevealSection from './RevealSection.jsx';
import SectionTitle from './SectionTitle.jsx';
import { missions, sections } from '../data/profileData.js';

function MissionArchive() {
  const [expandedMission, setExpandedMission] = useState(null);

  const toggleMission = (missionCode) => {
    setExpandedMission((current) => (current === missionCode ? null : missionCode));
  };

  return (
    <RevealSection id="missions" className="section-spacing page-shell">
      <SectionTitle
        eyebrow={sections.missions.eyebrow}
        title={sections.missions.title}
        description={sections.missions.description}
      />
      <div className="grid gap-6">
        {missions.map((mission) => {
          const isExpanded = expandedMission === mission.code;

          return (
          <CyberCard key={mission.code} className="relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-cyber-cyan before:to-transparent before:opacity-0 before:transition before:duration-300 hover:before:opacity-100">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="inline-flex rounded border border-cyber-yellow/40 bg-cyber-yellow/10 px-3 py-1 font-display text-xs uppercase tracking-[0.18em] text-cyber-yellow">
                  {mission.code}
                </p>
                <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-[0.04em] text-cyber-text sm:text-2xl">
                  {mission.title}
                </h3>
              </div>
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => toggleMission(mission.code)}
                className="cyber-button cyber-button-secondary w-full sm:w-auto"
              >
                {isExpanded ? 'HIDE DETAILS' : 'VIEW DETAILS'}
              </button>
            </div>
            <p className="mt-2 text-base text-cyber-cyan sm:text-lg">{mission.subtitle}</p>
            <p className="mt-4 text-sm leading-7 text-cyber-muted sm:text-base">{mission.description}</p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
              <div>
                <h4 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-cyber-text">
                  {mission.responsibilitiesTitle}
                </h4>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-60'
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="mt-3 space-y-3 text-sm leading-7 text-cyber-muted">
                      {mission.responsibilities.map((item) => (
                        <li key={item} className="border-l border-cyber-line bg-black/10 py-1 pl-3">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-cyber-text">
                    {mission.stackTitle}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {mission.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 px-3 py-2 text-xs text-cyber-cyan"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-cyber-text">
                    {mission.keywordsTitle}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {mission.keywords.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-cyber-pink/30 bg-cyber-pink/5 px-3 py-2 text-xs text-cyber-pink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CyberCard>
          );
        })}
      </div>
    </RevealSection>
  );
}

export default MissionArchive;
