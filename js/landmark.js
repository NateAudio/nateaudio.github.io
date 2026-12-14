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

    .blog-landmark {
      position: absolute;
      inset: 0;
      z-index: 1;
      overflow: hidden;
      pointer-events: none;
    }

    .blog-neon-computer {
      position: absolute;
      left: 3%;
      top: 60%;
      width: clamp(350px, 33vw, 510px);
      height: auto;
      transform: perspective(900px) rotateY(24deg) rotateZ(-2deg);
      transform-origin: 44% 55%;
      opacity: .76;
      overflow: visible;
    }

    @media (max-width: 900px) {
      .blog-neon-computer {
        left: -12%;
        top: 63%;
        width: clamp(280px, 58vw, 390px);
        opacity: .16;
        transform: perspective(700px) rotateY(18deg) rotateZ(-2deg);
      }
    }

    @media (max-width: 600px) {
      .blog-neon-computer {
        left: -28%;
        top: 66%;
        width: 320px;
        opacity: .09;
      }
    }

    .contact-landmark {
      position: absolute;
      inset: 0;
      z-index: 1;
      overflow: hidden;
      pointer-events: none;
    }

    .contact-neon-envelope {
      position: absolute;
      right: 6%;
      top: 62%;
      width: clamp(320px, 31vw, 470px);
      height: auto;
      transform: perspective(900px) rotateY(-24deg) rotateZ(3deg);
      transform-origin: 55% 52%;
      opacity: .74;
      overflow: visible;
    }

    @media (max-width: 900px) {
      .contact-neon-envelope {
        right: -10%;
        top: 66%;
        width: clamp(270px, 58vw, 380px);
        opacity: .15;
        transform: perspective(700px) rotateY(-18deg) rotateZ(2deg);
      }
    }

    @media (max-width: 600px) {
      .contact-neon-envelope {
        right: -24%;
        top: 69%;
        width: 300px;
        opacity: .09;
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
          <clipPath id="sunDisc">
            <circle cx="200" cy="150" r="112" />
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

        <!-- Segmented neon synth-sun. Three slightly offset copies of the SAME
             masked bands create chromatic neon fuzz without drawing both edges
             of every horizontal gap as separate lines. -->
        <circle cx="203" cy="151.5" r="112"
          fill="#ff4fd8" opacity="0.16"
          mask="url(#moonSlices)" mask="url(#moonSlices)" clip-path="url(#planetAboveHorizon)" />
        <circle cx="197.5" cy="148.5" r="112"
          fill="#3cf4ff" opacity="0.10"
          mask="url(#moonSlices)" mask="url(#moonSlices)" clip-path="url(#planetAboveHorizon)" />
        <circle cx="200" cy="150" r="112"
          fill="#321d3b" opacity="0.31"
          mask="url(#moonSlices)" mask="url(#moonSlices)" clip-path="url(#planetAboveHorizon)" />

        <!-- Soft glow plus a crisp violet perimeter, like the clef treatment. -->
        <circle cx="200" cy="150" r="112" fill="none"
          stroke="#8c5cff" stroke-width="10" opacity="0.10"
          mask="url(#moonSlices)" clip-path="url(#planetAboveHorizon)" filter="url(#planetBloom)" />
        <circle cx="202" cy="151" r="112" fill="none"
          stroke="#ff4fd8" stroke-width="4.2" opacity="0.22"
          mask="url(#moonSlices)" clip-path="url(#planetAboveHorizon)" />
        <circle cx="200" cy="150" r="112" fill="none"
          stroke="#8c5cff" stroke-width="3" opacity="0.70"
          mask="url(#moonSlices)" clip-path="url(#planetAboveHorizon)" />
        <circle cx="198" cy="148.5" r="112" fill="none"
          stroke="#3cf4ff" stroke-width="1" opacity="0.44"
          mask="url(#moonSlices)" clip-path="url(#planetAboveHorizon)" />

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

  const blog = document.querySelector(".section-blog");
  if (blog) {
    const landmark = document.createElement("div");
    landmark.className = "blog-landmark";
    landmark.setAttribute("aria-hidden", "true");
    landmark.innerHTML = `
      <svg class="blog-neon-computer" viewBox="0 0 640 430"
        preserveAspectRatio="xMidYMid meet" focusable="false" aria-hidden="true">
        <defs>
          <filter id="computerGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#3cf4ff" stop-opacity=".18"/>
            <stop offset=".58" stop-color="#8c5cff" stop-opacity=".10"/>
            <stop offset="1" stop-color="#ff4fd8" stop-opacity=".04"/>
          </linearGradient>
        </defs>
        <g fill="none" stroke="#8c5cff" stroke-width="11" opacity=".08" filter="url(#computerGlow)">
          <path d="M174 35 L449 35 Q470 35 474 57 L487 205 Q489 228 464 232 L164 232 Q142 230 147 207 L160 57 Q162 36 174 35Z"/>
          <path d="M151 241 L461 241 L522 326 Q531 343 510 348 L108 348 Q89 345 99 328Z"/>
          <path d="M92 359 L487 359 L553 388 L115 404 L69 383Z"/>
        </g>
        <g fill="none" stroke="#ff4fd8" stroke-width="5" opacity=".20">
          <path d="M178 39 L453 39 Q474 39 478 61 L491 209 Q493 232 468 236 L168 236 Q146 234 151 211 L164 61 Q166 40 178 39Z"/>
          <path d="M155 245 L465 245 L526 330 Q535 347 514 352 L112 352 Q93 349 103 332Z"/>
          <path d="M96 363 L491 363 L557 392 L119 408 L73 387Z"/>
        </g>
        <g fill="rgba(8,8,24,.34)" stroke="#8c5cff" stroke-width="3.3" opacity=".76">
          <path d="M174 35 L449 35 Q470 35 474 57 L487 205 Q489 228 464 232 L164 232 Q142 230 147 207 L160 57 Q162 36 174 35Z"/>
          <path d="M151 241 L461 241 L522 326 Q531 343 510 348 L108 348 Q89 345 99 328Z"/>
          <path d="M92 359 L487 359 L553 388 L115 404 L69 383Z"/>
        </g>
        <g fill="none" stroke="#3cf4ff" stroke-width="1.15" opacity=".62">
          <path d="M174 35 L449 35 Q470 35 474 57"/><path d="M151 241 L461 241"/><path d="M92 359 L487 359 L553 388"/>
        </g>
        <path d="M193 70 L419 70 L427 193 L183 193Z" fill="url(#screenGlow)" stroke="#8c5cff" stroke-width="3" opacity=".86"/>
        <path d="M201 78 L411 78 L418 185 L191 185Z" fill="rgba(5,5,17,.82)" stroke="#3cf4ff" stroke-width="1" opacity=".94"/>
        <g stroke="#3cf4ff" stroke-width="2" stroke-linecap="round" opacity=".47">
          <line x1="220" y1="108" x2="298" y2="108"/><line x1="220" y1="129" x2="367" y2="129"/>
          <line x1="220" y1="150" x2="340" y2="150"/><line x1="220" y1="171" x2="282" y2="171"/>
        </g>
        <rect x="205" y="103" width="7" height="9" fill="#ff4fd8" opacity=".58"/>
        <g fill="none" stroke="#8c5cff" stroke-width="2.1" opacity=".66">
          <rect x="353" y="271" width="118" height="12" rx="3"/><rect x="353" y="292" width="118" height="12" rx="3"/><circle cx="487" cy="299" r="5"/>
        </g>
        <g fill="none" stroke="#8c5cff" stroke-width="1.7" opacity=".58">
          <path d="M123 369 L441 369"/><path d="M115 379 L463 379"/><path d="M108 389 L479 389"/>
        </g>
        <g stroke="#3cf4ff" stroke-width=".8" opacity=".35">
          <line x1="145" y1="365" x2="140" y2="393"/><line x1="176" y1="365" x2="172" y2="393"/><line x1="207" y1="365" x2="204" y2="393"/>
          <line x1="238" y1="365" x2="236" y2="393"/><line x1="269" y1="365" x2="268" y2="393"/><line x1="300" y1="365" x2="300" y2="393"/>
          <line x1="331" y1="365" x2="332" y2="393"/><line x1="362" y1="365" x2="364" y2="393"/><line x1="393" y1="365" x2="396" y2="393"/><line x1="424" y1="365" x2="428" y2="393"/>
        </g>
      </svg>
    `;
    blog.prepend(landmark);
  }

  const contact = document.querySelector(".section-contact");
  if (contact) {
    const landmark = document.createElement("div");
    landmark.className = "contact-landmark";
    landmark.setAttribute("aria-hidden", "true");
    landmark.innerHTML = `
      <svg class="contact-neon-envelope" viewBox="0 0 620 390"
        preserveAspectRatio="xMidYMid meet" focusable="false" aria-hidden="true">
        <defs>
          <filter id="envelopeGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="envelopeFace" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#3cf4ff" stop-opacity=".035"/>
            <stop offset=".55" stop-color="#8c5cff" stop-opacity=".075"/>
            <stop offset="1" stop-color="#ff4fd8" stop-opacity=".025"/>
          </linearGradient>
        </defs>

        <!-- One clean envelope drawing. CSS provides the 3/4 turn to the whole object. -->
        <path d="M82 74 H538 Q554 74 554 90 V306 Q554 322 538 322 H82 Q66 322 66 306 V90 Q66 74 82 74Z"
          fill="url(#envelopeFace)" stroke="none"/>

        <!-- CLEF-STYLE NEON: exact same geometry repeated at different weights/colors. -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <!-- bloom -->
          <g stroke="#8c5cff" stroke-width="13" opacity=".12" filter="url(#envelopeGlow)">
            <path d="M82 74 H538 Q554 74 554 90 V306 Q554 322 538 322 H82 Q66 322 66 306 V90 Q66 74 82 74Z"/>
            <path d="M72 86 L310 224 L548 86"/>
            <path d="M72 310 L246 208"/>
            <path d="M548 310 L374 208"/>
          </g>
          <!-- magenta echo, deliberately slightly heavier but NOT geometrically offset -->
          <g stroke="#ff4fd8" stroke-width="5.4" opacity=".24">
            <path d="M82 74 H538 Q554 74 554 90 V306 Q554 322 538 322 H82 Q66 322 66 306 V90 Q66 74 82 74Z"/>
            <path d="M72 86 L310 224 L548 86"/>
            <path d="M72 310 L246 208"/>
            <path d="M548 310 L374 208"/>
          </g>
          <!-- violet tube -->
          <g stroke="#8c5cff" stroke-width="3.2" opacity=".80">
            <path d="M82 74 H538 Q554 74 554 90 V306 Q554 322 538 322 H82 Q66 322 66 306 V90 Q66 74 82 74Z"/>
            <path d="M72 86 L310 224 L548 86"/>
            <path d="M72 310 L246 208"/>
            <path d="M548 310 L374 208"/>
          </g>
          <!-- cyan edge: exact matching segments, not independent geometry -->
          <g stroke="#3cf4ff" stroke-width="1.1" opacity=".48">
            <path d="M82 74 H538 Q554 74 554 90"/>
            <path d="M310 224 L548 86"/>
          </g>
        </g>

        <!-- small seal sits on the flap point, but lower folds stop short as in a real envelope -->
        <circle cx="310" cy="224" r="9" fill="rgba(5,5,17,.72)"
          stroke="#ff4fd8" stroke-width="2.1" opacity=".72"/>
      </svg>
    `;
    contact.prepend(landmark);
  }

});
