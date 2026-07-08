import type { Metadata } from "next";
import "./waste-water.css";

export const metadata: Metadata = {
  title: "Super Yurt — Off-Grid Waste & Water Management",
};

const html = `
<!-- COVER -->
<div class="cover">
  <div class="cover-label">Off-Grid Living Systems — Field Guide</div>
  <h1>Waste &amp; Water<br>Management for a<br><em>Temporary Yurt</em></h1>
  <div class="cover-sub">A complete, permit-minimizing system for two people — nothing permanent in the ground, nothing wasted that can feed a tree.</div>
  <div class="cover-meta">2 OCCUPANTS · ABOVE-GROUND SYSTEM · PORTABLE PRIMARY TANK · GRAY WATER FOOD PRODUCTION</div>
</div>

<!-- TOC -->
<div class="toc">
  <h2>Contents</h2>
  <ol>
    <li><span>01</span> System Overview</li>
    <li><span>02</span> The Philosophy</li>
    <li><span>03</span> Black Water — Tank 1 (Primary)</li>
    <li><span>04</span> Black Water — Tank 2 (Secondary)</li>
    <li><span>05</span> The Trailer</li>
    <li><span>06</span> Gray Water Separation</li>
    <li><span>07</span> Gray Water Distribution</li>
    <li><span>08</span> Food Production</li>
    <li><span>09</span> Odor Management</li>
    <li><span>10</span> Materials &amp; Sources</li>
    <li><span>11</span> Cost Summary</li>
    <li><span>12</span> Permitting Notes</li>
  </ol>
</div>

<div class="content">

<!-- SECTION 1: OVERVIEW -->
<div class="section">
  <div class="section-label">Section 01</div>
  <h2>System Overview</h2>
  <p class="lead">This system handles all waste from a two-person off-grid yurt with no permanent ground penetration, minimal permitting exposure, and productive reuse of gray water for food growing.</p>

  <div class="diagram-wrap">
    <div class="diagram-title">Complete System Flow Diagram</div>
    <svg viewBox="0 0 820 520" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:820px;display:block;margin:0 auto;">
      <rect x="10" y="10" width="380" height="500" rx="10" fill="#fdf6ee" stroke="#d4b483" stroke-width="1.5"/>
      <rect x="410" y="10" width="400" height="500" rx="10" fill="#f0f5f0" stroke="#7a9e7e" stroke-width="1.5"/>
      <text x="200" y="35" text-anchor="middle" font-family="Courier New" font-size="10" fill="#a0704a" letter-spacing="2">BLACK WATER SYSTEM</text>
      <text x="610" y="35" text-anchor="middle" font-family="Courier New" font-size="10" fill="#4e6b4e" letter-spacing="2">GRAY WATER SYSTEM</text>
      <rect x="155" y="55" width="90" height="44" rx="6" fill="#3d2b1f"/>
      <text x="200" y="72" text-anchor="middle" font-family="Georgia" font-size="12" fill="#f5f0e8">TOILET</text>
      <text x="200" y="88" text-anchor="middle" font-family="Courier New" font-size="9" fill="#d4b483">low-flush / RV</text>
      <line x1="200" y1="99" x2="200" y2="130" stroke="#6b4c36" stroke-width="2" marker-end="url(#arrowBrown)"/>
      <rect x="100" y="130" width="200" height="90" rx="8" fill="#6b4c36" stroke="#3d2b1f" stroke-width="2"/>
      <text x="200" y="158" text-anchor="middle" font-family="Georgia" font-size="14" fill="#f5f0e8">TANK 1</text>
      <text x="200" y="176" text-anchor="middle" font-family="Courier New" font-size="10" fill="#d4b483">300 gal · low profile poly</text>
      <text x="200" y="192" text-anchor="middle" font-family="Courier New" font-size="10" fill="#d4b483">portable · on trailer</text>
      <text x="200" y="208" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f5f0e8" opacity="0.7">solids accumulate here</text>
      <ellipse cx="140" cy="232" rx="14" ry="10" fill="#3d2b1f"/>
      <ellipse cx="260" cy="232" rx="14" ry="10" fill="#3d2b1f"/>
      <text x="200" y="250" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a0704a">↕ dump every ~2 years</text>
      <line x1="200" y1="260" x2="200" y2="295" stroke="#4a8fa8" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arrowBlue)"/>
      <text x="215" y="282" font-family="Courier New" font-size="9" fill="#4a8fa8">liquid overflow</text>
      <rect x="100" y="295" width="200" height="80" rx="8" fill="#4a8fa8" stroke="#2d6b85" stroke-width="2"/>
      <text x="200" y="320" text-anchor="middle" font-family="Georgia" font-size="14" fill="white">TANK 2</text>
      <text x="200" y="338" text-anchor="middle" font-family="Courier New" font-size="10" fill="#e0f0f5">500 gal · above ground</text>
      <text x="200" y="354" text-anchor="middle" font-family="Courier New" font-size="10" fill="#e0f0f5">sealed · fixed</text>
      <text x="200" y="370" text-anchor="middle" font-family="Courier New" font-size="9" fill="white" opacity="0.8">secondary clarification</text>
      <line x1="200" y1="375" x2="200" y2="415" stroke="#4a8fa8" stroke-width="2" marker-end="url(#arrowBlue)"/>
      <rect x="100" y="415" width="200" height="55" rx="8" fill="#7a9e7e" stroke="#4e6b4e" stroke-width="1.5"/>
      <text x="200" y="438" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Fruit Trees</text>
      <text x="200" y="455" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0f5e0">drip at root zone only</text>
      <text x="200" y="468" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0f5e0">non-food perennials</text>
      <rect x="420" y="55" width="110" height="44" rx="6" fill="#4e6b4e"/>
      <text x="475" y="72" text-anchor="middle" font-family="Georgia" font-size="11" fill="white">KITCHEN</text>
      <text x="475" y="88" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a8d4c8">SINK</text>
      <rect x="560" y="55" width="120" height="44" rx="6" fill="#4e6b4e"/>
      <text x="620" y="68" text-anchor="middle" font-family="Georgia" font-size="11" fill="white">SHOWER /</text>
      <text x="620" y="83" text-anchor="middle" font-family="Georgia" font-size="11" fill="white">LAUNDRY</text>
      <text x="620" y="97" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a8d4c8">+ bath sink</text>
      <line x1="475" y1="99" x2="475" y2="135" stroke="#4e6b4e" stroke-width="2" marker-end="url(#arrowGreen)"/>
      <rect x="420" y="135" width="110" height="55" rx="6" fill="#a0704a" stroke="#6b4c36" stroke-width="1.5"/>
      <text x="475" y="158" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Grease</text>
      <text x="475" y="174" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Trap</text>
      <text x="475" y="186" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f5e8d8">5–10 gal</text>
      <line x1="620" y1="99" x2="620" y2="135" stroke="#4e6b4e" stroke-width="2" marker-end="url(#arrowGreen)"/>
      <rect x="560" y="135" width="120" height="55" rx="6" fill="#a0704a" stroke="#6b4c36" stroke-width="1.5"/>
      <text x="620" y="158" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Lint / Hair</text>
      <text x="620" y="174" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Filter</text>
      <text x="620" y="186" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f5e8d8">2" inline mesh</text>
      <line x1="475" y1="190" x2="475" y2="215" stroke="#4e6b4e" stroke-width="2"/>
      <line x1="620" y1="190" x2="620" y2="215" stroke="#4e6b4e" stroke-width="2"/>
      <line x1="475" y1="215" x2="620" y2="215" stroke="#4e6b4e" stroke-width="2"/>
      <line x1="547" y1="215" x2="547" y2="245" stroke="#4e6b4e" stroke-width="2" marker-end="url(#arrowGreen)"/>
      <text x="560" y="232" font-family="Courier New" font-size="9" fill="#4e6b4e">combined gray</text>
      <rect x="460" y="245" width="175" height="60" rx="6" fill="#7a9e7e" stroke="#4e6b4e" stroke-width="1.5"/>
      <text x="547" y="268" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Branched Drain</text>
      <text x="547" y="285" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0f5e0">2" PVC gravity-fed splitters</text>
      <text x="547" y="298" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0f5e0">no pump · no power</text>
      <line x1="500" y1="305" x2="460" y2="350" stroke="#7a9e7e" stroke-width="2" marker-end="url(#arrowSage)"/>
      <line x1="547" y1="305" x2="547" y2="350" stroke="#7a9e7e" stroke-width="2" marker-end="url(#arrowSage)"/>
      <line x1="595" y1="305" x2="635" y2="350" stroke="#7a9e7e" stroke-width="2" marker-end="url(#arrowSage)"/>
      <rect x="415" y="350" width="100" height="65" rx="6" fill="#4e6b4e"/>
      <text x="465" y="370" text-anchor="middle" font-family="Georgia" font-size="11" fill="white">Fruit</text>
      <text x="465" y="385" text-anchor="middle" font-family="Georgia" font-size="11" fill="white">Trees</text>
      <text x="465" y="400" text-anchor="middle" font-family="Courier New" font-size="8" fill="#a8d4c8">mulch basins</text>
      <text x="465" y="412" text-anchor="middle" font-family="Courier New" font-size="8" fill="#a8d4c8">2–4 trees</text>
      <rect x="497" y="350" width="100" height="65" rx="6" fill="#4e6b4e"/>
      <text x="547" y="370" text-anchor="middle" font-family="Georgia" font-size="11" fill="white">Vegetable</text>
      <text x="547" y="385" text-anchor="middle" font-family="Georgia" font-size="11" fill="white">Garden</text>
      <text x="547" y="400" text-anchor="middle" font-family="Courier New" font-size="8" fill="#a8d4c8">subsurface</text>
      <text x="547" y="412" text-anchor="middle" font-family="Courier New" font-size="8" fill="#a8d4c8">mulch bed</text>
      <rect x="580" y="350" width="110" height="65" rx="6" fill="#4e6b4e"/>
      <text x="635" y="370" text-anchor="middle" font-family="Georgia" font-size="11" fill="white">Ornamental</text>
      <text x="635" y="385" text-anchor="middle" font-family="Georgia" font-size="11" fill="white">Shrubs</text>
      <text x="635" y="400" text-anchor="middle" font-family="Courier New" font-size="8" fill="#a8d4c8">drip at roots</text>
      <text x="635" y="412" text-anchor="middle" font-family="Courier New" font-size="8" fill="#a8d4c8">any species</text>
      <rect x="415" y="430" width="275" height="60" rx="6" fill="rgba(78,107,78,0.15)" stroke="#7a9e7e" stroke-width="1"/>
      <text x="547" y="450" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e6b4e">~40 gal/day gray water for 2 people</text>
      <text x="547" y="465" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e6b4e">feeds 200–400 sq ft garden + 2–4 trees</text>
      <text x="547" y="480" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e6b4e">zero ground penetration required</text>
      <defs>
        <marker id="arrowBrown" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#6b4c36"/>
        </marker>
        <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#4a8fa8"/>
        </marker>
        <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#4e6b4e"/>
        </marker>
        <marker id="arrowSage" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#7a9e7e"/>
        </marker>
      </defs>
    </svg>
  </div>
</div>

<!-- SECTION 2: PHILOSOPHY -->
<div class="section">
  <div class="section-label">Section 02</div>
  <h2>The Philosophy</h2>
  <p class="lead">A temporary structure demands a system that can be installed, operated, and removed without leaving a footprint — and ideally, one that improves the land while it operates.</p>
  <p>This system borrows the logic of a two-chamber septic system but inverts its relationship with the ground. Rather than burying both chambers and a leach field, only portable and above-ground components are used. The result is a system that sidesteps the permit triggers of conventional septic installation while delivering equivalent — and in some ways superior — waste management.</p>
  <p>The critical insight is that waste management regulation focuses primarily on what enters the ground. By keeping everything above grade and directing gray water to living plants as irrigation, the system reframes waste disposal as agricultural water management — a much friendlier regulatory category in virtually every jurisdiction.</p>
  <div class="callout green">
    <strong>Core Principle</strong>
    Separate waste streams as early as possible. Black water (toilet) stays contained and is hauled away. Gray water (sinks, shower, laundry) is treated as a resource and directed to food production. Nothing goes in the ground.
  </div>
</div>

<!-- SECTION 3: TANK 1 -->
<div class="section">
  <div class="section-label">Section 03</div>
  <h2>Black Water — Tank 1 (Primary)</h2>
  <p class="lead">Tank 1 is the workhorse of the system. It receives all toilet waste, separates solids from liquids by gravity, and is the only component that requires periodic off-site disposal.</p>

  <h3>How It Works</h3>
  <p>Tank 1 functions as a primary septic chamber. Solids sink to the bottom as sludge, lighter material floats as scum, and clarified liquid occupies the middle layer. A sanitary tee fitting positioned to draw from the middle of the water column allows only clarified liquid to overflow to Tank 2 — neither pulling sludge from the bottom nor scum from the top.</p>
  <p>Unlike a conventional septic tank that always contains liquid, Tank 1's solids accumulate over time while liquids continuously drain away. This means the tank fills only with true solids, dramatically extending the interval between dump runs.</p>

  <div class="diagram-wrap">
    <div class="diagram-title">Tank 1 — Internal Cross Section</div>
    <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:600px;display:block;margin:0 auto;">
      <rect x="80" y="40" width="440" height="200" rx="12" fill="#f5f0e8" stroke="#6b4c36" stroke-width="3"/>
      <rect x="83" y="196" width="434" height="41" rx="0" fill="#6b4c36" opacity="0.7"/>
      <text x="300" y="222" text-anchor="middle" font-family="Courier New" font-size="11" fill="#f5f0e8">SLUDGE LAYER — solids accumulate here over years</text>
      <rect x="83" y="110" width="434" height="86" fill="#a8d4e0" opacity="0.5"/>
      <text x="200" y="158" text-anchor="middle" font-family="Courier New" font-size="11" fill="#2d6b85">CLARIFIED LIQUID</text>
      <rect x="83" y="90" width="434" height="20" fill="#a0704a" opacity="0.4"/>
      <text x="300" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#3d2b1f">SCUM LAYER</text>
      <rect x="140" y="20" width="16" height="72" fill="#6b4c36"/>
      <text x="148" y="15" text-anchor="middle" font-family="Courier New" font-size="10" fill="#6b4c36">from toilet</text>
      <rect x="126" y="60" width="44" height="16" rx="3" fill="#6b4c36"/>
      <rect x="400" y="95" width="16" height="145" fill="#4a8fa8"/>
      <rect x="380" y="143" width="80" height="16" fill="#4a8fa8"/>
      <circle cx="408" cy="151" r="8" fill="#2d6b85"/>
      <text x="470" y="148" font-family="Courier New" font-size="10" fill="#2d6b85">sanitary</text>
      <text x="470" y="162" font-family="Courier New" font-size="10" fill="#2d6b85">tee draws</text>
      <text x="470" y="176" font-family="Courier New" font-size="10" fill="#2d6b85">from middle</text>
      <rect x="414" y="143" width="80" height="16" fill="#4a8fa8"/>
      <text x="510" y="155" font-family="Courier New" font-size="10" fill="#4a8fa8">→ Tank 2</text>
      <rect x="260" y="10" width="12" height="32" fill="#3d2b1f"/>
      <text x="280" y="20" font-family="Courier New" font-size="10" fill="#3d2b1f">vent +</text>
      <text x="280" y="33" font-family="Courier New" font-size="10" fill="#3d2b1f">carbon cap</text>
      <rect x="285" y="238" width="30" height="20" fill="#3d2b1f"/>
      <text x="300" y="272" text-anchor="middle" font-family="Courier New" font-size="10" fill="#3d2b1f">3" drain valve</text>
      <text x="300" y="285" text-anchor="middle" font-family="Courier New" font-size="10" fill="#3d2b1f">(for dump station)</text>
      <ellipse cx="150" cy="252" rx="18" ry="12" fill="#3d2b1f" opacity="0.6"/>
      <ellipse cx="450" cy="252" rx="18" ry="12" fill="#3d2b1f" opacity="0.6"/>
      <text x="300" y="292" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a0704a">sits on trailer — portable</text>
    </svg>
  </div>

  <h3>Sizing &amp; Dump Frequency</h3>
  <p>Two people generate approximately 60–90 gallons of true solids (sludge and scum) per person per year. With all liquids draining off continuously, Tank 1 fills only with this solid fraction.</p>
  <table>
    <thead>
      <tr><th>Tank Size</th><th>Annual Solid Accumulation (2 people)</th><th>Dump Frequency</th></tr>
    </thead>
    <tbody>
      <tr><td>300 gal</td><td>120–180 gal/year</td><td><strong>Every 2–2.5 years</strong></td></tr>
      <tr><td>250 gal</td><td>120–180 gal/year</td><td>Every 1.5–2 years</td></tr>
    </tbody>
  </table>
  <p>A 300-gallon tank is the recommended size — it provides a comfortable 2+ year interval and fits within the payload of a standard single-axle trailer when full of sludge (~2,800 lbs).</p>

  <h3>Tank Specification</h3>
  <ul class="checklist">
    <li>300-gallon low-profile polyethylene holding tank (above-ground rated)</li>
    <li>Multiple pre-formed ports — minimum 3: inlet (top), sanitary tee outlet (side, mid-height), bottom drain valve</li>
    <li>Flat bottom for stable trailer mounting</li>
    <li>Maximum height 18–24 inches for low center of gravity during transport</li>
    <li>UV-inhibited black or dark-colored HDPE</li>
    <li>Tie-down recesses or band anchor points</li>
    <li>4-inch inlet from toilet, 3-inch bottom drain valve (standard RV/dump station fitting), 2-inch overflow outlet to Tank 2</li>
  </ul>

  <h3>Recommended Products</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>PolyJohn HT01-300</h5>
      <p>Purpose-built portable holding tank. 95"L × 53.5"W × 16"H. Multiple ports, rubber coupler connections.</p>
      <a href="https://www.polyjohn.com">polyjohn.com</a> · also at <a href="https://www.tankandbarrel.com">tankandbarrel.com</a>
    </div>
    <div class="source-card">
      <h5>Norwesco Job Shack Tank (300 gal)</h5>
      <p>Low-profile above-ground septic tank, UV inhibitors, designed to fit under trailers and mobile units. Available in black.</p>
      <a href="https://www.tank-depot.com">tank-depot.com</a>
    </div>
    <div class="source-card">
      <h5>Den Hartog 300 Gal Low Profile</h5>
      <p>Rectangular freestanding tank, stationary or transportable, three band recesses for anchoring, multiple port options.</p>
      <a href="https://www.denhartogindustries.com">denhartogindustries.com</a>
    </div>
  </div>
  <p><strong>Price range:</strong> $400–$800 depending on supplier. Freight costs vary significantly by location — always get a shipping quote before ordering. Local agricultural or farm supply stores sometimes carry these or can order them.</p>
</div>

<!-- SECTION 4: TANK 2 -->
<div class="section">
  <div class="section-label">Section 04</div>
  <h2>Black Water — Tank 2 (Secondary)</h2>
  <p class="lead">Tank 2 is a fixed, above-ground secondary clarification chamber. It receives liquid overflow from Tank 1, provides additional settling, and distributes clarified effluent to fruit trees and non-food perennials via drip.</p>

  <h3>How It Works</h3>
  <p>By the time liquid enters Tank 2 it has already been through primary settling. Tank 2 provides a buffer and secondary settling stage before distribution. It is permanently installed near the yurt but sits entirely above ground — no excavation required.</p>
  <p>A second sanitary tee draws clarified effluent from the mid-column and routes it via gravity to a drip distribution network at the root zones of established trees. The tank is sealed with a vented cap to prevent odor.</p>

  <h3>Sizing</h3>
  <p>Two people generate approximately 40–55 gallons per day of liquid waste (all sources minus solids retained in Tank 1). Tank 2 needs only 2–3 days of buffer capacity since it is continuously draining to the distribution system.</p>
  <p>A <strong>500-gallon above-ground poly tank</strong> is the practical minimum available — it is significantly oversized for the buffer requirement, which is fine and provides additional safety margin.</p>

  <h3>Tank Specification</h3>
  <ul class="checklist">
    <li>500-gallon above-ground polyethylene tank — vertical or horizontal orientation</li>
    <li>Sealed lid with 4-inch vent port</li>
    <li>2-inch inlet from Tank 1 overflow</li>
    <li>Sanitary tee outlet at mid-height for drip distribution</li>
    <li>Positioned downhill from Tank 1 for gravity flow</li>
    <li>UV-stabilized, dark color to prevent algae</li>
  </ul>

  <h3>Recommended Products</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Norwesco 500 Gal Vertical Tank</h5>
      <p>Seamless rotationally-molded poly, UV-stabilized, food-grade resin. ~48" diameter × 66" tall. Widely available nationally.</p>
      <a href="https://www.tank-depot.com">tank-depot.com</a> · <a href="https://www.plastic-mart.com">plastic-mart.com</a>
    </div>
    <div class="source-card">
      <h5>Snyder Industries 500 Gal</h5>
      <p>Heavy-duty HDPE, multiple fitting options. Good availability through agricultural suppliers.</p>
      <a href="https://www.snyderind.com">snyderind.com</a>
    </div>
    <div class="source-card">
      <h5>Tank Depot / Plastic Mart</h5>
      <p>Both carry large selections of 500-gal tanks from multiple manufacturers with nationwide freight shipping.</p>
      <a href="https://www.tank-depot.com">tank-depot.com</a> · <a href="https://www.plastic-mart.com">plastic-mart.com</a>
    </div>
  </div>
  <p><strong>Price range:</strong> $300–$600 for a 500-gallon poly tank.</p>

  <div class="callout warning">
    <strong>Important: Effluent Safety</strong>
    Effluent from Tank 2 still contains pathogens. It must only be applied at the root zone of non-food or tree crops where the edible portion has no contact with the soil or effluent. Never apply to leafy greens, root vegetables, or any crop eaten raw at ground level.
  </div>
</div>

<!-- SECTION 5: TRAILER -->
<div class="section">
  <div class="section-label">Section 05</div>
  <h2>The Trailer</h2>
  <p class="lead">Tank 1 lives on a dedicated single-axle trailer. The trailer stays parked at the yurt site during normal operation and is only moved when it is time to haul Tank 1 to a dump station.</p>

  <h3>Trailer Specification</h3>
  <table>
    <thead>
      <tr><th>Spec</th><th>Requirement</th><th>Notes</th></tr>
    </thead>
    <tbody>
      <tr><td>GVWR</td><td>3,500 lb minimum</td><td>Adequate for 300-gal sludge load (~2,800 lbs)</td></tr>
      <tr><td>Axle</td><td>Single, 3,500 lb rated</td><td>Standard — very widely available</td></tr>
      <tr><td>Bed type</td><td>Flat deck / utility</td><td>Low sides preferred for tank access</td></tr>
      <tr><td>Bed length</td><td>8–10 ft minimum</td><td>PolyJohn HT01 is 95" long</td></tr>
      <tr><td>Bed width</td><td>6 ft minimum</td><td>PolyJohn HT01 is 53.5" wide</td></tr>
      <tr><td>Deck height</td><td>As low as practical</td><td>Lower = easier plumbing connection to yurt</td></tr>
      <tr><td>Tie-downs</td><td>4× D-ring minimum</td><td>Tank must be secured for road transport</td></tr>
    </tbody>
  </table>

  <h3>Plumbing Connection</h3>
  <p>The connection between the yurt toilet and Tank 1 needs to be easily disconnectable when the trailer is moved. A <strong>cam-lock coupling</strong> (also called a dry-break coupling) on the inlet pipe allows the connection to be made and broken quickly without tools and without spills. These are standard in agricultural and industrial fluid handling.</p>
  <ul class="checklist">
    <li>4-inch PVC pipe from toilet to tank inlet — minimize bends, maintain 1/4" drop per foot</li>
    <li>Cam-lock quick-disconnect fitting at tank connection point</li>
    <li>3-inch ball valve at tank bottom drain (standard RV dump station size)</li>
    <li>4-inch vent pipe from tank, terminating above yurt roofline with carbon filter cap</li>
  </ul>

  <h3>Trailer Sources</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Big Tex Trailers</h5>
      <p>Widely distributed, good quality single-axle utility trailers. 35SA and 30SA models are suitable.</p>
      <a href="https://www.bigtextrailers.com">bigtextrailers.com</a>
    </div>
    <div class="source-card">
      <h5>Load Trail</h5>
      <p>Single-axle utility and flatbed trailers, customizable. Available through dealers nationwide.</p>
      <a href="https://www.loadtrail.com">loadtrail.com</a>
    </div>
    <div class="source-card">
      <h5>Local Trailer Dealers / Facebook Marketplace</h5>
      <p>Used utility trailers in the 3,500 lb class are extremely common and affordable used ($800–$2,000).</p>
      <p>New: $1,500–$3,000</p>
    </div>
  </div>
</div>

<!-- SECTION 6: GRAY WATER SEPARATION -->
<div class="section">
  <div class="section-label">Section 06</div>
  <h2>Gray Water Separation</h2>
  <p class="lead">Separating gray water from black water at the source is the single most important decision in this system. It reduces the black water volume dramatically and transforms the gray water stream from a waste problem into a productive irrigation resource.</p>

  <h3>What Is Gray Water?</h3>
  <p>Gray water is all household wastewater except toilet waste. For a yurt, this means:</p>
  <table>
    <thead>
      <tr><th>Source</th><th>Daily Volume (2 people)</th><th>Characteristics</th></tr>
    </thead>
    <tbody>
      <tr><td>Shower / bath</td><td>16–30 gal</td><td>Soap, body oils — cleanest stream</td></tr>
      <tr><td>Bathroom sink</td><td>2–4 gal</td><td>Toothpaste, soap — very clean</td></tr>
      <tr><td>Kitchen sink</td><td>6–10 gal</td><td>Food particles, grease — needs pre-treatment</td></tr>
      <tr><td>Laundry</td><td>15–30 gal/load</td><td>Detergent — soap choice matters</td></tr>
      <tr><td><strong>Total daily</strong></td><td><strong>~40 gal/day</strong></td><td>Planning figure for 2 people</td></tr>
    </tbody>
  </table>

  <h3>The Two Gray Water Streams</h3>
  <p>Kitchen sink water should be plumbed separately from shower and laundry because it carries grease and food particles that require a grease trap before distribution. All other gray water can go directly to the branched drain system.</p>

  <div class="diagram-wrap">
    <div class="diagram-title">Gray Water Pre-Treatment Path</div>
    <svg viewBox="0 0 700 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:700px;display:block;margin:0 auto;">
      <defs>
        <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#4e6b4e"/>
        </marker>
      </defs>
      <rect x="20" y="30" width="110" height="50" rx="6" fill="#4e6b4e"/>
      <text x="75" y="52" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Kitchen</text>
      <text x="75" y="68" text-anchor="middle" font-family="Courier New" font-size="10" fill="#a8d4c8">Sink</text>
      <line x1="130" y1="55" x2="175" y2="55" stroke="#4e6b4e" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="175" y="30" width="110" height="50" rx="6" fill="#a0704a"/>
      <text x="230" y="52" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Grease</text>
      <text x="230" y="68" text-anchor="middle" font-family="Courier New" font-size="10" fill="#f5e8d8">Trap 5–10 gal</text>
      <line x1="285" y1="55" x2="330" y2="55" stroke="#4e6b4e" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="20" y="100" width="110" height="60" rx="6" fill="#4e6b4e"/>
      <text x="75" y="122" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Shower /</text>
      <text x="75" y="138" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Laundry</text>
      <text x="75" y="153" text-anchor="middle" font-family="Courier New" font-size="10" fill="#a8d4c8">+ bath sink</text>
      <line x1="130" y1="130" x2="175" y2="130" stroke="#4e6b4e" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="175" y="105" width="110" height="50" rx="6" fill="#a0704a"/>
      <text x="230" y="127" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Lint / Hair</text>
      <text x="230" y="143" text-anchor="middle" font-family="Courier New" font-size="10" fill="#f5e8d8">Filter 2" inline</text>
      <line x1="285" y1="130" x2="330" y2="130" stroke="#4e6b4e" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="330" y1="55" x2="355" y2="55" stroke="#4e6b4e" stroke-width="2"/>
      <line x1="330" y1="130" x2="355" y2="130" stroke="#4e6b4e" stroke-width="2"/>
      <line x1="355" y1="55" x2="355" y2="130" stroke="#4e6b4e" stroke-width="2"/>
      <line x1="355" y1="92" x2="400" y2="92" stroke="#4e6b4e" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="400" y="67" width="130" height="50" rx="6" fill="#7a9e7e"/>
      <text x="465" y="89" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Combined</text>
      <text x="465" y="105" text-anchor="middle" font-family="Courier New" font-size="10" fill="#e0f5e0">Gray Water</text>
      <line x1="530" y1="92" x2="575" y2="92" stroke="#7a9e7e" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="575" y="67" width="110" height="50" rx="6" fill="#4e6b4e"/>
      <text x="630" y="89" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Branched</text>
      <text x="630" y="105" text-anchor="middle" font-family="Courier New" font-size="10" fill="#a8d4c8">Drain System</text>
    </svg>
  </div>

  <h3>Soap — The Critical Variable</h3>
  <p>For gray water going to food production, soap and detergent choice matters significantly. Many conventional products contain compounds that harm soil biology or accumulate in soil over time.</p>
  <div class="two-col">
    <div>
      <h4>✓ Recommended</h4>
      <ul class="checklist">
        <li>Dr. Bronner's Castile Soap (all purposes)</li>
        <li>Sal Suds (dishes, laundry)</li>
        <li>Oasis Biocompatible Laundry</li>
        <li>Ecos Laundry Detergent</li>
        <li>Soap nuts (laundry)</li>
      </ul>
    </div>
    <div>
      <h4>✗ Avoid</h4>
      <ul class="checklist">
        <li>Any product with boron or borax</li>
        <li>Sodium lauryl sulfate in high quantities</li>
        <li>Antibacterial soaps (kills soil biology)</li>
        <li>Bleach or chlorine-based cleaners</li>
        <li>Conventional laundry detergents</li>
      </ul>
    </div>
  </div>
</div>

<!-- SECTION 7: GRAY WATER DISTRIBUTION -->
<div class="section">
  <div class="section-label">Section 07</div>
  <h2>Gray Water Distribution</h2>
  <p class="lead">The branched drain system is the simplest and most reliable gray water distribution method. No pump, no power, no moving parts — just gravity and geometry.</p>

  <h3>How a Branched Drain Works</h3>
  <p>A branched drain system uses a series of Y-splitters to divide flow equally between outlets. Each split halves the flow — so a system with three splits delivers equal flow to eight separate outlets. The key constraint is slope: gray water pipes require a steeper fall than standard plumbing (1 inch drop per 2 feet of horizontal run) to prevent standing water and odor.</p>

  <div class="diagram-wrap">
    <div class="diagram-title">Branched Drain Layout — 8 Outlets</div>
    <svg viewBox="0 0 700 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:700px;display:block;margin:0 auto;">
      <defs>
        <marker id="arrG" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#7a9e7e"/>
        </marker>
      </defs>
      <rect x="295" y="20" width="110" height="40" rx="5" fill="#4e6b4e"/>
      <text x="350" y="37" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Gray Water</text>
      <text x="350" y="52" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a8d4c8">combined inlet</text>
      <line x1="350" y1="60" x2="350" y2="90" stroke="#7a9e7e" stroke-width="3"/>
      <circle cx="350" cy="95" r="8" fill="#7a9e7e"/>
      <text x="365" y="100" font-family="Courier New" font-size="10" fill="#4e6b4e">split 1</text>
      <line x1="350" y1="103" x2="175" y2="140" stroke="#7a9e7e" stroke-width="2.5"/>
      <line x1="350" y1="103" x2="525" y2="140" stroke="#7a9e7e" stroke-width="2.5"/>
      <circle cx="175" cy="145" r="7" fill="#7a9e7e"/>
      <line x1="175" y1="152" x2="90" y2="185" stroke="#7a9e7e" stroke-width="2"/>
      <line x1="175" y1="152" x2="260" y2="185" stroke="#7a9e7e" stroke-width="2"/>
      <circle cx="525" cy="145" r="7" fill="#7a9e7e"/>
      <line x1="525" y1="152" x2="440" y2="185" stroke="#7a9e7e" stroke-width="2"/>
      <line x1="525" y1="152" x2="610" y2="185" stroke="#7a9e7e" stroke-width="2"/>
      <circle cx="90" cy="190" r="6" fill="#7a9e7e"/>
      <line x1="90" y1="196" x2="50" y2="230" stroke="#7a9e7e" stroke-width="1.5"/>
      <line x1="90" y1="196" x2="130" y2="230" stroke="#7a9e7e" stroke-width="1.5"/>
      <circle cx="260" cy="190" r="6" fill="#7a9e7e"/>
      <line x1="260" y1="196" x2="220" y2="230" stroke="#7a9e7e" stroke-width="1.5"/>
      <line x1="260" y1="196" x2="300" y2="230" stroke="#7a9e7e" stroke-width="1.5"/>
      <circle cx="440" cy="190" r="6" fill="#7a9e7e"/>
      <line x1="440" y1="196" x2="400" y2="230" stroke="#7a9e7e" stroke-width="1.5"/>
      <line x1="440" y1="196" x2="480" y2="230" stroke="#7a9e7e" stroke-width="1.5"/>
      <circle cx="610" cy="190" r="6" fill="#7a9e7e"/>
      <line x1="610" y1="196" x2="570" y2="230" stroke="#7a9e7e" stroke-width="1.5"/>
      <line x1="610" y1="196" x2="650" y2="230" stroke="#7a9e7e" stroke-width="1.5"/>
      <rect x="25" y="230" width="50" height="40" rx="4" fill="#4e6b4e"/>
      <rect x="105" y="230" width="50" height="40" rx="4" fill="#4e6b4e"/>
      <rect x="195" y="230" width="50" height="40" rx="4" fill="#4e6b4e"/>
      <rect x="275" y="230" width="50" height="40" rx="4" fill="#4e6b4e"/>
      <rect x="375" y="230" width="50" height="40" rx="4" fill="#4e6b4e"/>
      <rect x="455" y="230" width="50" height="40" rx="4" fill="#4e6b4e"/>
      <rect x="545" y="230" width="50" height="40" rx="4" fill="#4e6b4e"/>
      <rect x="625" y="230" width="50" height="40" rx="4" fill="#4e6b4e"/>
      <text x="50" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">mulch</text>
      <text x="50" y="266" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">basin</text>
      <text x="130" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">mulch</text>
      <text x="130" y="266" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">basin</text>
      <text x="220" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">mulch</text>
      <text x="220" y="266" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">basin</text>
      <text x="300" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">mulch</text>
      <text x="300" y="266" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">basin</text>
      <text x="400" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">mulch</text>
      <text x="400" y="266" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">basin</text>
      <text x="480" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">mulch</text>
      <text x="480" y="266" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">basin</text>
      <text x="570" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">mulch</text>
      <text x="570" y="266" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">basin</text>
      <text x="650" y="255" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">mulch</text>
      <text x="650" y="266" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">basin</text>
      <text x="350" y="290" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a0704a">each outlet receives equal flow · ~5 gal/day at 40 gal total</text>
    </svg>
  </div>

  <h3>Pipe Specifications</h3>
  <ul class="checklist">
    <li>2-inch PVC pipe (not 4-inch — gray water flows faster and cleaner)</li>
    <li>Minimum slope: 1 inch drop per 2 feet of horizontal run</li>
    <li>2-inch PVC Y-fittings (45° preferred over 90°) at each split point</li>
    <li>Cleanout access at each split point</li>
    <li>Pipes remain above ground, routed on surface or through raised beds</li>
  </ul>

  <h3>Mulch Basins</h3>
  <p>Each pipe outlet empties into a mulch basin — a shallow depression around a plant filled 6–12 inches deep with wood chip mulch. The mulch filters the water, soil microbes process any remaining pathogens, and plants uptake the nutrients and moisture. No standing water, no odor, no visible effluent.</p>
  <ul class="checklist">
    <li>Diameter: 2–4 feet around each plant</li>
    <li>Wood chip mulch, 6–12 inches deep</li>
    <li>Replenish mulch once or twice per year as it decomposes</li>
    <li>Free wood chips available from local arborists (they often deliver free of charge)</li>
    <li>Edge with rocks, timber rounds, or landscape edging</li>
  </ul>

  <h3>Distribution Hardware Sources</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Oasis Design</h5>
      <p>The definitive gray water resource. Sells branched drain fittings, publishes the Branched Drain Greywater Systems guide. Art Ludwig's work is the standard reference.</p>
      <a href="https://www.oasisdesign.net">oasisdesign.net</a>
    </div>
    <div class="source-card">
      <h5>Local Plumbing Supply (Ferguson, F.W. Webb)</h5>
      <p>2" PVC pipe, Y-fittings, cleanouts, and all standard plumbing hardware. Often cheaper than big box stores for quantities.</p>
    </div>
    <div class="source-card">
      <h5>Home Depot / Lowe's</h5>
      <p>All standard PVC fittings. For a simple 4–8 outlet system, one trip covers the pipe and fittings needed.</p>
    </div>
  </div>
</div>

<!-- SECTION 8: FOOD PRODUCTION -->
<div class="section">
  <div class="section-label">Section 08</div>
  <h2>Food Production</h2>
  <p class="lead">Gray water from sinks, shower, and laundry can safely irrigate a productive food garden. The key distinction is between gray water (safe with care) and black water effluent from Tank 2 (fruit trees and non-food perennials only).</p>

  <h3>What Can Be Grown With Each Stream</h3>
  <table>
    <thead>
      <tr><th>Crop Type</th><th>Gray Water (shower/laundry)</th><th>Tank 2 Effluent</th></tr>
    </thead>
    <tbody>
      <tr><td>Fruit trees (apples, citrus, stone fruit)</td><td>✅ Yes — mulch basin</td><td>✅ Yes — root drip only</td></tr>
      <tr><td>Nut trees</td><td>✅ Yes</td><td>✅ Yes</td></tr>
      <tr><td>Berry canes (raspberry, blackberry)</td><td>✅ Yes — root zone</td><td>⚠️ Caution — low to ground</td></tr>
      <tr><td>Squash, melons, pumpkins</td><td>✅ Yes — root zone</td><td>⚠️ Caution only</td></tr>
      <tr><td>Corn, sunflowers</td><td>✅ Yes</td><td>⚠️ Caution only</td></tr>
      <tr><td>Tomatoes, peppers (staked)</td><td>✅ Yes — drip at roots</td><td>❌ Avoid</td></tr>
      <tr><td>Root vegetables (carrots, potatoes)</td><td>⚠️ Use cautiously</td><td>❌ Avoid</td></tr>
      <tr><td>Leafy greens (lettuce, spinach, herbs)</td><td>⚠️ Root zone only, not leaves</td><td>❌ Avoid</td></tr>
      <tr><td>Ornamental shrubs / flowers</td><td>✅ Yes</td><td>✅ Yes</td></tr>
    </tbody>
  </table>

  <h3>Productive Garden Design for 40 Gal/Day</h3>
  <p>At 40 gallons per day of gray water, the system can support:</p>
  <ul class="checklist">
    <li>2–4 mature fruit trees fully irrigated (10–20 gal/tree/day in summer)</li>
    <li>200–400 square feet of vegetable garden via subsurface mulch bed</li>
    <li>Additional ornamental or herb plantings on remaining outlets</li>
    <li>Supplemental drip from rainfall in wet seasons — system is passive and drains naturally</li>
  </ul>

  <h3>Vegetable Garden — Subsurface Mulch Bed Method</h3>
  <p>For vegetable beds, rather than surface drip (which risks leaf contact), route gray water under a 6-inch mulch layer at the base of raised beds. The water wicks laterally through the mulch to plant roots with no surface exposure.</p>
  <ul class="checklist">
    <li>Lay 2-inch perforated pipe on the ground surface under the bed</li>
    <li>Cover with 6 inches of wood chip mulch</li>
    <li>Plant through the mulch into the soil beneath</li>
    <li>Water reaches roots without touching leaves or soil surface</li>
    <li>No odor — mulch and soil microbes process everything immediately</li>
  </ul>

  <div class="callout green">
    <strong>Soil Building Bonus</strong>
    Gray water irrigated mulch beds dramatically accelerate soil building. The combination of wood chip mulch, plant root activity, and the nutrient content of gray water creates rich, biologically active soil over 2–3 seasons — one of the genuine advantages of this approach over conventional irrigation.
  </div>
</div>

<!-- SECTION 9: ODOR -->
<div class="section">
  <div class="section-label">Section 09</div>
  <h2>Odor Management</h2>
  <p class="lead">A properly designed system produces essentially no noticeable odor at ground level. Each component has a specific odor mechanism and a straightforward solution.</p>

  <table>
    <thead>
      <tr><th>Component</th><th>Odor Risk</th><th>Solution</th><th>Result</th></tr>
    </thead>
    <tbody>
      <tr><td>Tank 1</td><td>Anaerobic decomposition gases</td><td>Sealed tank + 4" vent pipe above roofline + carbon filter cap</td><td>No odor at ground level</td></tr>
      <tr><td>Tank 2</td><td>Same as Tank 1</td><td>Sealed lid + vented carbon cap</td><td>No odor</td></tr>
      <tr><td>Toilet connection pipe</td><td>Sewer gas backflow</td><td>P-trap at toilet, proper pipe slope</td><td>No odor</td></tr>
      <tr><td>Gray water pipes</td><td>Food particles going anaerobic</td><td>Grease trap on kitchen line, no standing water in pipes</td><td>Minimal odor</td></tr>
      <tr><td>Mulch basins</td><td>None in healthy system</td><td>Maintain mulch depth, don't overload individual basins</td><td>Smells like soil</td></tr>
      <tr><td>Tank 2 distribution area</td><td>Negligible</td><td>Apply at root zone only, maintain mulch</td><td>No odor</td></tr>
    </tbody>
  </table>

  <h3>Vent Pipe Detail</h3>
  <p>The single most important odor control element is a properly installed vent pipe on Tank 1. It should:</p>
  <ul class="checklist">
    <li>Be 4-inch diameter minimum</li>
    <li>Terminate at least 12 inches above the yurt roofline — gases disperse harmlessly at height</li>
    <li>Be fitted with a carbon filter vent cap (Char-Coil or equivalent)</li>
    <li>Be installed on the downwind side of prevailing winds if possible</li>
    <li>Never be blocked — check seasonally</li>
  </ul>

  <h3>Carbon Filter Vent Cap Sources</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Char-Coil Carbon Vent Filter</h5>
      <p>The standard for RV and holding tank vent odor control. Fits 1.5" and 3" pipes. Replace carbon annually.</p>
      <a href="https://www.amazon.com">Available on Amazon</a> · RV supply stores
    </div>
    <div class="source-card">
      <h5>Camco Vent Caps</h5>
      <p>Standard RV vent covers, some with carbon inserts. Available at any RV supply or camping store.</p>
      <a href="https://www.camco.net">camco.net</a>
    </div>
  </div>
</div>

<!-- SECTION 10: MATERIALS -->
<div class="section">
  <div class="section-label">Section 10</div>
  <h2>Complete Materials &amp; Sources</h2>

  <h3>Black Water System</h3>
  <table>
    <thead>
      <tr><th>Item</th><th>Specification</th><th>Source</th><th>Approx. Cost</th></tr>
    </thead>
    <tbody>
      <tr><td>Tank 1 (primary)</td><td>300 gal low-profile poly holding tank</td><td>PolyJohn (polyjohn.com), Tank Depot (tank-depot.com), Den Hartog (denhartogindustries.com)</td><td>$400–800</td></tr>
      <tr><td>Tank 2 (secondary)</td><td>500 gal above-ground poly vertical tank</td><td>Tank Depot, Plastic Mart (plastic-mart.com), Norwesco dealers</td><td>$300–600</td></tr>
      <tr><td>Single-axle trailer</td><td>3,500 lb GVWR, 8–10 ft flatbed</td><td>Big Tex (bigtextrailers.com), Load Trail (loadtrail.com), used market</td><td>$800–3,000</td></tr>
      <tr><td>Sanitary tee fittings (×2)</td><td>4" for Tank 1 inlet, 2" for outlets</td><td>Ferguson Plumbing, Home Depot</td><td>$20–50</td></tr>
      <tr><td>3" ball valve drain</td><td>Standard RV dump station fitting</td><td>Camco (camco.net), RV supply stores, Amazon</td><td>$25–60</td></tr>
      <tr><td>Cam-lock quick disconnect</td><td>4" cam-lock coupling pair</td><td>McMaster-Carr (mcmaster.com), Amazon</td><td>$30–60</td></tr>
      <tr><td>4" PVC pipe (toilet to tank)</td><td>Schedule 40, with P-trap</td><td>Home Depot, Lowe's, plumbing supply</td><td>$40–80</td></tr>
      <tr><td>Vent pipe + carbon cap</td><td>4" ABS or PVC + Char-Coil cap</td><td>Home Depot, Char-Coil (Amazon)</td><td>$30–60</td></tr>
      <tr><td>Low-flush RV toilet</td><td>Thetford Aqua-Magic or similar</td><td>Camping World (campingworld.com), Amazon</td><td>$80–200</td></tr>
    </tbody>
  </table>

  <h3>Gray Water System</h3>
  <table>
    <thead>
      <tr><th>Item</th><th>Specification</th><th>Source</th><th>Approx. Cost</th></tr>
    </thead>
    <tbody>
      <tr><td>Grease trap</td><td>5–10 gal poly tank with baffle</td><td>Plumbing supply, or fabricate from small poly tank</td><td>$40–100</td></tr>
      <tr><td>Lint/hair filter</td><td>2" inline mesh filter</td><td>Oasis Design (oasisdesign.net), Amazon</td><td>$20–40</td></tr>
      <tr><td>2" PVC pipe</td><td>Schedule 40, 50–100 ft</td><td>Home Depot, Lowe's, plumbing supply</td><td>$50–100</td></tr>
      <tr><td>2" PVC Y-fittings</td><td>45° Y — 6–10 fittings for 8-outlet system</td><td>Home Depot, Lowe's, plumbing supply</td><td>$30–60</td></tr>
      <tr><td>2" PVC cleanouts</td><td>One per split point</td><td>Home Depot, Lowe's</td><td>$15–30</td></tr>
      <tr><td>Wood chip mulch</td><td>3–5 cubic yards</td><td>Local arborists (often free), landscape suppliers</td><td>$0–150</td></tr>
      <tr><td>Gray-water safe soap</td><td>Dr. Bronner's Castile, Oasis, Ecos</td><td>Natural grocery stores, Amazon</td><td>Ongoing</td></tr>
    </tbody>
  </table>

  <h3>Key Reference Resources</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Oasis Design — Art Ludwig</h5>
      <p>The definitive gray water resource. "Create an Oasis with Greywater" book, branched drain fittings, free online guides.</p>
      <a href="https://www.oasisdesign.net">oasisdesign.net</a>
    </div>
    <div class="source-card">
      <h5>Tank Depot</h5>
      <p>Large national selection of poly tanks in all sizes. Good for comparing Tank 1 and Tank 2 options side by side.</p>
      <a href="https://www.tank-depot.com">tank-depot.com</a>
    </div>
    <div class="source-card">
      <h5>Plastic Mart</h5>
      <p>Comprehensive poly tank selection, phone quotes for freight, knowledgeable staff for sizing questions.</p>
      <a href="https://www.plastic-mart.com">plastic-mart.com</a>
    </div>
    <div class="source-card">
      <h5>Camping World / RV Supply</h5>
      <p>Toilets, vent caps, dump fittings, hoses, and all RV-compatible waste hardware.</p>
      <a href="https://www.campingworld.com">campingworld.com</a>
    </div>
    <div class="source-card">
      <h5>McMaster-Carr</h5>
      <p>Industrial fittings, cam-lock couplings, valves. Best source for quality plumbing hardware at reasonable prices.</p>
      <a href="https://www.mcmaster.com">mcmaster.com</a>
    </div>
    <div class="source-card">
      <h5>Ferguson Plumbing Supply</h5>
      <p>Professional plumbing supply, national network of branches. Better pricing than big box for PVC pipe and fittings in quantity.</p>
      <a href="https://www.ferguson.com">ferguson.com</a>
    </div>
  </div>
</div>

<!-- SECTION 11: COSTS -->
<div class="section">
  <div class="section-label">Section 11</div>
  <h2>Cost Summary</h2>
  <table>
    <thead>
      <tr><th>Component</th><th>Low</th><th>High</th></tr>
    </thead>
    <tbody>
      <tr><td>Tank 1 — 300 gal low-profile poly</td><td>$400</td><td>$800</td></tr>
      <tr><td>Tank 2 — 500 gal above-ground poly</td><td>$300</td><td>$600</td></tr>
      <tr><td>Single-axle trailer (used)</td><td>$800</td><td>$3,000</td></tr>
      <tr><td>Toilet (RV low-flush)</td><td>$80</td><td>$200</td></tr>
      <tr><td>Black water plumbing &amp; fittings</td><td>$150</td><td>$300</td></tr>
      <tr><td>Gray water system (pipe, fittings, filter)</td><td>$150</td><td>$300</td></tr>
      <tr><td>Grease trap</td><td>$40</td><td>$100</td></tr>
      <tr><td>Mulch (wood chips)</td><td>$0</td><td>$150</td></tr>
      <tr><td>Miscellaneous hardware</td><td>$50</td><td>$150</td></tr>
    </tbody>
  </table>
  <div class="cost-total">
    <span>Total Estimated System Cost</span>
    <span>$1,970 – $5,600</span>
  </div>
  <p>The wide range is driven primarily by the trailer cost — a used trailer in good condition dramatically reduces the total. The tank, plumbing, and gray water components alone run $1,170–$2,600 without the trailer.</p>
  <div class="callout">
    <strong>Ongoing Costs</strong>
    Primary ongoing cost is dump station fees — typically $10–$25 per visit, roughly every 2 years for 2 people. Carbon vent cap replacement: ~$15 annually. Gray-water safe soap: modest premium over conventional products. Mulch replenishment: free if sourced from local arborists.
  </div>
</div>

<!-- SECTION 12: PERMITTING -->
<div class="section">
  <div class="section-label">Section 12</div>
  <h2>Permitting Notes</h2>
  <p class="lead">This system is designed to minimize permit exposure, but regulations vary significantly by state and county. Here is how the system maps to typical regulatory categories.</p>

  <table>
    <thead>
      <tr><th>Component</th><th>Regulatory Category</th><th>Typical Permit Requirement</th></tr>
    </thead>
    <tbody>
      <tr><td>Tank 1 (portable holding tank)</td><td>RV/portable sanitation</td><td>Generally none — treated like an RV black water tank</td></tr>
      <tr><td>Tank 2 (above-ground, no ground discharge)</td><td>Above-ground storage</td><td>Generally none — no ground penetration</td></tr>
      <tr><td>Gray water branched drain to mulch basins</td><td>Gray water reuse / irrigation</td><td>Most states: none for single residence under certain flow volumes</td></tr>
      <tr><td>Kitchen gray water with grease trap</td><td>Same as above</td><td>Generally same as gray water reuse</td></tr>
      <tr><td>Tank 2 effluent to fruit trees (drip)</td><td>Effluent irrigation / land application</td><td>Varies — most rural jurisdictions allow without permit if contained on property</td></tr>
    </tbody>
  </table>

  <div class="callout warning">
    <strong>Always Verify Locally</strong>
    Waste management regulation is hyper-local. Always contact your county environmental health or sanitation department before installation. The single most useful call you can make is to ask: "I am planning to install a portable holding tank that will be hauled off-site periodically, with gray water going to surface irrigation. What permits do I need?" Framing it this way — emphasizing portability and above-ground installation — typically results in a much simpler conversation than asking about septic systems.
  </div>

  <h3>How to Frame the Conversation with Regulators</h3>
  <ul class="checklist">
    <li>Emphasize the portable, temporary nature of Tank 1 — it's an RV-style holding tank on a trailer</li>
    <li>Emphasize that Tank 2 has no ground discharge — all effluent stays above grade</li>
    <li>Frame gray water as irrigation water management, not sewage disposal</li>
    <li>Reference the temporary/seasonal nature of the structure if applicable</li>
    <li>Ask specifically about gray water reuse regulations — many states have explicit simplified pathways</li>
  </ul>

  <div class="callout green">
    <strong>The Strongest Argument</strong>
    Nothing in this system discharges to groundwater, waterways, or neighboring properties. The entire waste stream is either hauled off-site or used beneficially on-site as irrigation. This framing aligns with the actual public health purpose of waste regulation — protecting water quality — and tends to be received constructively by regulators.
  </div>
</div>

</div><!-- end content -->

<div style="background:#3d2b1f;color:#d4b483;text-align:center;padding:32px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:2px;">
  OFF-GRID WASTE &amp; WATER MANAGEMENT — FIELD GUIDE · FOR 2-PERSON TEMPORARY YURT INSTALLATION
</div>
`;

export default function WasteWaterPage() {
  return (
    <div
      className="waste-water"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
