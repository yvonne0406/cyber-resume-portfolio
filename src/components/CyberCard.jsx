function CyberCard({ children, className = '' }) {
  return (
    <div
      className={`hud-corners group rounded-lg border border-cyber-line bg-cyber-panel/80 p-5 shadow-cyber backdrop-blur-xl transition duration-300 sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export default CyberCard;
