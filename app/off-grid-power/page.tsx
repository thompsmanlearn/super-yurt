import type { Metadata } from "next";
import "./off-grid-power.css";

export const metadata: Metadata = {
  title: "Super Yurt — Off-Grid Solar Power Systems",
};

const html = `
<div class="cover">
  <div class="cover-eyebrow">Off-Grid Living Systems — Power Guide 2026</div>
  <h1>Solar Power for an<br><em>Off-Grid Yurt</em><br>Three System Tiers</h1>
  <div class="cover-sub">General-purpose design guide covering light, moderate, and heavy load systems with mounting strategies for a temporary structure.</div>
  <div class="tier-badges">
    <span class="badge badge-1">Tier 1 · Light · $600–900</span>
    <span class="badge badge-2">Tier 2 · Moderate · $1,100–1,700</span>
    <span class="badge badge-3">Tier 3 · Heavy · $2,500–4,300</span>
  </div>
</div>

<div class="content">

<!-- HOW EVERY SYSTEM WORKS -->
<div class="section">
  <div class="section-label">Architecture</div>
  <h2>How Every System Works</h2>
  <p class="lead">All three tiers share the same fundamental design. Only the size of each component changes.</p>

  <div class="diagram-wrap">
    <div class="diagram-title">Universal System Architecture</div>
    <svg viewBox="0 0 820 200" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:820px;display:block;margin:0 auto;">
      <defs>
        <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#c0603a"/>
        </marker>
        <marker id="arrB" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#2d6b35"/>
        </marker>
      </defs>

      <!-- Sun -->
      <circle cx="60" cy="80" r="28" fill="#e8a020" opacity="0.9"/>
      <text x="60" y="76" text-anchor="middle" font-family="Courier New" font-size="9" fill="white" font-weight="bold">SUN</text>
      <text x="60" y="89" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">light</text>
      <!-- Sun rays -->
      <line x1="60" y1="44" x2="60" y2="38" stroke="#e8a020" stroke-width="2"/>
      <line x1="60" y1="116" x2="60" y2="122" stroke="#e8a020" stroke-width="2"/>
      <line x1="24" y1="80" x2="18" y2="80" stroke="#e8a020" stroke-width="2"/>
      <line x1="82" y1="55" x2="87" y2="50" stroke="#e8a020" stroke-width="2"/>
      <line x1="82" y1="105" x2="87" y2="110" stroke="#e8a020" stroke-width="2"/>
      <line x1="35" y1="55" x2="30" y2="50" stroke="#e8a020" stroke-width="2"/>

      <!-- Solar Panel -->
      <rect x="110" y="50" width="100" height="60" rx="5" fill="#1a3a5c"/>
      <line x1="110" y1="80" x2="210" y2="80" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="143" y1="50" x2="143" y2="110" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="177" y1="50" x2="177" y2="110" stroke="#4a8fa8" stroke-width="1"/>
      <text x="160" y="132" text-anchor="middle" font-family="Courier New" font-size="10" fill="#1a3a5c">SOLAR PANELS</text>
      <text x="160" y="144" text-anchor="middle" font-family="Courier New" font-size="9" fill="#6b6b6b">DC output</text>

      <!-- Wire to controller -->
      <line x1="210" y1="80" x2="270" y2="80" stroke="#c0603a" stroke-width="2.5" marker-end="url(#arr)"/>
      <text x="240" y="72" text-anchor="middle" font-family="Courier New" font-size="8" fill="#c0603a">DC wire</text>

      <!-- Charge Controller -->
      <rect x="270" y="50" width="110" height="60" rx="5" fill="#5c3d26"/>
      <rect x="278" y="58" width="30" height="20" rx="2" fill="#e8a020" opacity="0.8"/>
      <text x="325" y="75" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">MPPT</text>
      <text x="325" y="88" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">CHARGE</text>
      <text x="325" y="100" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">CONTROLLER</text>
      <text x="325" y="132" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5c3d26">regulates charge</text>

      <!-- Wire to battery -->
      <line x1="380" y1="80" x2="440" y2="80" stroke="#c0603a" stroke-width="2.5" marker-end="url(#arr)"/>
      <text x="410" y="72" text-anchor="middle" font-family="Courier New" font-size="8" fill="#c0603a">DC wire</text>

      <!-- Battery -->
      <rect x="440" y="45" width="110" height="70" rx="5" fill="#2d6b35"/>
      <rect x="488" y="38" width="14" height="10" rx="2" fill="#2d6b35"/>
      <text x="495" y="76" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">LiFePO4</text>
      <text x="495" y="89" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a0e0a0">BATTERY</text>
      <text x="495" y="102" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a0e0a0">BANK</text>
      <text x="495" y="132" text-anchor="middle" font-family="Courier New" font-size="10" fill="#2d6b35">stores energy</text>

      <!-- Wire to inverter -->
      <line x1="550" y1="80" x2="610" y2="80" stroke="#c0603a" stroke-width="2.5" marker-end="url(#arr)"/>
      <text x="580" y="72" text-anchor="middle" font-family="Courier New" font-size="8" fill="#c0603a">DC wire</text>

      <!-- Inverter -->
      <rect x="610" y="50" width="100" height="60" rx="5" fill="#8b3a8b"/>
      <text x="660" y="76" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">PURE SINE</text>
      <text x="660" y="89" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0b0e0">INVERTER</text>
      <text x="660" y="102" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0b0e0">DC → AC</text>
      <text x="660" y="132" text-anchor="middle" font-family="Courier New" font-size="10" fill="#8b3a8b">120V AC output</text>

      <!-- Wire to loads -->
      <line x1="710" y1="80" x2="770" y2="80" stroke="#2d6b35" stroke-width="2.5" marker-end="url(#arrB)"/>
      <text x="740" y="72" text-anchor="middle" font-family="Courier New" font-size="8" fill="#2d6b35">AC wire</text>

      <!-- Loads box -->
      <rect x="770" y="50" width="40" height="60" rx="5" fill="#4e4e4e"/>
      <text x="790" y="73" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">AC</text>
      <text x="790" y="85" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">LOADS</text>
      <text x="790" y="97" text-anchor="middle" font-family="Courier New" font-size="7" fill="#ccc">lights</text>
      <text x="790" y="107" text-anchor="middle" font-family="Courier New" font-size="7" fill="#ccc">laptop</text>

      <!-- DC tap label -->
      <text x="495" y="175" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2d6b35">12V DC loads (lights, 12V fridge) tap directly from battery — more efficient than through inverter</text>
    </svg>
  </div>

  <p>DC loads like LED lights and a 12V compressor fridge are best wired directly from the battery bank, bypassing the inverter entirely. This avoids the ~10–15% conversion loss of the inverter and extends battery runtime meaningfully.</p>
</div>

<!-- TIER COMPARISON TABLE -->
<div class="section">
  <div class="section-label">Overview</div>
  <h2>Three Tiers at a Glance</h2>

  <table>
    <thead class="tier-header-1">
      <tr>
        <th>Specification</th>
        <th style="background:#4a8fa8">Tier 1 · Light</th>
        <th style="background:#2d7a4a">Tier 2 · Moderate</th>
        <th style="background:#8b3a8b">Tier 3 · Heavy</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Daily Load</td><td>300–400 Wh/day</td><td>900–1,100 Wh/day</td><td>2,000–2,500 Wh/day</td></tr>
      <tr><td>Solar Panels</td><td>200W (2× 100W)</td><td>400W (2× 200W)</td><td>800W (4× 200W)</td></tr>
      <tr><td>System Voltage</td><td>12V</td><td>24V</td><td>48V</td></tr>
      <tr><td>Battery Bank</td><td>100Ah 12V LiFePO4</td><td>100Ah 24V LiFePO4</td><td>100Ah 48V LiFePO4</td></tr>
      <tr><td>Usable Storage</td><td>~1,280 Wh</td><td>~2,560 Wh</td><td>~4,800 Wh</td></tr>
      <tr><td>Days Autonomy</td><td>3+ days</td><td>2.5 days</td><td>2+ days</td></tr>
      <tr><td>Charge Controller</td><td>20A MPPT</td><td>30A MPPT</td><td>60A MPPT</td></tr>
      <tr><td>Inverter</td><td>600W pure sine</td><td>1,500W pure sine</td><td>3,000W pure sine</td></tr>
      <tr><td>DIY Budget</td><td>$600–$900</td><td>$1,100–$1,700</td><td>$2,500–$4,300</td></tr>
      <tr><td>Kit Budget</td><td>~$800</td><td>~$1,300–$1,500</td><td>~$4,500–$5,500</td></tr>
      <tr><td>Supports</td><td>Lights, phone, laptop, fan</td><td>+ 12V fridge, full-time</td><td>+ tools, pump, guests</td></tr>
    </tbody>
  </table>

  <div class="callout">
    <strong>Note on System Voltage</strong>
    Higher voltage systems (24V, 48V) are more efficient for larger loads — less current means less heat, thinner wire, and less energy lost. Always match the system voltage across battery bank, charge controller, and inverter. Don't mix voltages in a single system.
  </div>
</div>

<!-- TIER 1 -->
<div class="section">
  <div class="section-label">Tier 1</div>
  <h2>Light System — ~350 Wh/Day</h2>

  <div class="tier-card">
    <div class="tier-card-header tc1">
      <h3>Tier 1 · Light</h3>
      <div class="budget">DIY: $600–$900<br>Kit: ~$800</div>
    </div>
    <div class="tier-card-body">
      <p><strong>Who this is for:</strong> Minimal off-grid living — LED lights, phone and small device charging, a few hours of laptop per day, and a small fan. No refrigeration. The right starting point if you are unsure about your needs or want to build up gradually.</p>

      <h3>Typical Loads</h3>
      <table>
        <thead><tr><th>Device</th><th>Watts</th><th>Hrs/Day</th><th>Wh/Day</th></tr></thead>
        <tbody>
          <tr><td>LED lighting (3 bulbs)</td><td>24W</td><td>4</td><td>96 Wh</td></tr>
          <tr><td>Phone charging (2 phones)</td><td>20W</td><td>2</td><td>40 Wh</td></tr>
          <tr><td>Laptop</td><td>45W</td><td>3</td><td>135 Wh</td></tr>
          <tr><td>Small fan</td><td>25W</td><td>2</td><td>50 Wh</td></tr>
          <tr><td>Misc (radio, small devices)</td><td>15W</td><td>2</td><td>30 Wh</td></tr>
          <tr><td><strong>Total</strong></td><td></td><td></td><td><strong>~351 Wh/day</strong></td></tr>
        </tbody>
      </table>

      <h3>Components</h3>
      <table>
        <thead><tr><th>Component</th><th>Specification</th><th>Product</th><th>Price</th></tr></thead>
        <tbody>
          <tr><td>Solar Panels</td><td>2× 100W monocrystalline</td><td>Renogy 100W Mono</td><td>$60–90 each</td></tr>
          <tr><td>Charge Controller</td><td>20A MPPT, 12V</td><td>Renogy Wanderer 20A MPPT</td><td>$60–80</td></tr>
          <tr><td>Battery</td><td>100Ah 12V LiFePO4</td><td>LiTime / Ampere Time 100Ah 12V</td><td>$180–220</td></tr>
          <tr><td>Inverter</td><td>600W pure sine, 12V</td><td>Renogy 600W Pure Sine</td><td>$80–100</td></tr>
          <tr><td>Battery Monitor</td><td>State of charge display</td><td>Victron BMV-712</td><td>$80–100</td></tr>
          <tr><td>Wiring & fuses</td><td>10AWG, ANL fuse, bus bars</td><td>Amazon / marine supply</td><td>$40–60</td></tr>
          <tr><td><strong>Total</strong></td><td></td><td></td><td><strong>$580–750</strong></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="diagram-wrap">
    <div class="diagram-title">Tier 1 — 12V System Wiring Diagram</div>
    <svg viewBox="0 0 740 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:740px;display:block;margin:0 auto;">
      <defs>
        <marker id="a1" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#c0603a"/></marker>
        <marker id="a1g" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#2d6b35"/></marker>
        <marker id="a1b" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#4a8fa8"/></marker>
      </defs>

      <!-- Panel 1 -->
      <rect x="20" y="30" width="100" height="60" rx="4" fill="#1a3a5c"/>
      <line x1="20" y1="60" x2="120" y2="60" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="53" y1="30" x2="53" y2="90" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="87" y1="30" x2="87" y2="90" stroke="#4a8fa8" stroke-width="1"/>
      <text x="70" y="105" text-anchor="middle" font-family="Courier New" font-size="9" fill="#1a3a5c">Panel 1</text>
      <text x="70" y="116" text-anchor="middle" font-family="Courier New" font-size="9" fill="#6b6b6b">100W · 12V</text>

      <!-- Panel 2 -->
      <rect x="20" y="145" width="100" height="60" rx="4" fill="#1a3a5c"/>
      <line x1="20" y1="175" x2="120" y2="175" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="53" y1="145" x2="53" y2="205" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="87" y1="145" x2="87" y2="205" stroke="#4a8fa8" stroke-width="1"/>
      <text x="70" y="220" text-anchor="middle" font-family="Courier New" font-size="9" fill="#1a3a5c">Panel 2</text>
      <text x="70" y="231" text-anchor="middle" font-family="Courier New" font-size="9" fill="#6b6b6b">100W · 12V</text>

      <!-- Parallel connection -->
      <line x1="120" y1="60" x2="160" y2="60" stroke="#c0603a" stroke-width="2"/>
      <line x1="120" y1="175" x2="160" y2="175" stroke="#c0603a" stroke-width="2"/>
      <line x1="160" y1="60" x2="160" y2="175" stroke="#c0603a" stroke-width="2"/>
      <line x1="160" y1="117" x2="200" y2="117" stroke="#c0603a" stroke-width="2" marker-end="url(#a1)"/>
      <text x="142" y="110" font-family="Courier New" font-size="8" fill="#c0603a">parallel</text>

      <!-- Charge Controller -->
      <rect x="200" y="88" width="100" height="58" rx="5" fill="#5c3d26"/>
      <text x="250" y="112" text-anchor="middle" font-family="Courier New" font-size="10" fill="white">20A MPPT</text>
      <text x="250" y="126" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">Charge</text>
      <text x="250" y="138" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">Controller</text>
      <line x1="300" y1="117" x2="345" y2="117" stroke="#c0603a" stroke-width="2" marker-end="url(#a1)"/>

      <!-- ANL Fuse -->
      <rect x="345" y="105" width="50" height="24" rx="4" fill="#e8a020"/>
      <text x="370" y="121" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">ANL FUSE</text>
      <text x="370" y="148" text-anchor="middle" font-family="Courier New" font-size="8" fill="#5c3d26">within 18" of battery</text>
      <line x1="395" y1="117" x2="430" y2="117" stroke="#c0603a" stroke-width="2" marker-end="url(#a1)"/>

      <!-- Battery -->
      <rect x="430" y="80" width="110" height="74" rx="6" fill="#2d6b35"/>
      <rect x="476" y="73" width="18" height="10" rx="2" fill="#2d6b35"/>
      <text x="485" y="110" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">100Ah</text>
      <text x="485" y="126" text-anchor="middle" font-family="Courier New" font-size="10" fill="#a0e0a0">12V LiFePO4</text>
      <text x="485" y="143" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a0e0a0">~1,280 Wh</text>

      <!-- Battery Monitor -->
      <rect x="430" y="185" width="110" height="40" rx="4" fill="#4e4e4e"/>
      <text x="485" y="201" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">Battery Monitor</text>
      <text x="485" y="215" text-anchor="middle" font-family="Courier New" font-size="8" fill="#ccc">Victron BMV-712</text>
      <line x1="485" y1="154" x2="485" y2="185" stroke="#2d6b35" stroke-width="1.5" stroke-dasharray="3,2"/>

      <!-- DC Bus -->
      <line x1="540" y1="117" x2="580" y2="117" stroke="#c0603a" stroke-width="2" marker-end="url(#a1)"/>

      <!-- DC Fuse Block -->
      <rect x="580" y="100" width="80" height="34" rx="4" fill="#6b4030"/>
      <text x="620" y="118" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">DC FUSE</text>
      <text x="620" y="129" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0c0a0">BLOCK</text>

      <!-- DC loads -->
      <line x1="660" y1="100" x2="700" y2="75" stroke="#2d6b35" stroke-width="1.5" marker-end="url(#a1g)"/>
      <line x1="660" y1="117" x2="700" y2="117" stroke="#2d6b35" stroke-width="1.5" marker-end="url(#a1g)"/>
      <line x1="660" y1="134" x2="700" y2="158" stroke="#2d6b35" stroke-width="1.5" marker-end="url(#a1g)"/>

      <rect x="700" y="58" width="30" height="24" rx="3" fill="#4e6b4e"/>
      <text x="715" y="74" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">LEDs</text>
      <rect x="700" y="107" width="30" height="24" rx="3" fill="#4e6b4e"/>
      <text x="715" y="123" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">USB</text>

      <!-- Inverter -->
      <rect x="580" y="180" width="80" height="44" rx="4" fill="#8b3a8b"/>
      <text x="620" y="199" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">600W</text>
      <text x="620" y="212" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0b0e0">INVERTER</text>
      <line x1="620" y1="134" x2="620" y2="180" stroke="#c0603a" stroke-width="1.5"/>
      <line x1="660" y1="202" x2="700" y2="202" stroke="#2d6b35" stroke-width="1.5" marker-end="url(#a1g)"/>
      <rect x="700" y="188" width="30" height="24" rx="3" fill="#4e6b4e"/>
      <text x="715" y="201" text-anchor="middle" font-family="Courier New" font-size="7" fill="white">Laptop</text>
      <text x="715" y="210" text-anchor="middle" font-family="Courier New" font-size="7" fill="white">AC loads</text>

      <!-- Labels -->
      <text x="370" y="290" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3d26">200W panels in parallel → 20A MPPT → 100Ah 12V LiFePO4 → 600W inverter</text>
      <text x="370" y="305" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3d26">LED lights and USB loads wire directly to DC fuse block — bypasses inverter for efficiency</text>
    </svg>
  </div>
</div>

<!-- TIER 2 -->
<div class="section">
  <div class="section-label">Tier 2</div>
  <h2>Moderate System — ~1,000 Wh/Day</h2>

  <div class="tier-card">
    <div class="tier-card-header tc2">
      <h3>Tier 2 · Moderate</h3>
      <div class="budget">DIY: $1,100–$1,700<br>Kit: ~$1,300–$1,500</div>
    </div>
    <div class="tier-card-body">
      <p><strong>Who this is for:</strong> Comfortable full-time off-grid living for two people. Covers all Tier 1 loads plus a 12V compressor fridge and more work hours. This is the recommended baseline for a permanent yurt occupation.</p>

      <h3>Typical Loads</h3>
      <table>
        <thead><tr><th>Device</th><th>Watts</th><th>Hrs/Day</th><th>Wh/Day</th></tr></thead>
        <tbody>
          <tr><td>LED lighting (4–5 bulbs)</td><td>40W</td><td>5</td><td>200 Wh</td></tr>
          <tr><td>Phone charging (2 phones)</td><td>20W</td><td>2</td><td>40 Wh</td></tr>
          <tr><td>Laptop</td><td>45W</td><td>5</td><td>225 Wh</td></tr>
          <tr><td>12V compressor fridge</td><td>45W avg</td><td>24</td><td>550 Wh</td></tr>
          <tr><td>Fan</td><td>30W</td><td>3</td><td>90 Wh</td></tr>
          <tr><td>Misc devices</td><td>20W</td><td>2</td><td>40 Wh</td></tr>
          <tr><td><strong>Total</strong></td><td></td><td></td><td><strong>~1,145 Wh/day</strong></td></tr>
        </tbody>
      </table>

      <p><strong>Fridge note:</strong> A 12V DC compressor fridge (Iceco, BougeRV, Alpicool) runs directly from the battery without going through the inverter — saving ~15% energy vs. an AC mini fridge through the inverter. Highly recommended for this system.</p>

      <h3>Components</h3>
      <table>
        <thead><tr><th>Component</th><th>Specification</th><th>Product</th><th>Price</th></tr></thead>
        <tbody>
          <tr><td>Solar Panels</td><td>2× 200W monocrystalline</td><td>Renogy 200W or Rich Solar 200W</td><td>$80–120 each</td></tr>
          <tr><td>Charge Controller</td><td>30A MPPT, 24V</td><td>EPever Tracer 3210AN or Renogy 30A</td><td>$80–130</td></tr>
          <tr><td>Battery</td><td>100Ah 24V LiFePO4</td><td>LiTime 24V 100Ah</td><td>$280–380</td></tr>
          <tr><td>Inverter</td><td>1,500W pure sine, 24V</td><td>Giandel 1500W or Renogy 1500W</td><td>$120–180</td></tr>
          <tr><td>12V Fridge</td><td>20–40L, 12V DC</td><td>Iceco JP40 or BougeRV 30L</td><td>$200–350</td></tr>
          <tr><td>Battery Monitor</td><td>Victron BMV-712</td><td>Victron</td><td>$85–100</td></tr>
          <tr><td>Wiring & hardware</td><td>8–10AWG, 150A ANL, bus bars</td><td>Amazon / marine supply</td><td>$60–90</td></tr>
          <tr><td><strong>Total (with fridge)</strong></td><td></td><td></td><td><strong>$1,175–$1,720</strong></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="diagram-wrap">
    <div class="diagram-title">Tier 2 — 24V System Wiring Diagram</div>
    <svg viewBox="0 0 760 340" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:760px;display:block;margin:0 auto;">
      <defs>
        <marker id="a2" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#c0603a"/></marker>
        <marker id="a2g" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#2d7a4a"/></marker>
      </defs>

      <!-- Two 200W panels in series for 24V -->
      <rect x="20" y="30" width="100" height="60" rx="4" fill="#1a3a5c"/>
      <line x1="20" y1="60" x2="120" y2="60" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="53" y1="30" x2="53" y2="90" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="87" y1="30" x2="87" y2="90" stroke="#4a8fa8" stroke-width="1"/>
      <text x="70" y="104" text-anchor="middle" font-family="Courier New" font-size="9" fill="#1a3a5c">Panel 1</text>
      <text x="70" y="115" text-anchor="middle" font-family="Courier New" font-size="8" fill="#6b6b6b">200W · 12V voc</text>

      <rect x="20" y="155" width="100" height="60" rx="4" fill="#1a3a5c"/>
      <line x1="20" y1="185" x2="120" y2="185" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="53" y1="155" x2="53" y2="215" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="87" y1="155" x2="87" y2="215" stroke="#4a8fa8" stroke-width="1"/>
      <text x="70" y="229" text-anchor="middle" font-family="Courier New" font-size="9" fill="#1a3a5c">Panel 2</text>
      <text x="70" y="240" text-anchor="middle" font-family="Courier New" font-size="8" fill="#6b6b6b">200W · series → 24V</text>

      <!-- Series connection -->
      <line x1="120" y1="90" x2="145" y2="90" stroke="#c0603a" stroke-width="2"/>
      <line x1="145" y1="90" x2="145" y2="155" stroke="#c0603a" stroke-width="2"/>
      <text x="152" y="126" font-family="Courier New" font-size="8" fill="#c0603a">series</text>
      <text x="152" y="137" font-family="Courier New" font-size="8" fill="#c0603a">→24V</text>
      <line x1="120" y1="185" x2="175" y2="185" stroke="#c0603a" stroke-width="2"/>
      <line x1="175" y1="90" x2="175" y2="185" stroke="#c0603a" stroke-width="2"/>
      <line x1="175" y1="137" x2="215" y2="137" stroke="#c0603a" stroke-width="2" marker-end="url(#a2)"/>

      <!-- MPPT -->
      <rect x="215" y="108" width="105" height="58" rx="5" fill="#5c3d26"/>
      <text x="267" y="132" text-anchor="middle" font-family="Courier New" font-size="10" fill="white">30A MPPT</text>
      <text x="267" y="146" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">Charge</text>
      <text x="267" y="158" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">Controller</text>
      <line x1="320" y1="137" x2="360" y2="137" stroke="#c0603a" stroke-width="2" marker-end="url(#a2)"/>

      <!-- ANL fuse -->
      <rect x="360" y="125" width="50" height="24" rx="4" fill="#e8a020"/>
      <text x="385" y="141" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">150A ANL</text>
      <line x1="410" y1="137" x2="445" y2="137" stroke="#c0603a" stroke-width="2" marker-end="url(#a2)"/>

      <!-- Battery -->
      <rect x="445" y="98" width="110" height="78" rx="6" fill="#2d7a4a"/>
      <rect x="491" y="91" width="18" height="10" rx="2" fill="#2d7a4a"/>
      <text x="500" y="130" text-anchor="middle" font-family="Georgia" font-size="13" fill="white">100Ah</text>
      <text x="500" y="147" text-anchor="middle" font-family="Courier New" font-size="10" fill="#a0e0a0">24V LiFePO4</text>
      <text x="500" y="163" text-anchor="middle" font-family="Courier New" font-size="9" fill="#a0e0a0">~2,560 Wh</text>

      <!-- Battery monitor -->
      <rect x="445" y="205" width="110" height="36" rx="4" fill="#4e4e4e"/>
      <text x="500" y="220" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">Victron BMV-712</text>
      <text x="500" y="233" text-anchor="middle" font-family="Courier New" font-size="8" fill="#ccc">Battery Monitor</text>
      <line x1="500" y1="176" x2="500" y2="205" stroke="#2d7a4a" stroke-width="1.5" stroke-dasharray="3,2"/>

      <!-- DC bus -->
      <line x1="555" y1="137" x2="590" y2="137" stroke="#c0603a" stroke-width="2" marker-end="url(#a2)"/>

      <!-- DC fuse block -->
      <rect x="590" y="115" width="80" height="44" rx="4" fill="#6b4030"/>
      <text x="630" y="133" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">24V DC</text>
      <text x="630" y="148" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0c0a0">FUSE BLOCK</text>

      <!-- DC loads -->
      <line x1="670" y1="120" x2="710" y2="90" stroke="#2d7a4a" stroke-width="1.5" marker-end="url(#a2g)"/>
      <line x1="670" y1="137" x2="710" y2="137" stroke="#2d7a4a" stroke-width="1.5" marker-end="url(#a2g)"/>
      <line x1="670" y1="150" x2="710" y2="175" stroke="#2d7a4a" stroke-width="1.5" marker-end="url(#a2g)"/>

      <rect x="710" y="73" width="40" height="24" rx="3" fill="#4e6b4e"/>
      <text x="730" y="85" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">LED</text>
      <text x="730" y="95" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">lights</text>

      <rect x="710" y="120" width="40" height="28" rx="3" fill="#4e6b4e"/>
      <text x="730" y="132" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">12V</text>
      <text x="730" y="143" text-anchor="middle" font-family="Courier New" font-size="7" fill="#a8d4c8">fridge</text>

      <rect x="710" y="163" width="40" height="24" rx="3" fill="#4e6b4e"/>
      <text x="730" y="178" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">USB</text>

      <!-- Inverter -->
      <rect x="590" y="210" width="80" height="44" rx="4" fill="#8b3a8b"/>
      <text x="630" y="228" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">1,500W</text>
      <text x="630" y="243" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0b0e0">INVERTER</text>
      <line x1="630" y1="159" x2="630" y2="210" stroke="#c0603a" stroke-width="1.5"/>
      <line x1="670" y1="232" x2="710" y2="232" stroke="#2d7a4a" stroke-width="1.5" marker-end="url(#a2g)"/>
      <rect x="710" y="218" width="40" height="28" rx="3" fill="#4e6b4e"/>
      <text x="730" y="229" text-anchor="middle" font-family="Courier New" font-size="7" fill="white">Laptop</text>
      <text x="730" y="240" text-anchor="middle" font-family="Courier New" font-size="7" fill="white">AC loads</text>

      <text x="375" y="290" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2d7a4a">Panels wired in SERIES for 24V system voltage → 30A MPPT → 24V battery → 1,500W inverter</text>
      <text x="375" y="305" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2d7a4a">12V fridge and LED lights tap DC fuse block directly — highest efficiency path</text>
    </svg>
  </div>
</div>

<!-- TIER 3 -->
<div class="section">
  <div class="section-label">Tier 3</div>
  <h2>Heavy System — ~2,000 Wh/Day</h2>

  <div class="tier-card">
    <div class="tier-card-header tc3">
      <h3>Tier 3 · Heavy</h3>
      <div class="budget">DIY: $2,500–$4,300<br>Kit: ~$4,500–$5,500</div>
    </div>
    <div class="tier-card-body">
      <p><strong>Who this is for:</strong> Comfortable year-round living with power tools, water pump, larger fridge, significant work use, and guests. Also appropriate for Pacific Northwest or northern climates where Tier 2 would be undersized in winter.</p>

      <h3>Typical Loads</h3>
      <table>
        <thead><tr><th>Device</th><th>Watts</th><th>Hrs/Day</th><th>Wh/Day</th></tr></thead>
        <tbody>
          <tr><td>LED lighting (6 bulbs + outdoor)</td><td>60W</td><td>5</td><td>300 Wh</td></tr>
          <tr><td>Phones, tablets, USB hub</td><td>40W</td><td>3</td><td>120 Wh</td></tr>
          <tr><td>2× Laptops</td><td>90W</td><td>5</td><td>450 Wh</td></tr>
          <tr><td>12V compressor fridge (larger)</td><td>60W avg</td><td>24</td><td>720 Wh</td></tr>
          <tr><td>12V pressure water pump</td><td>60W</td><td>1</td><td>60 Wh</td></tr>
          <tr><td>Power tools (occasional)</td><td>500W</td><td>0.5</td><td>250 Wh</td></tr>
          <tr><td>Misc (stereo, fans)</td><td>40W</td><td>3</td><td>120 Wh</td></tr>
          <tr><td><strong>Total</strong></td><td></td><td></td><td><strong>~2,020 Wh/day</strong></td></tr>
        </tbody>
      </table>

      <h3>Components</h3>
      <table>
        <thead><tr><th>Component</th><th>Specification</th><th>Product</th><th>Price</th></tr></thead>
        <tbody>
          <tr><td>Solar Panels</td><td>4× 200W monocrystalline</td><td>Renogy / Rich Solar / Canadian Solar 200W</td><td>$80–120 each</td></tr>
          <tr><td>Charge Controller</td><td>60A MPPT, 48V</td><td>EPever Tracer 6415AN or Victron SmartSolar 60A</td><td>$200–450</td></tr>
          <tr><td>Battery</td><td>100Ah 48V LiFePO4 server rack</td><td>EG4 LifePower4, SOK 48V, or Ampere Time 48V</td><td>$900–1,400</td></tr>
          <tr><td>Inverter/Charger</td><td>3,000W pure sine, 48V</td><td>EG4 3kW or Victron Multiplus</td><td>$400–900</td></tr>
          <tr><td>12V Fridge (larger)</td><td>50–60L 12V DC</td><td>Iceco VL60 or BougeRV 53L</td><td>$350–500</td></tr>
          <tr><td>Battery Monitor</td><td>Victron BMV-712</td><td>Victron</td><td>$85–100</td></tr>
          <tr><td>Wiring, breakers</td><td>4–6AWG, 200A ANL, DC breaker panel</td><td>Marine supply / Electrodacus</td><td>$100–200</td></tr>
          <tr><td><strong>Total (with fridge)</strong></td><td></td><td></td><td><strong>$2,535–$4,270</strong></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="diagram-wrap">
    <div class="diagram-title">Tier 3 — 48V System Wiring Diagram</div>
    <svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:800px;display:block;margin:0 auto;">
      <defs>
        <marker id="a3" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#c0603a"/></marker>
        <marker id="a3g" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#8b3a8b"/></marker>
        <marker id="a3gen" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#4e4e4e"/></marker>
      </defs>

      <!-- 4 panels in 2S2P for 48V -->
      <rect x="10" y="20" width="80" height="50" rx="3" fill="#1a3a5c"/>
      <line x1="10" y1="45" x2="90" y2="45" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="37" y1="20" x2="37" y2="70" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="64" y1="20" x2="64" y2="70" stroke="#4a8fa8" stroke-width="1"/>
      <text x="50" y="82" text-anchor="middle" font-family="Courier New" font-size="8" fill="#1a3a5c">P1 200W</text>

      <rect x="100" y="20" width="80" height="50" rx="3" fill="#1a3a5c"/>
      <line x1="100" y1="45" x2="180" y2="45" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="127" y1="20" x2="127" y2="70" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="154" y1="20" x2="154" y2="70" stroke="#4a8fa8" stroke-width="1"/>
      <text x="140" y="82" text-anchor="middle" font-family="Courier New" font-size="8" fill="#1a3a5c">P2 200W</text>

      <rect x="10" y="120" width="80" height="50" rx="3" fill="#1a3a5c"/>
      <line x1="10" y1="145" x2="90" y2="145" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="37" y1="120" x2="37" y2="170" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="64" y1="120" x2="64" y2="170" stroke="#4a8fa8" stroke-width="1"/>
      <text x="50" y="184" text-anchor="middle" font-family="Courier New" font-size="8" fill="#1a3a5c">P3 200W</text>

      <rect x="100" y="120" width="80" height="50" rx="3" fill="#1a3a5c"/>
      <line x1="100" y1="145" x2="180" y2="145" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="127" y1="120" x2="127" y2="170" stroke="#4a8fa8" stroke-width="1"/>
      <line x1="154" y1="120" x2="154" y2="170" stroke="#4a8fa8" stroke-width="1"/>
      <text x="140" y="184" text-anchor="middle" font-family="Courier New" font-size="8" fill="#1a3a5c">P4 200W</text>

      <!-- Combiner box -->
      <rect x="200" y="70" width="70" height="50" rx="4" fill="#6b4030"/>
      <text x="235" y="90" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">COMBINER</text>
      <text x="235" y="103" text-anchor="middle" font-family="Courier New" font-size="8" fill="#f0c0a0">2S2P</text>
      <text x="235" y="114" text-anchor="middle" font-family="Courier New" font-size="8" fill="#f0c0a0">→48V</text>
      <line x1="90" y1="45" x2="200" y2="80" stroke="#c0603a" stroke-width="1.5"/>
      <line x1="180" y1="45" x2="200" y2="83" stroke="#c0603a" stroke-width="1.5"/>
      <line x1="90" y1="145" x2="200" y2="105" stroke="#c0603a" stroke-width="1.5"/>
      <line x1="180" y1="145" x2="200" y2="108" stroke="#c0603a" stroke-width="1.5"/>
      <line x1="270" y1="95" x2="310" y2="95" stroke="#c0603a" stroke-width="2" marker-end="url(#a3)"/>

      <!-- 60A MPPT -->
      <rect x="310" y="68" width="105" height="54" rx="5" fill="#5c3d26"/>
      <text x="362" y="90" text-anchor="middle" font-family="Courier New" font-size="10" fill="white">60A MPPT</text>
      <text x="362" y="105" text-anchor="middle" font-family="Courier New" font-size="9" fill="#f0d090">Charge Controller</text>
      <text x="362" y="116" text-anchor="middle" font-family="Courier New" font-size="8" fill="#f0d090">48V system</text>
      <line x1="415" y1="95" x2="455" y2="95" stroke="#c0603a" stroke-width="2" marker-end="url(#a3)"/>

      <!-- 200A ANL -->
      <rect x="455" y="83" width="55" height="24" rx="4" fill="#e8a020"/>
      <text x="482" y="99" text-anchor="middle" font-family="Courier New" font-size="8" fill="white">200A ANL</text>
      <line x1="510" y1="95" x2="545" y2="95" stroke="#c0603a" stroke-width="2" marker-end="url(#a3)"/>

      <!-- 48V Battery (server rack style) -->
      <rect x="545" y="55" width="110" height="100" rx="6" fill="#8b3a8b"/>
      <rect x="591" y="47" width="18" height="10" rx="2" fill="#8b3a8b"/>
      <text x="600" y="88" text-anchor="middle" font-family="Georgia" font-size="12" fill="white">100Ah</text>
      <text x="600" y="104" text-anchor="middle" font-family="Courier New" font-size="10" fill="#e0c0e0">48V LiFePO4</text>
      <text x="600" y="118" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0c0e0">Server Rack</text>
      <text x="600" y="133" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e0c0e0">~4,800 Wh</text>
      <text x="600" y="146" text-anchor="middle" font-family="Courier New" font-size="8" fill="#e0c0e0">expandable</text>

      <!-- Battery monitor -->
      <rect x="545" y="185" width="110" height="35" rx="4" fill="#4e4e4e"/>
      <text x="600" y="200" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">Victron BMV-712</text>
      <text x="600" y="213" text-anchor="middle" font-family="Courier New" font-size="8" fill="#ccc">battery monitor</text>
      <line x1="600" y1="155" x2="600" y2="185" stroke="#8b3a8b" stroke-width="1.5" stroke-dasharray="3,2"/>

      <!-- Inverter/Charger -->
      <rect x="545" y="250" width="110" height="60" rx="5" fill="#3a3a8b"/>
      <text x="600" y="272" text-anchor="middle" font-family="Courier New" font-size="10" fill="white">3,000W</text>
      <text x="600" y="286" text-anchor="middle" font-family="Courier New" font-size="9" fill="#b0b0e0">INVERTER /</text>
      <text x="600" y="298" text-anchor="middle" font-family="Courier New" font-size="9" fill="#b0b0e0">CHARGER</text>
      <line x1="600" y1="230" x2="600" y2="250" stroke="#c0603a" stroke-width="2"/>

      <!-- Generator input -->
      <rect x="420" y="265" width="90" height="35" rx="4" fill="#4e4e4e"/>
      <text x="465" y="279" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">Generator</text>
      <text x="465" y="292" text-anchor="middle" font-family="Courier New" font-size="8" fill="#ccc">AC backup input</text>
      <line x1="510" y1="282" x2="545" y2="282" stroke="#4e4e4e" stroke-width="1.5" stroke-dasharray="4,2" marker-end="url(#a3gen)"/>
      <text x="527" y="275" font-family="Courier New" font-size="7" fill="#4e4e4e">optional</text>

      <!-- AC panel and loads -->
      <line x1="655" y1="280" x2="700" y2="280" stroke="#8b3a8b" stroke-width="2" marker-end="url(#a3g)"/>
      <rect x="700" y="248" width="85" height="120" rx="5" fill="#3a3a8b"/>
      <text x="742" y="268" text-anchor="middle" font-family="Courier New" font-size="9" fill="white">AC SUB</text>
      <text x="742" y="280" text-anchor="middle" font-family="Courier New" font-size="9" fill="#b0b0e0">PANEL</text>
      <text x="742" y="298" text-anchor="middle" font-family="Courier New" font-size="8" fill="#e0e0ff">Lights</text>
      <text x="742" y="311" text-anchor="middle" font-family="Courier New" font-size="8" fill="#e0e0ff">Laptops</text>
      <text x="742" y="324" text-anchor="middle" font-family="Courier New" font-size="8" fill="#e0e0ff">Outlets</text>
      <text x="742" y="337" text-anchor="middle" font-family="Courier New" font-size="8" fill="#e0e0ff">Tools</text>
      <text x="742" y="350" text-anchor="middle" font-family="Courier New" font-size="8" fill="#e0e0ff">Pump</text>

      <text x="400" y="25" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3d26">800W panels wired 2S2P → combiner box → 60A MPPT → 48V LiFePO4 server rack</text>
      <text x="400" y="38" text-anchor="middle" font-family="Courier New" font-size="9" fill="#5c3d26">3,000W inverter/charger accepts generator AC input for backup charging in cloudy periods</text>
    </svg>
  </div>
</div>

<!-- MOUNTING STRATEGIES -->
<div class="section">
  <div class="section-label">Mounting</div>
  <h2>Mounting Strategies</h2>
  <p class="lead">For a temporary structure with no permanent roof, mounting is one of the most important decisions. Several approaches require no ground penetration at all.</p>

  <table>
    <thead><tr><th>Mount Type</th><th>Ground Penetration</th><th>Temporary?</th><th>Cost</th><th>Best For</th></tr></thead>
    <tbody>
      <tr><td>Ballasted ground frame</td><td>None</td><td>Yes — lifts off</td><td>$90–$400</td><td>Tier 1 &amp; 2 on flat ground</td></tr>
      <tr><td>Adjustable tilt legs (portable)</td><td>None</td><td>Yes — fully portable</td><td>$60–$150</td><td>Tier 1, seasonal or moving sites</td></tr>
      <tr><td>Trailer-mounted array</td><td>None</td><td>Yes — repositionable</td><td>$300–$600</td><td>Tier 1 &amp; 2, maximum flexibility</td></tr>
      <tr><td>Top-of-pole mount</td><td>1 pole only</td><td>Pole is removable</td><td>$279–$530</td><td>All tiers, shaded or uneven sites</td></tr>
      <tr><td>Ground screws (no concrete)</td><td>Removable screws</td><td>Mostly</td><td>$200–$500</td><td>All tiers, windy exposed sites</td></tr>
    </tbody>
  </table>

  <div class="diagram-wrap">
    <div class="diagram-title">Mounting Options — Side by Side</div>
    <svg viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:800px;display:block;margin:0 auto;">

      <!-- Option 1: Ballasted Ground Frame -->
      <text x="100" y="18" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5c3d26" letter-spacing="1">BALLASTED FRAME</text>
      <!-- ground -->
      <rect x="20" y="220" width="160" height="12" rx="2" fill="#a0704a" opacity="0.4"/>
      <!-- frame legs -->
      <rect x="35" y="180" width="8" height="42" rx="2" fill="#6b6b6b"/>
      <rect x="157" y="180" width="8" height="42" rx="2" fill="#6b6b6b"/>
      <!-- tilt bar back -->
      <rect x="35" y="176" width="8" height="30" rx="2" fill="#6b6b6b" transform="rotate(-20,39,176)"/>
      <!-- panel -->
      <rect x="38" y="100" width="124" height="80" rx="3" fill="#1a3a5c" transform="rotate(-20,38,100)"/>
      <line x1="38" y1="140" x2="155" y2="140" stroke="#4a8fa8" stroke-width="1" transform="rotate(-20,38,100)"/>
      <line x1="79" y1="100" x2="79" y2="180" stroke="#4a8fa8" stroke-width="1" transform="rotate(-20,38,100)"/>
      <line x1="121" y1="100" x2="121" y2="180" stroke="#4a8fa8" stroke-width="1" transform="rotate(-20,38,100)"/>
      <!-- ballast blocks -->
      <rect x="22" y="208" width="28" height="14" rx="2" fill="#4e4e4e"/>
      <rect x="152" y="208" width="28" height="14" rx="2" fill="#4e4e4e"/>
      <text x="100" y="248" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e4e4e">cinder block ballast</text>
      <text x="100" y="260" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2d7a4a">✓ No ground penetration</text>
      <text x="100" y="272" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e4e4e">$90–400 · IntegraRack</text>

      <!-- Option 2: Portable Tilt Legs -->
      <text x="300" y="18" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5c3d26" letter-spacing="1">PORTABLE TILT LEGS</text>
      <rect x="220" y="220" width="160" height="12" rx="2" fill="#a0704a" opacity="0.4"/>
      <!-- panel flat with legs -->
      <rect x="228" y="130" width="140" height="88" rx="3" fill="#1a3a5c" transform="rotate(-25,228,140)"/>
      <line x1="228" y1="174" x2="358" y2="174" stroke="#4a8fa8" stroke-width="1" transform="rotate(-25,228,140)"/>
      <line x1="271" y1="130" x2="271" y2="218" stroke="#4a8fa8" stroke-width="1" transform="rotate(-25,228,140)"/>
      <line x1="315" y1="130" x2="315" y2="218" stroke="#4a8fa8" stroke-width="1" transform="rotate(-25,228,140)"/>
      <!-- legs -->
      <line x1="240" y1="180" x2="228" y2="218" stroke="#e8a020" stroke-width="3"/>
      <line x1="350" y1="155" x2="362" y2="218" stroke="#e8a020" stroke-width="3"/>
      <text x="300" y="248" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e4e4e">fold-out aluminum legs</text>
      <text x="300" y="260" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2d7a4a">✓ Fully portable</text>
      <text x="300" y="272" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e4e4e">$60–150 · Eco-Worthy</text>

      <!-- Option 3: Pole Mount -->
      <text x="510" y="18" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5c3d26" letter-spacing="1">TOP-OF-POLE MOUNT</text>
      <rect x="420" y="220" width="180" height="12" rx="2" fill="#a0704a" opacity="0.4"/>
      <!-- pole -->
      <rect x="504" y="80" width="12" height="142" rx="3" fill="#6b6b6b"/>
      <!-- pivot -->
      <circle cx="510" cy="100" r="8" fill="#e8a020"/>
      <!-- panel rack on pole -->
      <rect x="448" y="35" width="130" height="72" rx="3" fill="#1a3a5c" transform="rotate(-20,448,45)"/>
      <line x1="448" y1="71" x2="565" y2="71" stroke="#4a8fa8" stroke-width="1" transform="rotate(-20,448,45)"/>
      <line x1="487" y1="35" x2="487" y2="107" stroke="#4a8fa8" stroke-width="1" transform="rotate(-20,448,45)"/>
      <line x1="526" y1="35" x2="526" y2="107" stroke="#4a8fa8" stroke-width="1" transform="rotate(-20,448,45)"/>
      <!-- support struts -->
      <line x1="510" y1="100" x2="465" y2="95" stroke="#6b6b6b" stroke-width="2"/>
      <line x1="510" y1="100" x2="555" y2="75" stroke="#6b6b6b" stroke-width="2"/>
      <!-- pole in ground -->
      <rect x="498" y="215" width="24" height="8" rx="2" fill="#4e4e4e"/>
      <text x="510" y="248" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e4e4e">single steel pole</text>
      <text x="510" y="260" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8a020">seasonal tilt adjust</text>
      <text x="510" y="272" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e4e4e">$279–530 · GenPro / Tamarack</text>

      <!-- Option 4: Trailer -->
      <text x="700" y="18" text-anchor="middle" font-family="Courier New" font-size="10" fill="#5c3d26" letter-spacing="1">TRAILER MOUNT</text>
      <rect x="620" y="220" width="160" height="12" rx="2" fill="#a0704a" opacity="0.4"/>
      <!-- trailer frame -->
      <rect x="625" y="200" width="150" height="22" rx="3" fill="#5c3d26"/>
      <!-- wheels -->
      <circle cx="655" cy="226" r="12" fill="#2c1f14"/>
      <circle cx="655" cy="226" r="5" fill="#6b6b6b"/>
      <circle cx="745" cy="226" r="12" fill="#2c1f14"/>
      <circle cx="745" cy="226" r="5" fill="#6b6b6b"/>
      <!-- hitch -->
      <rect x="770" y="205" width="20" height="6" rx="2" fill="#6b6b6b"/>
      <!-- panel on trailer -->
      <rect x="632" y="110" width="138" height="90" rx="3" fill="#1a3a5c" transform="rotate(-18,632,120)"/>
      <line x1="632" y1="155" x2="758" y2="155" stroke="#4a8fa8" stroke-width="1" transform="rotate(-18,632,120)"/>
      <line x1="674" y1="110" x2="674" y2="200" stroke="#4a8fa8" stroke-width="1" transform="rotate(-18,632,120)"/>
      <line x1="716" y1="110" x2="716" y2="200" stroke="#4a8fa8" stroke-width="1" transform="rotate(-18,632,120)"/>
      <!-- cable -->
      <line x1="700" y1="195" x2="700" y2="200" stroke="#c0603a" stroke-width="2" stroke-dasharray="3,2"/>
      <text x="700" y="248" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e4e4e">repositionable</text>
      <text x="700" y="260" text-anchor="middle" font-family="Courier New" font-size="9" fill="#2d7a4a">✓ Zero ground penetration</text>
      <text x="700" y="272" text-anchor="middle" font-family="Courier New" font-size="9" fill="#4e4e4e">$300–600 DIY build</text>
    </svg>
  </div>

  <h3>Optimal Tilt Angle by Latitude</h3>
  <p>Proper tilt angle significantly affects output. Set panels to approximately your latitude in degrees for a year-round fixed installation. For seasonal adjustment, steepen by 15° in winter and flatten by 15° in summer.</p>

  <table>
    <thead><tr><th>Latitude</th><th>Location Examples</th><th>Year-Round Fixed</th><th>Winter</th><th>Summer</th></tr></thead>
    <tbody>
      <tr><td>25°</td><td>South Florida, Texas coast</td><td>25°</td><td>40°</td><td>10°</td></tr>
      <tr><td>32°</td><td>Arizona, Georgia, Los Angeles</td><td>32°</td><td>47°</td><td>17°</td></tr>
      <tr><td>37°</td><td>Central California, Virginia</td><td>37°</td><td>52°</td><td>22°</td></tr>
      <tr><td>45°</td><td>Oregon, Montana, New England</td><td>45°</td><td>60°</td><td>30°</td></tr>
      <tr><td>48°</td><td>Washington, North Dakota</td><td>48°</td><td>63°</td><td>33°</td></tr>
    </tbody>
  </table>
</div>

<!-- SUPPLIERS -->
<div class="section">
  <div class="section-label">Sources</div>
  <h2>Recommended Suppliers</h2>

  <div class="source-grid">
    <div class="source-card">
      <h5>Renogy</h5>
      <p>Starter kits, panels, MPPT controllers, entry-level inverters. Best for Tier 1 and 2 complete kit approach.</p>
      <a href="https://www.renogy.com">renogy.com</a>
    </div>
    <div class="source-card">
      <h5>Rich Solar</h5>
      <p>High-efficiency panels at competitive prices. 1,200W cabin kit is a popular Tier 2 starting point.</p>
      <a href="https://www.richsolar.com">richsolar.com</a>
    </div>
    <div class="source-card">
      <h5>Signature Solar / EG4</h5>
      <p>Tier 3 components — EG4 batteries and inverters. Commercial quality at DIY prices.</p>
      <a href="https://www.signaturesolar.com">signaturesolar.com</a>
    </div>
    <div class="source-card">
      <h5>LiTime (Ampere Time)</h5>
      <p>Affordable, reliable LiFePO4 batteries in 12V, 24V, and 48V. Good value for Tier 1 and 2.</p>
      <a href="https://www.litime.com">litime.com</a>
    </div>
    <div class="source-card">
      <h5>Battle Born Batteries</h5>
      <p>Premium LiFePO4 with excellent support. Higher price, industry-leading warranty.</p>
      <a href="https://www.battlebornbatteries.com">battlebornbatteries.com</a>
    </div>
    <div class="source-card">
      <h5>Victron Energy</h5>
      <p>Premium charge controllers, inverters, BMV battery monitors. The professional standard.</p>
      <a href="https://www.victronenergy.com">victronenergy.com</a>
    </div>
    <div class="source-card">
      <h5>The Solar Store</h5>
      <p>Ground mounts, pole mounts (GenPro, Tamarack), full component selection. Decades of off-grid experience.</p>
      <a href="https://www.thesolarstore.com">thesolarstore.com</a>
    </div>
    <div class="source-card">
      <h5>Shop Solar Kits</h5>
      <p>Pre-matched kits, mounts, ground frames. Lifetime support. Good for first-time builders.</p>
      <a href="https://www.shopsolarkits.com">shopsolarkits.com</a>
    </div>
    <div class="source-card">
      <h5>EPever / Tracer</h5>
      <p>Budget MPPT controllers with good LiFePO4 support. Strong DIY community following.</p>
      <a href="https://www.epsolarpv.com">epsolarpv.com</a>
    </div>
    <div class="source-card">
      <h5>IntegraRack</h5>
      <p>Ballasted ground mount systems, aircraft-grade aluminum, no concrete required. Starting at $89.99.</p>
      <a href="https://www.shopsolarkits.com">via shopsolarkits.com</a>
    </div>
    <div class="source-card">
      <h5>NREL PVWatts</h5>
      <p>Free tool to estimate actual solar production at any US location. Use once you know your site to verify sizing.</p>
      <a href="https://pvwatts.nrel.gov">pvwatts.nrel.gov</a>
    </div>
    <div class="source-card">
      <h5>Will Prowse (YouTube)</h5>
      <p>Gold standard off-grid solar education. Honest testing, clear explanations. Watch before buying batteries or charge controllers.</p>
      <a href="https://www.youtube.com/@WillProwse">youtube.com/@WillProwse</a>
    </div>
  </div>
</div>

<!-- COST SUMMARY -->
<div class="section">
  <div class="section-label">Summary</div>
  <h2>Cost Summary</h2>

  <div class="cost-summary">
    <div class="cost-card">
      <div class="cost-card-head" style="background:#4a8fa8">TIER 1 · LIGHT</div>
      <div class="cost-card-body">
        <div class="cost-range">$600–$900</div>
        <div class="cost-note">DIY build</div>
        <div style="margin-top:8px;font-size:12px;color:#4e4e4e;line-height:1.5">
          200W panels<br>100Ah 12V LiFePO4<br>20A MPPT · 600W inverter<br>Lights, phone, laptop, fan
        </div>
      </div>
    </div>
    <div class="cost-card">
      <div class="cost-card-head" style="background:#2d7a4a">TIER 2 · MODERATE</div>
      <div class="cost-card-body">
        <div class="cost-range">$1,100–$1,700</div>
        <div class="cost-note">DIY build with fridge</div>
        <div style="margin-top:8px;font-size:12px;color:#4e4e4e;line-height:1.5">
          400W panels<br>100Ah 24V LiFePO4<br>30A MPPT · 1,500W inverter<br>+ 12V fridge, full-time use
        </div>
      </div>
    </div>
    <div class="cost-card">
      <div class="cost-card-head" style="background:#8b3a8b">TIER 3 · HEAVY</div>
      <div class="cost-card-body">
        <div class="cost-range">$2,500–$4,300</div>
        <div class="cost-note">DIY build with fridge</div>
        <div style="margin-top:8px;font-size:12px;color:#4e4e4e;line-height:1.5">
          800W panels<br>100Ah 48V LiFePO4<br>60A MPPT · 3,000W inv/chgr<br>+ tools, pump, guests
        </div>
      </div>
    </div>
  </div>

  <div class="callout">
    <strong>Smart Upgrade Path</strong>
    Start with Tier 1 to understand your actual usage. Add panels first (controllers should be sized at 125–150% of panel wattage for future expansion headroom). Then add battery capacity. Upgrade the inverter only if loads demand it. Move to Tier 3 components only when sustained high loads justify it. Never expand battery capacity before upgrading from PWM to MPPT — the efficiency gain does more than extra batteries at lower cost.
  </div>
</div>

</div><!-- end content -->

<div style="background:#2c1f14;color:rgba(255,255,255,0.4);text-align:center;padding:28px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:2px;">
OFF-GRID SOLAR POWER SYSTEMS · THREE-TIER DESIGN GUIDE · TEMPORARY YURT INSTALLATION · 2026
</div>
`;

export default function OffGridPowerPage() {
  return (
    <div
      className="off-grid-power"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
