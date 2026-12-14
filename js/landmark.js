/*
  Nate Audio - Section Landmarks
  Decorative artwork that scrolls with individual homepage sections.

  grid.js owns the shared perspective environment.
  landmark.js owns section-specific scenery.
*/
document.addEventListener("DOMContentLoaded", () => {
  const landmarkStyles = document.createElement("style");

  landmarkStyles.textContent = `
    .home-landmark {
      position: absolute;
      inset: 0;
      z-index: 1;
      overflow: hidden;
      pointer-events: none;
    }

    .home-landmark-planet {
      position: absolute;
      right: 3%;
      top: calc(57% - 220px);
      width: clamp(340px, 27vw, 400px);
      height: auto;
      overflow: visible;
    }

    @media (max-width: 900px) {
      .home-landmark-planet {
        right: -1%;
        top: calc(52% - 176px);
        width: clamp(260px, 44vw, 320px);
      }
    }

    @media (max-width: 600px) {
      .home-landmark-planet {
        right: -12%;
        top: calc(52% - 138px);
        width: 250px;
      }
    }
  `;

  document.head.append(landmarkStyles);

  const hero = document.querySelector(".section-hero");
  if (hero) {
    const landmark = document.createElement("div");
    landmark.className = "home-landmark";
    landmark.setAttribute("aria-hidden", "true");

    landmark.innerHTML = `
      <svg
        class="home-landmark-planet"
        viewBox="0 0 400 280"
        preserveAspectRatio="xMidYMid meet"
        focusable="false"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="moonBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#51304f" />
            <stop offset="0.34" stop-color="#3d2946" />
            <stop offset="0.68" stop-color="#271a35" />
            <stop offset="1" stop-color="#111120" />
          </linearGradient>

          <mask id="moonSlices">
            <circle cx="200" cy="150" r="112" fill="white" />
            <g fill="black">
              <rect x="76" y="91" width="248" height="8" />
              <rect x="76" y="121" width="248" height="8" />
              <rect x="76" y="151" width="248" height="8" />
              <rect x="76" y="181" width="248" height="9" />
              <rect x="76" y="211" width="248" height="10" />
            </g>
          </mask>

          <clipPath id="planetAboveHorizon">
            <rect x="50" y="20" width="300" height="200" />
          </clipPath>

          <linearGradient id="planetFlare" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#8c5cff" stop-opacity="0" />
            <stop offset="0.24" stop-color="#b9a8ff" stop-opacity="0.12" />
            <stop offset="0.50" stop-color="#f5efff" stop-opacity="0.72" />
            <stop offset="0.64" stop-color="#ff8bd6" stop-opacity="0.30" />
            <stop offset="1" stop-color="#ff4fd8" stop-opacity="0" />
          </linearGradient>

          <filter id="planetBloom" x="-20%" y="-600%" width="140%" height="1300%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>

        <circle
          cx="200"
          cy="150"
          r="112"
          fill="url(#moonBody)"
          opacity="1"
          mask="url(#moonSlices)"
          clip-path="url(#planetAboveHorizon)"
        />

        <line x1="55" y1="220" x2="345" y2="220"
          stroke="url(#planetFlare)" stroke-width="10" opacity="0.16"
          filter="url(#planetBloom)" />
        <line x1="62" y1="220" x2="338" y2="220"
          stroke="url(#planetFlare)" stroke-width="1.25" opacity="0.82" />
      </svg>
    `;

    hero.prepend(landmark);
  }

  const portfolio = document.querySelector(".section-portfolio");
  if (portfolio) {
    const landmark = document.createElement("div");
    landmark.className = "portfolio-landmark";
    landmark.setAttribute("aria-hidden", "true");

    landmark.innerHTML = `
      <svg
        class="portfolio-neon-clef"
        viewBox="0 0 420 680"
        preserveAspectRatio="xMidYMid meet"
        focusable="false"
        aria-hidden="true"
      >
        <defs>
          <filter id="clefGlow" x="-80%" y="-40%" width="260%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <text x="210" y="520" text-anchor="middle"
          font-family="Segoe UI Symbol, Noto Music, Bravura Text, serif"
          font-size="500" fill="none" stroke="#8c5cff" stroke-width="9"
          opacity="0.15" filter="url(#clefGlow)">𝄞</text>

        <text x="213" y="522" text-anchor="middle"
          font-family="Segoe UI Symbol, Noto Music, Bravura Text, serif"
          font-size="500" fill="none" stroke="#ff4fd8" stroke-width="4.6"
          opacity="0.23">𝄞</text>

        <text x="210" y="520" text-anchor="middle"
          font-family="Segoe UI Symbol, Noto Music, Bravura Text, serif"
          font-size="500" fill="none" stroke="#8c5cff" stroke-width="3.1"
          opacity="0.70">𝄞</text>

        <text x="207.5" y="518" text-anchor="middle"
          font-family="Segoe UI Symbol, Noto Music, Bravura Text, serif"
          font-size="500" fill="none" stroke="#3cf4ff" stroke-width="1.1"
          opacity="0.54">𝄞</text>
      </svg>
    `;

    portfolio.prepend(landmark);
  }

});
