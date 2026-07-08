import type { Metadata } from "next";
import "./yurt-business.css";

export const metadata: Metadata = {
  title: "Super Yurt — Starting a Yurt Building Business",
};

const html = `
<!-- COVER -->
<div class="cover">
  <div class="cover-tag">Yurt Business Guide — Materials · Equipment · Sourcing 2026</div>
  <h1>Starting a<br><em>Yurt Building</em><br>Business</h1>
  <div class="cover-sub">Wholesale material sourcing, production equipment, shop setup, and startup cost estimates for a professional yurt manufacturing operation.</div>
  <div class="cover-kpis">
    <div class="kpi">
      <div class="kpi-val">$15k–35k</div>
      <div class="kpi-label">startup equipment</div>
    </div>
    <div class="kpi">
      <div class="kpi-val">60–80%</div>
      <div class="kpi-label">material cost savings vs retail</div>
    </div>
    <div class="kpi">
      <div class="kpi-val">3–5</div>
      <div class="kpi-label">yurts/month capacity (1 person)</div>
    </div>
    <div class="kpi">
      <div class="kpi-val">$3k–6k</div>
      <div class="kpi-label">materials cost per 20 ft yurt</div>
    </div>
  </div>
</div>

<!-- TOC -->
<div class="toc">
  <div class="toc-head">Contents</div>
  <a href="#overview"><span>01</span>Business Overview</a>
  <a href="#production"><span>02</span>Production Flow</a>
  <a href="#lumber"><span>03</span>Wholesale Lumber</a>
  <a href="#canvas"><span>04</span>Wholesale Canvas &amp; Fabric</a>
  <a href="#fasteners"><span>05</span>Wholesale Fasteners</a>
  <a href="#insulation"><span>06</span>Insulation &amp; Hardware</a>
  <a href="#woodshop"><span>07</span>Woodshop Equipment</a>
  <a href="#sewing"><span>08</span>Sewing Equipment</a>
  <a href="#shop"><span>09</span>Shop Space</a>
  <a href="#per-yurt"><span>10</span>Cost Per Yurt</a>
  <a href="#startup"><span>11</span>Startup Cost Summary</a>
  <a href="#scale"><span>12</span>Scaling the Business</a>
</div>

<div class="wrap">

<!-- ── 01 OVERVIEW ── -->
<div class="section" id="overview">
  <div class="section-tag">Section 01</div>
  <h2>Business Overview</h2>
  <p class="lead">A yurt building business has unusually attractive economics — the product commands premium prices ($6,000–$25,000 retail), the materials are standard industrial inputs, and the manufacturing process is learnable by a skilled builder without formal factory infrastructure.</p>

  <p>The established commercial yurt manufacturers — Pacific Yurts, Colorado Yurt Company, Rainier Outdoor — have proven that strong market demand exists at prices far above material cost. A small operation can compete by offering more customization, faster delivery for regional customers, or lower price points through direct sales. The key advantages of a new entrant are agility and the ability to serve markets the large manufacturers don't prioritize.</p>

  <h3>What You Are Making</h3>
  <p>A standard 20-foot diameter yurt has five material streams:</p>
  <ul class="list">
    <li><strong>Frame wood:</strong> khana laths, uni poles, door frame lumber</li>
    <li><strong>Crown ring (toono):</strong> laminated hardwood or CNC-cut plywood</li>
    <li><strong>Fabric covering:</strong> outer canvas, insulation, optional inner liner</li>
    <li><strong>Hardware:</strong> carriage bolts, nuts, grommets, tension band, straps</li>
    <li><strong>Finishing:</strong> wood sealer, waterproofing treatment, door hardware</li>
  </ul>

  <h3>Production Capacity — One Person</h3>
  <table>
    <thead><tr><th>Component</th><th>Time Per Yurt (20 ft)</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td>Khana fabrication (4–6 panels)</td><td>12–20 hrs</td><td>Repetitive — speeds up with jigs</td></tr>
      <tr><td>Uni pole milling (60 poles)</td><td>6–10 hrs</td><td>Fastest with router jig setup</td></tr>
      <tr><td>Toono (crown ring)</td><td>4–8 hrs</td><td>Laminate method; can batch-produce</td></tr>
      <tr><td>Door frame</td><td>2–3 hrs</td><td>Standard carpentry</td></tr>
      <tr><td>Canvas cover sewing</td><td>16–24 hrs</td><td>Biggest time investment</td></tr>
      <tr><td>Finishing, assembly check, packing</td><td>4–6 hrs</td><td></td></tr>
      <tr><td><strong>Total per 20 ft yurt</strong></td><td><strong>44–71 hrs</strong></td><td><strong>~1–2 weeks per yurt, one person</strong></td></tr>
    </tbody>
  </table>

  <p>At 44–71 hours per yurt, a solo builder working full-time produces roughly <strong>2–4 yurts per month</strong>. With one skilled sewing assistant handling the canvas work, the frame builder can run continuously and output <strong>4–6 yurts per month</strong> as a two-person operation.</p>

  <div class="callout green">
    <strong>Realistic Starting Point</strong>
    Most successful yurt businesses started small — building 1–2 yurts on commission before investing in full shop infrastructure. Build your first 2–3 yurts with retail-sourced materials to learn the process and refine your jigs. Only then make wholesale commitments and equipment investments based on what you've actually learned.
  </div>
</div>

<!-- ── 02 PRODUCTION FLOW ── -->
<div class="section" id="production">
  <div class="section-tag">Section 02</div>
  <h2>Production Flow</h2>

  <div class="diagram">
    <div class="diagram-title">Yurt Manufacturing Flow — Materials to Finished Product</div>
    <svg viewBox="0 0 820 380" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:820px;display:block;margin:0 auto;">
      <defs>
        <marker id="af" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#7a6030"/>
        </marker>
      </defs>

      <!-- INPUT COLUMN -->
      <text x="100" y="22" text-anchor="middle" font-family="Courier New" font-size="10" fill="#7a6030" letter-spacing="2">RAW INPUTS</text>
      <rect x="20" y="32" width="160" height="36" rx="5" fill="#1c1a14"/>
      <text x="100" y="46" text-anchor="middle" font-family="Courier New" font-size="10" fill="#c9a030">LUMBER</text>
      <text x="100" y="60" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">fir · poplar · plywood</text>

      <rect x="20" y="78" width="160" height="36" rx="5" fill="#1c1a14"/>
      <text x="100" y="92" text-anchor="middle" font-family="Courier New" font-size="10" fill="#c9a030">CANVAS FABRIC</text>
      <text x="100" y="106" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">12–16 oz · bulk rolls</text>

      <rect x="20" y="124" width="160" height="36" rx="5" fill="#1c1a14"/>
      <text x="100" y="138" text-anchor="middle" font-family="Courier New" font-size="10" fill="#c9a030">FASTENERS</text>
      <text x="100" y="152" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">carriage bolts · nyloc nuts</text>

      <rect x="20" y="170" width="160" height="36" rx="5" fill="#1c1a14"/>
      <text x="100" y="184" text-anchor="middle" font-family="Courier New" font-size="10" fill="#c9a030">INSULATION</text>
      <text x="100" y="198" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">reflective foam · wool</text>

      <rect x="20" y="216" width="160" height="36" rx="5" fill="#1c1a14"/>
      <text x="100" y="230" text-anchor="middle" font-family="Courier New" font-size="10" fill="#c9a030">HARDWARE</text>
      <text x="100" y="244" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">grommets · straps · sealer</text>

      <!-- PROCESS COLUMN -->
      <text x="410" y="22" text-anchor="middle" font-family="Courier New" font-size="10" fill="#7a6030" letter-spacing="2">PRODUCTION STEPS</text>

      <!-- Woodshop -->
      <rect x="270" y="32" width="280" height="100" rx="6" fill="#3a3528" stroke="#7a6030" stroke-width="1.5"/>
      <text x="410" y="55" text-anchor="middle" font-family="Georgia" font-size="14" fill="white">WOODSHOP</text>
      <text x="410" y="73" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Rip laths to width · Drill crossing holes</text>
      <text x="410" y="86" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Assemble khana panels</text>
      <text x="410" y="99" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Mill uni poles · Notch ends · Sand</text>
      <text x="410" y="112" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Laminate toono · Drill rafter holes</text>
      <text x="410" y="125" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Build door frame · Apply sealer</text>

      <!-- Sewing shop -->
      <rect x="270" y="145" width="280" height="80" rx="6" fill="#3a3528" stroke="#7a6030" stroke-width="1.5"/>
      <text x="410" y="168" text-anchor="middle" font-family="Georgia" font-size="14" fill="white">SEWING SHOP</text>
      <text x="410" y="186" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Cut canvas to pattern</text>
      <text x="410" y="199" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Sew roof panels (flat-fell seams)</text>
      <text x="410" y="212" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Sew wall cover · Set grommets</text>

      <!-- Assembly / QC -->
      <rect x="270" y="240" width="280" height="60" rx="6" fill="#3a3528" stroke="#7a6030" stroke-width="1.5"/>
      <text x="410" y="263" text-anchor="middle" font-family="Georgia" font-size="14" fill="white">ASSEMBLY &amp; QC</text>
      <text x="410" y="281" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Test-fit frame · Check covers · Pack</text>
      <text x="410" y="293" text-anchor="middle" font-family="Courier New" font-size="9" fill="#e8cc80">Label all components for field assembly</text>

      <!-- Arrows from inputs to processes -->
      <line x1="180" y1="50" x2="270" y2="80" stroke="#7a6030" stroke-width="1.5" marker-end="url(#af)"/>
      <line x1="180" y1="96" x2="270" y2="96" stroke="#7a6030" stroke-width="1.5" marker-end="url(#af)"/>
      <line x1="180" y1="142" x2="270" y2="142" stroke="#7a6030" stroke-width="1.5" marker-end="url(#af)"/>
      <line x1="180" y1="188" x2="270" y2="185" stroke="#7a6030" stroke-width="1.5" marker-end="url(#af)"/>
      <line x1="180" y1="234" x2="270" y2="260" stroke="#7a6030" stroke-width="1.5" marker-end="url(#af)"/>

      <!-- Process arrows -->
      <line x1="410" y1="132" x2="410" y2="145" stroke="#c9a030" stroke-width="2" marker-end="url(#af)"/>
      <line x1="410" y1="225" x2="410" y2="240" stroke="#c9a030" stroke-width="2" marker-end="url(#af)"/>

      <!-- OUTPUT -->
      <text x="680" y="22" text-anchor="middle" font-family="Courier New" font-size="10" fill="#7a6030" letter-spacing="2">OUTPUT</text>
      <line x1="550" y1="270" x2="610" y2="270" stroke="#c9a030" stroke-width="2" marker-end="url(#af)"/>

      <rect x="610" y="230" width="180" height="80" rx="8" fill="#1c1a14" stroke="#c9a030" stroke-width="2"/>
      <text x="700" y="258" text-anchor="middle" font-family="Georgia" font-size="15" fill="#e8cc80">FINISHED</text>
      <text x="700" y="276" text-anchor="middle" font-family="Georgia" font-size="15" fill="#e8cc80">YURT KIT</text>
      <text x="700" y="296" text-anchor="middle" font-family="Courier New" font-size="9" fill="#c9a030">ship or deliver</text>

      <!-- Time estimates on right -->
      <rect x="610" y="32" width="180" height="180" rx="6" fill="rgba(28,26,20,0.05)" stroke="#c9a030" stroke-width="1" stroke-dasharray="4,3"/>
      <text x="700" y="52" text-anchor="middle" font-family="Courier New" font-size="10" fill="#7a6030" letter-spacing="1">TIME PER 20 FT YURT</text>
      <text x="700" y="74" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1c1a14">Khana panels</text>
      <text x="700" y="88" text-anchor="middle" font-family="Courier New" font-size="11" fill="#c9a030">12–20 hrs</text>
      <text x="700" y="106" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1c1a14">Uni poles (60)</text>
      <text x="700" y="120" text-anchor="middle" font-family="Courier New" font-size="11" fill="#c9a030">6–10 hrs</text>
      <text x="700" y="138" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1c1a14">Toono + door</text>
      <text x="700" y="152" text-anchor="middle" font-family="Courier New" font-size="11" fill="#c9a030">6–11 hrs</text>
      <text x="700" y="170" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1c1a14">Canvas sewing</text>
      <text x="700" y="184" text-anchor="middle" font-family="Courier New" font-size="11" fill="#c9a030">16–24 hrs</text>
      <text x="700" y="202" text-anchor="middle" font-family="Courier New" font-size="11" fill="#1c1a14">Total</text>
      <text x="700" y="216" text-anchor="middle" font-family="Courier New" font-size="13" fill="#e8cc80" font-weight="bold">44–71 hrs</text>

      <!-- Production note -->
      <text x="410" y="345" text-anchor="middle" font-family="Courier New" font-size="9" fill="#7a6030">woodshop and sewing shop can run simultaneously with 2 people — doubling throughput</text>
      <text x="410" y="360" text-anchor="middle" font-family="Courier New" font-size="9" fill="#7a6030">jigs and templates are the key productivity multiplier — invest time in them early</text>
    </svg>
  </div>
</div>

<!-- ── 03 LUMBER ── -->
<div class="section" id="lumber">
  <div class="section-tag">Section 03</div>
  <h2>Wholesale Lumber Sourcing</h2>
  <p class="lead">Lumber is your largest material cost. Retail prices at Home Depot run 3–5× what you pay going direct to a regional sawmill or wholesale lumber dealer. The relationship with a good mill is one of your most important business assets.</p>

  <h3>What You Need and Why</h3>
  <table>
    <thead><tr><th>Component</th><th>Wood Species</th><th>Dimensions</th><th>Why This Species</th></tr></thead>
    <tbody>
      <tr><td>Khana laths</td><td>Douglas fir, poplar, or willow</td><td>1" × 1.5" × 60–72"</td><td>Straight grain essential — fir is strongest, poplar is lightest and cheapest, willow is traditional</td></tr>
      <tr><td>Uni poles</td><td>Clear Douglas fir or pine</td><td>1.25"–1.5" dia × 7–9 ft</td><td>Must be knot-free and straight — structural load-bearing member</td></tr>
      <tr><td>Toono (crown ring)</td><td>Baltic birch plywood or ash/oak</td><td>3/4" plywood in layers, or ash strips 1/4" × 2"</td><td>Plywood laminates are most dimensionally stable; ash is best for steam bending</td></tr>
      <tr><td>Door frame</td><td>Clear fir or cedar</td><td>2×6 clear, 8 ft lengths</td><td>Cedar is most rot-resistant for an exterior door frame</td></tr>
    </tbody>
  </table>

  <h3>Buying at Wholesale — How It Works</h3>
  <p>Wholesale lumber pricing requires either a business account or minimum order quantities. Most regional sawmills and wholesale dealers offer pricing 40–65% below retail for contractors and manufacturers ordering by the unit (1,000 board feet or more). The steps to establishing wholesale access:</p>
  <ul class="list">
    <li>Register your business (LLC or sole proprietor) and get a business license — most wholesalers require this</li>
    <li>Call regional sawmills and wholesale lumber dealers, ask for commercial/contractor pricing</li>
    <li>Order in quantities that justify freight — a full unit (1,000 BF) drops per-board-foot cost significantly</li>
    <li>Build a relationship with one primary supplier — consistent orders earn better pricing over time</li>
    <li>Have lumber air-dried or kiln-dried before delivery — wet lumber warps during production</li>
  </ul>

  <h3>Wholesale Pricing Estimates (2026)</h3>
  <table>
    <thead><tr><th>Material</th><th>Retail (Home Depot)</th><th>Wholesale / Mill Direct</th><th>Savings</th></tr></thead>
    <tbody>
      <tr><td>1×2 Douglas fir (lath stock), per BF</td><td>$3.50–5.00/BF</td><td>$1.20–1.80/BF</td><td>~60%</td></tr>
      <tr><td>Clear fir dowel 1.5" dia, per linear ft</td><td>$3.00–5.00/LF</td><td>$0.80–1.40/LF (ripped from lumber)</td><td>~70%</td></tr>
      <tr><td>3/4" Baltic birch plywood, per sheet</td><td>$80–120/sheet</td><td>$45–70/sheet (wholesale)</td><td>~40%</td></tr>
      <tr><td>2×6 clear cedar, per BF</td><td>$4.00–6.00/BF</td><td>$1.80–2.80/BF</td><td>~50%</td></tr>
      <tr><td>Poplar 1×2 lath stock, per BF</td><td>$3.00–4.50/BF</td><td>$0.90–1.50/BF</td><td>~65%</td></tr>
    </tbody>
  </table>

  <h3>Wholesale Lumber Sources</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>J. Gibson McIlvain Company</h5>
      <p>One of the largest Douglas fir wholesale suppliers in the US. Maintains large inventory, mills in British Columbia. National shipping. Business accounts available.</p>
      <a href="https://www.mcilvain.com">mcilvain.com</a> · (410) 335-9600
    </div>
    <div class="source-card">
      <h5>Bear Creek Lumber</h5>
      <p>Northwest Douglas fir specialist. CVG (clear vertical grain) and appearance grades. Custom milling available. Mill-direct pricing.</p>
      <a href="https://www.bearcreeklumber.com">bearcreeklumber.com</a>
    </div>
    <div class="source-card">
      <h5>Edensaw Woods (Pacific NW)</h5>
      <p>Leading domestic woods supplier in Washington state. Strong fir and alder inventory. Good for Pacific Northwest-based builders.</p>
      <a href="https://www.edensaw.com">edensaw.com</a>
    </div>
    <div class="source-card">
      <h5>Rex Lumber Company</h5>
      <p>Wholesale domestic softwood including Douglas fir, multiple grades. National distribution, contractor accounts available.</p>
      <a href="https://www.rexlumber.com">rexlumber.com</a>
    </div>
    <div class="source-card">
      <h5>Local Regional Sawmills</h5>
      <p>Your best long-term source. Find mills within 200 miles using the American Lumber Standard Committee mill locator. Often 20–30% cheaper than national wholesalers on common species.</p>
      <a href="https://www.alsc.org">alsc.org</a>
    </div>
    <div class="source-card">
      <h5>84 Lumber (Contractor Account)</h5>
      <p>National chain with contractor pricing 15–25% below retail. Not as cheap as mill direct but local pickup, no freight cost. Good for smaller or irregular orders.</p>
      <a href="https://www.84lumber.com">84lumber.com</a>
    </div>
  </div>

  <div class="callout blue">
    <strong>Production Tip — Rip Your Own Laths</strong>
    Rather than buying pre-dimensioned 1×2 lath stock, buy 1×6 or 1×8 clear fir boards and rip them to width on a table saw with a fence jig. You get more control over grain orientation, eliminate knots by choosing your cuts, and the per-board-foot cost drops another 20–30% compared to buying pre-ripped stock.
  </div>
</div>

<!-- ── 04 CANVAS ── -->
<div class="section" id="canvas">
  <div class="section-tag">Section 04</div>
  <h2>Wholesale Canvas &amp; Fabric</h2>
  <p class="lead">Canvas is your second-largest material cost and the most visible quality indicator to customers. Buying by the roll (typically 50–100 yards) rather than by the yard drops unit cost by 30–50%.</p>

  <h3>What You Need</h3>
  <table>
    <thead><tr><th>Layer</th><th>Material</th><th>Weight</th><th>Yardage (20 ft yurt)</th></tr></thead>
    <tbody>
      <tr><td>Outer cover (roof + wall)</td><td>Cotton duck canvas or vinyl-coated poly</td><td>12–16 oz</td><td>~80–120 yards</td></tr>
      <tr><td>Insulation</td><td>Reflective foam (Prodex/Reflectix) or wool felt</td><td>varies</td><td>~250–300 sq ft</td></tr>
      <tr><td>Inner liner (optional)</td><td>Lightweight cotton or decorative poly</td><td>4–7 oz</td><td>~60–80 yards</td></tr>
      <tr><td>Thread</td><td>V-69 or V-92 bonded polyester or nylon</td><td>heavy weight</td><td>2–4 spools per yurt</td></tr>
    </tbody>
  </table>

  <h3>Canvas Material Options</h3>
  <table>
    <thead><tr><th>Material</th><th>Pros</th><th>Cons</th><th>Best For</th><th>Wholesale Price/Yd</th></tr></thead>
    <tbody>
      <tr><td>16 oz cotton duck canvas</td><td>Natural, breathable, traditional look</td><td>Needs waterproofing treatment, can mold if wet</td><td>All climates with maintenance</td><td>$4–7/yd (bulk roll)</td></tr>
      <tr><td>12 oz cotton duck canvas</td><td>Lighter, easier to sew, lower cost</td><td>Less durable in heavy weather</td><td>Mild climates, budget builds</td><td>$3–5/yd (bulk roll)</td></tr>
      <tr><td>Vinyl-coated polyester (PVC)</td><td>Fully waterproof, no treatment needed, very durable</td><td>Less breathable, heavier to ship</td><td>Wet climates, permanent installs</td><td>$5–9/yd (bulk roll)</td></tr>
      <tr><td>Solution-dyed acrylic (Sunbrella-type)</td><td>UV-stable, color-fast, premium look</td><td>Most expensive, harder to source in bulk</td><td>Luxury/premium market</td><td>$12–18/yd (bulk roll)</td></tr>
    </tbody>
  </table>

  <h3>Wholesale Canvas Sources</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Big Duck Canvas</h5>
      <p>The leading US wholesale canvas distributor. Factory-direct pricing on 7 oz to 18 oz cotton duck. Full rolls available at significant discount. RHINOTUFF tent canvas line specifically suited for yurts.</p>
      <a href="https://www.bigduckcanvas.com">bigduckcanvas.com</a>
    </div>
    <div class="source-card">
      <h5>Marsidian</h5>
      <p>Mill-direct canvas importer. Custom production by their weaving and dyeing mills. 3 oz to 32 oz, widths 36"–144". Up to 50% lower than typical wholesale for volume orders.</p>
      <a href="https://www.marsidian.com">marsidian.com</a>
    </div>
    <div class="source-card">
      <h5>Sailrite</h5>
      <p>Marine-grade canvas and Sunbrella fabrics by the roll. Also sells industrial sewing machines, grommets, thread, and all sewing supplies. One-stop canvas supplier.</p>
      <a href="https://www.sailrite.com">sailrite.com</a>
    </div>
    <div class="source-card">
      <h5>Canvas ETC</h5>
      <p>Specialist supplier with a yurt-specific fabric guide. Multiple weights, pre-treated and untreated options. Good advice on canvas selection for different climates.</p>
      <a href="https://www.canvasetc.com">canvasetc.com</a>
    </div>
    <div class="source-card">
      <h5>Big Z Fabric (Los Angeles)</h5>
      <p>Natural duck canvases 7 oz–24 oz in stock, LA warehouse. Good for West Coast builders — local pickup eliminates freight cost on heavy rolls.</p>
      <a href="https://www.bigzfabric.com">bigzfabric.com</a>
    </div>
    <div class="source-card">
      <h5>Fabric Wholesale Direct</h5>
      <p>Wholesale canvas by the yard or roll at competitive pricing. Good selection of cotton duck, outdoor fabrics, and waterproof canvas options.</p>
      <a href="https://www.fabricwholesaledirect.com">fabricwholesaledirect.com</a>
    </div>
  </div>

  <div class="callout">
    <strong>Thread Specification</strong>
    For canvas sewing, use V-69 or V-92 bonded polyester thread for seams and V-138 for heavy structural seams like the roof cone join. Bonded thread resists UV degradation and fraying better than standard thread. Sailrite and Web Textiles are the best sources for industrial thread in the quantities a production shop needs.
  </div>
</div>

<!-- ── 05 FASTENERS ── -->
<div class="section" id="fasteners">
  <div class="section-tag">Section 05</div>
  <h2>Wholesale Fasteners</h2>
  <p class="lead">A single 20-foot yurt requires 400–600 carriage bolts for the khana alone. Buying in bulk quantities of 1,000–5,000 pieces reduces per-unit cost by 60–75% compared to hardware store pricing.</p>

  <h3>Fastener Requirements Per Yurt</h3>
  <table>
    <thead><tr><th>Item</th><th>Qty Per 20 ft Yurt</th><th>Retail Cost</th><th>Bulk Cost (1,000+ pcs)</th></tr></thead>
    <tbody>
      <tr><td>1/4" × 1.25" carriage bolts (khana)</td><td>400–600</td><td>$0.18–0.25 each</td><td>$0.05–0.08 each</td></tr>
      <tr><td>1/4" nyloc nuts</td><td>400–600</td><td>$0.12–0.18 each</td><td>$0.04–0.07 each</td></tr>
      <tr><td>Brass grommets #4 or #6 (canvas)</td><td>100–150</td><td>$0.35–0.60 each</td><td>$0.12–0.20 each</td></tr>
      <tr><td>1" nylon webbing (tension band)</td><td>70–75 linear ft</td><td>$0.50–0.80/ft</td><td>$0.20–0.35/ft (spool)</td></tr>
      <tr><td>1" ratchet straps (roof tie)</td><td>4–6</td><td>$8–15 each</td><td>$4–7 each (case qty)</td></tr>
    </tbody>
  </table>

  <h3>Fastener Wholesale Sources</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>Monster Bolts (MonsterBULKS)</h5>
      <p>Dedicated bulk/wholesale fastener program. Minimum $200 order. Carriage bolts, nyloc nuts, all standard sizes. B2B pricing with significant discounts at 1,000+ pieces.</p>
      <a href="https://www.monsterbolts.com">monsterbolts.com</a>
    </div>
    <div class="source-card">
      <h5>Bolt Depot</h5>
      <p>Wide selection of carriage bolts, nuts, washers. Quantity pricing — price drops significantly at 100, 500, and 1,000 pieces. Good for smaller production runs.</p>
      <a href="https://www.boltdepot.com">boltdepot.com</a>
    </div>
    <div class="source-card">
      <h5>FMW Fasteners</h5>
      <p>Hot-dipped galvanized and zinc-plated carriage bolts for outdoor use. Bulk quantities, competitive pricing, same-day shipping on in-stock items.</p>
      <a href="https://www.fmwfasteners.com">fmwfasteners.com</a>
    </div>
    <div class="source-card">
      <h5>Fastener SuperStore</h5>
      <p>4,500+ bolt types in bulk quantities. Good for sourcing multiple fastener types in one order — bolts, nuts, washers, and specialty hardware.</p>
      <a href="https://www.fastenersuperstore.com">fastenersuperstore.com</a>
    </div>
    <div class="source-card">
      <h5>AFT Fasteners</h5>
      <p>Nyloc nut specialist. Multiple series available, inch and metric, steel and stainless. Industrial pricing on quantity orders.</p>
      <a href="https://www.aftfasteners.com">aftfasteners.com</a>
    </div>
    <div class="source-card">
      <h5>Sailrite (Grommets &amp; Webbing)</h5>
      <p>Best source for marine-grade brass grommets and setting tools, nylon webbing, buckles, and canvas hardware in production quantities.</p>
      <a href="https://www.sailrite.com">sailrite.com</a>
    </div>
  </div>

  <div class="callout">
    <strong>Buying Strategy</strong>
    Buy carriage bolts and nyloc nuts in quantities of 5,000 at a time once you know your yurt design is finalized. At that quantity, carriage bolt cost drops to $0.04–0.06 each — enough for 8–12 yurts in one order. Store in labeled bins in your shop. This one purchase decision saves $200–400 per yurt compared to retail hardware store pricing.
  </div>
</div>

<!-- ── 06 INSULATION & HARDWARE ── -->
<div class="section" id="insulation">
  <div class="section-tag">Section 06</div>
  <h2>Insulation &amp; Other Hardware</h2>

  <h3>Insulation</h3>
  <table>
    <thead><tr><th>Type</th><th>R-Value</th><th>Retail</th><th>Wholesale / Direct</th><th>Source</th></tr></thead>
    <tbody>
      <tr><td>Prodex Total (reflective foam)</td><td>R-16</td><td>$1.20–1.80/sq ft</td><td>$0.55–0.85/sq ft (roll)</td><td>prodexinsulation.com · Amazon Business</td></tr>
      <tr><td>Wool felt (traditional)</td><td>R-3.5/inch</td><td>$8–12/sq ft</td><td>$4–6/sq ft (wholesale)</td><td>Rocky Mountain Wool · Pendleton Woolen Mills</td></tr>
      <tr><td>Recycled denim batting</td><td>R-3.5/inch</td><td>$0.50–0.80/sq ft</td><td>$0.25–0.40/sq ft (roll)</td><td>Ultra Touch (bonnell.com) · Amazon Business</td></tr>
    </tbody>
  </table>

  <h3>Wood Finishing</h3>
  <ul class="list">
    <li><strong>Raw linseed oil</strong> — the traditional khana treatment, penetrates deeply. Buy by the gallon ($20–30/gal) from Amazon Business or painting supply wholesalers</li>
    <li><strong>Outdoor wood sealer</strong> (Cabot, Penofin) — for door frames and toono. Gallon pricing from paint supply wholesalers</li>
    <li><strong>Canvas waterproofing</strong> (303 Fabric Guard, Otter Wax) — apply to finished covers. Buy by the case from the manufacturer</li>
  </ul>

  <h3>Canvas Hardware</h3>
  <ul class="list">
    <li><strong>Grommet setting tool</strong> — a commercial hand die set or bench press die handles high volume grommeting efficiently. $40–200 depending on type</li>
    <li><strong>Webbing buckles</strong> — for tension band and roof strap systems. Buy in bulk from Strapworks (strapworks.com) or Sailrite</li>
    <li><strong>Velcro (hook and loop)</strong> — for door flap closures. Buy industrial-grade in 25-yard rolls from Industrial Webbing (industrialwebbing.com)</li>
  </ul>
</div>

<!-- ── 07 WOODSHOP EQUIPMENT ── -->
<div class="section" id="woodshop">
  <div class="section-tag">Section 07</div>
  <h2>Woodshop Equipment</h2>
  <p class="lead">Yurt woodshop work is highly repetitive — you are making hundreds of identical laths, dozens of identical poles, and identical joining patterns. Jigs and stops are as important as the machines themselves.</p>

  <div class="callout">
    <strong>The Jig Philosophy</strong>
    The difference between a hobbyist yurt builder and a production yurt builder is jigs. Every repetitive cut, drill, and notch should have a dedicated jig that guarantees identical results without measuring each piece. Budget time to build jigs before your first production run — they pay back tenfold.
  </div>

  <h3>Essential Equipment</h3>
  <div class="equip-grid">

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-essential">Essential</div>
        <h5>Table Saw</h5>
        <div class="price">$600–$3,500 new · $300–$1,500 used</div>
      </div>
      <div class="equip-card-body">
        <p>The single most important machine for yurt production. Used to rip lath stock to uniform width, mill uni poles from boards, and cut door frame components. A contractor-grade or cabinet saw with a reliable fence is essential. The SawStop PCS175 ($3,000) is the safest option for a production shop.</p>
        <p>For lath production: fit a dado stack and build a stop-block jig to cut identical notch patterns without marking each piece.</p>
        <a href="https://www.sawstop.com">sawstop.com</a> · <a href="https://www.grizzly.com">grizzly.com</a> · used market (Facebook Marketplace, Craigslist)
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-essential">Essential</div>
        <h5>Drill Press</h5>
        <div class="price">$200–$800 new · $100–$400 used</div>
      </div>
      <div class="equip-card-body">
        <p>Used for drilling crossing holes in khana laths and rafter holes in the toono. A floor-standing drill press allows a fence and stop system for drilling identical holes at consistent spacing — critical for khana quality. The WEN 4214T 12" variable speed benchtop model is solid at under $200.</p>
        <p>Key jig: a fence + stop-block system on the drill press table means you drill 500 holes at exactly the same position without marking each one.</p>
        <a href="https://www.wenproducts.com">wenproducts.com</a> · <a href="https://www.grizzly.com">grizzly.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-essential">Essential</div>
        <h5>Router Table</h5>
        <div class="price">$300–$1,200 (table + router)</div>
      </div>
      <div class="equip-card-body">
        <p>Used to taper and profile uni pole ends and cut the hook notch at the khana end of each pole. With a fence and stop block, you run 60 identical poles through in 2–3 hours rather than shaping each one by hand. Also used for profiling door frame edges.</p>
        <p>A Bosch or DeWalt router in a Kreg or Bosch router table is a reliable and affordable combination.</p>
        <a href="https://www.kregtool.com">kregtool.com</a> · <a href="https://www.boschtools.com">boschtools.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-essential">Essential</div>
        <h5>Miter Saw (Compound)</h5>
        <div class="price">$250–$700 new · $100–$350 used</div>
      </div>
      <div class="equip-card-body">
        <p>Used to cut laths and poles to precise identical lengths. A 12" sliding compound miter saw with a stop-block fence cuts all your laths to uniform length in a production batch. The DeWalt DWS780 is the industry standard at $550–600.</p>
        <a href="https://www.dewalt.com">dewalt.com</a> · also widely available used
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-important">Important</div>
        <h5>Thickness Planer</h5>
        <div class="price">$350–$1,200 new · $200–$600 used</div>
      </div>
      <div class="equip-card-body">
        <p>Allows you to buy rough-sawn lumber (significantly cheaper than S4S) and surface it to exact thickness yourself. Critical for khana lath production — all laths must be exactly the same thickness for consistent bolt alignment. The DeWalt DW735X 13" two-speed planer is the production standard at $600–700.</p>
        <a href="https://www.dewalt.com">dewalt.com</a> · <a href="https://www.grizzly.com">grizzly.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-important">Important</div>
        <h5>Band Saw</h5>
        <div class="price">$400–$1,500 new · $200–$700 used</div>
      </div>
      <div class="equip-card-body">
        <p>Used to cut the curved profile of the toono (crown ring) segments and for cutting arc-shaped khana end profiles. A 14" band saw with a 1" blade handles plywood laminate crown ring construction well. Grizzly G0555 is a reliable shop workhorse at $650.</p>
        <a href="https://www.grizzly.com">grizzly.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-important">Important</div>
        <h5>Belt / Disc Sander</h5>
        <div class="price">$200–$600</div>
      </div>
      <div class="equip-card-body">
        <p>Used to smooth the outer curved edge of each uni pole end — the edge that contacts the canvas must be rounded and smooth to prevent wear. A combination 6" belt / 9" disc sander handles this efficiently. Also used for final cleanup of lath edges.</p>
        <a href="https://www.grizzly.com">grizzly.com</a> · <a href="https://www.jettools.com">jettools.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-important">Important</div>
        <h5>Dust Collection System</h5>
        <div class="price">$500–$1,500</div>
      </div>
      <div class="equip-card-body">
        <p>A production shop generating sawdust continuously needs a proper dust collection system — not just for cleanliness but for fire safety and lung health. A 2-stage collector with a 1.5–2 HP motor and runs of duct to each machine is the standard setup. Start with a Grizzly G0548ZP 1.5 HP at $600.</p>
        <a href="https://www.grizzly.com">grizzly.com</a> · <a href="https://www.oneida-air.com">oneida-air.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-optional">Optional / Scale-Up</div>
        <h5>CNC Router</h5>
        <div class="price">$3,000–$15,000</div>
      </div>
      <div class="equip-card-body">
        <p>A CNC router can cut toono (crown ring) segments from plywood with perfect repeatability, cut khana lath patterns, and eventually cut decorative door panels. Entry-level desktop CNC machines start around $3,000 (Onefinity, Avid). Not essential at startup — build the case with volume before investing.</p>
        <a href="https://www.onefinitycnc.com">onefinitycnc.com</a> · <a href="https://www.avidcnc.com">avidcnc.com</a>
      </div>
    </div>

  </div>

  <h3>Essential Hand Tools and Jigs</h3>
  <table>
    <thead><tr><th>Tool</th><th>Use</th><th>Cost</th></tr></thead>
    <tbody>
      <tr><td>Cordless drill/driver (2×)</td><td>Assembly, bolt driving — two units keep production moving</td><td>$150–250 per kit</td></tr>
      <tr><td>Impact driver</td><td>Faster bolt setting on khana assembly</td><td>$100–180</td></tr>
      <tr><td>Clamps (20–30 F-clamps + bar clamps)</td><td>Toono lamination, panel assembly — you cannot have too many</td><td>$300–600</td></tr>
      <tr><td>Lath drilling template (custom)</td><td>Aluminum template ensures every lath has identical hole positions — make once, use forever</td><td>$50–100 to fabricate</td></tr>
      <tr><td>Toono form jig (custom)</td><td>Circular form for laminating crown ring — built from plywood on a flat table</td><td>$30–60 in materials</td></tr>
      <tr><td>Marking/measuring system</td><td>Digital calipers, combination square, marking gauges for consistent measurements</td><td>$80–150</td></tr>
      <tr><td>Work tables (2–3 large)</td><td>8 ft × 4 ft minimum for panel assembly — build from plywood and 2×4s</td><td>$150–300 to build</td></tr>
    </tbody>
  </table>
</div>

<!-- ── 08 SEWING EQUIPMENT ── -->
<div class="section" id="sewing">
  <div class="section-tag">Section 08</div>
  <h2>Sewing Equipment</h2>
  <p class="lead">The canvas covers are the most time-consuming part of yurt production and the part most customers judge quality by. Industrial walking-foot machines are non-negotiable — a household sewing machine cannot handle 12–16 oz canvas reliably.</p>

  <h3>Why a Walking Foot Machine</h3>
  <p>Walking foot sewing machines use a synchronized feeding mechanism — both the feed dogs below and the presser foot above move together, preventing thick or layered fabric from shifting as it feeds. For canvas work this is essential: a standard machine's single-direction feed causes canvas layers to slip, producing crooked seams and puckered fabric that weakens the cover structurally.</p>

  <div class="equip-grid">

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-essential">Essential — Primary Machine</div>
        <h5>Consew 206RB-5 Walking Foot</h5>
        <div class="price">$1,200–$1,600 with table and servo motor</div>
      </div>
      <div class="equip-card-body">
        <p>The production standard for canvas, upholstery, tarpaulins, tents, and outdoor gear. Compound feed mechanism (walking foot), locking stitch length regulator, handles up to 3/8" thick material. Comes complete with industrial table and servo motor — everything needed to start sewing. The best value entry point for a production yurt sewing operation.</p>
        <a href="https://www.amazon.com">Amazon</a> · <a href="https://www.sewingmachineoutlet.com">sewingmachineoutlet.com</a> · <a href="https://www.sewingmachinesplus.com">sewingmachinesplus.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-essential">Essential — Step Up</div>
        <h5>Juki NA-11 Walking Foot Machine</h5>
        <div class="price">$1,800–$2,100 with table and servo motor</div>
      </div>
      <div class="equip-card-body">
        <p>Top and bottom feed industrial walking foot machine. Quieter than the Consew, slightly better stitch quality on heavy canvas. The NA-11UT version adds an automatic thread trimmer — saves significant time in production. Juki is the most trusted industrial sewing machine brand worldwide.</p>
        <a href="https://www.sewingmachineoutlet.com">sewingmachineoutlet.com</a> · <a href="https://www.cutsew.com">cutsew.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-essential">Essential — Premium</div>
        <h5>Juki LU-1508NH Extra Heavy Duty</h5>
        <div class="price">$4,099 with table and servo motor</div>
      </div>
      <div class="equip-card-body">
        <p>Extra heavy-duty walking foot needle feed machine — handles the thickest canvas, multiple layers, and reinforced seams without hesitation. The machine to buy if you're planning high-volume production from day one or working with premium vinyl-coated materials. Juki's top canvas machine.</p>
        <a href="https://www.sewingmachineoutlet.com">sewingmachineoutlet.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-important">Important</div>
        <h5>Grommet Press / Setting Machine</h5>
        <div class="price">$80–$400</div>
      </div>
      <div class="equip-card-body">
        <p>Sets brass grommets in canvas covers. A bench-mounted hand press with dies for #4 and #6 grommets is the production-efficient choice — each grommet sets in 2–3 seconds vs. 30+ seconds with a hand die. Sailrite's heavy-duty hand press at $110 is the standard for canvas shops.</p>
        <a href="https://www.sailrite.com">sailrite.com</a>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-important">Important</div>
        <h5>Fabric Cutting Table (Large)</h5>
        <div class="price">$200–$600 (build or buy)</div>
      </div>
      <div class="equip-card-body">
        <p>Canvas cutting requires a large flat surface — minimum 5 ft × 10 ft for laying out and marking panels before cutting. Build from 3/4" plywood on a sturdy frame at a comfortable standing height (36"–38"). A smooth, clean surface prevents snags and marking errors.</p>
      </div>
    </div>

    <div class="equip-card">
      <div class="equip-card-head">
        <div class="equip-tier tier-important">Important</div>
        <h5>Rotary Cutter + Cutting Mat</h5>
        <div class="price">$80–$200</div>
      </div>
      <div class="equip-card-body">
        <p>A 60mm rotary cutter with a large self-healing cutting mat is the fastest and most accurate way to cut canvas panels to pattern lines. Far faster than scissors for long straight cuts. Olfa or Fiskars brands are the production standard.</p>
        <a href="https://www.sailrite.com">sailrite.com</a> · Amazon
      </div>
    </div>

  </div>

  <h3>Sewing Supplies Per Yurt</h3>
  <table>
    <thead><tr><th>Item</th><th>Qty Per Yurt</th><th>Unit Cost (bulk)</th><th>Total</th></tr></thead>
    <tbody>
      <tr><td>V-92 bonded polyester thread (standard seams)</td><td>2–3 spools</td><td>$12–18/spool</td><td>$24–54</td></tr>
      <tr><td>V-138 heavy thread (structural seams)</td><td>1 spool</td><td>$15–22/spool</td><td>$15–22</td></tr>
      <tr><td>Industrial needles #18–21</td><td>6–10 (break/replace frequently)</td><td>$0.50–1.50 each</td><td>$5–15</td></tr>
      <tr><td>Brass grommets #4 or #6</td><td>100–150</td><td>$0.12–0.20 each</td><td>$12–30</td></tr>
    </tbody>
  </table>
</div>

<!-- ── 09 SHOP SPACE ── -->
<div class="section" id="shop">
  <div class="section-tag">Section 09</div>
  <h2>Shop Space Requirements</h2>
  <p class="lead">A yurt production shop needs two distinct zones: a woodshop for the frame components and a sewing room for the covers. These ideally operate simultaneously — the sewer works on covers while the woodworker builds the next frame.</p>

  <h3>Minimum Viable Shop Layout</h3>
  <table>
    <thead><tr><th>Zone</th><th>Min Size</th><th>What Fits</th></tr></thead>
    <tbody>
      <tr><td>Woodshop</td><td>800–1,000 sq ft</td><td>Table saw, drill press, router table, miter saw, planer, band saw, assembly tables, lumber storage</td></tr>
      <tr><td>Sewing room</td><td>400–600 sq ft</td><td>2 industrial sewing machines, large cutting table, fabric storage on rolls, supplies storage</td></tr>
      <tr><td>Finished goods / shipping</td><td>400–600 sq ft</td><td>Packed yurt kits awaiting pickup/delivery, QC assembly check area</td></tr>
      <tr><td><strong>Total</strong></td><td><strong>1,600–2,200 sq ft</strong></td><td>Comfortable 2-person operation producing 4–6 yurts per month</td></tr>
    </tbody>
  </table>

  <h3>Shop Costs</h3>
  <table>
    <thead><tr><th>Item</th><th>Monthly Cost</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td>Industrial/commercial lease (1,600–2,200 sq ft)</td><td>$1,000–$3,500</td><td>Highly location-dependent. Rural industrial areas are cheapest.</td></tr>
      <tr><td>Utilities (power, lighting)</td><td>$200–$600</td><td>220V circuits needed for table saw, dust collector, planer</td></tr>
      <tr><td>Business insurance (GL + property)</td><td>$150–$400</td><td>Essential — woodshop carries significant liability</td></tr>
      <tr><td>Electrical upgrade (220V circuits)</td><td>$800–$3,200 one-time</td><td>Each 220V circuit ~$200–$400 installed; need 4–6 for major machines</td></tr>
    </tbody>
  </table>

  <div class="callout blue">
    <strong>Home Shop Option</strong>
    Many small yurt builders start in a large garage or outbuilding. A 2-car garage (500–600 sq ft) is tight but workable for the woodshop. The sewing operation can run separately in any temperature-controlled space. Starting at home eliminates the single largest overhead cost and lets you validate the business before committing to commercial space.
  </div>
</div>

<!-- ── 10 COST PER YURT ── -->
<div class="section" id="per-yurt">
  <div class="section-tag">Section 10</div>
  <h2>Material Cost Per Yurt (20 ft Diameter)</h2>
  <p class="lead">At wholesale pricing, a 20-foot diameter yurt can be produced for $3,000–$5,500 in materials — versus $8,000–$15,000 at retail. This is the core economic engine of the business.</p>

  <table>
    <thead><tr><th>Material</th><th>Quantity</th><th>Retail Cost</th><th>Wholesale Cost</th></tr></thead>
    <tbody>
      <tr><td>Khana lath lumber (fir or poplar, 1×2)</td><td>~250 linear ft</td><td>$300–450</td><td>$80–140</td></tr>
      <tr><td>Uni pole lumber (clear fir, ripped)</td><td>~70 poles × 8 ft</td><td>$400–600</td><td>$130–200</td></tr>
      <tr><td>Toono materials (Baltic birch plywood)</td><td>3–4 sheets</td><td>$280–480</td><td>$150–260</td></tr>
      <tr><td>Door frame lumber (2×6 clear cedar)</td><td>~30 linear ft</td><td>$90–140</td><td>$40–70</td></tr>
      <tr><td>Outer canvas (12–16 oz duck)</td><td>90–110 yards</td><td>$540–880</td><td>$270–550</td></tr>
      <tr><td>Insulation (reflective foam)</td><td>280 sq ft</td><td>$350–500</td><td>$155–240</td></tr>
      <tr><td>Inner liner fabric (optional)</td><td>70 yards</td><td>$280–420</td><td>$100–180</td></tr>
      <tr><td>Carriage bolts + nyloc nuts (500 sets)</td><td>500</td><td>$90–130</td><td>$22–40</td></tr>
      <tr><td>Grommets (120 pieces)</td><td>120</td><td>$42–72</td><td>$14–24</td></tr>
      <tr><td>Tension band + straps</td><td>75 ft + 6 straps</td><td>$80–130</td><td>$35–60</td></tr>
      <tr><td>Thread (3–4 spools)</td><td>4 spools</td><td>$60–80</td><td>$48–68</td></tr>
      <tr><td>Wood sealer + canvas waterproofing</td><td>per kit</td><td>$60–100</td><td>$30–55</td></tr>
      <tr><td>Door hardware (hinges, handle, latch)</td><td>per door</td><td>$80–150</td><td>$50–100</td></tr>
    </tbody>
  </table>

  <div class="cost-total">
    <div class="cost-total-label">Total Material Cost Per 20 ft Yurt (Wholesale)</div>
    <div class="cost-total-val">$1,174–$1,987</div>
  </div>

  <div class="cost-total" style="margin-top:10px;background:#3a3528;">
    <div class="cost-total-label">Total Material Cost Per 20 ft Yurt (Retail — for comparison)</div>
    <div class="cost-total-val" style="color:#e8cc80">$2,822–$4,232</div>
  </div>

  <p style="margin-top:16px;font-size:14px;color:#555;">Note: these are materials only. Labor, overhead, and profit margin are additional. At a 2.5–3× markup on material cost, a 20-foot yurt would sell for approximately $3,000–$6,000 — significantly below the $6,000–$15,000 pricing of established manufacturers, giving a new entrant a strong competitive position.</p>

  <h3>Pricing by Yurt Size</h3>
  <table>
    <thead><tr><th>Diameter</th><th>Wholesale Material Cost</th><th>Suggested Retail (2.5× materials)</th><th>Vs. Pacific Yurts Base Price</th></tr></thead>
    <tbody>
      <tr><td>16 ft</td><td>$850–$1,400</td><td>$2,100–$3,500</td><td>Pacific Yurts from $5,475</td></tr>
      <tr><td>20 ft</td><td>$1,174–$1,987</td><td>$2,900–$5,000</td><td>Pacific Yurts ~$8,000–10,000</td></tr>
      <tr><td>24 ft</td><td>$1,600–$2,700</td><td>$4,000–$6,750</td><td>Pacific Yurts ~$12,000–16,000</td></tr>
      <tr><td>30 ft</td><td>$2,400–$4,000</td><td>$6,000–$10,000</td><td>Pacific Yurts ~$18,000–25,000</td></tr>
    </tbody>
  </table>
</div>

<!-- ── 11 STARTUP COSTS ── -->
<div class="section" id="startup">
  <div class="section-tag">Section 11</div>
  <h2>Startup Cost Summary</h2>

  <div class="cost-section">
    <div class="cost-group">
      <div class="cost-group-head"><span>Woodshop Equipment</span><span>$4,500–$12,000</span></div>
      <table>
        <tbody>
          <tr><td>Table saw (contractor or cabinet grade)</td><td>$600–$3,000</td></tr>
          <tr><td>Drill press (floor standing)</td><td>$200–$600</td></tr>
          <tr><td>Router + router table</td><td>$300–$800</td></tr>
          <tr><td>Compound miter saw (12")</td><td>$250–$600</td></tr>
          <tr><td>Thickness planer</td><td>$350–$700</td></tr>
          <tr><td>Band saw (14")</td><td>$400–$900</td></tr>
          <tr><td>Belt/disc sander</td><td>$200–$400</td></tr>
          <tr><td>Dust collection system</td><td>$500–$1,200</td></tr>
          <tr><td>Cordless drill/driver kit (2 units)</td><td>$300–$500</td></tr>
          <tr><td>Clamps (20–30 pieces)</td><td>$300–$600</td></tr>
          <tr><td>Work tables (build from plywood)</td><td>$150–$300</td></tr>
          <tr><td>Custom jigs (lath drilling template, toono form)</td><td>$80–$200</td></tr>
          <tr><td>Hand tools, measuring, marking</td><td>$200–$400</td></tr>
        </tbody>
      </table>
    </div>

    <div class="cost-group">
      <div class="cost-group-head"><span>Sewing Equipment</span><span>$2,000–$5,500</span></div>
      <table>
        <tbody>
          <tr><td>Industrial walking foot sewing machine (Consew 206RB-5 or Juki NA-11) with table + servo motor</td><td>$1,200–$2,100</td></tr>
          <tr><td>Second sewing machine (scale-up)</td><td>$1,200–$2,100</td></tr>
          <tr><td>Grommet press + die set</td><td>$80–$200</td></tr>
          <tr><td>Large cutting table (DIY build)</td><td>$200–$400</td></tr>
          <tr><td>Rotary cutter + large cutting mat</td><td>$80–$200</td></tr>
          <tr><td>Sewing supplies starter kit (thread, needles)</td><td>$200–$400</td></tr>
        </tbody>
      </table>
    </div>

    <div class="cost-group">
      <div class="cost-group-head"><span>Shop Setup</span><span>$1,500–$7,000</span></div>
      <table>
        <tbody>
          <tr><td>220V electrical circuits (4–6 circuits installed)</td><td>$800–$3,200</td></tr>
          <tr><td>Lighting, shelving, lumber storage racks</td><td>$300–$800</td></tr>
          <tr><td>Fire extinguishers, first aid, safety equipment</td><td>$150–$300</td></tr>
          <tr><td>Shop vac + small dust management</td><td>$100–$200</td></tr>
          <tr><td>Business registration, license, insurance (first year)</td><td>$500–$2,000</td></tr>
        </tbody>
      </table>
    </div>

    <div class="cost-group">
      <div class="cost-group-head"><span>Initial Material Inventory (3 yurts)</span><span>$5,000–$9,000</span></div>
      <table>
        <tbody>
          <tr><td>Lumber (wholesale, 3-yurt supply)</td><td>$1,200–$2,000</td></tr>
          <tr><td>Canvas fabric (bulk roll — 300 yards)</td><td>$1,200–$2,200</td></tr>
          <tr><td>Fasteners (5,000 carriage bolt + nut sets)</td><td>$300–$600</td></tr>
          <tr><td>Insulation (3-yurt supply)</td><td>$500–$900</td></tr>
          <tr><td>Hardware, grommets, straps, thread</td><td>$400–$700</td></tr>
          <tr><td>Wood finishing and canvas treatment</td><td>$200–$400</td></tr>
          <tr><td>Door hardware sets</td><td>$200–$400</td></tr>
        </tbody>
      </table>
    </div>

    <div class="cost-group">
      <div class="cost-group-head"><span>Working Capital (3 months overhead)</span><span>$3,000–$12,000</span></div>
      <table>
        <tbody>
          <tr><td>Shop rent (3 months, if not home-based)</td><td>$0–$10,500</td></tr>
          <tr><td>Utilities (3 months)</td><td>$600–$1,800</td></tr>
          <tr><td>Marketing (website, photography)</td><td>$500–$2,000</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="cost-total">
    <div class="cost-total-label">Total Startup Investment (Home Shop)</div>
    <div class="cost-total-val">$16,000–$33,500</div>
  </div>
  <div class="cost-total" style="margin-top:10px;background:#3a3528;">
    <div class="cost-total-label">Total Startup Investment (Commercial Shop)</div>
    <div class="cost-total-val" style="color:#e8cc80">$26,500–$45,500</div>
  </div>

  <div class="callout red">
    <strong>Staged Investment Approach</strong>
    Do not spend the full startup budget on day one. Build your first yurt on commission with rented tools or retail materials. Use that revenue to buy your first machine. Sell the second yurt to buy the next machine. Most successful small yurt builders reached full production capacity over 12–24 months of incremental investment, not one upfront outlay.
  </div>
</div>

<!-- ── 12 SCALING ── -->
<div class="section" id="scale">
  <div class="section-tag">Section 12</div>
  <h2>Scaling the Business</h2>

  <h3>Revenue Potential</h3>
  <table>
    <thead><tr><th>Scale</th><th>Yurts/Month</th><th>Avg Sale Price</th><th>Monthly Revenue</th><th>Est. Net Margin</th></tr></thead>
    <tbody>
      <tr><td>Solo builder (home shop)</td><td>1–2</td><td>$4,000–$6,000</td><td>$4,000–$12,000</td><td>40–55%</td></tr>
      <tr><td>2-person operation (commercial shop)</td><td>4–6</td><td>$5,000–$8,000</td><td>$20,000–$48,000</td><td>35–50%</td></tr>
      <tr><td>Small factory (4–6 people)</td><td>10–16</td><td>$6,000–$10,000</td><td>$60,000–$160,000</td><td>30–45%</td></tr>
    </tbody>
  </table>

  <h3>What Drives the Business</h3>
  <ul class="list">
    <li><strong>Jig quality:</strong> The investment in drilling templates, toono forms, and routing jigs directly translates to production speed. Each hour spent building jigs saves 10 hours over a production run</li>
    <li><strong>Canvas sewing speed:</strong> The covers take the most time. A skilled canvas sewer is the most valuable hire you can make. Sewing can also be outsourced to local sail lofts or canvas shops</li>
    <li><strong>Standard sizes:</strong> Offering 3–4 standard diameters rather than infinite custom sizes lets you pre-cut lumber in batches, maintain material inventory efficiently, and build assembly speed through repetition</li>
    <li><strong>Regional delivery:</strong> Offering delivery and setup in your region (within 200–300 miles) commands a premium and differentiates from mail-order kit competitors</li>
    <li><strong>Photography:</strong> High-quality photos of finished yurts on actual sites are the most important marketing asset. Budget for professional photography on your first 2–3 builds</li>
  </ul>

  <h3>Key Business Resources</h3>
  <div class="source-grid">
    <div class="source-card">
      <h5>SimplyDifferently Yurt Calculator</h5>
      <p>Free online tool that calculates every dimension for any diameter. Essential for production planning — generates cut lists automatically.</p>
      <a href="https://www.simplydifferently.org/Yurt_Notes">simplydifferently.org/Yurt_Notes</a>
    </div>
    <div class="source-card">
      <h5>Yurt Forum</h5>
      <p>Community of DIY and professional yurt builders. Real-world production discussions, material sourcing tips, and problem-solving.</p>
      <a href="https://www.yurtforum.com">yurtforum.com</a>
    </div>
    <div class="source-card">
      <h5>Sailrite Learning Center</h5>
      <p>Free video library for canvas sewing techniques — flat-fell seams, grommet setting, pattern layout. Essential training resource for the sewing operation.</p>
      <a href="https://www.sailrite.com/learning-center">sailrite.com/learning-center</a>
    </div>
    <div class="source-card">
      <h5>Small Business Administration (SBA)</h5>
      <p>Business registration guidance, small business loans (7(a) and microloan programs), and SCORE mentorship connections for new manufacturers.</p>
      <a href="https://www.sba.gov">sba.gov</a>
    </div>
  </div>
</div>

</div><!-- end .wrap -->

<div style="background:#1c1a14;color:rgba(246,242,232,0.35);text-align:center;padding:28px;font-family:'Courier New',monospace;font-size:10px;letter-spacing:2px;">
  STARTING A YURT BUILDING BUSINESS — MATERIALS · EQUIPMENT · SOURCING · 2026
</div>
`;

export default function YurtBusinessPage() {
  return (
    <div
      className="yurt-business"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
