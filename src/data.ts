import type { Block, Kind, Site } from "./store";
const B = (id: string, kind: Kind, title: string, body: string, badge = "", icon = ""): Block => ({ id, kind, title, body, badge, icon });
const NEED = "A way to prevent ambient particulate matter from clogging internal intake pathways and degrading oxygen purity in medical oxygen concentrators operating in dusty, resource-constrained healthcare facilities, in order to reduce device downtime and maintain uninterrupted oxygen therapy for hypoxemic patients.";
export const initial: Site = {
  hero: { title: "Centripack", sub: "A passive, straight-through axial cyclone that keeps dust out of life-saving oxygen concentrators. Zero power. No disposable filters. Designed in Kampala by Team Mediverse.", img: "/team.jpg" },
  logos: { mak: "/logos/makerere.png", bme: "/logos/makbme.png", team: "/logos/mediverse.png" },
  home: [
    B("h1", "stat", "People in LMICs needing medical oxygen yearly; about 30% receive it adequately", "Source: Graham et al., 2025", "299 M", "Users"),
    B("h2", "stat", "Concentrators failing within 36-48 months in Malawi", "Source: Mazzeo et al., 2025", "22-48%", "Activity"),
    B("h3", "stat", "Expected lifespan vs. frequently observed in harsh settings", "Source: Ibrahim et al., 2025", "7+ → 2-3 yrs", "Gauge"),
    B("h4", "stat", "Filter design range vs. field dust range", "Standard inlet filters target 0.3-10 µm; dust spans 0.3-100 µm", "10 vs 100 µm", "Wind"),
    B("h5", "text", "Solution-agnostic Need Statement", NEED, "", "Target"),
    B("h6", "text", "How Centripack works", "1. Dust-laden air enters the axial inlet. 2. Fixed swirl vanes turn axial flow into a vortex. 3. Inertia drives dust to the wall and into a removable dust bunker. 4. Cleaner core air leaves through the vortex finder to the concentrator's existing filter. Straight-through (uniflow) avoids the 180° flow reversal that costs pressure.", "", "Wind"),
    B("h7", "text", "Honest results", "Test 1 captured 82.17% against a 90% target. Test 2 showed negligible pressure penalty. Test 3 smoke testing found gasket-edge leakage. We report failures as clearly as passes, and we are redesigning the seal.", "", "Shield"),
  ],
  team: [
    { id: "m1", name: "Ssempijja Henry Junior", role: "Principal Investigator · Team Lead", bio: "Fluid modelling, CAD, SolidWorks Flow Simulation, 3D fabrication, benchtop verification." },
    { id: "m2", name: "Fortune Gloria Balamu", role: "Co-Investigator · Coordinator", bio: "Clinical needs synthesis, verification testing, lab logistics and systems integration." },
    { id: "m3", name: "Sanyu Mary", role: "Team Secretary", bio: "Design History File, protocols and minutes, cleanable-component redesign." },
    { id: "m4", name: "Kato Hamuzah", role: "Finance Officer", bio: "Budget, procurement, sealing and airtightness redesign." },
  ],
  pages: [
    { id: "design-1", title: "Design I", course: "BBI 3101 · Biodesign Foundation", status: "Completed", intro: "Before there was a device, there was a problem. Design I follows the Biodesign Identify phase from hospital wards to one validated need.", tabs: [
      { id: "needs-finding", title: "Needs Finding", blocks: [
        B("a1", "text", "Field immersion", "4Ps observation, 18-25 min semi-structured interviews and literature search at Kisenyi HC IV, Kawolo General, Mulago National Referral and Uganda Cheshire Services (Katalemwa). About 4.5 weeks produced 100 documented needs.", "", "Users"),
        B("a2", "result", "Kisenyi HC IV", "Three non-functional oxygen concentrators with clogged intake filters.", "Observed"),
        B("a3", "result", "Kawolo General", "Recurrent dust-induced compressor failures; a reported three-day oxygen outage affecting twelve paediatric patients.", "Observed"),
        B("a4", "text", "Scope narrowing", "Dust, power and humidity were first considered together. Supervisor feedback showed each is a major problem, so the project narrowed to dust.", "", "Target"),
        B("a5", "image", "Improvised sponge fixes (awaiting upload)", "", "", ""),
      ]},
      { id: "needs-screening", title: "Needs Screening", blocks: [
        B("b1", "stat", "Needs found", "Starting list", "100"), B("b2", "stat", "After duplicate removal", "Overlap review", "90"),
        B("b3", "stat", "After Kano matrix", "Importance vs. satisfaction", "50"), B("b4", "stat", "After Scope × Impact", "Plus innovation-type classification", "25"),
        B("b5", "stat", "After weighted scoring", "Six criteria", "10"),
        B("b6", "result", "Top need: oxygen concentrators", "Advanced weighted score 4.55 (Rank 1), ahead of COPD airway clearance (4.30) and shunt monitoring (4.20).", "Rank 1"),
      ]},
      { id: "concept-selection", title: "Concept Selection", blocks: [
        B("c1", "text", "Funnel", "About 13 concepts → 6 after go/no-go on must-meet criteria → 4 finalists by Pugh matrix → 1 by weighted scoring (power 25%, cost 20%).", "", "Wrench"),
        B("c2", "stat", "Axial cyclone separator", "Documented weighted score /10", "9.25"), B("c3", "stat", "Sticky trapping", "Documented score /10", "6.90"),
        B("c4", "stat", "Electrostatic precipitator", "Documented score /10", "6.80"), B("c5", "stat", "Acoustic cleaning", "Documented score /10", "5.40"),
      ]},
    ]},
    { id: "design-2", title: "Design II", course: "BBI 3201 · Modelling, CFD & Prototyping", status: "Completed", intro: "From principle to physical prototype: first-principles fluid mechanics, CAD, CFD, 3D printing and the first benchtop proof of principle.", tabs: [
      { id: "fluid-modeling", title: "Fluid Modelling", blocks: [
        B("d1", "text", "Separation physics", "Centrifugal force scales with d³ while Stokes drag scales with d, so large particles reach the wall far more easily. Beyond Stokes (Archimedes number Ar > 24) the Schiller-Naumann drag correlation is used.", "Analytical", "Flask"),
        B("d2", "text", "Cut size", "d50 = sqrt( 18 µ ln2 · r_w² · S² / (8π ρp Q0 l_m) ), Dziubak & Bąkała (2021). Geometry: D 25 mm, 8 hybrid vanes 25°/60°, l_m 39 mm. Result: d50 ≈ 1.70 µm at 147.82 L/min, about 3.45-3.73 µm at 30-36 L/min. An analytical prediction, not a demonstrated filtration limit.", "Analytical", "Gauge"),
        B("d3", "stat", "Annular axial velocity (Re ≈ 7,420)", "Analytical, transitional flow", "5.15 m/s"),
        B("d4", "text", "Iteration ledger", "PoC 1 tangential cyclone: high ΔP, abandoned. PoC 2 axial + fan: power and cost conflict. PoC 3 passive axial: fan trial showed negligible ΔP, electronics removed. Final: passive 25 mm unit. Figures from different iterations are never mixed.", "", "Wrench"),
      ]},
      { id: "cad-cfd", title: "CAD & CFD", blocks: [
        B("e1", "text", "SolidWorks Flow Simulation", "Air at STP, 147.46 L/min, modified k-ε, smooth walls, spherical particles, 20 size classes (5.81-100 µm) × 1000 particles.", "", "Flask"),
        B("e2", "stat", "Predicted overall capture", "CFD-predicted; idealised, over-predicts real performance", "98.9 %"),
        B("e3", "image", "CFD streamlines (awaiting upload)", "", ""),
      ]},
      { id: "prototyping", title: "Prototyping", blocks: [
        B("f1", "text", "Build", "FDM printing in PLA+ on an Ender 3 V2, ±0.3 mm tolerance, separate vane insert, polyurethane foam gasket, buckle straps. Tool-free fitting in under 2 minutes.", "", "Wrench"),
        B("f2", "stat", "Prototype bill of materials", "Projected, excludes minor consumables and labour (cap UGX 100,000)", "≈ UGX 42,700"),
        B("f3", "stat", "Surveyed brands with rear inlets", "Drove the rear-casing design", "7 of 9"),
        B("f4", "text", "Benchtop proof of principle", "A vacuum cleaner gave visibly coarser, denser deposits at the dust outlet than at the clean outlet. This was qualitative only, with no flow or ΔP data, which is why Design III exists.", "Qualitative", "Activity"),
      ]},
    ]},
    { id: "design-3", title: "Design III", course: "BBI 4102 · Verification Testing", status: "In Progress", intro: "Testing the Centripack: does it separate dust without choking airflow? Latest data from the 1 December 2026 testing presentation, failures included.", tabs: [
      { id: "strategy", title: "Test Strategy", blocks: [
        B("g1", "text", "The one claim", "Centripack must prove one claim: it separates dust without choking airflow. Ten candidate tests were scored on five weighted criteria (27/27/20/13/13%), giving 5 top scorers and 3 executed tests.", "", "Target"),
        B("g2", "text", "Targets", "≥ 90% capture above 10 µm; ≥ 60% for 1-10 µm; ≤ 5% added pressure drop; ≤ 0.5 kg; ≤ 220×160×60 mm.", "Target", "Gauge"),
      ]},
      { id: "separation", title: "Test 1 · Separation", blocks: [
        B("t1", "result", "Gravimetric separation efficiency", "Measured 82.17 ± 1.04 % (range 81.0-83.3 %) against the ≥ 90% target. Mass balance closed; 17-19% of dust escaped downstream.", "FAILED", "Flask"),
        B("t2", "stat", "SolidWorks CFD prediction", "CFD-predicted; over-predicts by about 16.7 points", "98.9 %"),
        B("t3", "text", "Trials", "Trial 1: 0.0081 g in, 82.50%. Trial 2: 0.2500 g in, 83.00%. Trial 3: 0.1500 g in, 81.00%. Flat efficiency across dust loads shows repeatability.", "Measured", "Activity"),
        B("t4", "text", "Why the gap?", "Likely wall bounce, re-entrainment, mount leakage and static adhesion. Dust was not size-graded, so compliance above 10 µm is unconfirmed.", "", "Shield"),
      ]},
      { id: "pressure", title: "Test 2 · Pressure", blocks: [
        B("p1", "result", "Differential pressure drop", "Reference +1.50 Pa; concentrator alone -1.95 Pa; with retrofit +0.98 Pa (85.1% recovery). Negligible aerodynamic penalty.", "PASSED", "Gauge"),
        B("p2", "text", "Method", "Arduino logging, 5 min stabilisation, 120 s records with Gaussian smoothing, steady-state mean over t = 8-20 s, 3 repeats.", "Measured", "Activity"),
      ]},
      { id: "seal", title: "Test 3 · Seal", blocks: [
        B("s1", "result", "Airflow seal integrity (smoke test)", "Smoke was drawn through the gasket edges, a minor leak caused by uneven strap compression.", "FAILED", "Shield"),
        B("s2", "text", "Impact and fix", "Tests 1 and 2 must be read with caution. Fix: more compliant gasket and uniform rigid clamp, then retest.", "", "Wrench"),
        B("s3", "text", "Still planned", "Transient re-entrainment, delivered oxygen flow and purity on a donor concentrator, graded ISO 12103-1 dust, and endurance loading.", "PLANNED", "Target"),
      ]},
    ]},
    { id: "design-4", title: "Design IV", course: "Capstone · Field Evaluation & Impact", status: "Upcoming", intro: "Planned work. Nothing on this page represents completed results.", tabs: [
      { id: "field-evaluation", title: "Field Evaluation", blocks: [
        B("i1", "text", "Design-freeze checklist", "Seal retest passes; graded-dust efficiency re-measured; ΔP re-confirmed; flow and purity unaffected on a donor concentrator; re-entrainment passed.", "PLANNED", "Target"),
        B("i2", "text", "Ward pilot", "Retrofitted vs. baseline concentrators for 6+ months: filter dust load, inlet ΔP, compressor temperature, O₂ purity and technician feedback. Needs ethics approval first.", "PLANNED", "Activity"),
      ]},
      { id: "impact", title: "Implementation", blocks: [
        B("j1", "stat", "Production-scale cost target per unit", "Projected", "≤ USD 25"),
        B("j2", "text", "Roadmap", "Lab verification → supervised pilot in 3-5 facilities → refinement → HC IV and referral rollout with the Ministry of Health, UNICEF and partners.", "PLANNED", "Users"),
        B("j3", "video", "Demo video (add in Edit Mode)", "", ""),
      ]},
    ]},
  ],
};
