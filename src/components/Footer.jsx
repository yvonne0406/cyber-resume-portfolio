import { footer } from '../data/profileData.js';

function Footer() {
  return (
    <footer className="border-t border-cyber-line py-8">
      <div className="page-shell flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>{footer.copyright}</p>
        <p>{footer.status}</p>
      </div>
    </footer>
  );
}

export default Footer;
