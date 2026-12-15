"use client";

import Image from "next/image";
import Link from "next/link";
import { FiDownload } from "react-icons/fi";
import { formatDate } from "@/utils/formatDate";
import { ArticleThumbnail } from "./ArticleThumbnail";
import { clientProjects, proofPoints, resumeUrl } from "./siteContent";
import { useHeroIntro } from "./usePageTransition";
import { useScrollReveal } from "./useScrollReveal";

export type HomeBlogPost = {
  slug: string;
  content: string;
  metadata: {
    title: string;
    summary: string;
    publishedAt: string;
    tag?: string;
    image?: string;
    thumbnail?: string;
  };
};

function estimateReadMinutes(content: string) {
  const words = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function HomeContent({ latestPosts }: { latestPosts: HomeBlogPost[] }) {
  const intro = useHeroIntro();
  const writingRef = useScrollReveal<HTMLElement>();
  const featuredRef = useScrollReveal<HTMLElement>();
  const proofRef = useScrollReveal<HTMLElement>();
  const contactRef = useScrollReveal<HTMLElement>();
  const featured = clientProjects.slice(0, 2);

  return (
    <>
      <section className={`hero workshop-hero${intro ? " hero--intro" : ""}`}>
        <div className="hero-inner">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker enter-item" style={{ ["--i" as string]: 1 }}>
                Hey, I&apos;m Sambid.
              </p>
              <h1 className="hero-name enter-item" style={{ ["--i" as string]: 2 }}>
                GenAI Architect
              </h1>
              <p className="hero-statement enter-item" style={{ ["--i" as string]: 3 }}>
                I build AI systems and write about what it takes to make them work in production.
              </p>
              <div className="hero-actions enter-item" style={{ ["--i" as string]: 4 }}>
                <div className="hero-btns">
                  <Link href="/blog" className="btn-primary">
                    Explore the blog
                  </Link>
                  <Link href="/work" className="btn-outline">
                    View my work
                  </Link>
                </div>
                <a
                  href={resumeUrl}
                  className="hero-resume-link"
                  download
                  aria-label="Download résumé PDF"
                >
                  <FiDownload aria-hidden="true" />
                  <span>Résumé PDF</span>
                </a>
              </div>
            </div>
            <div className="hero-media enter-item" style={{ ["--i" as string]: 2 }}>
              <Image
                className="workshop-hero-image"
                src="/images/portfolio/ai-workshop-hero.png"
                alt="A friendly workshop robot beside a laptop, coffee mug, and pinned AI system sketch"
                width={1536}
                height={1024}
                priority
                sizes="(max-width: 900px) 92vw, 48vw"
              />
            </div>
          </div>
        </div>
      </section>

      {latestPosts.length > 0 && (
        <section className="home-section home-writing reveal-section" ref={writingRef}>
          <div className="home-section-inner">
            <div className="home-section-head">
              <div>
                <div className="eyebrow">Latest writing</div>
                <h2 className="section-title dark">Notes from the AI workshop.</h2>
              </div>
              <Link href="/blog" className="home-section-link">
                Browse all writing <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="home-writing-grid">
              {latestPosts.map((post) => {
                const thumbSrc = post.metadata.thumbnail || post.metadata.image;
                return (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="home-writing-card">
                    <ArticleThumbnail
                      title={post.metadata.title}
                      tag={post.metadata.tag}
                      src={thumbSrc}
                      alt=""
                      className="home-writing-thumb"
                    />
                    <div className="home-writing-copy">
                      <span className="home-writing-tag">{post.metadata.tag}</span>
                      <h3>{post.metadata.title}</h3>
                      <p>{post.metadata.summary}</p>
                      <span className="home-writing-meta">
                        {formatDate(post.metadata.publishedAt, false)} · {estimateReadMinutes(post.content)} min read
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="home-section home-featured reveal-section" ref={featuredRef}>
        <div className="home-section-inner">
          <div className="home-section-head">
            <div>
              <div className="eyebrow">Selected work</div>
              <h2 className="section-title dark">AI systems built for the real world.</h2>
            </div>
            <Link href="/work" className="home-section-link">
              View all work <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="home-featured-grid">
            {featured.map((project) => {
              const card = (
                <>
                  <div className={`home-featured-accent pa-${project.accent}`}>
                    <span className="home-featured-client">{project.client}</span>
                    <span className="role-badge">{project.role}</span>
                  </div>
                  <div className="home-featured-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <p className="home-featured-impact">
                      <span className="impact-label">Impact</span>
                      {project.impact}
                    </p>
                  </div>
                </>
              );

              return project.href ? (
                <Link key={project.title} href={project.href} className="home-featured-card is-link">
                  {card}
                </Link>
              ) : (
                <article key={project.title} className="home-featured-card">
                  {card}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-metrics reveal-section" aria-label="Proof points" ref={proofRef}>
        <div className="home-metrics-inner">
          {proofPoints.map((item) => (
            <div key={item.label} className="home-metric">
              <span className="home-metric-value">{item.value}</span>
              <span className="home-metric-label">{item.label}</span>
            </div>
          ))}
        </div>
        <Link href="/about" className="home-proof-link">
          More about my experience <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className="home-contact reveal-section" ref={contactRef}>
        <div className="home-contact-inner">
          <div>
            <h2>Building something with AI?</h2>
            <p>Architecture reviews, co-founder conversations, or a hard problem worth solving - always open.</p>
          </div>
          <div className="home-contact-actions">
            <a href="mailto:sambid9988@gmail.com" className="btn-primary">
              Get in touch
            </a>
            <a href="https://www.linkedin.com/in/sambid-pradhan/" className="btn-outline" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
