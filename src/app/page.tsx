import { LockKeyhole, QrCode, ShieldCheck } from "lucide-react";
import { Generator } from "../components/generator";
import { guides } from "../lib/guides";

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
          <div className="hero-copy"><h1>QR Code<br />Generator<span>.</span></h1>
          <p>Add a link, text, or Wi-Fi network. Download a QR code that lasts.</p></div>
          <div className="paper-art" aria-hidden="true"><i /><i /><b><QrCode size={100} strokeWidth={2.4} /></b></div>
        </section>
        <div id="generator"><Generator /></div>
        <section className="guide-links" aria-labelledby="guide-links-title">
          <div className="guide-links-heading">
            <span className="guide-eyebrow">QUICK GUIDES</span>
            <h2 id="guide-links-title">Make a QR code for your next project.</h2>
            <p>Choose a starting point, then customize and download your code.</p>
          </div>
          <div className="guide-card-grid">
            {guides.map((guide) => (
              <a className="guide-card" href={`/${guide.slug}/`} key={guide.slug}>
                <span className="guide-card-label">{guide.label}</span>
                <strong>{guide.cardTitle}</strong>
                <span>{guide.cardDescription}</span>
                <span className="guide-card-action">Open guide <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="frame site-footer">
        <span><LockKeyhole size={14} /> Everything stays in your browser.</span>
        <span><ShieldCheck size={15} /> No redirects, tracking, or expiry.</span>
      </footer>
    </>
  );
}
