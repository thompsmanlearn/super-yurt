import type { Metadata } from "next";
import "./fresh-water.css";

export const metadata: Metadata = {
  title: "Super Yurt — Fresh Water System",
};

const html = `
<!-- COVER -->
<div class="cover">
  <div class="cover-tag">Off-Grid Living Systems — Water Guide 2026</div>
  <h1>Fresh Water<br><em>Supply &amp; Collection</em></h1>
  <div class="cover-sub">Trailer-hauled modular storage, rainwater collection, solar water heating, and propane backup — a complete off-grid water system for two people.</div>
  <div class="cover-stats">
    <div class="stat">
      <div class="stat-num">1,000</div>
      <div class="stat-label">gallons per load</div>
    </div>
    <div class="stat">
      <div class="stat-num">~50</div>
      <div class="stat-label">days per haul (no rain)</div>
    </div>
    <div class="stat">
      <div class="stat-num">165</div>
      <div class="stat-label">gallons per inch of rain</div>
    </div>
    <div class="stat">
      <div class="stat-num">5</div>
      <div class="stat-label">modular tanks</div>
    </div>
  </div>
</div>

<!-- TOC -->
<div class="toc">
  <div class="toc-head">Contents</div>
  <a href="#overview"><span>01</span>System Overview</a>
  <a href="#trailer"><span>02</span>Trailer &amp; Tank Configuration</a>
  <a href="#layout"><span>03</span>Trailer Deck Layout</a>
  <a href="#manifold"><span>04</span>Manifold &amp; Plumbing</a>
  <a href="#rainwater"><span>05</span>Rainwater Collection</a>
  <a href="#solar"><span>06</span>Solar Water Heating</a>
  <a href="#propane"><span>07</span>Propane Backup Heater</a>
  <a href="#stove"><span>08</span>Propane Cook Stove</a>
  <a href="#pump"><span>09</span>Pressure Pump &amp; Distribution</a>
  <a href="#fixtures"><span>10</span>Sink &amp; Fixtures</a>
  <a href="#intervals"><span>11</span>Haul Intervals</a>
  <a href="#sources"><span>12</span>Sources &amp; Suppliers</a>
  <a href="#cost"><span>13</span>Cost Summary</a>
</div>

<div class="wrap">

<!-- ── 01 OVERVIEW ── -->
<div class="section" id="overview">
  <div class="section-tag">Section 01</div>
  <h2>System Overview</h2>
  <p class="lead">A modular trailer-based storage system that hauls 1,000 gallons per trip, supplemented by roof rainwater collection — reducing or eliminating haul trips during wet seasons.</p>

  <div class="diagram">
    <div class="diagram-title">Complete Fresh Water System — Flow Diagram</div>
    <svg viewBox="0 0 820 480" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:820px;display:block;margin:0 auto;">
      <defs>
        <marker id="aw" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#3a7ca8"/>
        </marker>
        <marker id="ag" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#4e7a5a"/>
        </marker>
        <marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#6ab0cc"/>
        </marker>
        <marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#b84a28"/>
        </marker>
      </defs>

      <!-- FILL SOURCE -->
      <rect x="20" y="20" width="130" height="52" rx="6" fill="#2e4a5a"/>
      <text x="85" y="42" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Fill Station</text>
      <text x="85" y="58" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a8cfe0">municipal / well</text>
      <line x1="150" y1="46" x2="200" y2="46" stroke="#3a7ca8" stroke-width="2.5" marker-end="url(#aw)"/>

      <!-- TRAILER TANKS -->
      <rect x="200" y="10" width="260" height="72" rx="8" fill="#1a2e3b" stroke="#3a7ca8" stroke-width="2"/>
      <text x="330" y="34" text-anchor="middle" font-family="Georgia" font-size="14" fill="white">Tandem Axle Trailer</text>
      <text x="330" y="52" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5aafd4">5 × 200-gal horizontal leg tanks</text>
      <text x="330" y="67" text-anchor="middle" font-family="Courier New" font-size="10" fill="#a8cfe0">1,000 gal · 10,000 lb GVWR</text>

      <!-- Truck icon suggestion -->
      <rect x="20" y="90" width="130" height="30" rx="4" fill="#1a2e3b" opacity="0.5"/>
      <text x="85" y="110" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5aafd4">F-350 / Ram 3500</text>
      <text x="85" y="80" text-anchor="middle" font-family="Courier New" font-size="9" fill="#3a7ca8">tow vehicle</text>

      <!-- Arrow from trailer down to manifold -->
      <line x1="330" y1="82" x2="330" y2="130" stroke="#3a7ca8" stroke-width="2.5" marker-end="url(#aw)"/>
      <text x="342" y="110" font-family="Courier New" font-size="9" fill="#3a7ca8">gravity feed</text>
      <text x="342" y="122" font-family="Courier New" font-size="9" fill="#3a7ca8">+ cam-lock</text>

      <!-- RAINWATER -->
      <rect x="560" y="10" width="230" height="72" rx="8" fill="#1a4a30" stroke="#4e7a5a" stroke-width="2"/>
      <text x="675" y="33" text-anchor="middle" font-family="Georgia" font-size="14" fill="white">Yurt Roof Catchment</text>
      <text x="675" y="51" text-anchor="middle" font-family="Courier New" font-size="10" fill="#80c090">~265 sq ft · 165 gal/inch of rain</text>
      <text x="675" y="66" text-anchor="middle" font-family="Courier New" font-size="10" fill="#80c090">first flush diverter → sediment filter</text>

      <!-- Rain buffer tank -->
      <rect x="590" y="110" width="170" height="52" rx="6" fill="#1a4a30" stroke="#4e7a5a" stroke-width="1.5"/>
      <text x="675" y="131" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">Rainwater Buffer</text>
      <text x="675" y="148" text-anchor="middle" font-family="Courier New" font-size="9" fill="#80c090">250-gal fixed poly tank</text>
      <line x1="675" y1="82" x2="675" y2="110" stroke="#4e7a5a" stroke-width="2" marker-end="url(#ag)"/>
      <line x1="590" y1="136" x2="465" y2="155" stroke="#4e7a5a" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#ag)"/>
      <text x="510" y="148" font-family="Courier New" font-size="8" fill="#4e7a5a">overflow feeds trailer</text>

      <!-- MANIFOLD / PUMP -->
      <rect x="210" y="130" width="240" height="52" rx="6" fill="#2e4a5a"/>
      <text x="330" y="152" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">12V Demand Pump</text>
      <text x="330" y="168" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a8cfe0">Seaflo / Shurflo · accumulator · 5-micron filter</text>

      <!-- Line from pump down -->
      <line x1="330" y1="182" x2="330" y2="218" stroke="#3a7ca8" stroke-width="2.5" marker-end="url(#aw)"/>

      <!-- COLD / HOT SPLIT -->
      <rect x="240" y="218" width="180" height="38" rx="5" fill="#2e4a5a"/>
      <text x="330" y="234" text-anchor="middle" font-family="Courier New" font-size="10" fill="#a8cfe0">COLD / HOT SPLIT</text>
      <text x="330" y="248" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5aafd4">cold line → fixtures direct</text>

      <!-- Cold to fixtures -->
      <line x1="240" y1="237" x2="140" y2="280" stroke="#5aafd4" stroke-width="2" marker-end="url(#aw)"/>
      <rect x="20" y="278" width="120" height="38" rx="5" fill="#1a2e3b"/>
      <text x="80" y="294" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5aafd4">COLD FIXTURES</text>
      <text x="80" y="307" text-anchor="middle" font-family="Courier New" font-size="8" fill="#a8cfe0">sink · shower · toilet</text>

      <!-- Hot line to solar -->
      <line x1="330" y1="256" x2="330" y2="300" stroke="#b84a28" stroke-width="2" marker-end="url(#ah)"/>

      <!-- SOLAR HEATER -->
      <rect x="210" y="300" width="240" height="52" rx="6" fill="#4a2010" stroke="#b84a28" stroke-width="1.5"/>
      <text x="330" y="322" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Solar Batch Heater</text>
      <text x="330" y="338" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0a080">primary · DIY batch collector · free fuel</text>
      <line x1="330" y1="352" x2="330" y2="390" stroke="#b84a28" stroke-width="2" marker-end="url(#ah)"/>

      <!-- PROPANE BACKUP -->
      <rect x="210" y="390" width="240" height="52" rx="6" fill="#3a1008" stroke="#b84a28" stroke-width="1.5" stroke-dasharray="5,3"/>
      <text x="330" y="412" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Propane Tankless</text>
      <text x="330" y="428" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0a080">backup · Eccotemp L10 · outdoor mount</text>
      <line x1="330" y1="442" x2="330" y2="466" stroke="#b84a28" stroke-width="2" marker-end="url(#ah)"/>

      <!-- HOT FIXTURES -->
      <rect x="240" y="458" width="180" height="18" rx="4" fill="#1a2e3b"/>
      <text x="330" y="471" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0a080">HOT WATER → sink · shower</text>

      <!-- PROPANE STOVE (separate) -->
      <rect x="560" y="200" width="230" height="52" rx="6" fill="#3a1008" stroke="#c9a96e" stroke-width="1.5"/>
      <text x="675" y="222" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Outdoor Cook Stove</text>
      <text x="675" y="238" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">Camp Chef Explorer · 2 × 30,000 BTU</text>
      <text x="675" y="252" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">shared propane tank</text>

      <!-- Shared propane tank -->
      <rect x="590" y="280" width="170" height="38" rx="5" fill="#4a2010" stroke="#c9a96e" stroke-width="1"/>
      <text x="675" y="298" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">5-gal propane tank</text>
      <text x="675" y="311" text-anchor="middle" font-family="Courier New" font-size="9" fill="#c9a96e">shared: heater + stove</text>
      <line x1="675" y1="252" x2="675" y2="280" stroke="#c9a96e" stroke-width="1.5" stroke-dasharray="4,2"/>
      <line x1="450" y1="420" x2="590" y2="298" stroke="#c9a96e" stroke-width="1.5" stroke-dasharray="4,2"/>

      <!-- Outside zone label -->
      <rect x="540" y="185" width="270" height="150" rx="6" fill="none" stroke="#c9a96e" stroke-width="1" stroke-dasharray="6,3" opacity="0.5"/>
      <text x="675" y="200" text-anchor="middle" font-family="Courier New" font-size="9" fill="#c9a96e" letter-spacing="2">OUTSIDE YURT</text>

      <!-- Legend -->
      <line x1="20" y1="450" x2="50" y2="450" stroke="#3a7ca8" stroke-width="2"/>
      <text x="56" y="454" font-family="Courier New" font-size="9" fill="#3a7ca8">cold water</text>
      <line x1="120" y1="450" x2="150" y2="450" stroke="#b84a28" stroke-width="2"/>
      <text x="156" y="454" font-family="Courier New" font-size="9" fill="#b84a28">hot water</text>
      <line x1="220" y1="450" x2="250" y2="450" stroke="#4e7a5a" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="256" y="454" font-family="Courier New" font-size="9" fill="#4e7a5a">rainwater</text>
      <line x1="320" y1="450" x2="350" y2="450" stroke="#c9a96e" stroke-width="1.5" stroke-dasharray="4,2"/>
      <text x="356" y="454" font-family="Courier New" font-size="9" fill="#c9a96e">propane</text>
    </svg>
  </div>
</div>

<!-- ── 02 TRAILER & TANKS ── -->
<div class="section" id="trailer">
  <div class="section-tag">Section 02</div>
  <h2>Trailer &amp; Tank Configuration</h2>
  <p class="lead">A tandem axle trailer rated at 10,000 lb GVWR carries five 200-gallon horizontal leg tanks — 1,000 gallons total — well within the towing capacity of a one-ton truck.</p>

  <h3>Weight Analysis</h3>
  <table>
    <thead><tr><th>Item</th><th>Weight</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td>5 × 200 gal of water</td><td>8,340 lbs</td><td>At 8.34 lbs/gallon</td></tr>
      <tr><td>5 × tank shells</td><td>~300 lbs</td><td>~60 lbs each empty</td></tr>
      <tr><td>Tandem axle trailer</td><td>~1,200 lbs</td><td>16–18 ft flatbed</td></tr>
      <tr><td>Manifold plumbing</td><td>~60 lbs</td><td>Pipe, valves, fittings</td></tr>
      <tr><td><strong>Total loaded</strong></td><td><strong>~9,900 lbs</strong></td><td><strong>Within 10,000 lb GVWR with margin</strong></td></tr>
    </tbody>
  </table>

  <h3>Why Horizontal Leg Tanks</h3>
  <p>Horizontal leg tanks are specifically engineered for trailer mounting. They have molded-in legs that stabilize the tank on a flat deck, steel hoop locators for tie-down bands, translucent walls with graduated gallon indicators, and slosh-proof lids. All are manufactured from FDA-approved food-grade polyethylene with UV inhibitors — safe for potable water storage and resistant to sun damage over years of outdoor use.</p>

  <div class="two-col">
    <div>
      <h4>Each Tank — Key Specs</h4>
      <ul class="list">
        <li>Capacity: 200 gallons</li>
        <li>Typical dimensions: ~72"L × 30"W × 30"H</li>
        <li>Empty weight: ~60 lbs</li>
        <li>Full weight: ~1,728 lbs</li>
        <li>Material: FDA food-grade HDPE, UV-stabilized</li>
        <li>Lid: 8" slosh-proof threaded opening</li>
        <li>Fittings: 2" bulkhead outlet, 1.5" inlet</li>
        <li>Tie-down: steel hoop locators molded in</li>
        <li>Translucent walls: see water level without opening</li>
      </ul>
    </div>
    <div>
      <h4>Trailer Specs</h4>
      <ul class="list">
        <li>GVWR: 10,000 lb tandem axle</li>
        <li>Deck: 16–18 ft × 7 ft flatbed</li>
        <li>Axles: 2 × 5,200 lb rated</li>
        <li>Brakes: electric trailer brakes required at this weight</li>
        <li>Tow vehicle: F-350 / Ram 3500 / Silverado 3500</li>
        <li>Hitch: 2-5/16" conventional ball or goose neck</li>
        <li>Safety chains: required</li>
        <li>Tie-downs: 2 steel hoop bands per tank minimum</li>
      </ul>
    </div>
  </div>

  <div class="callout amber">
    <strong>Electric Trailer Brakes</strong>
    At 9,900 lbs loaded weight, electric trailer brakes are legally required in most US states and essential for safety. Ensure your tow vehicle has a brake controller installed before hauling a full load. This is not optional at this weight class.
  </div>
</div>

<!-- ── 03 LAYOUT ── -->
<div class="section" id="layout">
  <div class="section-tag">Section 03</div>
  <h2>Trailer Deck Layout</h2>

  <div class="diagram">
    <div class="diagram-title">Tandem Axle Trailer — Top View with Tank Placement</div>
    <svg viewBox="0 0 720 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;display:block;margin:0 auto;">
      <!-- Trailer outline -->
      <rect x="40" y="40" width="620" height="180" rx="6" fill="#f0f5f8" stroke="#2e4a5a" stroke-width="2.5"/>

      <!-- Axles -->
      <rect x="380" y="220" width="140" height="10" rx="3" fill="#1a2e3b"/>
      <rect x="540" y="220" width="140" height="10" rx="3" fill="#1a2e3b"/>
      <text x="450" y="250" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2e4a5a">AXLE 1</text>
      <text x="610" y="250" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2e4a5a">AXLE 2</text>

      <!-- Wheels -->
      <ellipse cx="390" cy="225" rx="12" ry="8" fill="#1a2e3b"/>
      <ellipse cx="510" cy="225" rx="12" ry="8" fill="#1a2e3b"/>
      <ellipse cx="550" cy="225" rx="12" ry="8" fill="#1a2e3b"/>
      <ellipse cx="670" cy="225" rx="12" ry="8" fill="#1a2e3b"/>

      <!-- Hitch -->
      <rect x="10" y="122" width="32" height="16" rx="3" fill="#2e4a5a"/>
      <text x="26" y="148" text-anchor="middle" font-family="Courier New" font-size="8" fill="#2e4a5a">hitch</text>

      <!-- Five tanks -->
      <!-- Tank 1 -->
      <rect x="60" y="58" width="108" height="144" rx="5" fill="#3a7ca8" opacity="0.2" stroke="#3a7ca8" stroke-width="1.5"/>
      <rect x="64" y="62" width="100" height="136" rx="3" fill="rgba(58,124,168,0.1)"/>
      <!-- Water level indicator lines -->
      <line x1="64" y1="100" x2="164" y2="100" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="64" y1="130" x2="164" y2="130" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="64" y1="160" x2="164" y2="160" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <text x="114" y="118" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1a2e3b" font-weight="bold">T1</text>
      <text x="114" y="133" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2e4a5a">200 gal</text>
      <!-- Lid -->
      <ellipse cx="114" cy="62" rx="16" ry="6" fill="#5aafd4" stroke="#3a7ca8" stroke-width="1"/>
      <text x="114" y="65" text-anchor="middle" font-family="Courier New" font-size="7" fill="white">LID</text>

      <!-- Tank 2 -->
      <rect x="178" y="58" width="108" height="144" rx="5" fill="#3a7ca8" opacity="0.2" stroke="#3a7ca8" stroke-width="1.5"/>
      <line x1="182" y1="100" x2="282" y2="100" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="182" y1="130" x2="282" y2="130" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="182" y1="160" x2="282" y2="160" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <text x="232" y="118" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1a2e3b" font-weight="bold">T2</text>
      <text x="232" y="133" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2e4a5a">200 gal</text>
      <ellipse cx="232" cy="62" rx="16" ry="6" fill="#5aafd4" stroke="#3a7ca8" stroke-width="1"/>
      <text x="232" y="65" text-anchor="middle" font-family="Courier New" font-size="7" fill="white">LID</text>

      <!-- Tank 3 -->
      <rect x="296" y="58" width="108" height="144" rx="5" fill="#3a7ca8" opacity="0.2" stroke="#3a7ca8" stroke-width="1.5"/>
      <line x1="300" y1="100" x2="400" y2="100" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="300" y1="130" x2="400" y2="130" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="300" y1="160" x2="400" y2="160" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <text x="350" y="118" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1a2e3b" font-weight="bold">T3</text>
      <text x="350" y="133" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2e4a5a">200 gal</text>
      <ellipse cx="350" cy="62" rx="16" ry="6" fill="#5aafd4" stroke="#3a7ca8" stroke-width="1"/>
      <text x="350" y="65" text-anchor="middle" font-family="Courier New" font-size="7" fill="white">LID</text>

      <!-- Tank 4 -->
      <rect x="414" y="58" width="108" height="144" rx="5" fill="#3a7ca8" opacity="0.2" stroke="#3a7ca8" stroke-width="1.5"/>
      <line x1="418" y1="100" x2="518" y2="100" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="418" y1="130" x2="518" y2="130" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="418" y1="160" x2="518" y2="160" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <text x="468" y="118" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1a2e3b" font-weight="bold">T4</text>
      <text x="468" y="133" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2e4a5a">200 gal</text>
      <ellipse cx="468" cy="62" rx="16" ry="6" fill="#5aafd4" stroke="#3a7ca8" stroke-width="1"/>
      <text x="468" y="65" text-anchor="middle" font-family="Courier New" font-size="7" fill="white">LID</text>

      <!-- Tank 5 -->
      <rect x="532" y="58" width="108" height="144" rx="5" fill="#3a7ca8" opacity="0.2" stroke="#3a7ca8" stroke-width="1.5"/>
      <line x1="536" y1="100" x2="636" y2="100" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="536" y1="130" x2="636" y2="130" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <line x1="536" y1="160" x2="636" y2="160" stroke="#3a7ca8" stroke-width="0.5" opacity="0.4"/>
      <text x="586" y="118" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1a2e3b" font-weight="bold">T5</text>
      <text x="586" y="133" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2e4a5a">200 gal</text>
      <ellipse cx="586" cy="62" rx="16" ry="6" fill="#5aafd4" stroke="#3a7ca8" stroke-width="1"/>
      <text x="586" y="65" text-anchor="middle" font-family="Courier New" font-size="7" fill="white">LID</text>

      <!-- Manifold pipe along bottom -->
      <rect x="55" y="194" width="595" height="8" rx="4" fill="#1a2e3b"/>
      <text x="350" y="213" text-anchor="middle" font-family="Courier New" font-size="9" fill="#1a2e3b">manifold pipe (1.5" PVC) with individual ball valves per tank</text>

      <!-- Individual valve dots -->
      <circle cx="114" cy="198" r="5" fill="#5aafd4" stroke="#1a2e3b" stroke-width="1.5"/>
      <circle cx="232" cy="198" r="5" fill="#5aafd4" stroke="#1a2e3b" stroke-width="1.5"/>
      <circle cx="350" cy="198" r="5" fill="#5aafd4" stroke="#1a2e3b" stroke-width="1.5"/>
      <circle cx="468" cy="198" r="5" fill="#5aafd4" stroke="#1a2e3b" stroke-width="1.5"/>
      <circle cx="586" cy="198" r="5" fill="#5aafd4" stroke="#1a2e3b" stroke-width="1.5"/>

      <!-- Master shutoff + cam-lock at trailer edge -->
      <rect x="640" y="188" width="18" height="20" rx="3" fill="#b84a28"/>
      <text x="650" y="222" text-anchor="middle" font-family="Courier New" font-size="8" fill="#b84a28">master</text>
      <text x="650" y="232" text-anchor="middle" font-family="Courier New" font-size="8" fill="#b84a28">shutoff</text>
      <text x="350" y="295" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2e4a5a">total capacity: 1,000 gal · loaded weight: ~9,900 lbs · trailer: 10,000 lb GVWR tandem axle</text>
      <text x="350" y="310" text-anchor="middle" font-family="Courier New" font-size="9" fill="#3a7ca8">steel hoop tie-down bands: 2 per tank · cam-lock quick-connect at trailer edge connects to yurt supply line</text>
    </svg>
  </div>
</div>

<!-- ── 04 MANIFOLD ── -->
<div class="section" id="manifold">
  <div class="section-tag">Section 04</div>
  <h2>Manifold &amp; Plumbing</h2>
  <p class="lead">A simple gravity-fed manifold connects all five tanks to a single outlet. Individual ball valves allow partial loads — fill one, two, or all five tanks depending on need.</p>

  <h3>Manifold Design</h3>
  <ul class="list">
    <li><strong>Pipe size:</strong> 1.5" PVC or polyethylene running the full trailer length</li>
    <li><strong>Per-tank connection:</strong> 2" tank bulkhead fitting → 2" to 1.5" reducer → individual ball valve → manifold</li>
    <li><strong>Master shutoff:</strong> 1.5" ball valve at the trailer edge, accessible from outside</li>
    <li><strong>Cam-lock quick-connect:</strong> 1.5" cam-lock coupling at the trailer outlet — same fitting type used in the waste system, connects to the yurt supply line in seconds without tools</li>
    <li><strong>Pressure relief:</strong> small vent on the manifold prevents vacuum lock when draining</li>
    <li><strong>Sight gauges:</strong> translucent tank walls allow visual level reading from outside — no gauges needed</li>
  </ul>

  <h3>Connection to the Yurt</h3>
  <p>The trailer parks adjacent to the yurt and connects via a 1.5" flexible hose to the yurt's pressure pump inlet. The trailer should be parked level or very slightly uphill from the pump to assist gravity flow. The 12V demand pump then pressurizes the yurt plumbing system from the trailer supply.</p>

  <div class="callout">
    <strong>Fill Station Protocol</strong>
    At a fill source, connect a standard garden hose to each tank lid individually, or use a hose splitter to fill two tanks simultaneously. At 5 GPM fill rate, one tank fills in about 40 minutes. All five tanks fill in approximately 3–4 hours. A 12V transfer pump speeds this to 30–60 minutes total.
  </div>
</div>

<!-- ── 05 RAINWATER ── -->
<div class="section" id="rainwater">
  <div class="section-tag">Section 05</div>
  <h2>Rainwater Collection</h2>
  <p class="lead">A 20-foot yurt roof provides ~265 square feet of effective catchment — collecting approximately 165 gallons per inch of rainfall.</p>

  <h3>Catchment Calculation</h3>
  <table>
    <thead><tr><th>Rainfall Event</th><th>Gallons Collected</th><th>Days of Water Replaced</th></tr></thead>
    <tbody>
      <tr><td>0.5" (light rain)</td><td>~83 gallons</td><td>~4 days</td></tr>
      <tr><td>1" (moderate rain)</td><td>~165 gallons</td><td>~8 days</td></tr>
      <tr><td>2" (good rain)</td><td>~330 gallons</td><td>~16 days</td></tr>
      <tr><td>4" (wet month)</td><td>~660 gallons</td><td>~33 days</td></tr>
      <tr><td>8" (very wet month)</td><td>~1,320 gallons</td><td>Full tank refill</td></tr>
    </tbody>
  </table>

  <div class="diagram">
    <div class="diagram-title">Rainwater Collection — Component Flow</div>
    <svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;display:block;margin:0 auto;">
      <defs>
        <marker id="ard" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#4e7a5a"/>
        </marker>
      </defs>

      <!-- Rain drops -->
      <g fill="#6ab0cc" opacity="0.6">
        <ellipse cx="100" cy="18" rx="4" ry="6"/>
        <ellipse cx="200" cy="12" rx="4" ry="6"/>
        <ellipse cx="300" cy="18" rx="4" ry="6"/>
        <ellipse cx="400" cy="12" rx="4" ry="6"/>
        <ellipse cx="500" cy="18" rx="4" ry="6"/>
        <ellipse cx="150" cy="8" rx="3" ry="5"/>
        <ellipse cx="350" cy="8" rx="3" ry="5"/>
        <ellipse cx="450" cy="12" rx="3" ry="5"/>
      </g>

      <!-- Yurt roof -->
      <path d="M 60 80 L 360 40 L 660 80" fill="#c9a96e" stroke="#8b5e3c" stroke-width="2.5"/>
      <text x="360" y="68" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5c3820">YURT ROOF — ~265 sq ft catchment</text>

      <!-- Gutter -->
      <rect x="55" y="80" width="610" height="10" rx="5" fill="#2e4a5a"/>
      <text x="360" y="105" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2e4a5a">circular gutter at roof-to-wall junction</text>

      <!-- Downspout -->
      <rect x="340" y="90" width="16" height="35" rx="3" fill="#1a2e3b"/>
      <text x="370" y="112" font-family="Courier New" font-size="9" fill="#1a2e3b">downspout</text>

      <!-- First flush diverter -->
      <rect x="315" y="125" width="70" height="40" rx="5" fill="#2e4a5a" stroke="#4e7a5a" stroke-width="1.5"/>
      <text x="350" y="141" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">FIRST FLUSH</text>
      <text x="350" y="155" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a8cfe0">DIVERTER</text>
      <text x="350" y="180" text-anchor="middle" font-family="Courier New" font-size="8" fill="#4e7a5a">discards first 2.5 gal per rain event</text>

      <!-- Diverted dirty water down -->
      <line x1="348" y1="165" x2="310" y2="220" stroke="#8b5e3c" stroke-width="1.5" stroke-dasharray="4,2"/>
      <text x="270" y="232" font-family="Courier New" font-size="8" fill="#8b5e3c">discard /</text>
      <text x="270" y="244" font-family="Courier New" font-size="8" fill="#8b5e3c">percolate</text>

      <!-- Sediment filter -->
      <rect x="440" y="125" width="80" height="40" rx="5" fill="#1a4a30" stroke="#4e7a5a" stroke-width="1.5"/>
      <text x="480" y="141" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">SEDIMENT</text>
      <text x="480" y="155" text-anchor="middle" font-family="Courier New" font-size="9" fill="#80c090">FILTER</text>
      <text x="480" y="180" text-anchor="middle" font-family="Courier New" font-size="8" fill="#4e7a5a">mesh screen removes debris</text>
      <line x1="385" y1="145" x2="440" y2="145" stroke="#4e7a5a" stroke-width="2" marker-end="url(#ard)"/>

      <!-- Buffer tank -->
      <rect x="560" y="110" width="120" height="70" rx="6" fill="#1a4a30" stroke="#4e7a5a" stroke-width="2"/>
      <text x="620" y="138" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">Buffer</text>
      <text x="620" y="154" text-anchor="middle" font-family="Courier New" font-size="9" fill="#80c090">Tank</text>
      <text x="620" y="170" text-anchor="middle" font-family="Courier New" font-size="9" fill="#80c090">250 gal</text>
      <line x1="520" y1="145" x2="560" y2="145" stroke="#4e7a5a" stroke-width="2" marker-end="url(#ard)"/>

      <!-- From buffer to trailer manifold -->
      <line x1="560" y1="175" x2="420" y2="220" stroke="#4e7a5a" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#ard)"/>
      <text x="450" y="215" font-family="Courier New" font-size="8" fill="#4e7a5a">gravity overflow</text>
      <text x="450" y="226" font-family="Courier New" font-size="8" fill="#4e7a5a">to trailer tanks</text>

      <!-- Trailer tank icon -->
      <rect x="320" y="220" width="100" height="32" rx="4" fill="#1a2e3b" stroke="#3a7ca8" stroke-width="1.5"/>
      <text x="370" y="241" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5aafd4">trailer tanks</text>
    </svg>
  </div>

  <h3>Gutter System for a Yurt</h3>
  <p>A yurt's conical roof presents a unique gutter challenge — there are no eaves in the traditional sense. The canvas roof meets the khana wall at the tension band level. Two practical solutions:</p>
  <ul class="list">
    <li><strong>Drip-edge gutter strip:</strong> A flexible rubber or vinyl gutter strip attached at the roof-to-wall junction, running the full circumference, directing water to one or two downspout points. Pond liner strip material works well and costs very little.</li>
    <li><strong>Ground-level collection ring:</strong> A shallow circular channel at the base of the platform perimeter, lined with HDPE pond liner, directing runoff to a collection sump. Simpler — no roof attachment needed.</li>
  </ul>

  <h3>Filtration Stages</h3>
  <table>
    <thead><tr><th>Stage</th><th>Filter Type</th><th>Purpose</th><th>Cost</th></tr></thead>
    <tbody>
      <tr><td>Pre-storage</td><td>Mesh screen at downspout</td><td>Removes leaves, insects, large debris</td><td>$15–30</td></tr>
      <tr><td>First flush diverter</td><td>Standpipe diverter, ~2.5 gal</td><td>Discards first dirty flush of each rain event</td><td>$30–60</td></tr>
      <tr><td>Pre-pump</td><td>5-micron sediment cartridge</td><td>Removes fine particles before pump</td><td>$20–40</td></tr>
      <tr><td>Point of use</td><td>Activated carbon + 1-micron</td><td>Taste, odor, final polish at kitchen tap</td><td>$40–80</td></tr>
      <tr><td>Optional</td><td>UV sterilizer (12V inline)</td><td>Kills bacteria and viruses — recommended if rainwater is primary source</td><td>$60–150</td></tr>
    </tbody>
  </table>

  <div class="callout green">
    <strong>Rainwater as Primary in Wet Climates</strong>
    In climates averaging 1–2 inches of rain per week during wet season, rainwater collection alone can cover the full 20 gallon/day usage for months at a time. The trailer serves as backup capacity and the primary supply during dry season.
  </div>
</div>

<!-- ── 06 SOLAR HEATER ── -->
<div class="section" id="solar">
  <div class="section-tag">Section 06</div>
  <h2>Solar Water Heating — Primary</h2>
  <p class="lead">Solar handles 70–80% of hot water on sunny days essentially for free. The batch collector is the simplest and cheapest method — and the most appropriate starting point.</p>

  <h3>DIY Batch Collector — Under $120</h3>
  <p>A batch collector is simply a dark tank inside an insulated, glazed box. Water sits in the collector all day heating up. You use that heated water directly. The output feeds into the propane backup heater's cold water inlet — on sunny days the propane heater never fires because the incoming water is already hot.</p>

  <table>
    <thead><tr><th>Component</th><th>What to Get</th><th>Cost</th></tr></thead>
    <tbody>
      <tr><td>Collector tank</td><td>Old water heater tank from appliance shop (free) — paint black with high-temp spray paint</td><td>$0–20</td></tr>
      <tr><td>Collector box</td><td>Plywood box, 2×4 frame, sized to tank — prime and paint exterior</td><td>$20–40</td></tr>
      <tr><td>Glazing</td><td>Salvaged sliding glass door panes or 4mm twinwall polycarbonate sheet</td><td>$0–40</td></tr>
      <tr><td>Insulation</td><td>Rigid foam board R-10 on back and sides of box</td><td>$15–25</td></tr>
      <tr><td>Black tubing (alt.)</td><td>100 ft of 1/2" black polyethylene tubing coiled in box instead of tank</td><td>$40</td></tr>
      <tr><td><strong>Total</strong></td><td></td><td><strong>$40–120</strong></td></tr>
    </tbody>
  </table>

  <h3>Performance</h3>
  <ul class="list">
    <li>A 40-gallon batch tank heated on a sunny day reaches 120–150°F — more than enough for showers and dishes</li>
    <li>Water cools overnight — best used in the afternoon and evening after a full day of sun</li>
    <li>In summer, output can exceed 160°F — mix with cold water at the fixture to avoid scalding</li>
    <li>On cloudy days or in winter, the propane backup fires automatically when incoming water is below setpoint</li>
  </ul>

  <h3>Mounting</h3>
  <p>Mount the batch collector on a south-facing ground frame or post adjacent to the yurt — not on the yurt roof, which cannot support the weight of a water-filled tank. A simple angle-iron or timber frame set at your latitude angle works well. Cover with a simple rain shelter overhang on the north side to protect the insulation from weather.</p>

  <div class="callout amber">
    <strong>Scale Up If Desired</strong>
    The Duda Solar 150L passive thermosiphon system (~$400–500 on Amazon and dudadiesel.com) is a pre-built evacuated tube collector with a 40-gallon insulated storage tank — significantly more efficient than a batch collector and works in partial cloud. It is the step-up option when the DIY batch heater proves the concept.
  </div>
</div>

<!-- ── 07 PROPANE BACKUP ── -->
<div class="section" id="propane">
  <div class="section-tag">Section 07</div>
  <h2>Propane Tankless Water Heater — Backup</h2>
  <p class="lead">Since solar handles the majority of hot water, the propane unit only needs to boost or fill in on cloudy days. A smaller, cheaper unit is entirely sufficient.</p>

  <p>All propane appliances live outside the main yurt living space — mounted on a post or exterior wall with a simple rain shelter. This eliminates combustion gas concerns inside the yurt and keeps the interior simpler and safer.</p>

  <table>
    <thead><tr><th>Unit</th><th>GPM</th><th>Notes</th><th>Price</th><th>Source</th></tr></thead>
    <tbody>
      <tr><td><strong>Eccotemp L5</strong></td><td>1.5 GPM</td><td>Portable, battery ignition (2 D-cells), lightweight, outdoor mount, best as solar backup for a sink-only or low-flow setup</td><td>$100–140</td><td>eccotemp.com · Amazon</td></tr>
      <tr><td><strong>Eccotemp L10</strong></td><td>3.0 GPM</td><td>Provides enough hot water for a shower and a small sink simultaneously, battery ignition, outdoor rated — recommended for shower + sink</td><td>$150–200</td><td>eccotemp.com · Amazon</td></tr>
      <tr><td><strong>Camplux 3.18 GPM</strong></td><td>3.18 GPM</td><td>Popular, affordable, strong community support in off-grid forums, outdoor use</td><td>$120–160</td><td>camplux.com · Amazon</td></tr>
    </tbody>
  </table>

  <p>The <strong>Eccotemp L10</strong> is the recommended pick — it covers shower and sink simultaneously, mounts outdoors with no electrical requirement, and serves cleanly as a solar backup. On days when the batch collector delivers 130°F water, the L10 never fires at all.</p>
</div>

<!-- ── 08 STOVE ── -->
<div class="section" id="stove">
  <div class="section-tag">Section 08</div>
  <h2>Propane Cook Stove — Outdoor Kitchen</h2>
  <p class="lead">An outdoor propane cook stove on a simple covered platform adjacent to the yurt. Shares the same 5-gallon propane tank as the backup water heater via a dual-outlet manifold.</p>

  <table>
    <thead><tr><th>Stove</th><th>Burners</th><th>BTU</th><th>Notes</th><th>Price</th></tr></thead>
    <tbody>
      <tr><td><strong>Camp Chef Explorer</strong></td><td>2</td><td>30,000/burner</td><td>Best value for output, connects to large propane tank directly, adjustable legs for uneven ground, compatible with Camp Chef griddle/pizza oven accessories later</td><td>$140–160</td><td>campchef.com · REI · Amazon</td></tr>
      <tr><td>Coleman Cascade Classic</td><td>2</td><td>10,000/burner</td><td>Budget pick, compact tabletop, widely available, works with 1 lb canisters or adapter hose to 5-gal tank</td><td>$50–70</td><td>Walmart · Target · Amazon</td></tr>
    </tbody>
  </table>

  <h3>Shared Propane Infrastructure</h3>
  <p>Both the backup water heater and the cook stove run off a single <strong>5-gallon (40 lb) propane tank</strong> via a simple dual-outlet manifold with two regulators. This keeps the propane system consolidated and economical — a 5-gallon tank delivers considerably more BTUs per dollar than 1-lb canisters and lasts several weeks of normal cooking and backup water heating combined.</p>

  <ul class="list">
    <li><strong>POL to dual outlet manifold:</strong> ~$20 on Amazon — splits one tank to two appliances</li>
    <li><strong>Propane hoses:</strong> 10 ft hose for each appliance from the manifold — keep tank in one central outdoor location</li>
    <li><strong>Tank platform:</strong> simple low timber or concrete block platform keeps tank upright and stable</li>
    <li><strong>Rain shelter:</strong> a small roof over the outdoor kitchen area protects stove, heater, and tank — a 6×8 ft simple shed roof on posts costs $100–200 in materials</li>
  </ul>
</div>

<!-- ── 09 PUMP ── -->
<div class="section" id="pump">
  <div class="section-tag">Section 09</div>
  <h2>Pressure Pump &amp; Distribution</h2>

  <h3>12V Demand Pump</h3>
  <p>A 12V demand pump draws from the trailer manifold and pressurizes the yurt plumbing. It turns on automatically when a faucet opens and shuts off when closed — no manual switching required.</p>

  <table>
    <thead><tr><th>Pump</th><th>GPM / PSI</th><th>Amp Draw</th><th>Price</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Seaflo 33-Series</strong></td><td>3 GPM / 45 PSI</td><td>7A</td><td>$40–55</td><td>Budget pick, good reviews for light use, widely available on Amazon</td></tr>
      <tr><td><strong>Shurflo 4088</strong></td><td>3 GPM / 55 PSI</td><td>7.5A</td><td>$70–90</td><td>Industry standard — reliable, long-lasting, widely supported</td></tr>
      <tr><td>Remco Aquajet Variable Speed</td><td>3–5 GPM / 55 PSI</td><td>varies</td><td>$120–160</td><td>Quietest option — variable speed reduces cycling and noise</td></tr>
    </tbody>
  </table>

  <h3>Accumulator Tank</h3>
  <p>A small accumulator tank ($20–30) connected inline after the pump stores a reserve of pressurized water. This allows the sink to run briefly when the pump is off, reduces pump cycling, and smooths out pressure pulsing — making the system feel much more like household plumbing. A 24 oz accumulator is sufficient for a 2-person system.</p>

  <h3>Plumbing Distribution</h3>
  <ul class="list">
    <li><strong>Pipe:</strong> 1/2" PEX throughout — flexible, freeze-resistant, easy to work with, no soldering</li>
    <li><strong>Cold line:</strong> pump → accumulator → cold manifold → kitchen sink, shower cold, toilet</li>
    <li><strong>Hot line:</strong> pump → solar batch collector → propane backup heater → hot manifold → kitchen sink hot, shower hot</li>
    <li><strong>Shutoff valves:</strong> individual shutoff at each fixture for isolation</li>
    <li><strong>Trailer connection:</strong> 1.5" cam-lock at trailer edge → 1" flex hose → pump inlet</li>
  </ul>
</div>

<!-- ── 10 FIXTURES ── -->
<div class="section" id="fixtures">
  <div class="section-tag">Section 10</div>
  <h2>Sink &amp; Fixtures — Budget Options</h2>

  <h3>Sink</h3>
  <table>
    <thead><tr><th>Option</th><th>Notes</th><th>Price</th><th>Source</th></tr></thead>
    <tbody>
      <tr><td>Basic stainless single basin drop-in</td><td>Clean, durable, simple installation, works with standard vanity cutout</td><td>$35–60</td><td>Home Depot · Amazon</td></tr>
      <tr><td>IKEA BOHOLMEN single basin</td><td>Compact, practical, good quality for the price</td><td>$49</td><td>IKEA</td></tr>
      <tr><td><strong>Salvaged / thrift store</strong></td><td>Cast iron or enamel — free to $40 at Habitat ReStores and Facebook Marketplace. Most characterful option and fits the yurt aesthetic naturally</td><td>$0–40</td><td>Habitat ReStore · Facebook Marketplace</td></tr>
    </tbody>
  </table>

  <h3>Faucet</h3>
  <table>
    <thead><tr><th>Option</th><th>Notes</th><th>Price</th><th>Source</th></tr></thead>
    <tbody>
      <tr><td>Basic single-handle | kitchen style</td><td>Works with standard 35–55 PSI pump output, easy install</td><td>$30–60</td><td>Home Depot · Amazon</td></tr>
      <tr><td><strong>Foot pedal valve</strong></td><td>Hands-free — pump only runs when foot is on the pedal. Cuts water use 30–50%. Very practical for off-grid living and washing dishes</td><td>$60–100</td><td>Amazon (search "foot pedal faucet valve")</td></tr>
    </tbody>
  </table>

  <h3>Shower</h3>
  <ul class="list">
    <li><strong>Outdoor cedar slat shower enclosure</strong> — simple, beautiful, drains directly to gray water system. Cedar or teak slats, open top. Build cost $150–400 in materials.</li>
    <li><strong>RV-style low-flow showerhead</strong> — 1.5 GPM vs standard 2.5 GPM, cuts water use by 40%. $20–40 on Amazon or at Camping World.</li>
    <li><strong>Solar shower bag (backup)</strong> — 5-gallon black bag heats in sun to comfortable shower temperature. No pump, no propane, no power needed. $20–35 on Amazon or REI. Excellent backup when propane runs out.</li>
  </ul>

  <div class="callout green">
    <strong>Water Conservation Matters More Here Than Anywhere</strong>
    At 20 gallons/day per person, you're already well below average US household use of 80–100 gallons/day per person. A foot pedal faucet and low-flow showerhead together can push that to 10–12 gallons/day — potentially doubling haul intervals and halving rainwater collection requirements.
  </div>
</div>

<!-- ── 11 INTERVALS ── -->
<div class="section" id="intervals">
  <div class="section-tag">Section 11</div>
  <h2>Haul Intervals</h2>
  <p class="lead">At 20 gallons per day for two people, a full 1,000-gallon trailer load lasts approximately 50 days with no rainfall supplement.</p>

  <div class="interval-grid">
    <div class="interval-card">
      <div class="days">50</div>
      <div class="days-unit">days</div>
      <div class="days-note">No rain<br>20 gal/day usage<br>1,000 gal trailer</div>
    </div>
    <div class="interval-card">
      <div class="days">70</div>
      <div class="days-unit">days</div>
      <div class="days-note">0.5" rain/week<br>~14 gal/day net draw</div>
    </div>
    <div class="interval-card">
      <div class="days">250</div>
      <div class="days-unit">days</div>
      <div class="days-note">1" rain/week<br>~4 gal/day net draw</div>
    </div>
    <div class="interval-card">
      <div class="days">∞</div>
      <div class="days-unit">sustained</div>
      <div class="days-note">1.5"+ rain/week<br>collection exceeds use</div>
    </div>
  </div>

  <table>
    <thead><tr><th>Rainfall Scenario</th><th>Daily Collection</th><th>Net Daily Draw</th><th>Haul Interval</th></tr></thead>
    <tbody>
      <tr><td>Dry season — no rain</td><td>0 gal/day</td><td>20 gal/day</td><td><strong>~50 days</strong></td></tr>
      <tr><td>Light rain — 0.5"/week</td><td>~12 gal/day</td><td>~8 gal/day</td><td><strong>~125 days</strong></td></tr>
      <tr><td>Moderate — 1"/week</td><td>~24 gal/day</td><td>0 — surplus</td><td><strong>No haul needed</strong></td></tr>
      <tr><td>Wet season — 2"/week</td><td>~47 gal/day</td><td>0 — large surplus</td><td><strong>No haul needed</strong></td></tr>
    </tbody>
  </table>

  <div class="callout">
    <strong>Conservative Water Use Assumptions</strong>
    These calculations assume 20 gallons per day for two people — roughly drinking water (2 gal), cooking (3 gal), kitchen sink (5 gal), and shower (10 gal). A foot pedal faucet and low-flow showerhead can bring this to 12–15 gal/day, extending all intervals proportionally.
  </div>
</div>

<!-- ── 12 SOURCES ── -->
<div class="section" id="sources">
  <div class="section-tag">Section 12</div>
  <h2>Sources &amp; Suppliers</h2>

  <h3>Tanks</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Plastic Mart</h5>
      <p>Horizontal leg tanks in all sizes, food-grade HDPE, UV inhibitors, steel hoop tie-down slots. Phone quotes for freight.</p>
      <a href="https://www.plastic-mart.com">plastic-mart.com</a>
    </div>
    <div class="source-card">
      <h5>GoToTanks</h5>
      <p>35–500 gal horizontal leg tanks, food-grade polyethylene, nationwide shipping. Good selection of trailer-specific sizes.</p>
      <a href="https://www.gototanks.com">gototanks.com</a>
    </div>
    <div class="source-card">
      <h5>Tank Depot</h5>
      <p>Large national selection — Norwesco, Snyder, Chemtainer brands. Vertical and horizontal options, good for comparison.</p>
      <a href="https://www.tank-depot.com">tank-depot.com</a>
    </div>
    <div class="source-card">
      <h5>WaterPrepared (35 gal)</h5>
      <p>BPA-free, FDA-approved, built-in trailer strap slots and handles, metal spigot, Made in USA. Available on Amazon.</p>
      <a href="https://www.waterprepared.com">waterprepared.com</a>
    </div>
    <div class="source-card">
      <h5>Home Depot</h5>
      <p>Norwesco 35-gal horizontal leg tanks stocked in-store. Convenient for local pickup without freight costs.</p>
      <a href="https://www.homedepot.com">homedepot.com</a>
    </div>
    <div class="source-card">
      <h5>Protank</h5>
      <p>Industrial-grade poly tanks, lifting lugs, tie-down slots. Good for buyers who want heavy-duty commercial-spec tanks.</p>
      <a href="https://www.protank.com">protank.com</a>
    </div>
  </div>

  <h3>Trailers</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Big Tex Trailers</h5>
      <p>10,000 lb GVWR tandem axle flatbed models — 14GN, 14ET. Widely distributed nationwide.</p>
      <a href="https://www.bigtextrailers.com">bigtextrailers.com</a>
    </div>
    <div class="source-card">
      <h5>Load Trail</h5>
      <p>Tandem axle utility and flatbed trailers, customizable deck length and width. Dealer network nationwide.</p>
      <a href="https://www.loadtrail.com">loadtrail.com</a>
    </div>
    <div class="source-card">
      <h5>Used Market</h5>
      <p>Farm and equipment auctions regularly have 10,000 lb tandem flatbeds for $1,500–3,000. Facebook Marketplace, IronPlanet, Ritchie Bros.</p>
      <a href="https://www.facebook.com/marketplace">facebook.com/marketplace</a>
    </div>
  </div>

  <h3>Water Heating</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Eccotemp</h5>
      <p>L5 (1.5 GPM) and L10 (3.0 GPM) outdoor propane tankless heaters. Battery ignition, no electricity required.</p>
      <a href="https://www.eccotemp.com">eccotemp.com</a>
    </div>
    <div class="source-card">
      <h5>Camplux</h5>
      <p>Budget-friendly propane tankless heaters, 1.32–3.18 GPM models. Strong community support in off-grid forums.</p>
      <a href="https://www.camplux.com">camplux.com</a>
    </div>
    <div class="source-card">
      <h5>Duda Solar</h5>
      <p>150L and 200L passive thermosiphon systems — step-up from DIY batch collector. Available on Amazon and dudadiesel.com.</p>
      <a href="https://www.dudadiesel.com">dudadiesel.com</a>
    </div>
  </div>

  <h3>Pumps, Filtration &amp; Plumbing</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Camping World</h5>
      <p>Shurflo and Seaflo pumps, accumulators, RV plumbing fittings, water filters. Best one-stop for pump system hardware.</p>
      <a href="https://www.campingworld.com">campingworld.com</a>
    </div>
    <div class="source-card">
      <h5>Amazon</h5>
      <p>Seaflo 33-Series pump, Shurflo 4088, accumulators, cam-lock fittings, PEX pipe kits, inline filters, UV sterilizers.</p>
      <a href="https://www.amazon.com">amazon.com</a>
    </div>
    <div class="source-card">
      <h5>RV Upgrade Store</h5>
      <p>Full range of 12V water pumps, RV plumbing fittings, accumulators. Premium selection beyond what Amazon carries.</p>
      <a href="https://www.rvupgradestore.com">rvupgradestore.com</a>
    </div>
    <div class="source-card">
      <h5>Home Depot / Lowe's</h5>
      <p>PEX pipe, push-fit fittings (SharkBite), shutoff valves, sediment filter housings, cartridges. Best for local pickup.</p>
      <a href="https://www.homedepot.com">homedepot.com</a>
    </div>
  </div>

  <h3>Rainwater Collection</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>RainHarvest Systems</h5>
      <p>First flush diverters, gutter filters, complete rainwater collection hardware. Best specialized supplier in the US.</p>
      <a href="https://www.rainharvest.com">rainharvest.com</a>
    </div>
    <div class="source-card">
      <h5>Berkey Filters</h5>
      <p>Countertop gravity water filters — the gold standard for point-of-use drinking water treatment from collected or hauled water.</p>
      <a href="https://www.berkeyfilters.com">berkeyfilters.com</a>
    </div>
  </div>

  <h3>Cook Stove</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Camp Chef</h5>
      <p>Explorer 2-burner stove ($140–160). Best value for high output, connects directly to 5-gal propane tank, expandable with accessories.</p>
      <a href="https://www.campchef.com">campchef.com</a>
    </div>
    <div class="source-card">
      <h5>REI / Amazon / Walmart</h5>
      <p>Coleman Cascade Classic ($50–70) — budget tabletop 2-burner. Widely available, works with 1-lb canisters or hose adapter.</p>
      <a href="https://www.rei.com">rei.com</a>
    </div>
  </div>
</div>

<!-- ── 13 COST ── -->
<div class="section" id="cost">
  <div class="section-tag">Section 13</div>
  <h2>Cost Summary</h2>

  <table>
    <thead><tr><th>Component</th><th>Spec</th><th>Low</th><th>High</th></tr></thead>
    <tbody>
      <tr><td>Tandem axle trailer</td><td>10,000 lb GVWR, 16–18 ft flatbed</td><td>$1,500</td><td>$6,000</td></tr>
      <tr><td>5 × 200-gal horizontal leg tanks</td><td>Food-grade HDPE, UV-stable</td><td>$1,000</td><td>$1,750</td></tr>
      <tr><td>Manifold plumbing</td><td>1.5" PVC, 5 ball valves, cam-lock, hose</td><td>$100</td><td>$200</td></tr>
      <tr><td>Steel hoop tie-down bands</td><td>2 per tank × 5 tanks</td><td>$50</td><td>$100</td></tr>
      <tr><td>Rainwater gutter system</td><td>Flexible drip-edge strip + downspout</td><td>$40</td><td>$120</td></tr>
      <tr><td>First flush diverter</td><td>3" standpipe diverter</td><td>$30</td><td>$60</td></tr>
      <tr><td>250-gal rainwater buffer tank</td><td>Vertical poly, ground-level</td><td>$180</td><td>$280</td></tr>
      <tr><td>Filtration system</td><td>3-stage + optional UV</td><td>$75</td><td>$200</td></tr>
      <tr><td>Solar batch water heater (DIY)</td><td>Salvaged tank + glazing + insulation</td><td>$40</td><td>$120</td></tr>
      <tr><td>Propane backup water heater</td><td>Eccotemp L10 outdoor</td><td>$150</td><td>$200</td></tr>
      <tr><td>Propane cook stove</td><td>Camp Chef Explorer or Coleman Cascade</td><td>$60</td><td>$160</td></tr>
      <tr><td>5-gal propane tank + dual manifold</td><td>Shared tank for heater + stove</td><td>$60</td><td>$100</td></tr>
      <tr><td>12V demand pump + accumulator</td><td>Seaflo/Shurflo + 24 oz accumulator</td><td>$60</td><td>$120</td></tr>
      <tr><td>PEX pipe + fittings + valves</td><td>1/2" throughout, push-fit</td><td>$60</td><td>$120</td></tr>
      <tr><td>Sink</td><td>Salvaged or basic stainless drop-in</td><td>$0</td><td>$60</td></tr>
      <tr><td>Faucet</td><td>Basic single-handle or foot pedal</td><td>$35</td><td>$100</td></tr>
      <tr><td>Shower (outdoor cedar + showerhead)</td><td>Low-flow head + cedar slat enclosure</td><td>$60</td><td>$200</td></tr>
      <tr><td>Outdoor kitchen rain shelter</td><td>6×8 ft shed roof on posts</td><td>$100</td><td>$300</td></tr>
    </tbody>
  </table>

  <div class="cost-total">
    <span>Total System Cost Estimate</span>
    <span>$3,600 – $10,290</span>
  </div>

  <p style="margin-top:16px;font-size:14px;color:#555;">The wide range is driven almost entirely by the trailer. A used 10,000 lb tandem axle flatbed from a farm auction at $1,500–2,500 pulls the full system cost to the $3,600–5,000 range — a very reasonable investment for a complete off-grid water system that hauls 1,000 gallons per trip and can go 50+ days between fills.</p>

  <div class="callout green">
    <strong>One Trailer — Two Systems</strong>
    The tandem axle trailer serves both the fresh water system (hauls water in) and the waste system (hauls Tank 1 sludge out) — but never both at the same time. Fresh water trips and waste disposal trips are opposite events on a months-apart schedule. One trailer, fully utilized, no duplication of equipment.
  </div>
</div>

</div><!-- end .wrap -->

<div style="background:#1a2e3b;color:rgba(244,240,232,0.35);text-align:center;padding:28px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:2px;">
  FRESH WATER SUPPLY &amp; COLLECTION — OFF-GRID YURT FIELD GUIDE · 2026
</div>
`;

export default function FreshWaterPage() {
  return (
    <div
      className="fresh-water"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
