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
    const rainfallBars = [
      { label: "Short (4 kueb)", n: "n = 3", value: 1735, max: 2500, errLow: 1435, errHigh: 2035, color: "bg-lime" },
      { label: "Medium (5 kueb)", n: "n = 5", value: 1720, max: 2500, errLow: 1435, errHigh: 2005, color: "bg-sun" },
      { label: "Long (6 kueb)", n: "n = 3", value: 1625, max: 2500, errLow: 1535, errHigh: 1715, color: "bg-pink" },
    ];

    const matrixCols = [
      "Rice",
      "Water",
      "Durian",
      "Mangosteen",
      "Longan",
      "Lychee",
      "Longkong",
      "Rambutan",
      "Meat",
      "Transport",
      "Trade",
    ];

    type Cell = { p: string; prophecy?: boolean; sig?: boolean };
    const matrixRows: { food: string; cells: Cell[] }[] = [
      {
        food: "Rice",
        cells: [
          { p: "0.076", prophecy: true },
          { p: "1.000" },
          { p: "0.283", prophecy: true },
          { p: "0.461", prophecy: true },
          { p: "0.933", prophecy: true },
          { p: "0.154", prophecy: true },
          { p: "0.109", prophecy: true },
          { p: "0.283", prophecy: true },
          { p: "1.000" },
          { p: "0.160" },
          { p: "0.765" },
        ],
      },
      {
        food: "Corn",
        cells: [
          { p: "0.769", prophecy: true },
          { p: "0.133" },
          { p: "0.864", prophecy: true },
          { p: "0.600", prophecy: true },
          { p: "0.727", prophecy: true },
          { p: "0.373", prophecy: true },
          { p: "0.373", prophecy: true },
          { p: "0.064", prophecy: true },
          { p: "0.769" },
          { p: "0.785" },
          { p: "0.622" },
        ],
      },
      {
        food: "Mungbean",
        cells: [
          { p: "0.791" },
          { p: "0.364" },
          { p: "0.667", prophecy: true },
          { p: "0.667", prophecy: true },
          { p: "0.500", prophecy: true },
          { p: "0.167", prophecy: true },
          { p: "0.333", prophecy: true },
          { p: "0.333", prophecy: true },
          { p: "1.000" },
          { p: "0.362" },
          { p: "0.712" },
        ],
      },
      {
        food: "Sesame",
        cells: [
          { p: "0.143" },
          { p: "—" },
          { p: "0.667", prophecy: true },
          { p: "0.667", prophecy: true },
          { p: "0.500", prophecy: true },
          { p: "0.167", prophecy: true },
          { p: "0.333", prophecy: true },
          { p: "0.333", prophecy: true },
          { p: "0.286" },
          { p: "0.235" },
          { p: "0.105" },
        ],
      },
      {
        food: "Water",
        cells: [
          { p: "—", prophecy: true },
          { p: "0.573", prophecy: true },
          { p: "0.283" },
          { p: "0.368" },
          { p: "0.073" },
          { p: "0.368" },
          { p: "0.808" },
          { p: "0.073" },
          { p: "0.029", prophecy: true, sig: true },
          { p: "0.799" },
          { p: "0.019", sig: true },
        ],
      },
      {
        food: "Liquor",
        cells: [
          { p: "0.518" },
          { p: "0.429" },
          { p: "0.482" },
          { p: "0.145" },
          { p: "0.864" },
          { p: "0.145" },
          { p: "0.064" },
          { p: "0.209" },
          { p: "0.240" },
          { p: "0.799", prophecy: true },
          { p: "0.210", prophecy: true },
        ],
      },
    ];

    const exceptionCharts = [
      {
        title: "Meat Production (kilotons)",
        stat: "U = 39 · p = 0.029",
        badge: "SIGNIFICANT",
        badgeClass: "bg-sun text-ink",
        max: 1200,
        ticks: [0, 400, 800, 1200],
        bars: [
          { label: "Drank water", n: "n = 5", val: 765, display: "~765", color: "bg-sky" },
          { label: "Did not drink", n: "n = 9", val: 505, display: "~505", color: "bg-sun/75" },
        ],
      },
      {
        title: "International Export (Trillion THB)",
        stat: "U = 60 · p = 0.019",
        badge: "OUT OF SCOPE",
        badgeClass: "bg-pink text-white",
        max: 20,
        ticks: [0, 8, 16, 20],
        bars: [
          { label: "Drank water", n: "n = 5", val: 16.1, display: "~16.1", color: "bg-sky" },
          { label: "Did not drink", n: "n = 9", val: 13.0, display: "~13.0", color: "bg-sun/75" },
        ],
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
        {/* 1. Rainfall vs Robe Length Pixel Bar Chart */}
        <div className="pixel-box bg-white p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-pixel text-[0.6rem] uppercase text-grape">Chart 01 · Rainfall Test</span>
              <h3 className="mt-1 text-base font-bold text-ink">Mean Annual Rainfall (mm) by Robe Length</h3>
            </div>
            <span className="border-2 border-ink bg-sky px-2.5 py-1 font-mono text-xs font-bold text-ink">
              Kruskal–Wallis: H = 0.679, p = 0.712
            </span>
          </div>

          <div className="border-3 border-ink bg-paper/65 p-5">
            <div className="relative my-2 h-52">
              {/* Horizontal dashed gridlines centered precisely on each tick percentage */}
              {[2500, 2000, 1500, 1000, 500, 0].map((tick) => {
                const bottomPct = (tick / 2500) * 100;
                return (
                  <div
                    key={tick}
                    className="pointer-events-none absolute right-0 left-11 flex translate-y-1/2 items-center"
                    style={{ bottom: `${bottomPct}%` }}
                  >
                    <span className="-ml-11 w-9 pr-2 text-right font-mono text-[0.65rem] text-ink/60">
                      {tick}
                    </span>
                    <div className={`w-full border-t ${tick === 0 ? "border-t-2 border-ink" : "border-dashed border-ink/20"}`} />
                  </div>
                );
              })}

              {/* Bars */}
              <div className="absolute inset-y-0 right-2 left-12 grid grid-cols-3 items-end gap-4 sm:gap-8">
                {rainfallBars.map((b) => {
                  const barH = (b.value / b.max) * 100;
                  const errLowPct = (b.errLow / b.max) * 100;
                  const errHighPct = (b.errHigh / b.max) * 100;
                  return (
                    <div key={b.label} className="relative flex h-full flex-col items-center justify-end">
                      {/* Error bar whisker */}
                      <div
                        className="pointer-events-none absolute z-10 flex flex-col items-center justify-between"
                        style={{ bottom: `${errLowPct}%`, height: `${errHighPct - errLowPct}%` }}
                      >
                        <div className="h-0.5 w-3.5 bg-ink" />
                        <div className="w-0.5 flex-1 bg-ink" />
                        <div className="h-0.5 w-3.5 bg-ink" />
                      </div>
                      {/* Pixel Bar */}
                      <div
                        className={`relative flex w-14 flex-col items-center justify-end border-3 border-b-0 border-ink pb-2 sm:w-20 ${b.color}`}
                        style={{ height: `${barH}%` }}
                      >
                        <span className="border border-ink bg-white/90 px-1.5 py-0.5 font-mono text-[0.65rem] font-bold text-ink">
                          {b.n}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* X-axis labels */}
            <div className="mt-3 ml-12 mr-2 grid grid-cols-3 gap-4 text-center sm:gap-8">
              {rainfallBars.map((b) => (
                <div key={b.label} className="text-xs font-bold text-ink">
                  {b.label}
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-ink/75">
            Annual rainfall averages (~1,625–1,735 mm) overlap heavily across all three robe-length groups, showing no statistically significant alignment (<strong>p = 0.712 &gt; 0.05</strong>).
          </p>
        </div>

        {/* 2. Full Mann-Whitney U p-Value Heatmap Matrix */}
        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-pixel text-[0.6rem] uppercase text-grape">Chart 02 · Full Test Matrix</span>
              <h3 className="mt-1 text-base font-bold text-ink">Sacred Oxen Food vs. Official Statistics (p-Values)</h3>
            </div>
            <span className="border-2 border-ink bg-paper px-2.5 py-1 font-mono text-xs font-bold text-ink">
              Mann–Whitney U · α = 0.05
            </span>
          </div>

          <div className="overflow-x-auto border-3 border-ink">
            <table className="w-full border-collapse text-center font-mono text-[0.7rem]">
              <thead>
                <tr className="bg-ink text-paper">
                  <th className="sticky left-0 z-10 border-r-2 border-paper/30 bg-ink px-2.5 py-2 text-left font-pixel text-[0.48rem] uppercase text-sun">
                    Oxen Food
                  </th>
                  {matrixCols.map((col) => (
                    <th key={col} className="border-l border-paper/20 px-2 py-2 font-semibold whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrixRows.map((row) => (
                  <tr key={row.food} className="border-t-2 border-ink">
                    <th className="sticky left-0 z-10 border-r-2 border-ink bg-paper px-2.5 py-2 text-left font-sans text-xs font-bold text-ink">
                      {row.food}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td
                        key={`${row.food}-${matrixCols[i]}`}
                        className={`border-l border-ink/25 px-1.5 py-2 ${
                          cell.sig
                            ? "bg-pink font-extrabold text-white"
                            : cell.prophecy
                              ? "bg-sun/30 font-semibold text-ink"
                              : "bg-white text-ink/75"
                        }`}
                      >
                        {cell.p}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-ink/80">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3.5 w-3.5 border-2 border-ink bg-pink" />
              <strong>p &lt; 0.05</strong> (Statistically significant)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3.5 w-3.5 border-2 border-ink bg-sun/35" />
              Direct prophecy-to-indicator pair
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3.5 w-3.5 border-2 border-ink bg-white" />
              Cross-check / non-significant
            </span>
          </div>
        </div>

        {/* 3. Side-by-Side Significant Exception Bar Charts */}
        <div className="pixel-box bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-pixel text-[0.6rem] uppercase text-grape">Chart 03 · Significant Signals</span>
              <h3 className="mt-1 text-base font-bold text-ink">Water Prophecy Exceptions (p &lt; 0.05)</h3>
            </div>
            <span className="border-2 border-ink bg-pink px-2.5 py-1 font-pixel text-[0.48rem] uppercase text-white">
              Significance ≠ Causation
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {exceptionCharts.map((chart) => (
              <div key={chart.title} className="border-3 border-ink bg-paper/65 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-ink">{chart.title}</div>
                    <div className="font-mono text-xs text-ink/70">{chart.stat}</div>
                  </div>
                  <span className={`border-2 border-ink px-2 py-0.5 font-pixel text-[0.45rem] uppercase ${chart.badgeClass}`}>
                    {chart.badge}
                  </span>
                </div>

                <div className="mt-4 flex h-36 items-end justify-around border-b-2 border-ink px-4 pt-4">
                  {chart.bars.map((bar) => (
                    <div key={bar.label} className="flex h-full flex-col items-center justify-end">
                      <span className="mb-1 font-mono text-[0.68rem] font-bold text-ink">{bar.display}</span>
                      <div
                        className={`flex w-16 items-end justify-center border-3 border-b-0 border-ink pb-1.5 ${bar.color}`}
                        style={{ height: `${(bar.val / chart.max) * 100}%` }}
                      >
                        <span className="bg-white/85 px-1 font-mono text-[0.6rem] font-bold text-ink">
                          {bar.n}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-2 text-center text-[0.7rem] font-semibold text-ink/85">
                  {chart.bars.map((bar) => (
                    <span key={bar.label}>{bar.label}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink/75">
            While meat production (<strong>p = 0.029</strong>) and international trade (<strong>p = 0.019</strong>) were higher in years oxen drank water, international trade is outside what the water prophecy predicts—demonstrating why statistical significance must be checked against domain scope.
          </p>
        </div>

        {/* 4. Multi-Source Data Pipeline */}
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
