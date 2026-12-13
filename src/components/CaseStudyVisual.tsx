import Image from "next/image";

export function QuestEmblem({ slug }: { slug: string }) {
  if (slug === "tdu-python-drone") {
    return (
      <div className="pixel-box hidden h-32 w-32 shrink-0 place-items-center bg-sky p-3 md:grid">
        <svg viewBox="0 0 16 16" className="h-full w-full" shapeRendering="crispEdges" aria-hidden="true">
          {/* Rotors */}
          <rect x="1" y="2" width="4" height="1" fill="#1d1a2f" />
          <rect x="11" y="2" width="4" height="1" fill="#1d1a2f" />
          <rect x="2" y="3" width="2" height="1" fill="#ffd23f" />
          <rect x="12" y="3" width="2" height="1" fill="#ffd23f" />
          {/* Arms */}
          <rect x="3" y="4" width="2" height="2" fill="#1d1a2f" />
          <rect x="11" y="4" width="2" height="2" fill="#1d1a2f" />
          <rect x="4" y="5" width="8" height="2" fill="#1d1a2f" />
          {/* Drone body */}
          <rect x="5" y="4" width="6" height="4" fill="#ffffff" />
          <rect x="6" y="5" width="4" height="2" fill="#2a2250" />
          <rect x="7" y="5" width="2" height="2" fill="#ff5fa2" />
          {/* Sensor beam */}
          <rect x="7" y="9" width="2" height="1" fill="#ffd23f" />
          <rect x="6" y="10" width="4" height="1" fill="#ffd23f" opacity="0.8" />
          <rect x="5" y="11" width="6" height="1" fill="#ffd23f" opacity="0.55" />
          {/* Target colored line on ground */}
          <rect x="1" y="13" width="14" height="2" fill="#1d1a2f" />
          <rect x="4" y="13" width="8" height="2" fill="#5ee35a" />
        </svg>
      </div>
    );
  }

  if (slug === "sound-frequency-bacteria") {
    return (
      <div className="pixel-box hidden h-32 w-32 shrink-0 place-items-center bg-lime p-3 md:grid">
        <svg viewBox="0 0 16 16" className="h-full w-full" shapeRendering="crispEdges" aria-hidden="true">
          {/* Acoustic wave arcs at top */}
          <rect x="3" y="1" width="10" height="1" fill="#1d1a2f" />
          <rect x="2" y="2" width="1" height="1" fill="#1d1a2f" />
          <rect x="13" y="2" width="1" height="1" fill="#1d1a2f" />
          <rect x="5" y="3" width="6" height="1" fill="#7b5cff" />
          <rect x="4" y="4" width="1" height="1" fill="#7b5cff" />
          <rect x="11" y="4" width="1" height="1" fill="#7b5cff" />
          {/* Petri dish rim */}
          <rect x="4" y="6" width="8" height="1" fill="#1d1a2f" />
          <rect x="3" y="7" width="1" height="6" fill="#1d1a2f" />
          <rect x="12" y="7" width="1" height="6" fill="#1d1a2f" />
          <rect x="4" y="13" width="8" height="1" fill="#1d1a2f" />
          {/* Agar fill */}
          <rect x="4" y="7" width="8" height="6" fill="#fff8e7" />
          {/* Bacterial colonies */}
          <rect x="5" y="8" width="2" height="2" fill="#ff5fa2" />
          <rect x="9" y="8" width="2" height="1" fill="#3ec6ff" />
          <rect x="7" y="10" width="2" height="2" fill="#ff5fa2" />
          <rect x="10" y="11" width="1" height="1" fill="#ffd23f" />
          <rect x="5" y="11" width="1" height="1" fill="#3ec6ff" />
        </svg>
      </div>
    );
  }

  return (
    <div className="pixel-box hidden h-32 w-32 shrink-0 place-items-center bg-sun p-3 md:grid">
      <svg viewBox="0 0 16 16" className="h-full w-full" shapeRendering="crispEdges" aria-hidden="true">
        {/* Axes */}
        <rect x="2" y="2" width="1" height="12" fill="#1d1a2f" />
        <rect x="2" y="13" width="12" height="1" fill="#1d1a2f" />
        {/* Histogram bars */}
        <rect x="4" y="9" width="2" height="4" fill="#3ec6ff" />
        <rect x="7" y="6" width="2" height="7" fill="#ff5fa2" />
        <rect x="10" y="4" width="2" height="9" fill="#5ee35a" />
        {/* Threshold line */}
        <rect x="3" y="7" width="11" height="1" fill="#7b5cff" />
        {/* Pixel crown/spark */}
        <rect x="11" y="2" width="1" height="1" fill="#1d1a2f" />
        <rect x="13" y="2" width="1" height="1" fill="#1d1a2f" />
        <rect x="12" y="3" width="1" height="1" fill="#ff5fa2" />
      </svg>
    </div>
  );
}

