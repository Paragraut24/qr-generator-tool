import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QrCode } from "lucide-react";
import { Generator } from "../../components/generator";
import { guides } from "../../lib/guides";

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) return {};
  const path = `/${guide.slug}/`;
  return {
    title: `${guide.title} | QR Studio`,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: { title: guide.title, description: guide.description, url: path, siteName: "QR Studio", type: "website" },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();

  return (
    <>
      <header className="site-header">
        <div className="frame guide-header-inner">
          <a className="brand guide-brand" href="/"><span className="brand-mark"><QrCode size={21} strokeWidth={2.25} /></span> QR Studio</a>
          <a className="guide-back" href="/">All QR tools <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <main className="frame">
        <nav className="guide-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>{guide.label}</span></nav>
        <section className="guide-hero">
          <span className="guide-eyebrow">{guide.label}</span>
          <h1>{guide.title}</h1>
          <p>{guide.intro}</p>
          <a className="guide-jump" href="#generator">Create your QR code <span aria-hidden="true">↓</span></a>
        </section>
        <section className="guide-steps" aria-labelledby="guide-steps-title">
          <div className="guide-section-heading"><span className="guide-eyebrow">THREE SIMPLE STEPS</span><h2 id="guide-steps-title">How it works</h2></div>
          <div className="guide-step-grid">{guide.steps.map((step, index) => (
            <article className="guide-step" key={step.title}><span className="guide-step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.detail}</p></article>
          ))}</div>
        </section>
        <section className="guide-tool" id="generator" aria-labelledby="guide-tool-title">
          <div className="guide-section-heading"><span className="guide-eyebrow">MAKE IT YOURS</span><h2 id="guide-tool-title">Create your QR code</h2><p>Your content and uploaded logo stay in this browser while the code is generated.</p></div>
          <Generator initialPreset={guide.mode} />
        </section>
        <div className="guide-info-grid">
          <section className="guide-info-card" aria-labelledby="guide-tips-title"><span className="guide-eyebrow">GOOD TO KNOW</span><h2 id="guide-tips-title">Before you share it</h2><ul>{guide.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul></section>
          <section className="guide-info-card" aria-labelledby="guide-faq-title"><span className="guide-eyebrow">QUESTIONS</span><h2 id="guide-faq-title">Frequently asked</h2>{guide.questions.map((item) => <div className="guide-answer" key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}</section>
        </div>
        <nav className="guide-other" aria-label="Other QR guides"><h2>Try another QR guide</h2><div>{guides.filter((item) => item.slug !== guide.slug).map((item) => <a key={item.slug} href={`/${item.slug}/`}>{item.cardTitle} <span aria-hidden="true">↗</span></a>)}</div></nav>
      </main>
      <footer className="frame site-footer"><span>QR Studio makes direct, static QR codes in your browser.</span><a href="/">Back to all QR tools</a></footer>
    </>
  );
}
