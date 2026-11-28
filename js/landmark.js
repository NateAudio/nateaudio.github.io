/*
  Nate Audio - Section Landmarks

  Decorative artwork that scrolls with individual homepage sections.
  Keep this separate from grid.js so the global perspective environment
  can be tuned independently from page-specific artwork.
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
          <linearGradient id="moonBodyV6" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#51304f" />
            <stop offset="0.34" stop-color="#3d2946" />
            <stop offset="0.68" stop-color="#271a35" />
            <stop offset="1" stop-color="#111120" />
          </linearGradient>

          <mask id="moonSlicesV6">
            <circle cx="200" cy="150" r="112" fill="white" />
            <g fill="black">
              <rect x="76" y="91" width="248" height="8" />
              <rect x="76" y="121" width="248" height="8" />
              <rect x="76" y="151" width="248" height="8" />
              <rect x="76" y="181" width="248" height="9" />
              <rect x="76" y="211" width="248" height="10" />
            </g>
          </mask>

          <!-- The visible world ends at y=220, matching the flare below. -->
          <clipPath id="planetAboveHorizonV6">
            <rect x="50" y="20" width="300" height="200" />
          </clipPath>

          <linearGradient id="planetFlareV6" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#8c5cff" stop-opacity="0" />
            <stop offset="0.24" stop-color="#b9a8ff" stop-opacity="0.12" />
            <stop offset="0.50" stop-color="#f5efff" stop-opacity="0.72" />
            <stop offset="0.64" stop-color="#ff8bd6" stop-opacity="0.30" />
            <stop offset="1" stop-color="#ff4fd8" stop-opacity="0" />
          </linearGradient>

          <filter id="planetBloomV6" x="-20%" y="-600%" width="140%" height="1300%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>

        <!-- Opaque dark body: the global grid cannot show through it. -->
        <circle
          cx="200"
          cy="150"
          r="112"
          fill="url(#moonBodyV6)"
          opacity="1"
          mask="url(#moonSlicesV6)"
          clip-path="url(#planetAboveHorizonV6)"
        />

        <!-- A short white-lavender flare that swells in the middle and
             fades to points at both ends, exactly at the horizon boundary. -->
        <line x1="55" y1="220" x2="345" y2="220"
          stroke="url(#planetFlareV6)" stroke-width="10" opacity="0.16"
          filter="url(#planetBloomV6)" />
        <line x1="62" y1="220" x2="338" y2="220"
          stroke="url(#planetFlareV6)" stroke-width="1.25" opacity="0.82" />
      </svg>
    `;

    hero.prepend(landmark);
  }

});