export function CaseStudyVisual({ slug }: { slug: string }) {
  if (slug === "tdu-python-drone") {
    const steps = [
      { step: "01", title: "Camera Frame", desc: "Capture live downward / front video from DJI Tello", bg: "bg-sky/25" },
      { step: "02", title: "Color Mask", desc: "Threshold target track color & isolate path centroid", bg: "bg-sun/35" },
      { step: "03", title: "Error Offset", desc: "Compute lateral drift & yaw adjustment from center", bg: "bg-pink/20" },
      { step: "04", title: "Flight Loop", desc: "Send autonomous Python flight commands in real time", bg: "bg-lime/30" },
    ];

    return (
      <section className="space-y-6">
        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[0.6rem] uppercase text-grape">Photo &amp; Evidence Gallery</span>
            <span className="border-2 border-ink bg-sun px-2 py-0.5 font-mono text-xs font-bold">
              Tokyo Denki University · 2025
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden border-3 border-ink bg-paper">
              <div className="relative aspect-[16/10] w-full border-b-3 border-ink bg-night">
                <Image
                  src="/images/projects/drone-arena.jpg"
                  alt="Line-trace drone competition arena at Tokyo Denki University"
                  fill
                  sizes="(max-width: 640px) 100vw, 340px"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-3 text-xs leading-relaxed text-ink/85">
                <span className="mr-1.5 inline-block border border-ink bg-sky px-1.5 py-0.5 font-pixel text-[0.45rem]">
                  FIG 01
                </span>
                Line-trace competition arena with multi-color floor tracks and live Python flight testing.
              </figcaption>
            </figure>
            <figure className="overflow-hidden border-3 border-ink bg-paper">
              <div className="relative aspect-[16/10] w-full border-b-3 border-ink bg-night">
                <Image
                  src="/images/projects/drone-team.jpg"
                  alt="Team 1 holding First Place certificates at TDU International Workshop Summer 2025"
                  fill
                  sizes="(max-width: 640px) 100vw, 340px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="p-3 text-xs leading-relaxed text-ink/85">
                <span className="mr-1.5 inline-block border border-ink bg-sun px-1.5 py-0.5 font-pixel text-[0.45rem]">
                  FIG 02
                </span>
                International Team 1 (Japan, Taiwan, USA, Thailand) with First Place Line Trace certificates.
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[0.6rem] uppercase text-grape">System Blueprint</span>
            <span className="border-2 border-ink bg-lime px-2 py-0.5 font-mono text-xs font-bold">
              Autonomous Control Pipeline
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.step} className={`border-3 border-ink ${s.bg} p-3.5`}>
                <div className="font-pixel text-[0.55rem] text-ink/70">STEP {s.step}</div>
                <div className="mt-1.5 font-bold text-ink">{s.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-ink/80">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[0.6rem] uppercase text-pink">Field Finding</span>
            <span className="border-2 border-ink bg-sun px-2 py-0.5 font-mono text-xs font-bold">
              Edge-Case Robustness Analysis
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border-3 border-ink bg-lime/15 p-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-ink">Clean Track Environment</span>
                <span className="border-2 border-ink bg-lime px-2 py-0.5 font-pixel text-[0.5rem]">STABLE</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                High contrast between the designated colored path and the floor yields a single dominant mask region, keeping the drone centered through turns.
              </p>
            </div>
            <div className="border-3 border-ink bg-pink/15 p-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-ink">Color-Matched Background</span>
                <span className="border-2 border-ink bg-pink px-2 py-0.5 font-pixel text-[0.5rem] text-white">DRIFT RISK</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                Nearby objects sharing the target line color pull the detected centroid off-track, causing lateral drift—highlighting the need for tighter ROI cropping and color-filtering bounds.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (slug === "royal-ploughing-ceremony") {
    const tests = [
      {
        name: "Robe Length vs. Annual Rainfall",
        method: "Kruskal–Wallis Test",
        stat: "H = 0.679",
        pVal: "p = 0.712",
        verdict: "Not Significant",
        badgeBg: "bg-sky",
        barPct: 71,
        note: "No statistical evidence that robe length predicts national rainfall.",
      },
      {
        name: "Oxen Chose Water vs. Meat Exports",
        method: "Mann–Whitney U Test",
        stat: "U = 39",
        pVal: "p = 0.029",
        verdict: "p < 0.05",
        badgeBg: "bg-sun",
        barPct: 24,
        note: "Statistically significant difference across observed ceremony years.",
      },
      {
        name: "Oxen Chose Water vs. Int'l Trade",
        method: "Mann–Whitney U Test",
        stat: "U = 60",
        pVal: "p = 0.019",
        verdict: "Spurious Signal",
        badgeBg: "bg-pink text-white",
        barPct: 19,
        note: "Trade is outside what the water prophecy predicts—demonstrating significance without causal alignment.",
      },
    ];

    const agencies = [
      "Thai Meteorological Dept.",
      "Office of Agricultural Economics",
      "Royal Thai Police",
      "Dept. of Highways",
      "Ministry of Commerce",
    ];

    return (
      <section className="space-y-6">
        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[0.6rem] uppercase text-grape">Photo &amp; Research Visuals</span>
            <span className="border-2 border-ink bg-sky px-2 py-0.5 font-mono text-xs font-bold">
              Tokyo Conference &amp; Poster Results
            </span>
          </div>
          <div className="space-y-4">
            <figure className="overflow-hidden border-3 border-ink bg-paper">
              <div className="relative aspect-[16/10] w-full border-b-3 border-ink bg-night">
                <Image
                  src="/images/projects/royal-tokyo-presentation.jpg"
                  alt="Presenting the Royal Ploughing Ceremony research poster in Tokyo"
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="p-3 text-xs leading-relaxed text-ink/85">
                <span className="mr-1.5 inline-block border border-ink bg-sun px-1.5 py-0.5 font-pixel text-[0.45rem]">
                  FIG 01
                </span>
                Presenting the research poster in English at the 7th Japan–Thailand International High School Project Conference, Tokai University Takanawadai, Tokyo (2024).
              </figcaption>
            </figure>
            <figure className="overflow-hidden border-3 border-ink bg-paper">
              <div className="border-b-3 border-ink bg-[#f8f3dc] p-2">
                <Image
                  src="/images/projects/royal-results-charts.jpg"
                  alt="Original statistical charts from the Royal Ploughing Ceremony poster showing Kruskal-Wallis and Mann-Whitney U results"
                  width={697}
                  height={1030}
                  className="mx-auto h-auto max-h-[540px] w-auto object-contain"
                />
              </div>
              <figcaption className="p-3 text-xs leading-relaxed text-ink/85">
                <span className="mr-1.5 inline-block border border-ink bg-lime px-1.5 py-0.5 font-pixel text-[0.45rem]">
                  FIG 02
                </span>
                Original poster results panel: Kruskal–Wallis annual rainfall comparison (H = 0.679, p = 0.712), full Mann–Whitney U p-value matrix, and meat/export plots.
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[0.6rem] uppercase text-grape">Statistical Scorecard</span>
            <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-xs font-bold">
              Significance Threshold: α = 0.05
            </span>
          </div>
          <div className="space-y-3.5">
            {tests.map((t) => (
              <div key={t.name} className="border-3 border-ink bg-paper/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-ink">{t.name}</div>
                    <div className="font-mono text-xs text-ink/70">
                      {t.method} · <strong>{t.stat}</strong> · <strong>{t.pVal}</strong>
                    </div>
                  </div>
                  <span className={`border-2 border-ink px-2.5 py-1 font-pixel text-[0.5rem] uppercase ${t.badgeBg}`}>
                    {t.verdict}
                  </span>
                </div>
                <div className="mt-3 h-3 w-full border-2 border-ink bg-white">
                  <div
                    className={`h-full ${t.pVal === "p = 0.712" ? "bg-sky" : "bg-pink"}`}
                    style={{ width: `${t.barPct}%` }}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink/80">{t.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pixel-box bg-white p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[0.6rem] uppercase text-grape">Multi-Source Data Pipeline</span>
            <span className="border-2 border-ink bg-lime px-2 py-0.5 font-mono text-xs font-bold">
              25 Ceremony Years (1997–2023)
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {agencies.map((a) => (
              <span key={a} className="border-2 border-ink bg-paper px-2.5 py-1 font-mono text-xs font-medium">
                {a}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink/75">
            Standardized 5 independent public agency datasets into a single ceremony-year table (excluding 2020–2021 COVID-19 cancellations) and selected non-parametric tests due to small group sizes (n = 3–9).
          </p>
        </div>
      </section>
    );
  }

  if (slug === "sound-frequency-bacteria") {
    const protocolSteps = [
      { step: "01", title: "Pre-Culture", desc: "300 mL TSB on orbital shaker at 150 rpm (25°C, 24 hr)", bg: "bg-sky/25" },
      { step: "02", title: "Acoustic Chamber", desc: "Dual-chamber speaker at 80 dB across 3, 6, 9, 12 kHz", bg: "bg-sun/35" },
      { step: "03", title: "Exposure Modes", desc: "5/15 min intermittent vs. 2 hr continuous treatment", bg: "bg-pink/20" },
      { step: "04", title: "Plate & ANOVA", desc: "Spread plate (37°C, 24 hr) & Two-way ANOVA + Tukey HSD", bg: "bg-lime/30" },
    ];

    const ecoliRows = [
      { factor: "Frequency", fVal: "5.5441", pVal: "0.0030", sig: true },
      { factor: "Time pattern", fVal: "0.2083", pVal: "0.6526", sig: false },
      { factor: "Interaction", fVal: "1.0397", pVal: "0.4093", sig: false },
    ];

    const bcereusRows = [
      { factor: "Frequency", fVal: "0.4620", pVal: "0.7628", sig: false },
      { factor: "Time pattern", fVal: "2.9918", pVal: "0.0977", sig: false },
      { factor: "Interaction", fVal: "1.3834", pVal: "0.2721", sig: false },
    ];

    return (
      <section className="space-y-6">
        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[0.6rem] uppercase text-grape">Photo &amp; Conference Gallery</span>
            <span className="border-2 border-ink bg-pink px-2 py-0.5 font-mono text-xs font-bold text-white">
              15th SCiUS Forum · 2025
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden border-3 border-ink bg-paper">
              <div className="relative aspect-[4/3] w-full border-b-3 border-ink bg-night">
                <Image
                  src="/images/projects/bacteria-bronze-medal.jpg"
                  alt="Receiving the Bronze Medal on stage at the 15th SCiUS Forum"
                  fill
                  sizes="(max-width: 640px) 100vw, 340px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="p-3 text-xs leading-relaxed text-ink/85">
                <span className="mr-1.5 inline-block border border-ink bg-sun px-1.5 py-0.5 font-pixel text-[0.45rem]">
                  FIG 01
                </span>
                Receiving the Bronze Medal for Oral Presentation at the 15th SCiUS Forum, Ubon Ratchathani University.
              </figcaption>
            </figure>
            <figure className="overflow-hidden border-3 border-ink bg-paper">
              <div className="relative aspect-[4/3] w-full border-b-3 border-ink bg-night">
                <Image
                  src="/images/projects/bacteria-oral-presentation.jpg"
                  alt="Delivering the English oral presentation on acoustic wave frequency and bacterial growth"
                  fill
                  sizes="(max-width: 640px) 100vw, 340px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="p-3 text-xs leading-relaxed text-ink/85">
                <span className="mr-1.5 inline-block border border-ink bg-lime px-1.5 py-0.5 font-pixel text-[0.45rem]">
                  FIG 02
                </span>
                Delivering the English oral presentation and Q&amp;A session on audible sound effects on E. coli and B. cereus.
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[0.6rem] uppercase text-grape">Lab Protocol Blueprint</span>
            <span className="border-2 border-ink bg-lime px-2 py-0.5 font-mono text-xs font-bold">
              Controlled 80 dB Acoustic Trials
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {protocolSteps.map((s) => (
              <div key={s.step} className={`border-3 border-ink ${s.bg} p-3.5`}>
                <div className="font-pixel text-[0.55rem] text-ink/70">STEP {s.step}</div>
                <div className="mt-1.5 font-bold text-ink">{s.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-ink/80">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[0.6rem] uppercase text-grape">Two-way ANOVA Scorecard</span>
            <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-xs font-bold">
              Significance Threshold: α = 0.05
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {/* E. coli */}
            <div className="border-3 border-ink bg-pink/10 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-bold italic text-ink">Escherichia coli</span>
                <span className="border-2 border-ink bg-pink px-2 py-0.5 font-pixel text-[0.48rem] text-white">
                  1 SIG FACTOR
                </span>
              </div>
              <div className="space-y-2">
                {ecoliRows.map((r) => (
                  <div
                    key={r.factor}
                    className={`flex items-center justify-between border-2 border-ink px-3 py-2 text-xs ${
                      r.sig ? "bg-sun/55 font-bold" : "bg-white"
                    }`}
                  >
                    <span>{r.factor}</span>
                    <span className="font-mono">
                      F={r.fVal} · <strong>p={r.pVal}</strong>
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 border-t-2 border-ink/20 pt-2.5 text-xs leading-relaxed text-ink/85">
                <strong>Peak growth:</strong> 9 kHz continuous exposure for 2 hr significantly boosted colony counts (Tukey HSD, <strong>p = 0.003</strong>).
              </p>
            </div>

            {/* B. cereus */}
            <div className="border-3 border-ink bg-sky/15 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-bold italic text-ink">Bacillus cereus</span>
                <span className="border-2 border-ink bg-sky px-2 py-0.5 font-pixel text-[0.48rem] text-ink">
                  ALL p &gt; 0.05
                </span>
              </div>
              <div className="space-y-2">
                {bcereusRows.map((r) => (
                  <div
                    key={r.factor}
                    className="flex items-center justify-between border-2 border-ink bg-white px-3 py-2 text-xs"
                  >
                    <span>{r.factor}</span>
                    <span className="font-mono">
                      F={r.fVal} · p={r.pVal}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 border-t-2 border-ink/20 pt-2.5 text-xs leading-relaxed text-ink/85">
                <strong>Result:</strong> No statistically significant difference across frequencies, exposure patterns, or interaction.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}
