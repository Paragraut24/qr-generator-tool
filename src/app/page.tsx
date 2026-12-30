import { LockKeyhole, QrCode, ShieldCheck } from "lucide-react";
import { Generator } from "../components/generator";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="frame flex h-full items-center justify-between gap-3">
          <div className="brand flex items-center gap-3">
            <span className="brand-mark"><QrCode size={21} strokeWidth={2.25} /></span>
            <span>QR Studio</span>
          </div>
          <span className="privacy-badge"><span className="status-dot" /> Private by design</span>
        </div>
      </header>
      <main className="frame">
        <section className="intro">
          <h1>QR Code Generator</h1>
          <p>Create a static QR code, make it yours, and download it for free.</p>
        </section>
        <Generator />
      </main>
      <footer className="frame site-footer">
        <span><LockKeyhole size={14} /> Everything stays in your browser.</span>
        <span><ShieldCheck size={15} /> No redirects, tracking, or expiry.</span>
      </footer>
    </>
  );
}
