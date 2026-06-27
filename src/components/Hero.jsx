import CyberCard from './CyberCard.jsx';
import RevealSection from './RevealSection.jsx';
import { hero, identityCard, profile } from '../data/profileData.js';

function Hero() {
  return (
    <RevealSection id="top" className="page-shell relative flex min-h-[calc(100vh-4rem)] items-center py-12 sm:py-16">
      <div className="absolute left-6 top-16 -z-10 h-48 w-48 rounded-full bg-cyber-cyan/10 blur-3xl" />
      <div className="absolute right-0 top-28 -z-10 h-64 w-64 rounded-full border border-cyber-cyan/10 shadow-cyber" />
      <div className="absolute bottom-10 right-20 -z-10 h-56 w-56 rounded-full bg-cyber-pink/10 blur-3xl" />
      <div className="hud-ruler left-4 top-10 hidden lg:block" aria-hidden="true" />
      <div className="hud-ruler bottom-12 right-4 hidden rotate-180 lg:block" aria-hidden="true" />
      <div className="grid w-full gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="hero-enter">
          <div className="mb-6 flex flex-wrap gap-2 sm:gap-3">
            <p className="rounded border border-cyber-yellow/40 bg-cyber-yellow/10 px-3 py-1.5 font-display text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cyber-yellow shadow-yellow sm:text-xs sm:tracking-[0.24em]">
              {hero.eyebrow}
            </p>
            <p className="rounded border border-cyber-line bg-cyber-deep/60 px-3 py-1.5 font-display text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cyber-cyan sm:text-xs sm:tracking-[0.2em]">
              {hero.profileId}
            </p>
          </div>
          <h1 className="neon-text subtle-glitch font-display text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">
            {profile.heroName}
          </h1>
          <p className="mt-5 font-display text-lg uppercase tracking-[0.08em] text-cyber-cyan sm:text-2xl">
            {profile.heroRole}
          </p>
          <p className="mt-2 text-base text-cyber-muted sm:text-xl">{profile.heroSubtitle}</p>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-cyber-muted sm:text-base sm:leading-8">{profile.intro}</p>
          <p className="mt-4 max-w-2xl font-display text-xs uppercase tracking-[0.12em] text-cyber-pink sm:text-sm sm:tracking-[0.14em]">
            {profile.englishLine}
          </p>
          <div className="mt-5 flex flex-col gap-2 text-sm text-cyber-faint sm:flex-row sm:gap-4">
            <span>{profile.tagline}</span>
            <span>{profile.taglineZh}</span>
          </div>
          <div className="terminal-strip mt-6 max-w-2xl" aria-hidden="true">
            <span>USER:CUG-2027</span>
            <span>MODE:AI-PRODUCT</span>
            <span>DATA:READY</span>
          </div>
          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <a
              href={hero.primaryAction.href}
              className="cyber-button cyber-button-primary"
            >
              {hero.primaryAction.label}
            </a>
            <a
              href={hero.secondaryAction.href}
              download={hero.secondaryAction.download}
              className="cyber-button cyber-button-secondary"
            >
              {hero.secondaryAction.label}
            </a>
          </div>
        </div>

        <CyberCard className="hero-enter-delay scanline shadow-pink">
          <div className="border-b border-cyber-line pb-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="font-display text-xs uppercase tracking-[0.22em] text-cyber-faint">
                {profile.displayName}
              </p>
              <span className="h-2 w-16 rounded-full bg-gradient-to-r from-cyber-cyan via-cyber-violet to-cyber-pink shadow-cyber" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-cyber-cyan sm:text-3xl">
              {profile.targetRole}
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:gap-4">
            {identityCard.map((item) => (
              <div key={item.label} className="rounded border border-cyber-line bg-black/20 p-3 sm:p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-cyber-faint">{item.label}</p>
                <p className="mt-2 font-semibold text-cyber-text">{item.value}</p>
              </div>
            ))}
          </div>
        </CyberCard>
      </div>
    </RevealSection>
  );
}

export default Hero;
