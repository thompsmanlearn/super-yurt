import type { Metadata } from "next";
import "./yurt-construction.css";

export const metadata: Metadata = {
  title: "Super Yurt — Yurt Construction",
};

const html = `
<!-- COVER -->
<div class="cover">
  <div class="cover-tag">Off-Grid Living Systems — Shelter Guide 2026</div>
  <h1>Yurt Construction<br><em>A Complete Field Guide</em></h1>
  <div class="cover-sub">Design, materials, DIY build process, and commercial sources for the modern off-grid yurt.</div>
  <div class="cover-pills">
    <span class="pill">Five Structural Components</span>
    <span class="pill">Eight Build Phases</span>
    <span class="pill">Full Materials Sourcing</span>
    <span class="pill">11 Major Manufacturers</span>
    <span class="pill">DIY Cost by Diameter</span>
  </div>
</div>

<!-- TOC -->
<div class="toc">
  <div class="toc-head">Contents</div>
  <a href="#what"><span>01</span>What Is a Yurt?</a>
  <a href="#components"><span>02</span>Five Structural Components</a>
  <a href="#structural"><span>03</span>Structural Logic</a>
  <a href="#platform"><span>04</span>Platform &amp; Foundation</a>
  <a href="#build"><span>05</span>Step-by-Step Build Process</a>
  <a href="#materials"><span>06</span>Materials &amp; Sourcing</a>
  <a href="#diy-cost"><span>07</span>DIY Cost by Diameter</a>
  <a href="#manufacturers"><span>08</span>Major Manufacturers</a>
  <a href="#comparison"><span>09</span>Manufacturer Comparison</a>
  <a href="#resources"><span>10</span>DIY Reference Resources</a>
  <a href="#maintenance"><span>11</span>Maintenance Schedule</a>
</div>

<div class="wrap">

<!-- ── SECTION 01: WHAT IS A YURT ── -->
<div class="section" id="what">
  <div class="section-tag">Section 01</div>
  <h2>What Is a Yurt?</h2>
  <p class="lead">A circular portable dwelling built on a wooden lattice frame and covered with fabric — structurally perfect, culturally ancient, practically unmatched for off-grid living.</p>
  <p>A yurt (called a <strong>ger</strong> in Mongolia, where it originates) works entirely through <strong>compression and tension</strong> — no nails, no rigid joints, no center support post needed up to about 30 feet in diameter. The crown ring at the apex is pushed outward by the roof rafters; the tension band around the top of the wall prevents the walls from spreading. These two forces hold the entire structure in equilibrium.</p>
  <p>Modern yurts have evolved from traditional Mongolian gers into four-season permanent dwellings with insulation, windows, skylights, and full interior amenities — while retaining the original structure's core advantage: rapid assembly, portability, and minimal site impact.</p>

  <div class="diagram">
    <div class="diagram-title">Yurt — Exterior View (20 ft diameter)</div>
    <svg viewBox="0 0 700 380" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:700px;display:block;margin:0 auto;">
      <!-- Ground shadow -->
      <ellipse cx="350" cy="340" rx="230" ry="18" fill="rgba(92,56,32,0.12)"/>
      <!-- Deck platform -->
      <ellipse cx="350" cy="335" rx="220" ry="14" fill="#c9a96e" opacity="0.5"/>
      <rect x="130" y="326" width="440" height="12" rx="2" fill="#a07840"/>
      <!-- Wall (khana) -->
      <path d="M 132 310 A 218 218 0 0 1 568 310" fill="none" stroke="#8b5e3c" stroke-width="2"/>
      <!-- Wall canvas fill -->
      <path d="M 132 310 A 218 218 0 0 1 568 310 L 568 230 A 218 80 0 0 0 132 230 Z" fill="#e8dfc8" stroke="#c9a96e" stroke-width="1.5"/>
      <!-- Lattice lines on wall -->
      <g stroke="#c9a96e" stroke-width="0.8" opacity="0.6">
        <line x1="175" y1="230" x2="155" y2="310"/> <line x1="210" y1="228" x2="190" y2="310"/>
        <line x1="248" y1="226" x2="228" y2="310"/> <line x1="288" y1="225" x2="270" y2="310"/>
        <line x1="330" y1="224" x2="312" y2="310"/> <line x1="372" y1="224" x2="390" y2="310"/>
        <line x1="412" y1="225" x2="432" y2="310"/> <line x1="452" y1="226" x2="474" y2="310"/>
        <line x1="490" y1="228" x2="512" y2="310"/> <line x1="527" y1="230" x2="547" y2="310"/>
        <line x1="155" y1="260" x2="568" y2="260"/> <line x1="140" y1="285" x2="566" y2="285"/>
      </g>
      <!-- Roof rafters (uni) -->
      <g stroke="#8b5e3c" stroke-width="2.5" opacity="0.85">
        <line x1="350" y1="80" x2="132" y2="230"/> <line x1="350" y1="80" x2="568" y2="230"/>
        <line x1="350" y1="80" x2="180" y2="215"/> <line x1="350" y1="80" x2="520" y2="215"/>
        <line x1="350" y1="80" x2="215" y2="200"/> <line x1="350" y1="80" x2="485" y2="200"/>
        <line x1="350" y1="80" x2="258" y2="190"/> <line x1="350" y1="80" x2="442" y2="190"/>
        <line x1="350" y1="80" x2="300" y2="185"/> <line x1="350" y1="80" x2="400" y2="185"/>
      </g>
      <!-- Roof canvas -->
      <path d="M 132 230 A 218 80 0 0 1 568 230 L 350 80 Z" fill="#d4c5a9" stroke="#c9a96e" stroke-width="1.5" opacity="0.9"/>
      <!-- Toono (crown ring) -->
      <ellipse cx="350" cy="80" rx="42" ry="22" fill="#7aadcc" stroke="#5a9ab8" stroke-width="2"/>
      <ellipse cx="350" cy="80" rx="30" ry="14" fill="#a8d4e8" opacity="0.7"/>
      <text x="350" y="84" text-anchor="middle" font-family="Courier New" font-size="9" fill="#1e5570">TOONO</text>
      <!-- Tension band -->
      <path d="M 132 230 A 218 80 0 0 1 568 230" fill="none" stroke="#8b3020" stroke-width="3"/>
      <!-- Door -->
      <rect x="314" y="246" width="72" height="80" rx="3" fill="#5c3820" stroke="#3a2010" stroke-width="2"/>
      <rect x="320" y="250" width="28" height="72" rx="2" fill="#7a4e30"/>
      <rect x="352" y="250" width="28" height="72" rx="2" fill="#7a4e30"/>
      <circle cx="345" cy="290" r="4" fill="#c9a96e"/>
      <circle cx="357" cy="290" r="4" fill="#c9a96e"/>
      <!-- Labels -->
      <text x="620" y="84" font-family="Courier New" font-size="11" fill="#5a9ab8">← TOONO</text>
      <text x="620" y="200" font-family="Courier New" font-size="11" fill="#8b5e3c">← UNI POLES</text>
      <text x="10" y="234" font-family="Courier New" font-size="11" fill="#8b3020">TENSION</text>
      <text x="10" y="246" font-family="Courier New" font-size="11" fill="#8b3020">BAND →</text>
      <text x="10" y="275" font-family="Courier New" font-size="11" fill="#8b5e3c">KHANA</text>
      <text x="10" y="287" font-family="Courier New" font-size="11" fill="#8b5e3c">WALL →</text>
      <text x="350" y="365" text-anchor="middle" font-family="Courier New" font-size="10" fill="#8b5e3c">20 ft diameter · ~314 sq ft interior · ~10 ft peak height</text>
    </svg>
  </div>
</div>

<!-- ── SECTION 02: FIVE COMPONENTS ── -->
<div class="section" id="components">
  <div class="section-tag">Section 02</div>
  <h2>The Five Structural Components</h2>
  <p class="lead">Every yurt — traditional Mongolian or modern American — is built from the same five elements. Understanding these before you build or buy is essential.</p>

  <!-- KHANA -->
  <h3>1 · Khana — The Lattice Wall</h3>
  <p>The khana is the expandable crisscross lattice that forms the circular wall. Individual wooden laths (strips) are drilled at regular intervals and connected at their crossing points with bolts or cord, creating a flexible diamond-pattern grid. When collapsed, each khana panel folds flat for transport. When expanded and connected in a circle, the panels form a rigid wall.</p>

  <div class="diagram">
    <div class="diagram-title">Khana — Lattice Wall Panel (expanded view)</div>
    <svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;display:block;margin:0 auto;">
      <!-- Background panel -->
      <rect x="20" y="20" width="460" height="220" rx="6" fill="#faf6f0" stroke="#d4c5a9" stroke-width="1.5"/>
      <!-- Diagonal laths going ↗ -->
      <g stroke="#8b5e3c" stroke-width="3.5" stroke-linecap="round">
        <line x1="20" y1="220" x2="120" y2="20"/> <line x1="65" y1="240" x2="185" y2="20"/>
        <line x1="120" y1="240" x2="250" y2="20"/> <line x1="180" y1="240" x2="320" y2="20"/>
        <line x1="245" y1="240" x2="390" y2="20"/> <line x1="315" y1="240" x2="460" y2="20"/>
        <line x1="390" y1="240" x2="480" y2="60"/> <line x1="460" y1="240" x2="480" y2="175"/>
      </g>
      <!-- Diagonal laths going ↘ -->
      <g stroke="#a07840" stroke-width="3.5" stroke-linecap="round">
        <line x1="20" y1="60" x2="180" y2="240"/> <line x1="20" y1="140" x2="260" y2="240"/>
        <line x1="55" y1="20" x2="330" y2="240"/> <line x1="145" y1="20" x2="400" y2="240"/>
        <line x1="240" y1="20" x2="470" y2="210"/> <line x1="335" y1="20" x2="475" y2="140"/>
        <line x1="430" y1="20" x2="475" y2="60"/>
      </g>
      <!-- Crossing points (bolts) -->
      <g fill="#c9a96e" stroke="#8b5e3c" stroke-width="1.5">
        <circle cx="73" cy="120" r="6"/><circle cx="120" cy="47" r="6"/>
        <circle cx="120" cy="192" r="6"/><circle cx="168" cy="118" r="6"/>
        <circle cx="215" cy="47" r="6"/><circle cx="215" cy="192" r="6"/>
        <circle cx="263" cy="118" r="6"/><circle cx="310" cy="47" r="6"/>
        <circle cx="310" cy="192" r="6"/><circle cx="358" cy="118" r="6"/>
        <circle cx="405" cy="47" r="6"/><circle cx="405" cy="192" r="6"/>
        <circle cx="45" cy="47" r="6"/><circle cx="45" cy="192" r="6"/>
      </g>
      <!-- Tension band at top -->
      <rect x="20" y="16" width="460" height="8" rx="4" fill="#8b3020" opacity="0.85"/>
      <!-- Fold arrows showing it collapses -->
      <text x="500" y="60" font-family="Courier New" font-size="11" fill="#8b5e3c">lath goes</text>
      <text x="500" y="74" font-family="Courier New" font-size="11" fill="#8b5e3c">↗ direction</text>
      <text x="500" y="110" font-family="Courier New" font-size="11" fill="#a07840">lath goes</text>
      <text x="500" y="124" font-family="Courier New" font-size="11" fill="#a07840">↘ direction</text>
      <circle cx="530" cy="160" r="7" fill="#c9a96e" stroke="#8b5e3c" stroke-width="1.5"/>
      <text x="545" y="164" font-family="Courier New" font-size="11" fill="#5c3820">bolt crossing</text>
      <rect x="523" y="196" width="14" height="6" rx="3" fill="#8b3020" opacity="0.85"/>
      <text x="545" y="202" font-family="Courier New" font-size="11" fill="#8b3020">tension band</text>
      <!-- Collapsed view indicator -->
      <rect x="20" y="255" width="460" height="16" rx="4" fill="#c9a96e" opacity="0.4" stroke="#a07840" stroke-width="1"/>
      <text x="250" y="267" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820">COLLAPSED (folds flat for transport)</text>
    </svg>
  </div>

  <div class="comp-card">
    <h4>Key specs — 20 ft diameter yurt</h4>
    <ul>
      <li>Lath dimensions: 1" × 1.5" × 60–72" long, straight-grained wood</li>
      <li>Number of laths: ~80–120 per panel, 4–6 panels total</li>
      <li>Crossing bolt spacing: holes drilled every 9–12 inches along each lath</li>
      <li>Hardware: 1/4" carriage bolts, nyloc nuts — snug but not fully tightened, so angle can flex</li>
      <li>Wall height: standard 54"; tall wall option 65"</li>
      <li>Best wood: Douglas fir, poplar, cedar (lightest), or willow/hazel for traditional builds</li>
    </ul>
  </div>

  <!-- TOONO -->
  <h3>2 · Toono — The Crown Ring</h3>
  <p>The toono is the circular compression ring at the apex of the roof. It is the single most structurally critical and most difficult component to fabricate. Every roof rafter slots into or rests on the toono. The toono also serves as the skylight opening — traditionally left open for smoke ventilation, now typically glazed with polycarbonate or acrylic.</p>

  <div class="diagram">
    <div class="diagram-title">Toono — Crown Ring (top view and cross section)</div>
    <svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;display:block;margin:0 auto;">
      <!-- Top view -->
      <text x="170" y="22" text-anchor="middle" font-family="Courier New" font-size="10" fill="#8b5e3c" letter-spacing="2">TOP VIEW</text>
      <!-- Outer ring -->
      <circle cx="170" cy="140" r="110" fill="none" stroke="#8b5e3c" stroke-width="10"/>
      <!-- Inner opening -->
      <circle cx="170" cy="140" r="72" fill="#a8d4e8" stroke="#5a9ab8" stroke-width="2"/>
      <circle cx="170" cy="140" r="72" fill="url(#skygrad)" opacity="0.8"/>
      <defs>
        <radialGradient id="skygrad" cx="50%" cy="40%">
          <stop offset="0%" stop-color="#e8f4f8"/>
          <stop offset="100%" stop-color="#7aadcc"/>
        </radialGradient>
      </defs>
      <text x="170" y="135" text-anchor="middle" font-family="Georgia" font-size="14" fill="#1e5570">skylight</text>
      <text x="170" y="152" text-anchor="middle" font-family="Courier New" font-size="10" fill="#2d7a9a">opening</text>
      <!-- Rafter holes around ring -->
      <g fill="#c9a96e" stroke="#5c3820" stroke-width="1.2">
        <circle cx="170" cy="30" r="5"/><circle cx="220" cy="38" r="5"/>
        <circle cx="262" cy="62" r="5"/><circle cx="275" cy="108" r="5"/>
        <circle cx="265" cy="175" r="5"/><circle cx="232" cy="220" r="5"/>
        <circle cx="183" cy="243" r="5"/><circle cx="130" cy="243" r="5"/>
        <circle cx="82" cy="220" r="5"/><circle cx="50" cy="175" r="5"/>
        <circle cx="38" cy="108" r="5"/> <circle cx="52" cy="62" r="5"/>
        <circle cx="95" cy="38" r="5"/>
      </g>
      <text x="170" y="265" text-anchor="middle" font-family="Courier New" font-size="9" fill="#8b5e3c">rafter holes evenly spaced around outer rim</text>

      <!-- Cross section -->
      <text x="490" y="22" text-anchor="middle" font-family="Courier New" font-size="10" fill="#8b5e3c" letter-spacing="2">CROSS SECTION</text>
      <!-- Ring body -->
      <rect x="360" y="80" width="260" height="55" rx="6" fill="#8b5e3c"/>
      <rect x="380" y="88" width="220" height="38" rx="4" fill="#a07840"/>
      <!-- Center opening -->
      <rect x="440" y="75" width="100" height="68" rx="3" fill="#a8d4e8" opacity="0.8"/>
      <text x="490" y="116" text-anchor="middle" font-family="Courier New" font-size="9" fill="#1e5570">open /</text>
      <text x="490" y="127" text-anchor="middle" font-family="Courier New" font-size="9" fill="#1e5570">glazed</text>
      <!-- Rafter hole indicators -->
      <circle cx="376" cy="107" r="6" fill="#c9a96e" stroke="#5c3820" stroke-width="1.5"/>
      <circle cx="605" cy="107" r="6" fill="#c9a96e" stroke="#5c3820" stroke-width="1.5"/>
      <!-- Rafter lines -->
      <line x1="376" y1="113" x2="320" y2="180" stroke="#8b5e3c" stroke-width="3" stroke-dasharray="5,3"/>
      <line x1="605" y1="113" x2="660" y2="180" stroke="#8b5e3c" stroke-width="3" stroke-dasharray="5,3"/>
      <text x="295" y="195" font-family="Courier New" font-size="10" fill="#8b5e3c">uni pole</text>
      <text x="628" y="195" font-family="Courier New" font-size="10" fill="#8b5e3c">uni pole</text>
      <!-- Labels -->
      <text x="490" y="60" text-anchor="middle" font-family="Courier New" font-size="10" fill="#8b5e3c">laminated wood ring</text>
      <text x="490" y="170" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820">36–48" diameter for 20' yurt</text>
    </svg>
  </div>

  <h4>Construction Methods</h4>
  <table>
    <thead><tr><th>Method</th><th>Difficulty</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td>Steam bending (ash/oak)</td><td>Hard</td><td>Traditional, elegant — requires steam box equipment</td></tr>
      <tr><td>Laminating thin strips</td><td>Medium</td><td>Most reliable DIY method — glue 1/8"–1/4" strips in a circular form</td></tr>
      <tr><td>Plywood sandwich</td><td>Easy</td><td>Simplest — cut overlapping segments from 3/4" plywood, laminate two layers</td></tr>
      <tr><td>Bicycle wheel</td><td>Easy</td><td>Salvaged 26"–29" wheel drilled with rafter holes — works for yurts under 16'</td></tr>
      <tr><td><strong>Purchase a toono</strong></td><td>N/A</td><td><strong>Recommended for first build</strong> — strongest, most accurate, best use of money</td></tr>
    </tbody>
  </table>

  <!-- UNI POLES -->
  <h3>3 · Uni — The Roof Rafters</h3>
  <p>Uni poles lean from the top of the khana wall up to the toono at roughly 25–35° from horizontal. They transfer the weight of the roof covering downward and outward, creating the compressive force that the tension band resists. Each uni pole has a notched or looped lower end that hooks over the khana lattice, and a tapered upper end that slots into the toono.</p>

  <div class="diagram">
    <div class="diagram-title">Uni Poles — Side Profile and End Details</div>
    <svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;display:block;margin:0 auto;">
      <!-- Full yurt profile side view -->
      <!-- Toono -->
      <ellipse cx="340" cy="50" rx="50" ry="20" fill="#7aadcc" stroke="#5a9ab8" stroke-width="2"/>
      <text x="340" y="54" text-anchor="middle" font-family="Courier New" font-size="9" fill="#1e5570">TOONO</text>
      <!-- Uni poles -->
      <g stroke="#8b5e3c" stroke-width="3" stroke-linecap="round">
        <line x1="340" y1="68" x2="100" y2="190"/>
        <line x1="340" y1="68" x2="175" y2="178"/>
        <line x1="340" y1="68" x2="255" y2="172"/>
        <line x1="340" y1="68" x2="340" y2="170"/>
        <line x1="340" y1="68" x2="425" y2="172"/>
        <line x1="340" y1="68" x2="505" y2="178"/>
        <line x1="340" y1="68" x2="580" y2="190"/>
      </g>
      <!-- Khana wall -->
      <rect x="80" y="188" width="520" height="50" rx="4" fill="#e8dfc8" stroke="#c9a96e" stroke-width="2"/>
      <!-- Lattice on wall face -->
      <g stroke="#c9a96e" stroke-width="1" opacity="0.5">
        <line x1="110" y1="188" x2="100" y2="238"/><line x1="150" y1="188" x2="140" y2="238"/>
        <line x1="190" y1="188" x2="180" y2="238"/><line x1="230" y1="188" x2="220" y2="238"/>
        <line x1="270" y1="188" x2="260" y2="238"/><line x1="310" y1="188" x2="300" y2="238"/>
        <line x1="350" y1="188" x2="340" y2="238"/><line x1="390" y1="188" x2="380" y2="238"/>
        <line x1="430" y1="188" x2="420" y2="238"/><line x1="470" y1="188" x2="460" y2="238"/>
        <line x1="510" y1="188" x2="500" y2="238"/><line x1="550" y1="188" x2="540" y2="238"/>
        <line x1="80" y1="213" x2="600" y2="213"/>
      </g>
      <!-- Tension band -->
      <rect x="80" y="184" width="520" height="6" rx="3" fill="#8b3020"/>
      <!-- Angle indicator -->
      <path d="M 340 188 L 340 140 A 48 48 0 0 0 300 167" fill="none" stroke="#b84a28" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="295" y="155" font-family="Courier New" font-size="10" fill="#8b3020">25–35°</text>
      <!-- Labels -->
      <text x="65" y="135" font-family="Courier New" font-size="10" fill="#8b5e3c">UNI</text>
      <text x="55" y="148" font-family="Courier New" font-size="10" fill="#8b5e3c">POLES</text>
      <text x="38" y="215" font-family="Courier New" font-size="10" fill="#8b5e3c">KHANA</text>
      <text x="602" y="192" font-family="Courier New" font-size="10" fill="#8b3020">← tension</text>
      <text x="602" y="205" font-family="Courier New" font-size="10" fill="#8b3020">   band</text>
      <!-- End detail: khana end hook -->
      <text x="120" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820">lower end: notched hook over khana top</text>
      <text x="540" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820">upper end: tapered, slots into toono hole</text>
    </svg>
  </div>

  <div class="comp-card">
    <h4>Key specs — 20 ft yurt</h4>
    <ul>
      <li>Count: circumference ÷ 15" ≈ 50–64 poles</li>
      <li>Dimensions: 1.25"–1.5" dia. × 7–9 ft long</li>
      <li>Wood: straight-grained fir or pine, clear of knots</li>
      <li>Lower end: notched to hook over khana top rail</li>
      <li>Upper end: tapered to fit toono hole at roof pitch angle</li>
      <li>Sand the outer curved edge at the khana end smooth — protects canvas</li>
    </ul>
  </div>

  <!-- DOOR FRAME -->
  <h3>4 · Khaalga — The Door Frame</h3>
  <p>The door frame is the only rigid, non-flexible structural element in the yurt. It interrupts the circular khana, and the lattice panels attach to each side of it. The door frame must be exactly the same height as the expanded khana, and it carries the roof load from the two special uni poles that rest on its top corners.</p>
  <ul style="padding-left:20px;font-size:15px;margin-bottom:14px">
    <li>Constructed from 2×4 or 2×6 lumber for a modern yurt</li>
    <li>Traditional: ornately carved hardwood, traditionally red, with a low threshold</li>
    <li>Width: 28"–36" typical; standard pre-hung door widths work</li>
    <li>The two uni poles resting on the door top have a special 90° notch rather than the standard hook</li>
  </ul>

  <!-- COVERING SYSTEM -->
  <h3>5 · The Covering System</h3>
  <p>Modern yurts use a multi-layer covering system. Each layer serves a distinct function, applied from inside to outside over the wooden frame.</p>

  <div class="diagram">
    <div class="diagram-title">Covering Layers — Wall Cross Section (inside → outside)</div>
    <svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;display:block;margin:0 auto;">
      <!-- Layer blocks -->
      <!-- Interior label -->
      <text x="30" y="30" font-family="Courier New" font-size="11" fill="#5c3820">INTERIOR</text>
      <line x1="80" y1="25" x2="650" y2="25" stroke="#5c3820" stroke-width="1" stroke-dasharray="4,3"/>
      <!-- Inner liner -->
      <rect x="80" y="35" width="570" height="30" rx="3" fill="#f0e8d8" stroke="#d4c5a9" stroke-width="1.5"/>
      <text x="365" y="55" text-anchor="middle" font-family="Georgia" font-size="13" fill="#5c3820">Inner Liner / Decorative Fabric</text>
      <text x="660" y="55" font-family="Courier New" font-size="9" fill="#8b5e3c">optional</text>
      <!-- Insulation -->
      <rect x="80" y="70" width="570" height="38" rx="3" fill="#d4c5a9" stroke="#c9a96e" stroke-width="1.5"/>
      <text x="365" y="94" text-anchor="middle" font-family="Georgia" font-size="13" fill="#5c3820">Insulation Layer</text>
      <text x="660" y="88" font-family="Courier New" font-size="9" fill="#8b5e3c">wool felt</text>
      <text x="660" y="100" font-family="Courier New" font-size="9" fill="#8b5e3c">or foam</text>
      <!-- Outer canvas -->
      <rect x="80" y="113" width="570" height="42" rx="3" fill="#c9a96e" stroke="#a07840" stroke-width="1.5"/>
      <text x="365" y="139" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Outer Canvas / Membrane</text>
      <text x="660" y="130" font-family="Courier New" font-size="9" fill="#8b5e3c">12–16 oz</text>
      <text x="660" y="142" font-family="Courier New" font-size="9" fill="#8b5e3c">weatherproof</text>
      <!-- Exterior label -->
      <line x1="80" y1="162" x2="650" y2="162" stroke="#5c3820" stroke-width="1" stroke-dasharray="4,3"/>
      <text x="30" y="178" font-family="Courier New" font-size="11" fill="#5c3820">EXTERIOR</text>
      <!-- Weather icons -->
      <text x="365" y="185" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5c3820">rain · wind · UV · snow</text>
    </svg>
  </div>

  <h4>Insulation Options</h4>
  <table>
    <thead><tr><th>Type</th><th>R-Value</th><th>Best For</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td>Wool felt (traditional)</td><td>R-3 to R-5/in</td><td>All climates</td><td>Breathable, natural, expensive</td></tr>
      <tr><td>Reflective foam (Prodex, Reflectix)</td><td>R-8 to R-16</td><td>Mild to moderate</td><td>Lightweight, easy to install</td></tr>
      <tr><td>Recycled denim batting</td><td>R-3.5/in</td><td>Cold climates</td><td>Eco-friendly, good sound absorption</td></tr>
      <tr><td>Closed-cell spray foam</td><td>R-6.5/in</td><td>Permanent cold-climate</td><td>Requires professional application</td></tr>
    </tbody>
  </table>
</div>

<!-- ── SECTION 03: STRUCTURAL LOGIC ── -->
<div class="section" id="structural">
  <div class="section-tag">Section 03</div>
  <h2>How a Yurt Stands Up — The Structural Logic</h2>
  <p class="lead">The tension band is to the yurt what hoops are to a barrel. Understanding the force path makes building much easier.</p>

  <div class="diagram">
    <div class="diagram-title">Force Diagram — How Compression and Tension Work Together</div>
    <svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;display:block;margin:0 auto;">
      <defs>
        <marker id="arrD" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#8b3020"/></marker>
        <marker id="arrU" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#2d6b35"/></marker>
        <marker id="arrL" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#4a8fa8"/></marker>
        <marker id="arrR" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#4a8fa8"/></marker>
      </defs>

      <!-- Roof load arrow -->
      <line x1="340" y1="10" x2="340" y2="48" stroke="#8b3020" stroke-width="3" marker-end="url(#arrD)"/>
      <text x="350" y="30" font-family="Courier New" font-size="10" fill="#8b3020">roof load</text>
      <text x="350" y="43" font-family="Courier New" font-size="10" fill="#8b3020">(snow, wind, canvas)</text>

      <!-- Toono -->
      <ellipse cx="340" cy="65" rx="60" ry="22" fill="#7aadcc" stroke="#5a9ab8" stroke-width="2.5"/>
      <text x="340" y="69" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1e5570">TOONO</text>

      <!-- Uni poles with force arrows -->
      <line x1="282" y1="85" x2="140" y2="190" stroke="#8b5e3c" stroke-width="3.5"/>
      <line x1="398" y1="85" x2="540" y2="190" stroke="#8b5e3c" stroke-width="3.5"/>
      <!-- Compression arrows along uni poles -->
      <line x1="240" y1="118" x2="195" y2="152" stroke="#8b3020" stroke-width="2" marker-end="url(#arrD)"/>
      <line x1="440" y1="118" x2="485" y2="152" stroke="#8b3020" stroke-width="2" marker-end="url(#arrD)"/>
      <text x="168" y="140" font-family="Courier New" font-size="9" fill="#8b3020">compression</text>
      <text x="488" y="140" font-family="Courier New" font-size="9" fill="#8b3020">compression</text>

      <!-- Khana walls -->
      <rect x="80" y="190" width="520" height="70" rx="6" fill="#e8dfc8" stroke="#c9a96e" stroke-width="2"/>
      <!-- Lattice pattern in khana -->
      <g stroke="#c9a96e" stroke-width="1" opacity="0.4">
        <line x1="110" y1="190" x2="100" y2="260"/><line x1="150" y1="190" x2="140" y2="260"/>
        <line x1="195" y1="190" x2="185" y2="260"/><line x1="240" y1="190" x2="230" y2="260"/>
        <line x1="285" y1="190" x2="275" y2="260"/><line x1="330" y1="190" x2="320" y2="260"/>
        <line x1="375" y1="190" x2="365" y2="260"/><line x1="420" y1="190" x2="410" y2="260"/>
        <line x1="465" y1="190" x2="455" y2="260"/><line x1="510" y1="190" x2="500" y2="260"/>
        <line x1="555" y1="190" x2="545" y2="260"/>
        <line x1="80" y1="225" x2="600" y2="225"/>
      </g>
      <text x="340" y="232" text-anchor="middle" font-family="Courier New" font-size="12" fill="#5c3820">KHANA WALL</text>

      <!-- Tension band -->
      <rect x="78" y="186" width="524" height="8" rx="4" fill="#8b3020"/>
      <!-- Tension arrows pointing inward -->
      <line x1="78" y1="190" x2="30" y2="190" stroke="#4a8fa8" stroke-width="2.5" marker-end="url(#arrL)"/>
      <line x1="602" y1="190" x2="650" y2="190" stroke="#4a8fa8" stroke-width="2.5"/>
      <line x1="650" y1="190" x2="650" y2="190" stroke="#4a8fa8" stroke-width="2.5"/>
      <!-- Reverse arrows showing tension pulling inward -->
      <line x1="30" y1="190" x2="78" y2="190" stroke="#4a8fa8" stroke-width="2.5" marker-end="url(#arrR)"/>
      <line x1="650" y1="190" x2="602" y2="190" stroke="#4a8fa8" stroke-width="2.5" marker-end="url(#arrL)"/>

      <text x="20" y="208" font-family="Courier New" font-size="9" fill="#4a8fa8">TENSION</text>
      <text x="20" y="220" font-family="Courier New" font-size="9" fill="#4a8fa8">BAND</text>
      <text x="622" y="208" font-family="Courier New" font-size="9" fill="#4a8fa8">TENSION</text>
      <text x="622" y="220" font-family="Courier New" font-size="9" fill="#4a8fa8">BAND</text>

      <!-- Outward push arrows from uni poles -->
      <line x1="140" y1="190" x2="80" y2="190" stroke="#8b3020" stroke-width="2" marker-end="url(#arrD)"/>
      <line x1="540" y1="190" x2="600" y2="190" stroke="#8b3020" stroke-width="2" marker-end="url(#arrD)"/>

      <!-- Platform / floor -->
      <rect x="70" y="260" width="540" height="18" rx="4" fill="#a07840" opacity="0.7"/>
      <text x="340" y="274" text-anchor="middle" font-family="Courier New" font-size="10" fill="white">FLOOR / DECK PLATFORM</text>
      <!-- Reaction arrow up -->
      <line x1="340" y1="278" x2="340" y2="305" stroke="#2d6b35" stroke-width="2.5" marker-end="url(#arrU)"/>
      <text x="350" y="300" font-family="Courier New" font-size="10" fill="#2d6b35">reaction load</text>

      <!-- Key -->
      <rect x="80" y="315" width="520" height="18" rx="3" fill="rgba(92,56,32,0.05)" stroke="none"/>
      <text x="340" y="327" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820">
        Uni poles push OUT · Tension band pulls IN · Balance = stable structure requiring no nails or rigid joints
      </text>
    </svg>
  </div>

  <div class="callout">
    <strong>The Key Insight</strong>
    Without the tension band, the roof load would push the khana walls outward and the structure would collapse. With it, compression (from the uni poles) and tension (from the band) are in balance — the whole system is self-supporting with no fasteners between the main structural elements.
  </div>
</div>

<!-- ── SECTION 04: PLATFORM ── -->
<div class="section" id="platform">
  <div class="section-tag">Section 04</div>
  <h2>Platform &amp; Foundation</h2>
  <p class="lead">A yurt does not require a permanent foundation — another key advantage for a temporary structure. The platform can be built and removed without leaving a permanent mark.</p>

  <h3>Decked Platform (Most Common)</h3>
  <p>A round or octagonal deck built from standard pressure-treated lumber. The khana attaches to the outer edge of the deck with simple metal strap anchors.</p>
  <p><strong>For a 20-foot yurt:</strong> Platform diameter 20 ft · Framing: 2×8 or 2×10 joists 16" OC · Decking: 5/4×6 deck boards or 3/4" exterior plywood · Support: concrete deck piers or adjustable post bases · Estimated materials: $800–$1,500</p>

  <h3>Gravel Pad (Simplest)</h3>
  <p>A 4–6 inch layer of compacted gravel over landscape fabric. The yurt sits directly on the gravel with a separate interior floor (rigid foam panels topped with plywood). No permits typically required. Easy to remove completely.</p>

  <h3>Elevated Timber Frame</h3>
  <p>For sloped sites, a timber frame on adjustable post bases raises the platform level. Adds cost and complexity but handles uneven terrain well with no concrete.</p>
</div>

<!-- ── SECTION 05: BUILD PROCESS ── -->
<div class="section" id="build">
  <div class="section-tag">Section 05</div>
  <h2>Step-by-Step Build Process</h2>

  <h3>Phase 1 — Design and Planning</h3>
  <p>Establish your diameter first — it drives every other dimension.</p>
  <table>
    <thead><tr><th>Diameter</th><th>Sq Ft</th><th>Typical Use</th><th>Uni Poles</th><th>Khana Panels</th></tr></thead>
    <tbody>
      <tr><td>12 ft</td><td>113</td><td>Studio, meditation, guest</td><td>30–36</td><td>2</td></tr>
      <tr><td>16 ft</td><td>201</td><td>Small home, 1–2 people</td><td>40–48</td><td>3–4</td></tr>
      <tr><td>20 ft</td><td>314</td><td>Comfortable home, 2 people</td><td>50–64</td><td>4–6</td></tr>
      <tr><td>24 ft</td><td>452</td><td>Spacious home, family</td><td>64–80</td><td>6–8</td></tr>
      <tr><td>30 ft</td><td>707</td><td>Large home, commercial</td><td>80–100</td><td>8–10</td></tr>
    </tbody>
  </table>
  <p><strong>Calculating uni pole count:</strong> (Diameter × π × 12) ÷ 15 = approximate count. A 20' yurt: (20 × 3.14 × 12) ÷ 15 ≈ 50 poles. Round up to nearest even number.</p>

  <div class="phases">

    <div class="phase">
      <div class="phase-num">1</div>
      <div class="phase-body">
        <h4>Design &amp; Planning</h4>
        <p>Choose diameter. Calculate all dimensions using the SimplyDifferently yurt calculator (simplydifferently.org/Yurt_Notes). Order or source all materials before breaking ground.</p>
      </div>
    </div>

    <div class="phase">
      <div class="phase-num">2</div>
      <div class="phase-body">
        <h4>Build the Platform</h4>
        <p>Build the deck first. Must be level to within 1/2" across full diameter. Install platform anchor straps at the perimeter before decking goes down — they bolt through the rim joist and receive the khana bolts.</p>
      </div>
    </div>

    <div class="phase">
      <div class="phase-num">3</div>
      <div class="phase-body">
        <h4>Fabricate the Khana Panels</h4>
        <p>Most repetitive but straightforward phase. Cut all laths to uniform length using a template. Stack and drill crossing holes. Bolt together in the diamond lattice pattern at uniform tightness — snug but not fully tightened.</p>
        <ul>
          <li>Lath boards: ~120–160 pieces (1×1.5"×60") for a 20' yurt</li>
          <li>Carriage bolts: ~400–600 pieces, 1/4" × 1.25"</li>
          <li>Nyloc nuts without washers — washers rattle</li>
        </ul>
      </div>
    </div>

    <div class="phase">
      <div class="phase-num">4</div>
      <div class="phase-body">
        <h4>Build the Toono</h4>
        <p>Most difficult single component. <strong>Strongly recommended: purchase one</strong> for a first build. If fabricating via plywood lamination: mark circle with trammel bar, cut 6–8 arc segments of 3/4" plywood, laminate two layers with seams staggered, clamp in circular form overnight, drill rafter holes at roof pitch angle, sand and seal all surfaces.</p>
      </div>
    </div>

    <div class="phase">
      <div class="phase-num">5</div>
      <div class="phase-body">
        <h4>Mill the Uni Poles</h4>
        <p>Cut all poles to identical length. Taper the toono end to fit the hole diameter. Notch the khana end to a hook profile. Sand the outer curved edge at the khana end smooth — this contacts the canvas.</p>
      </div>
    </div>

    <div class="phase">
      <div class="phase-num">6</div>
      <div class="phase-body">
        <h4>Build the Door Frame</h4>
        <p>Cut and assemble from 2×4 or 2×6 lumber. Must be precisely the same height as the khana when expanded. Install all door hardware before erecting the yurt — much easier on the ground.</p>
      </div>
    </div>

    <div class="phase">
      <div class="phase-num">7</div>
      <div class="phase-body">
        <h4>Sew the Covers</h4>
        <p><strong>Roof cover:</strong> Measure slant height (khana top to toono center). Cut pie-shaped wedges. Sew into a full cone, leaving the toono opening. Flat-fell all seams. Add 6–8" overlap flap where roof meets wall.<br>
        <strong>Wall cover:</strong> Measure circumference and wall height. Cut rectangular panels. Add grommets or sewn loops along top edge every 17–18". Add tie cords at bottom.<br>
        Use a heavy-duty sewing machine with #18–21 needle. A walking-foot machine is strongly preferred for canvas.</p>
      </div>
    </div>

    <div class="phase">
      <div class="phase-num">8</div>
      <div class="phase-body">
        <h4>Assembly Sequence</h4>
        <ul>
          <li>Expand khana panels and connect in a circle around the platform perimeter</li>
          <li>Attach khana to platform anchors</li>
          <li>Install door frame, connecting khana ends to each side</li>
          <li>Wrap tension band around the top of the khana; tighten until circumference is correct</li>
          <li>Raise the toono — requires a helper or temporary center support post</li>
          <li>Insert uni poles one by one: lower end hooks over khana, upper end slots into toono</li>
          <li>Add shoulder band at khana/uni junction — prevents canvas poke-through</li>
          <li>Apply insulation layer</li>
          <li>Apply outer canvas wall cover, attach at top with loops over khana, tie at bottom</li>
          <li>Apply roof canvas cover, working from toono outward</li>
          <li>Secure roof with tension straps running over the apex and down to ground anchors</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="diagram">
    <div class="diagram-title">Assembly Sequence — Four Key Stages (top view)</div>
    <svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;display:block;margin:0 auto;">
      <!-- Stage 1: Khana expanded -->
      <text x="90" y="18" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820" letter-spacing="1">STAGE 1</text>
      <text x="90" y="30" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820">Khana expanded</text>
      <circle cx="90" cy="120" r="68" fill="none" stroke="#e8dfc8" stroke-width="14"/>
      <!-- Lattice dots -->
      <g fill="#c9a96e">
        <circle cx="90" cy="52" r="3"/><circle cx="115" cy="54" r="3"/><circle cx="140" cy="62" r="3"/>
        <circle cx="155" cy="78" r="3"/><circle cx="158" cy="100" r="3"/><circle cx="152" cy="124" r="3"/>
        <circle cx="138" cy="145" r="3"/><circle cx="116" cy="157" r="3"/><circle cx="90" cy="160" r="3"/>
        <circle cx="64" cy="157" r="3"/><circle cx="42" cy="145" r="3"/><circle cx="27" cy="124" r="3"/>
        <circle cx="22" cy="100" r="3"/><circle cx="25" cy="78" r="3"/><circle cx="40" cy="62" r="3"/>
        <circle cx="65" cy="54" r="3"/>
      </g>
      <text x="90" y="215" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8b5e3c">panels connected</text>
      <text x="90" y="226" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8b5e3c">in a circle</text>

      <!-- Stage 2: Door frame installed -->
      <text x="250" y="18" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820" letter-spacing="1">STAGE 2</text>
      <text x="250" y="30" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820">Door frame added</text>
      <path d="M 185 120 A 68 68 0 1 1 315 120" fill="none" stroke="#e8dfc8" stroke-width="14"/>
      <rect x="195" y="96" width="30" height="48" rx="2" fill="#5c3820"/>
      <rect x="275" y="96" width="30" height="48" rx="2" fill="#5c3820"/>
      <rect x="195" y="96" width="110" height="8" rx="2" fill="#8b5e3c"/>
      <text x="250" y="127" text-anchor="middle" font-family="Courier New" font-size="8" fill="#f7f2ea">DOOR</text>
      <g fill="#c9a96e">
        <circle cx="250" cy="52" r="3"/><circle cx="275" cy="54" r="3"/><circle cx="300" cy="62" r="3"/>
        <circle cx="315" cy="78" r="3"/><circle cx="318" cy="100" r="3"/>
        <circle cx="182" cy="100" r="3"/><circle cx="185" cy="78" r="3"/>
        <circle cx="200" cy="62" r="3"/><circle cx="225" cy="54" r="3"/>
      </g>
      <text x="250" y="215" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8b5e3c">tension band tightened</text>
      <text x="250" y="226" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8b5e3c">to set circumference</text>

      <!-- Stage 3: Toono raised, uni poles in -->
      <text x="430" y="18" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820" letter-spacing="1">STAGE 3</text>
      <text x="430" y="30" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820">Toono raised + uni poles</text>
      <circle cx="430" cy="120" r="68" fill="none" stroke="#d4c5a9" stroke-width="8"/>
      <!-- Toono center -->
      <circle cx="430" cy="120" r="22" fill="#7aadcc" stroke="#5a9ab8" stroke-width="2"/>
      <text x="430" y="124" text-anchor="middle" font-family="Courier New" font-size="8" fill="#1e5570">toono</text>
      <!-- Uni poles as lines from center to wall -->
      <g stroke="#8b5e3c" stroke-width="1.5">
        <line x1="430" y1="98" x2="430" y2="52"/><line x1="448" y1="103" x2="468" y2="60"/>
        <line x1="462" y1="116" x2="498" y2="86"/><line x1="462" y1="134" x2="498" y2="154"/>
        <line x1="448" y1="148" x2="468" y2="183"/><line x1="430" y1="152" x2="430" y2="188"/>
        <line x1="412" y1="148" x2="392" y2="183"/><line x1="398" y1="134" x2="362" y2="154"/>
        <line x1="398" y1="116" x2="362" y2="86"/><line x1="412" y1="103" x2="392" y2="60"/>
      </g>
      <text x="430" y="215" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8b5e3c">poles radiate from toono</text>
      <text x="430" y="226" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8b5e3c">to khana top</text>

      <!-- Stage 4: Covers applied -->
      <text x="600" y="18" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820" letter-spacing="1">STAGE 4</text>
      <text x="600" y="30" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3820">Covers applied</text>
      <circle cx="600" cy="120" r="68" fill="#e8dfc8" stroke="#c9a96e" stroke-width="2"/>
      <circle cx="600" cy="120" r="45" fill="#d4c5a9" stroke="#c9a96e" stroke-width="1.5"/>
      <circle cx="600" cy="120" r="22" fill="#7aadcc" stroke="#5a9ab8" stroke-width="1.5"/>
      <text x="600" y="124" text-anchor="middle" font-family="Courier New" font-size="8" fill="#1e5570">skylight</text>
      <!-- Door opening -->
      <rect x="570" y="178" width="60" height="12" rx="2" fill="#5c3820"/>
      <text x="600" y="215" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8b5e3c">wall canvas + roof canvas</text>
      <text x="600" y="226" text-anchor="middle" font-family="Courier New" font-size="8" fill="#8b5e3c">secured with straps</text>

      <!-- Stage arrows -->
      <text x="172" y="123" font-family="Courier New" font-size="14" fill="#c9a96e">→</text>
      <text x="352" y="123" font-family="Courier New" font-size="14" fill="#c9a96e">→</text>
      <text x="532" y="123" font-family="Courier New" font-size="14" fill="#c9a96e">→</text>
    </svg>
  </div>
</div>

<!-- ── SECTION 06: MATERIALS ── -->
<div class="section" id="materials">
  <div class="section-tag">Section 06</div>
  <h2>Materials &amp; Sourcing</h2>

  <h3>Structural Wood</h3>
  <table>
    <thead><tr><th>Material</th><th>Specification</th><th>Source</th><th>Approx. Cost</th></tr></thead>
    <tbody>
      <tr><td>Khana laths</td><td>1×1.5"×60–72", straight-grain fir or poplar, kiln-dried</td><td>Local lumber yard, 84 Lumber, Menards</td><td>$0.30–0.60/linear ft</td></tr>
      <tr><td>Uni poles</td><td>1.25–1.5" dia. dowel or ripped clear fir, 7–9 ft</td><td>McMaster-Carr (mcmaster.com), local sawmill</td><td>$3–8 each</td></tr>
      <tr><td>Toono wood</td><td>3/4" Baltic birch plywood (laminated) or ash/oak</td><td>Woodcraft (woodcraft.com), local hardwood dealers</td><td>$40–120 for material</td></tr>
      <tr><td>Door frame lumber</td><td>2×6 clear fir or cedar</td><td>Home Depot, Lowe's, local lumber yard</td><td>$50–100</td></tr>
      <tr><td>Platform lumber</td><td>Pressure-treated 2×8, 2×10, 5/4 decking</td><td>Home Depot, Lowe's, local lumber yard</td><td>$800–1,500 for 20' deck</td></tr>
    </tbody>
  </table>

  <h3>Canvas and Fabric</h3>
  <table>
    <thead><tr><th>Material</th><th>Specification</th><th>Source</th><th>Approx. Cost</th></tr></thead>
    <tbody>
      <tr><td>Outer canvas</td><td>12–16 oz cotton duck or vinyl-coated polyester</td><td>Rockywoods Fabrics (rockywoods.com), Sailrite (sailrite.com), Canvas ETC (canvasetc.com)</td><td>$3–8/sq yd</td></tr>
      <tr><td>Marine acrylic (Sunbrella)</td><td>Solution-dyed acrylic, UV stable</td><td>Sailrite (sailrite.com)</td><td>$15–25/sq yd</td></tr>
      <tr><td>Reflective foam insulation</td><td>Prodex, Reflectix, or similar</td><td>Home Depot, Amazon</td><td>$0.50–1.50/sq ft</td></tr>
      <tr><td>Wool felt insulation</td><td>Traditional, R-3 to R-5/inch</td><td>Rocky Mountain Wool (rockymountainwool.com)</td><td>$5–12/sq ft</td></tr>
      <tr><td>Inner liner fabric</td><td>Lightweight cotton or poly, decorative</td><td>Fabric.com, Mood Fabrics (moodfabrics.com)</td><td>$2–6/sq yd</td></tr>
    </tbody>
  </table>

  <h3>Hardware</h3>
  <table>
    <thead><tr><th>Item</th><th>Specification</th><th>Source</th><th>Approx. Cost</th></tr></thead>
    <tbody>
      <tr><td>Khana carriage bolts</td><td>1/4" × 1.25", qty 400–600 for 20' yurt</td><td>Bolt Depot (boltdepot.com), McMaster-Carr</td><td>$0.08–0.15 each</td></tr>
      <tr><td>Nyloc nuts</td><td>1/4", matching quantity</td><td>Bolt Depot, McMaster-Carr</td><td>$0.05–0.10 each</td></tr>
      <tr><td>Tension band</td><td>1/2"–3/4" nylon webbing or steel cable with tensioner</td><td>REI, hardware store, sailing supply</td><td>$20–60</td></tr>
      <tr><td>Tension straps</td><td>1" ratchet straps, 4–6 for roof anchoring</td><td>Amazon, hardware store</td><td>$20–40</td></tr>
      <tr><td>Grommets</td><td>Brass, #4 or #6, qty 100+ for covers</td><td>Sailrite (sailrite.com), Amazon</td><td>$0.20–0.50 each</td></tr>
      <tr><td>Platform anchors</td><td>1/8" bent steel strap or L-bracket, one per khana bolt</td><td>Hardware store, or fabricate</td><td>$1–3 each</td></tr>
    </tbody>
  </table>

  <h3>Purchased Components — Save Time, Worth the Cost</h3>
  <table>
    <thead><tr><th>Component</th><th>Why Buy vs. Build</th><th>Source</th><th>Approx. Cost</th></tr></thead>
    <tbody>
      <tr><td>Toono / Crown Ring</td><td>Most difficult to fabricate correctly; commercial versions are stronger and more accurate</td><td>Camping Yurts (campingyurts.com), Pacific Yurts parts</td><td>$200–500</td></tr>
      <tr><td>Door (pre-made)</td><td>Custom yurt doors are labor-intensive; commercial doors are weathertight and finished</td><td>Colorado Yurt Co., Pacific Yurts parts, Rainier</td><td>$200–600</td></tr>
      <tr><td>Complete cover set</td><td>Sewing canvas accurately is demanding; commercial covers are exact-fit to your frame</td><td>Rockywoods Fabrics (custom), yurt manufacturers</td><td>$800–2,500</td></tr>
    </tbody>
  </table>
</div>

<!-- ── SECTION 07: DIY COST ── -->
<div class="section" id="diy-cost">
  <div class="section-tag">Section 07</div>
  <h2>Estimated DIY Cost by Diameter</h2>

  <table>
    <thead><tr><th>Diameter</th><th>Platform</th><th>Frame</th><th>Cover &amp; Insulation</th><th>Hardware</th><th>Total</th></tr></thead>
    <tbody>
      <tr><td>16 ft (201 sq ft)</td><td>$600–900</td><td>$400–700</td><td>$500–900</td><td>$150–250</td><td><strong>$1,650–2,750</strong></td></tr>
      <tr><td>20 ft (314 sq ft)</td><td>$800–1,200</td><td>$600–1,000</td><td>$700–1,200</td><td>$200–300</td><td><strong>$2,300–3,700</strong></td></tr>
      <tr><td>24 ft (452 sq ft)</td><td>$1,200–1,800</td><td>$900–1,400</td><td>$1,000–1,800</td><td>$300–400</td><td><strong>$3,400–5,400</strong></td></tr>
    </tbody>
  </table>

  <div class="callout">
    <strong>DIY vs. Commercial</strong>
    Commercial yurt kits for the same sizes run $6,000–$20,000+. DIY saves 60–80% of kit cost, at the expense of significant time and skill. The sweet spot for most first-time builders: purchase the toono, door, and cover set commercially; build the khana and uni yourself.
  </div>
</div>

<!-- ── SECTION 08: MANUFACTURERS ── -->
<div class="section" id="manufacturers">
  <div class="section-tag">Section 08</div>
  <h2>Major Yurt Manufacturers</h2>
  <p class="lead">The established commercial sources for complete yurt kits, components, or authentic traditional yurts.</p>

  <div class="mfr-grid">

    <div class="mfr-card">
      <h4>Pacific Yurts</h4>
      <div class="mfr-url">yurts.com</div>
      <div class="mfr-meta">Cottage Grove, Oregon · since 1978 · Sizes: 12'–30'</div>
      <p>The original designer and manufacturer of the modern American yurt. Douglas fir frames, vinyl-coated polyester fabric. Found in state parks and resorts across North America. 3D Yurt Builder tool online. Wind and snow load upgrades available.</p>
      <div><span class="mfr-tag">from $5,475</span><span class="mfr-tag">USA-made</span><span class="mfr-tag">proven benchmark</span></div>
    </div>

    <div class="mfr-card">
      <h4>Colorado Yurt Company</h4>
      <div class="mfr-url">coloradoyurt.com</div>
      <div class="mfr-meta">Montrose, Colorado · since 1976 · Sizes: 16'–30'</div>
      <p>Also makes tipis and tents. Strong on customization — extensive options for windows, insulation, doors, and accessories. Made in the USA with decades of engineering experience.</p>
      <div><span class="mfr-tag">from $6,395</span><span class="mfr-tag">USA-made</span><span class="mfr-tag">most customizable</span></div>
    </div>

    <div class="mfr-card">
      <h4>Rainier Outdoor</h4>
      <div class="mfr-url">rainieroutdoor.com</div>
      <div class="mfr-meta">Seattle, Washington · 25+ years · Sizes: 16'–33'</div>
      <p>Part of Rainier Industries, a century-old fabric manufacturer. Exceptional craftsmanship — French doors, glass windows, beautiful timber details. Yurts that blur the line between a yurt and a permanent round home.</p>
      <div><span class="mfr-tag">from $6,535</span><span class="mfr-tag">luxury finish</span><span class="mfr-tag">permanent install</span></div>
    </div>

    <div class="mfr-card">
      <h4>Shelter Designs</h4>
      <div class="mfr-url">shelterdesigns.com</div>
      <div class="mfr-meta">Missoula, Montana · 10+ years · Sizes: 12'–40'</div>
      <p>Family-run, four-season focused. Widest US size range — up to 40 feet. Strong reputation for cold-climate engineering. Excellent choice for northern climates or buyers wanting large-diameter yurts.</p>
      <div><span class="mfr-tag">from $5,460</span><span class="mfr-tag">cold-climate</span><span class="mfr-tag">large sizes</span></div>
    </div>

    <div class="mfr-card">
      <h4>Nomad Shelter</h4>
      <div class="mfr-url">nomadshelter.com</div>
      <div class="mfr-meta">Homer, Alaska · 20+ years · Sizes: 12'–50'</div>
      <p>Widest size range of any US manufacturer, including 50-foot yurts. Built for harsh Alaskan conditions. Most affordable entry price of the major manufacturers. Strong cold-weather engineering.</p>
      <div><span class="mfr-tag">from $5,000</span><span class="mfr-tag">largest sizes</span><span class="mfr-tag">budget entry</span></div>
    </div>

    <div class="mfr-card">
      <h4>Blue Ridge Yurts</h4>
      <div class="mfr-url">blueridgeyurts.com</div>
      <div class="mfr-meta">Floyd, Virginia · 10+ years · Sizes: 16'–30'</div>
      <p>East Coast manufacturer — lower freight costs for buyers in the Southeast and Mid-Atlantic. Clean modern aesthetic. Good choice if you're on the East Coast and want to reduce shipping costs.</p>
      <div><span class="mfr-tag">from $6,999</span><span class="mfr-tag">East Coast</span></div>
    </div>

    <div class="mfr-card">
      <h4>Two Girls Farm &amp; Yurts</h4>
      <div class="mfr-url">twogirlsfarm.com</div>
      <div class="mfr-meta">Acworth, New Hampshire · since 1999 · Sizes: 14'–25'</div>
      <p>Uses local saplings for the frame — the most affordable and most traditionally constructed commercial yurt in the US. Best choice for buyers on a tight budget who want a ready-made kit.</p>
      <div><span class="mfr-tag">from $3,700</span><span class="mfr-tag">most affordable</span><span class="mfr-tag">traditional</span></div>
    </div>

    <div class="mfr-card">
      <h4>Yurts of America</h4>
      <div class="mfr-url">yurtsofamerica.com</div>
      <div class="mfr-meta">USA · handmade custom</div>
      <p>One of the last fully handcrafted custom yurt builders in the US. Uses certified poplar lumber. Each structure built individually. Good for buyers wanting a highly personalized, handmade structure.</p>
      <div><span class="mfr-tag">custom pricing</span><span class="mfr-tag">handcrafted</span></div>
    </div>

    <div class="mfr-card">
      <h4>Nature Yurts</h4>
      <div class="mfr-url">natureyurts.com</div>
      <div class="mfr-meta">Made in Mongolia · ships to USA · Sizes: 6'–100'</div>
      <p>Authentic Mongolian-made gers with modern upgrades — traditional wool felt insulation plus modern reflective layers, PVC outer cover, taller walls, operable windows. Ships directly from Mongolia.</p>
      <div><span class="mfr-tag">authentic Mongolian</span><span class="mfr-tag">modern materials</span></div>
    </div>

    <div class="mfr-card">
      <h4>Groovy Yurts</h4>
      <div class="mfr-url">groovyyurts.com</div>
      <div class="mfr-meta">Authentic Mongolian import</div>
      <p>Imports genuine handcrafted gers directly from Mongolia. Hand-painted rafters and traditional artwork. Cultural authenticity — the real article. Also produces excellent DIY build video content.</p>
      <div><span class="mfr-tag">traditional ger</span><span class="mfr-tag">DIY resources</span></div>
    </div>

    <div class="mfr-card">
      <h4>The Out Factory</h4>
      <div class="mfr-url">theoutfactory.com</div>
      <div class="mfr-meta">Ships to US ports · Sizes: 20'–32'</div>
      <p>Modern luxury yurts with contemporary architectural aesthetic. Engineered aluminum components, clean lines, high-end finishes. Designed primarily for glamping resorts and commercial use. Good ROI for commercial buyers.</p>
      <div><span class="mfr-tag">luxury commercial</span><span class="mfr-tag">glamping</span></div>
    </div>

  </div>
</div>

<!-- ── SECTION 09: COMPARISON TABLE ── -->
<div class="section" id="comparison">
  <div class="section-tag">Section 09</div>
  <h2>Manufacturer Comparison</h2>
  <table>
    <thead><tr><th>Manufacturer</th><th>Base Price</th><th>Made In</th><th>Sizes</th><th>Best For</th></tr></thead>
    <tbody>
      <tr><td>Pacific Yurts</td><td>from $5,475</td><td>USA (Oregon)</td><td>12'–30'</td><td>Proven track record, state park quality</td></tr>
      <tr><td>Colorado Yurt Co.</td><td>from $6,395</td><td>USA (Colorado)</td><td>16'–30'</td><td>Customization, American-made</td></tr>
      <tr><td>Rainier Outdoor</td><td>from $6,535</td><td>USA (Washington)</td><td>16'–33'</td><td>Luxury finish, permanent installation</td></tr>
      <tr><td>Shelter Designs</td><td>from $5,460</td><td>USA (Montana)</td><td>12'–40'</td><td>Cold climates, large diameters</td></tr>
      <tr><td>Nomad Shelter</td><td>from $5,000</td><td>USA (Alaska)</td><td>12'–50'</td><td>Budget entry, very large sizes</td></tr>
      <tr><td>Blue Ridge Yurts</td><td>from $6,999</td><td>USA (Virginia)</td><td>16'–30'</td><td>East Coast buyers, lower freight</td></tr>
      <tr><td>Two Girls Farm</td><td>from $3,700</td><td>USA (New Hampshire)</td><td>14'–25'</td><td>Lowest cost commercial kit</td></tr>
      <tr><td>Yurts of America</td><td>custom</td><td>USA</td><td>custom</td><td>Fully handcrafted, personalized</td></tr>
      <tr><td>Nature Yurts</td><td>varies</td><td>Mongolia</td><td>6'–100'</td><td>Authentic with modern upgrades</td></tr>
      <tr><td>Groovy Yurts</td><td>varies</td><td>Mongolia</td><td>varies</td><td>Traditional authenticity, DIY education</td></tr>
      <tr><td>The Out Factory</td><td>varies</td><td>Ships from India</td><td>20'–32'</td><td>Luxury commercial / glamping</td></tr>
    </tbody>
  </table>
</div>

<!-- ── SECTION 10: RESOURCES ── -->
<div class="section" id="resources">
  <div class="section-tag">Section 10</div>
  <h2>DIY Reference Resources</h2>

  <div class="resource-list">
    <div class="resource">
      <div>
        <div class="resource-name">SimplyDifferently Yurt Calculator</div>
        <div class="resource-url">simplydifferently.org/Yurt_Notes</div>
      </div>
      <div>The most comprehensive free online yurt math tool. Calculates every dimension from diameter — number of laths, uni length, toono diameter, canvas area. Essential planning resource for any DIY build.</div>
    </div>
    <div class="resource">
      <div>
        <div class="resource-name">Yurt Forum</div>
        <div class="resource-url">yurtforum.com</div>
      </div>
      <div>Community of DIY yurt builders sharing real-world construction experience, problem-solving, and detailed build journals. Invaluable for troubleshooting specific problems.</div>
    </div>
    <div class="resource">
      <div>
        <div class="resource-name">Canvas ETC Yurt Fabric Guide</div>
        <div class="resource-url">canvasetc.com/canvas-for-yurts</div>
      </div>
      <div>Current guide to canvas selection with specifications for different climates and use cases. Covers sizing methodology, weight selection, and seam construction.</div>
    </div>
    <div class="resource">
      <div>
        <div class="resource-name">Sailrite</div>
        <div class="resource-url">sailrite.com</div>
      </div>
      <div>Best source for marine-grade canvas, sewing supplies, fabric by the yard, and industrial sewing machines suitable for canvas work. Walking-foot machines essential for yurt cover sewing.</div>
    </div>
    <div class="resource">
      <div>
        <div class="resource-name">Camping Yurts (parts)</div>
        <div class="resource-url">campingyurts.com/yurt-parts</div>
      </div>
      <div>Sells individual toono (crown rings), khana panels, and other components separately. Best source for purchasing the toono on a DIY build — their laminated technique produces a lightweight, strong ring.</div>
    </div>
    <div class="resource">
      <div>
        <div class="resource-name">The Yurt Info Site</div>
        <div class="resource-url">yurtinfo.org</div>
      </div>
      <div>Comprehensive reference including how to buy a yurt, what questions to ask manufacturers, climate considerations, and code and permitting information.</div>
    </div>
    <div class="resource">
      <div>
        <div class="resource-name">"How to Make a Mongolian Yurt"</div>
        <div class="resource-url">William Coperthwaite (book)</div>
      </div>
      <div>The classic DIY yurt book. Coperthwaite built yurts for decades in Maine and is the primary source for traditional DIY yurt construction practice in the US.</div>
    </div>
    <div class="resource">
      <div>
        <div class="resource-name">"Build Your Own Yurt"</div>
        <div class="resource-url">Becky Kemery (book)</div>
      </div>
      <div>Practical step-by-step guide with patterns and plans for a complete yurt build. Good complement to Coperthwaite for modern material specifications.</div>
    </div>
  </div>
</div>

<!-- ── SECTION 11: MAINTENANCE ── -->
<div class="section" id="maintenance">
  <div class="section-tag">Section 11</div>
  <h2>Maintenance Schedule</h2>
  <p class="lead">A well-maintained yurt lasts 20–30 years on the wooden frame and 10–15 years on the canvas covering before replacement.</p>

  <table>
    <thead><tr><th>Task</th><th>Frequency</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td>Reapply canvas waterproofing</td><td>Every 1–2 years</td><td>303 Fabric Guard or similar. Apply when canvas shows signs of water absorption rather than beading</td></tr>
      <tr><td>Check and retension tension band</td><td>Seasonally</td><td>Especially after heavy snow or windstorms. Loose band allows rafter movement and canvas wear</td></tr>
      <tr><td>Inspect and re-tighten khana bolts</td><td>Annually</td><td>Bolts loosen over time with thermal cycling. Snug but not fully tight</td></tr>
      <tr><td>Brush snow off roof</td><td>After heavy snowfall</td><td>Use a soft broom from outside; do not allow accumulation beyond the rated snow load</td></tr>
      <tr><td>Inspect toono-to-uni connections</td><td>Annually</td><td>Re-seat any uni poles that have shifted in their toono holes</td></tr>
      <tr><td>Check canvas at grommets and seams</td><td>Annually</td><td>First failure point — repair immediately with canvas tape or waxed thread to prevent spread</td></tr>
      <tr><td>Treat wood frame</td><td>Every 2–3 years</td><td>Raw linseed oil or outdoor wood sealer on all structural members. Prevents checking and rot</td></tr>
      <tr><td>Store canvas when not in use</td><td>If seasonal</td><td>Ensure completely dry before folding. Store in breathable bag. Never store damp — mold is permanent damage</td></tr>
    </tbody>
  </table>
</div>

</div><!-- end .wrap -->

<div style="background:#5c3820;color:rgba(247,242,234,0.4);text-align:center;padding:28px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:2px;">
  YURT CONSTRUCTION — A COMPLETE FIELD GUIDE · DIY BUILD AND COMMERCIAL PURCHASE REFERENCE · 2026
</div>
`;

export default function YurtConstructionPage() {
  return (
    <div
      className="yurt-construction"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
