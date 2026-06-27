import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Identity from './components/Identity.jsx';
import CoreModules from './components/CoreModules.jsx';
import MissionArchive from './components/MissionArchive.jsx';
import BuildProtocol from './components/BuildProtocol.jsx';
import TrajectoryLog from './components/TrajectoryLog.jsx';
import SignalStation from './components/SignalStation.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-cyber-bg pt-16 text-cyber-text">
      <div className="global-scanline" />
      <div className="cyber-frame" aria-hidden="true" />
      <div className="data-streams" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="particle-field" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <Navbar />
      <main>
        <Hero />
        <Identity />
        <CoreModules />
        <MissionArchive />
        <BuildProtocol />
        <TrajectoryLog />
        <SignalStation />
      </main>
      <Footer />
    </div>
  );
}

export default App;
