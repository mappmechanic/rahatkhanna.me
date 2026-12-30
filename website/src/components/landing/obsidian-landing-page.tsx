"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";

import type { Domain, Mode } from "@/components/landing/obsidian-hero-stage";
import { videoHref, videoLedger } from "@/lib/ledger";

import "./obsidian.css";

const ObsidianHeroCanvas = dynamic(
  () => import("@/components/landing/obsidian-hero-canvas").then((mod) => mod.ObsidianHeroCanvas),
  { ssr: false },
);

const DOMAIN_LABELS: Record<Domain, string> = {
  space: "Space",
  robotics: "Robotics",
  healthcare: "Healthcare",
};

function isDomain(value: string | null): value is Domain {
  return value === "space" || value === "robotics" || value === "healthcare";
}

function isMode(value: string | null): value is Mode {
  return value === "hold" || value === "approve";
}

export function ObsidianLandingPage() {
  const [domain, setDomain] = useState<Domain>("robotics");
  const [mode, setMode] = useState<Mode>("approve");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextDomain = params.get("domain");
    const nextMode = params.get("mode");
    if (isDomain(nextDomain)) setDomain(nextDomain);
    if (isMode(nextMode)) setMode(nextMode);
  }, []);

  const eyebrow = useMemo(() => `Human Supervision · ${DOMAIN_LABELS[domain]}`, [domain]);

  return (
    <div className="obsidian-page">
      <header className="obsidian-nav">
        <a className="obsidian-brand" href="/">
          Rahat Khanna
        </a>
        <nav className="obsidian-nav-links" aria-label="Primary">
          <a href="#work">Series</a>
          <a href="https://www.linkedin.com/in/rahatkh" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://x.com/mappmechanic" target="_blank" rel="noreferrer">
            X
          </a>
          <a href="https://www.youtube.com/@rahat-khanna" target="_blank" rel="noreferrer">
            YouTube
          </a>
        </nav>
      </header>

      <main className="obsidian-hero">
        <div className="obsidian-hero-copy">
          <span className="obsidian-eyebrow">{eyebrow}</span>
          <h1 className="obsidian-headline">I design how humans direct, supervise, and verify AI agents.</h1>
          <div className="obsidian-controls">
            <div className="obsidian-pills">
              {(Object.keys(DOMAIN_LABELS) as Domain[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`obsidian-pill${domain === item ? " is-active" : ""}`}
                  onClick={() => setDomain(item)}
                >
                  {DOMAIN_LABELS[item]}
                </button>
              ))}
            </div>
            <div className="obsidian-supervise">
              <span className="obsidian-sup-label">Supervision</span>
              <div className="obsidian-sup-seg">
                <button
                  type="button"
                  className={`obsidian-sup-btn${mode === "hold" ? " is-hold" : ""}`}
                  onClick={() => setMode("hold")}
                >
                  Hold
                </button>
                <button
                  type="button"
                  className={`obsidian-sup-btn${mode === "approve" ? " is-approve" : ""}`}
                  onClick={() => setMode("approve")}
                >
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="obsidian-stage">
          <ObsidianHeroCanvas domain={domain} mode={mode} />
        </div>
      </main>

      <section className="obsidian-below" id="work">
        <div className="obsidian-below-inner">
          <div className="obsidian-section-head">
            <span className="obsidian-section-eyebrow">2027 SHORT-VIDEO SERIES</span>
            <div className="obsidian-social">
              <a href="https://www.youtube.com/@rahat-khanna" target="_blank" rel="noreferrer">
                YouTube <span>@rahat-khanna</span>
              </a>
              <a href="https://www.linkedin.com/in/rahatkh" target="_blank" rel="noreferrer">
                LinkedIn <span>/in/rahatkh</span>
              </a>
              <a href="https://x.com/mappmechanic" target="_blank" rel="noreferrer">
                X <span>@mappmechanic</span>
              </a>
            </div>
          </div>

          <div className="obsidian-video-grid">
            {videoLedger.videos.map((video) => (
              <a
                key={video.id}
                className="obsidian-video-card"
                href={videoHref(video)}
                target="_blank"
                rel="noreferrer"
              >
                <div className="obsidian-video-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={video.thumbnail} alt="" />
                  <div className="obsidian-thumb-tag">{video.domain}</div>
                  <div className="obsidian-play" aria-hidden="true">
                    ▶
                  </div>
                </div>
                <div className="obsidian-video-meta">
                  <h3>{video.title}</h3>
                  <p>{video.summary}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="obsidian-proof">
            <a className="obsidian-tile" href="https://luma.com/ra19jyyy" target="_blank" rel="noreferrer">
              <span className="obsidian-kicker">LIVE Q&amp;A · WED JAN 27, 2027</span>
              <strong>CNCF Dallas</strong>
              <span className="obsidian-tile-sub">luma.com/ra19jyyy ↗</span>
            </a>
            <div className="obsidian-tile">
              <span className="obsidian-kicker">BUILD NOTE · DEC 18</span>
              <strong>3D-Printed Robotic Hand</strong>
              <span className="obsidian-tile-sub">Hardware notes from the bench</span>
            </div>
            <div className="obsidian-tile">
              <span className="obsidian-kicker">DAY JOB</span>
              <strong>Staff Software Engineer at Apple, with a team</strong>
              <div className="obsidian-apple-links">
                <a href="https://music.apple.com" target="_blank" rel="noreferrer">
                  music.apple.com ↗
                </a>
                <a href="https://classical.music.apple.com" target="_blank" rel="noreferrer">
                  classical.music.apple.com ↗
                </a>
                <a href="https://apps.apple.com" target="_blank" rel="noreferrer">
                  apps.apple.com ↗
                </a>
              </div>
            </div>
          </div>

          <footer className="obsidian-foot">
            <span>Rahat Khanna</span>
            <p className="obsidian-credits">
              3D models:{" "}
              <a href="https://github.com/pollen-robotics/AmazingHand" target="_blank" rel="noreferrer">
                Pollen Robotics AmazingHand
              </a>{" "}
              (Apache-2.0) ·{" "}
              <a
                href="https://science.nasa.gov/3d-resources/parker-solar-probe/"
                target="_blank"
                rel="noreferrer"
              >
                NASA Parker Solar Probe
              </a>{" "}
              (public domain) ·{" "}
              <a href="https://3d.nih.gov/entries/3DPX-020960" target="_blank" rel="noreferrer">
                NIH 3D Allen Brain Atlas
              </a>{" "}
              (CC BY 4.0)
            </p>
          </footer>
        </div>
      </section>
    </div>
  );
}
