/* ==========================================================================
   PROJECT DOSSIER DATA — EDITABLE SINGLE SOURCE OF TRUTH
   Drop your real screenshots into ./assets/ using the matching filename,
   then set `isPlaceholder: false` on each replaced plate to hide the REF badge
   and capture angle guide.
   ========================================================================== */

window.PORTFOLIO_PROJECTS = [
  {
    id: "ckr-bem",
    index: "01",
    title: "Central Kowloon Route — BEM Works",
    subtitle: "Buildings, Electrical & Mechanical Systems · 4 Buildings Structural & Tunnel Works",
    region: "Hong Kong",
    sector: "Infrastructure / Structural & Tunnel",
    contractNo: "HY/2019/13",
    authority: "Highways Department (HyD), HKSAR",
    employer: "Gammon Construction Limited · Civil Department, BIM Team",
    location: "Yau Ma Tei · Ho Man Tin · Kai Tak, Hong Kong",
    scale: "4.7 km Strategic Trunk · Admin Bldg + 3 Ventilation Bldgs (~HK$5.67B)",
    role: "Assistant BIM Engineer",
    duration: "Jun 2023 – Apr 2026",
    filters: ["hk", "infrastructure"],
    software: ["Revit", "Navisworks Manage", "Point Cloud / ReCap", "5D BIM", "CDE"],
    cicTags: ["Structural & Tunnel BIM", "As-Built (LOD-I & G)", "EMSD / HyD / ArchSD Audit", "5D BIM", "Point Cloud"],
    coverImage: "./assets/ckr-bem-01.jpg",
    summary:
      "Led structural BIM modelling and 2D drawing generation across all 4 project buildings (Administration Building + 3 Ventilation Buildings) while supporting tunnel works and MEP coordination, covering clash resolving, 5D BIM, point cloud scanning, as-built LOD-I & G delivery, and multi-authority BIM standard compliance.",
    overview:
      "Working within Gammon Construction Limited's Civil Department BIM Team on Contract HY/2019/13, my primary focus spanned the structural works of all four buildings along the 4.7 km Central Kowloon Route, alongside supporting tunnel works and assisting MEP teams. Deliverables covered full-lifecycle BIM from modelling and 2D drawing extraction through clash resolution, 5D BIM, point cloud scanning, and LOD-I & G as-built compliance auditing.",
    cicEvidence: {
      bep: "Audited model compliance against multi-department Hong Kong statutory standards including EMSD, HyD, and ArchSD (Arch SDM) BIM Standard Manuals, ensuring strict LOD-G geometry and LOD-I asset information accuracy.",
      modelExchange: "Authored structural Revit models for all 4 buildings and assisted on tunnel & MEP packages, producing coordinated 2D construction drawings and 5D BIM quantity/cost-linked models.",
      cde: "Executed point cloud scanning integration and structured As-Built Modelling (LOD-I & LOD-G) for digital handover via the project Common Data Environment (CDE).",
      clashQa: "Resolved multidisciplinary clashes between structural, tunnel, and assisting MEP scopes prior to site works, maintaining verified QA/QC compliance across submission milestones."
    },
    plates: [
      {
        code: "FIG 01-A",
        title: "4 Buildings Structural & Tunnel Federated Model",
        filename: "assets/ckr-bem-01.jpg",
        image: "./assets/ckr-bem-01.jpg",
        isPlaceholder: true,
        angle: "45° Isometric 3D Section Box · White BG",
        captureGuide: "Revit 3D Section Box cutting one of the 4 buildings' structural frame (columns, transfer slabs, exhaust shaft) right where it meets the tunnel portal, on a pure white background with Ambient Shadows."
      },
      {
        code: "FIG 01-B",
        title: "Point Cloud to As-Built (LOD-I & G) / Clash Resolution",
        filename: "assets/ckr-bem-02.jpg",
        image: "./assets/ckr-bem-02.jpg",
        isPlaceholder: true,
        angle: "45° Isometric Overlay · Point Cloud + Revit",
        captureGuide: "Isometric section cutaway showing laser point cloud overlay against your As-Built Revit model (or a Navisworks Clash Resolution before/after split on light grey/white background)."
      },
      {
        code: "FIG 01-C",
        title: "2D Drawing Extraction · 5D BIM · Multi-Standard QA Audit",
        filename: "assets/ckr-bem-03.svg",
        image: "./assets/ckr-bem-03.svg",
        isPlaceholder: true,
        angle: "Orthographic 2D Sheet + QA Matrix",
        captureGuide: "Clean Revit 2D structural GA sheet / CSD excerpt paired with your EMSD, HyD & ArchSD compliance audit summary (mask client titleblock seals/costs)."
      }
    ]
  },
  {
    id: "hsk-c5",
    index: "02",
    title: "Hung Shui Kiu / Ha Tsuen NDA — Contract 5",
    subtitle: "Northern Metropolis · Site Formation, Engineering Infrastructure & BIM Automation",
    region: "Hong Kong",
    sector: "Civil Infrastructure",
    contractNo: "YL/2023/05",
    authority: "Civil Engineering and Development Department (CEDD), HKSAR",
    employer: "Gammon Construction Limited · Civil Department, BIM Team",
    location: "Hung Shui Kiu / Ha Tsuen, New Territories, Hong Kong",
    scale: "~60 Hectares Site Formation · Road Networks · Drainage, Sewerage & Utilities",
    role: "BIM Engineer",
    duration: "Aug 2025 – Oct 2026",
    filters: ["hk", "infrastructure"],
    software: ["Revit", "Navisworks Manage", "pyRevit / Scripts", "4D / 5D BIM", "Point Cloud"],
    cicTags: ["Workflow Scripting", "Clash Analysis", "4D Method Video", "5D BIM", "Point Cloud"],
    coverImage: "./assets/hsk-c5-01.jpg",
    summary:
      "Stepped up as BIM Engineer under Gammon's Civil Department BIM Team—combining Revit modelling, clash analysis, point cloud scanning, 5D BIM, and 4D method statement video generation with custom script development to accelerate team workflows.",
    overview:
      "Contract No. YL/2023/05 delivers approximately 60 hectares of site formation, distributor road corridors, and public utility infrastructure under Hong Kong's Northern Metropolis strategy. Beyond core BIM engineering (modelling, clash analysis, point cloud scanning, 5D BIM, and 4D construction method statement animations), I developed custom automation scripts to streamline repetitive production and QA tasks.",
    cicEvidence: {
      bep: "Executed CEDD BIM Standards and project BEP workflows across civil/structural Revit deliverables, integrating 4D sequencing and 5D quantity/cost parameters.",
      modelExchange: "Authored coordinated Revit infrastructure models and integrated site point cloud scans to validate existing conditions and construction progress.",
      cde: "Developed custom scripts to standardize model data processing, automate repetitive workflow steps, and maintain consistent CDE deliverable quality.",
      clashQa: "Conducted multidisciplinary clash analysis across civil and utility packages and produced 4D Method Statement Videos to communicate construction sequencing and risk mitigation."
    },
    plates: [
      {
        code: "FIG 02-A",
        title: "Federated Civil / Revit Model & Clash Analysis",
        filename: "assets/hsk-c5-01.jpg",
        image: "./assets/hsk-c5-01.jpg",
        isPlaceholder: true,
        angle: "35° Aerial Civil Axonometric · White BG",
        captureGuide: "Elevated 35° bird's-eye federated Civil 3D / Revit / Navisworks view showing stepped earthwork formation, road corridor junction, box culverts, and color-coded underground utilities."
      },
      {
        code: "FIG 02-B",
        title: "4D Method Statement Video & 5D BIM Sequencing",
        filename: "assets/hsk-c5-02.jpg",
        image: "./assets/hsk-c5-02.jpg",
        isPlaceholder: true,
        angle: "45° Cutaway 4D Phasing / Utility Chamber",
        captureGuide: "Key storyboard frame from your 4D Method Statement video (color-coded earthwork/road phases) or cutaway view of underground drainage/sewerage clash clearance."
      },
      {
        code: "FIG 02-C",
        title: "Custom Workflow Script & Point Cloud Integration",
        filename: "assets/hsk-c5-03.svg",
        image: "./assets/hsk-c5-03.svg",
        isPlaceholder: true,
        angle: "Script UI + HK1980 Point Cloud View",
        captureGuide: "Composite screenshot of your custom pyRevit/Python script window alongside a point cloud terrain deviation / HK1980 coordinate verification capture."
      }
    ]
  },
  {
    id: "wkcd-l2",
    index: "03",
    title: "WKCD L2 — Lyric Theatre Complex Expansion",
    subtitle: "West Kowloon Cultural District · As-Built LOD-I & G & WKCDA Compliance",
    region: "Hong Kong",
    sector: "Cultural / Complex Building",
    contractNo: "WKCD Contract L2",
    authority: "West Kowloon Cultural District Authority (WKCDA)",
    employer: "Gammon Construction Limited · Civil Department, BIM Team",
    location: "West Kowloon, Hong Kong",
    scale: "1,450-Seat Lyric Theatre · Medium & Studio Theatres · Extended Basement",
    role: "Assistant BIM Engineer",
    duration: "Gammon Civil BIM Team [Dates TBC]",
    filters: ["hk", "building"],
    software: ["Revit", "Navisworks Manage", "WKCDA BIM Standards", "CDE"],
    cicTags: ["As-Built (LOD-I & G)", "WKCDA Standard Audit", "Model QA/QC", "Handover Delivery"],
    coverImage: "./assets/wkcd-l2-01.jpg",
    summary:
      "Delivered high-accuracy As-Built Modelling (LOD-I & LOD-G) and rigorous BIM standard compliance checking against the WKCDA BIM Standard Manual for Hong Kong's flagship performing arts complex.",
    overview:
      "Within Gammon Construction Limited's Civil Department BIM Team on the Lyric Theatre Complex (Contract L2), I focused on final-stage digital handover quality—updating and verifying As-Built models to strict LOD-G (graphical) and LOD-I (non-graphical information) specifications and auditing full compliance against the WKCDA BIM Standard Manual.",
    cicEvidence: {
      bep: "Checked and enforced model compliance against the WKCDA BIM Standard Manual, verifying naming conventions, classification codes, and mandatory asset parameters.",
      modelExchange: "Updated multidisciplinary As-Built Revit models to reflect verified site construction conditions at both LOD-G and LOD-I handover tiers.",
      cde: "Prepared audited, standard-compliant handover packages for WKCDA submission and long-term facility management (FM) integration.",
      clashQa: "Executed systematic geometry and metadata QA/QC checks to eliminate non-conformances prior to WKCDA acceptance."
    },
    plates: [
      {
        code: "FIG 03-A",
        title: "Lyric Expansion As-Built 3D Cutaway (LOD-G)",
        filename: "assets/wkcd-l2-01.jpg",
        image: "./assets/wkcd-l2-01.jpg",
        isPlaceholder: true,
        angle: "45° Isometric Auditorium Cutaway · White BG",
        captureGuide: "Revit 3D cutaway slicing through the auditorium seating bowl, stage flytower, acoustic timber shell, and overhead steel roof truss + HVAC ductwork on a clean white background."
      },
      {
        code: "FIG 03-B",
        title: "LOD-I Asset Parameter & WKCDA Compliance Check",
        filename: "assets/wkcd-l2-02.jpg",
        image: "./assets/wkcd-l2-02.jpg",
        isPlaceholder: true,
        angle: "45° Plant Room / Truss Zoom + Asset Highlight",
        captureGuide: "Zoomed Revit 3D view of basement plant room / ceiling steelwork with inspected FM equipment highlighted (pair with Properties palette or COBie/WKCDA schedule excerpt)."
      },
      {
        code: "FIG 03-C",
        title: "Model Audit Checklist / QA Summary",
        filename: "assets/wkcd-l2-03.svg",
        image: "./assets/wkcd-l2-03.svg",
        isPlaceholder: true,
        angle: "Orthographic Audit Table / Navisworks Matrix",
        captureGuide: "Clean WKCDA BIM Standard Manual compliance audit log or Navisworks/Revit zero-error QA summary dashboard."
      }
    ]
  },
  {
    id: "wkcd-asb",
    index: "04",
    title: "WKCD ASB — Artist Square Bridge",
    subtitle: "West Kowloon Cultural District · 78m Steel Footbridge As-Built & Compliance",
    region: "Hong Kong",
    sector: "Infrastructure / Bridge",
    contractNo: "WKCD ASB",
    authority: "West Kowloon Cultural District Authority (WKCDA)",
    employer: "Gammon Construction Limited · Civil Department, BIM Team",
    location: "Kowloon Station to Artist Square, Hong Kong",
    scale: "78m Long Barrier-Free Covered Steel Footbridge & Interface Works",
    role: "Assistant BIM Engineer",
    duration: "Gammon Civil BIM Team [Dates TBC]",
    filters: ["hk", "infrastructure", "building"],
    software: ["Revit", "Navisworks Manage", "WKCDA BIM Standards", "CDE"],
    cicTags: ["As-Built (LOD-I & G)", "WKCDA Standard Audit", "Bridge Handover", "QA/QC"],
    coverImage: "./assets/wkcd-asb-01.jpg",
    summary:
      "Executed As-Built Modelling (LOD-I & LOD-G) and WKCDA BIM Standard Manual compliance checking for the 78-meter covered pedestrian footbridge linking MTR Kowloon Station to Artist Square.",
    overview:
      "Supporting Gammon Construction Limited's Civil Department BIM Team on the Artist Square Bridge (ASB), I ensured the completed 78-meter covered footbridge digital twin accurately mirrored as-constructed site conditions across both LOD-G geometry and LOD-I asset metadata in full compliance with the WKCDA BIM Standard Manual.",
    cicEvidence: {
      bep: "Verified strict adherence to the WKCDA BIM Standard Manual across bridge structural, architectural, and interface model deliverables.",
      modelExchange: "Consolidated as-constructed revisions into clean LOD-I & LOD-G As-Built Revit models ready for WKCDA asset management.",
      cde: "Validated model container naming, coordinate systems, and revision metadata prior to CDE handover submission.",
      clashQa: "Performed detailed standard-compliance and geometry QA/QC audits to ensure zero-defect final model delivery."
    },
    plates: [
      {
        code: "FIG 04-A",
        title: "78m Bridge Span As-Built Model (LOD-G)",
        filename: "assets/wkcd-asb-01.jpg",
        image: "./assets/wkcd-asb-01.jpg",
        isPlaceholder: true,
        angle: "35° Full-Span Axonometric · White BG",
        captureGuide: "Clean 35° Revit axonometric showing the entire 78m covered steel truss span, both concrete podium landings (Kowloon Station & Artist Square), and partial roof cutaway."
      },
      {
        code: "FIG 04-B",
        title: "WKCDA BIM Standard Manual Compliance Audit",
        filename: "assets/wkcd-asb-02.svg",
        image: "./assets/wkcd-asb-02.svg",
        isPlaceholder: true,
        angle: "Schematic Tie-In + WKCDA LOD-I Audit",
        captureGuide: "Revit LOD-I asset schedule or WKCDA compliance matrix highlighting Kowloon Station / Elements tie-in naming and parameter verification."
      },
      {
        code: "FIG 04-C",
        title: "Bridge Tie-In & Sectional Detail",
        filename: "assets/wkcd-asb-03.jpg",
        image: "./assets/wkcd-asb-03.jpg",
        isPlaceholder: true,
        angle: "45° Close-Up Tie-In & Bearing Cutaway",
        captureGuide: "Zoomed 3D Revit section box at the Kowloon Station / Elements abutment showing bearing seat, movement expansion joint, escalator pit, and sleeved MEP trays."
      }
    ]
  },
  {
    id: "zig-residence",
    index: "05",
    title: "Residensi ZIG (ZIG Residence)",
    subtitle: "Kiara Bay Township · 57-Storey High-Rise Serviced Residence",
    region: "Malaysia",
    sector: "High-Rise Residential",
    contractNo: "Kiara Bay Phase",
    authority: "UEM Sunrise Berhad (Mega Legacy JV)",
    employer: "[Update Employer / Team]",
    location: "Kepong, Kuala Lumpur, Malaysia",
    scale: "57 Storeys · 1,126 Units · 3.4 Acres · 40+ Podium & Sky Facilities",
    role: "BIM Engineer / Coordinator [Update exact title]",
    duration: "20XX – 20XX [Update exact dates]",
    filters: ["my", "building"],
    software: ["Revit", "Navisworks Manage", "AutoCAD", "BIM 360"],
    cicTags: ["High-Rise Typical Floors", "Podium Transfer & MEP", "Model Production", "Clash Detection"],
    coverImage: "./assets/zig-01.jpg",
    summary:
      "BIM authoring and multidisciplinary coordination for a 57-storey, 1,126-unit high-rise residential tower in Kuala Lumpur's 73-acre Kiara Bay master-planned township.",
    overview:
      "Residensi ZIG is a 57-storey serviced residence adjacent to Kepong Metropolitan Park, featuring flexible multi-typology apartment layouts (450–1,198 sq ft) and over 40 lifestyle facilities across podium and sky decks. BIM coordination streamlined repetitive tower floor production while resolving complex podium transfer-zone MEP routing.",
    cicEvidence: {
      bep: "Established and maintained Revit project templates, family standards, and workset structures for efficient high-rise tower & podium production.",
      modelExchange: "Coordinated Architectural, Structural, and M&E models across 57 residential storeys, multi-level carpark podium, and 40+ amenity zones.",
      cde: "Maintained structured model sharing, drawing issuance logs, and version control across local consultant and contractor teams.",
      clashQa: "Resolved critical podium transfer-beam, riser shaft, and typical-unit ceiling height clashes prior to construction documentation."
    },
    plates: [
      {
        code: "FIG 05-A",
        title: "57-Storey Tower & Podium Federated Model",
        filename: "assets/zig-01.jpg",
        image: "./assets/zig-01.jpg",
        isPlaceholder: true,
        angle: "Full-Height 3/4 Axonometric + Wing Cutaway",
        captureGuide: "Full-height 3/4 Revit axonometric showing the 57-storey tower rising above the multi-level podium deck, with a clean cutaway revealing core & vertical risers."
      },
      {
        code: "FIG 05-B",
        title: "Typical Floor & Riser Shaft MEP Coordination",
        filename: "assets/zig-02.jpg",
        image: "./assets/zig-02.jpg",
        isPlaceholder: true,
        angle: "45° Transfer Beam & Riser Section Box",
        captureGuide: "3D Revit section box slicing through the podium transfer beam zone and central riser shaft, showing vertical stacks branching through coordinated transfer sleeves."
      },
      {
        code: "FIG 05-C",
        title: "Unit Typology / Schedule Extraction Sheet",
        filename: "assets/zig-03.svg",
        image: "./assets/zig-03.svg",
        isPlaceholder: true,
        angle: "Orthographic Revit Drawing Sheet + Schedule",
        captureGuide: "Clean Revit drawing sheet combining a typical apartment unit plan/3D cutaway with automated area & unit count schedules."
      }
    ]
  },
  {
    id: "transit-station-csd",
    index: "06",
    title: "Underground Transit Station — CSD & MEP Coordination",
    subtitle: "Sample Showcase Project · Cut-and-Cover Box, TBM Interface & Combined Services",
    region: "Hong Kong",
    sector: "Infrastructure / Rail Transit",
    contractNo: "SAMPLE-HK-06",
    authority: "Sample Showcase (Replace with your project)",
    employer: "BIM Coordination Showcase",
    location: "Hong Kong",
    scale: "Multi-Level Underground Concourse · Platform & Plant Rooms",
    role: "BIM Engineer",
    duration: "Sample Showcase",
    filters: ["hk", "infrastructure"],
    software: ["Revit", "Navisworks Manage", "AutoCAD", "CDE"],
    cicTags: ["CSD / CBWD", "Clash Detection", "Plant Room MEP", "Tunnel Interface"],
    coverImage: "./assets/mtr-station-01.jpg",
    summary:
      "Illustrative showcase project demonstrating federated cut-and-cover underground station box modelling, ECS/chilled-water corridor coordination, and Navisworks clash resolution. Ready to swap with your own project details and photos.",
    overview:
      "This sample showcase highlights underground rail station BIM workflows including Combined Services Drawings (CSD), Combined Builder's Work Drawings (CBWD), and zero-clash Navisworks plant room coordination. Replace this entry in data/projects.js whenever you have additional project screenshots.",
    cicEvidence: {
      bep: "Structured discipline model federation and workset segregation across structural station box, TBM tunnel bore, and E&M packages.",
      modelExchange: "Coordinated high-density concourse ceiling corridors, ECS ductwork, and chilled water pipework via regular CDE model exchanges.",
      cde: "Tracked CSD/CBWD drawing revisions and penetration approvals through standardized CDE workflows.",
      clashQa: "Executed automated Navisworks clash tests across structural openings, ECS ducts, HV cable trays, and fire services."
    },
    plates: [
      {
        code: "FIG 06-A",
        title: "Federated Station Box & Tunnel Interface",
        filename: "assets/mtr-station-01.jpg",
        image: "./assets/mtr-station-01.jpg",
        isPlaceholder: true,
        angle: "45° Isometric Cut-and-Cover Box + TBM Bore",
        captureGuide: "Isometric cutaway of cut-and-cover station box (concourse, platform screen doors, columns) meeting twin circular TBM tunnel rings."
      },
      {
        code: "FIG 06-B",
        title: "Concourse Ceiling CSD & CBWD Clearance",
        filename: "assets/mtr-station-02.jpg",
        image: "./assets/mtr-station-02.jpg",
        isPlaceholder: true,
        angle: "45° Ceiling Plenum CSD/CBWD Close-Up",
        captureGuide: "Close-up 3D section box of concourse ceiling plenum showing ECS ducts, chilled-water headers, and cable trays passing through beam openings."
      },
      {
        code: "FIG 06-C",
        title: "Navisworks Clash Matrix & Resolution Log",
        filename: "assets/mtr-station-03.svg",
        image: "./assets/mtr-station-03.svg",
        isPlaceholder: true,
        angle: "Navisworks Clash Detective Matrix",
        captureGuide: "Navisworks Clash Detective summary matrix confirming zero open clashes across discipline test sets."
      }
    ]
  },
  {
    id: "kl-commercial-tower",
    index: "07",
    title: "Grade-A Commercial Tower — Facade & Core BIM",
    subtitle: "Sample Showcase Project · 42-Storey Unitized Curtain Wall & Central Core",
    region: "Malaysia",
    sector: "Commercial High-Rise",
    contractNo: "SAMPLE-MY-07",
    authority: "Sample Showcase (Replace with your project)",
    employer: "BIM Coordination Showcase",
    location: "Kuala Lumpur, Malaysia",
    scale: "42-Storey Office Tower · Podium Retail · Unitized Facade",
    role: "BIM Coordinator",
    duration: "Sample Showcase",
    filters: ["my", "building"],
    software: ["Revit", "Navisworks Manage", "BIM 360"],
    cicTags: ["Facade BIM", "Core Coordination", "Typical Floor Production", "Clash Detection"],
    coverImage: "./assets/kl-tower-01.jpg",
    summary:
      "Illustrative showcase project demonstrating high-rise commercial tower facade-to-slab edge coordination, central lift core MEP risers, and curtain wall bracket detailing. Ready to replace with your own project.",
    overview:
      "This sample showcase illustrates commercial high-rise BIM coordination across unitized curtain wall panels, slab-edge fire-stopping, and central core vertical service distribution. Swap in your own project data and screenshots in data/projects.js anytime.",
    cicEvidence: {
      bep: "Maintained parametric curtain wall families and core workset templates for multi-storey tower production.",
      modelExchange: "Coordinated architectural facade, structural slab edges, and core M&E risers in federated BIM 360 models.",
      cde: "Managed shop-drawing submission cycles and RFI clash viewpoints across facade and MEP subcontractors.",
      clashQa: "Verified bracket-to-beam clearances and core opening schedules prior to facade fabrication."
    },
    plates: [
      {
        code: "FIG 07-A",
        title: "42-Storey Curtain Wall & Podium Model",
        filename: "assets/kl-tower-01.jpg",
        image: "./assets/kl-tower-01.jpg",
        isPlaceholder: true,
        angle: "3/4 Axonometric + Stepped Corner Cutaway",
        captureGuide: "Full-height axonometric view of a commercial curtain wall tower and retail podium with stepped cutaway exposing core & risers."
      },
      {
        code: "FIG 07-B",
        title: "Unitized Curtain Wall & Slab Edge Detail",
        filename: "assets/kl-tower-02.jpg",
        image: "./assets/kl-tower-02.jpg",
        isPlaceholder: true,
        angle: "45° Zoomed Facade-to-Slab Assembly",
        captureGuide: "Zoomed 3D section showing curtain wall mullions, steel anchor brackets at slab edge, perimeter fire-stop, and ceiling diffuser duct."
      },
      {
        code: "FIG 07-C",
        title: "Central Core MEP & Opening Schedule",
        filename: "assets/kl-tower-03.jpg",
        image: "./assets/kl-tower-03.jpg",
        isPlaceholder: true,
        angle: "45° Core Shaft & AHU Distribution Cutaway",
        captureGuide: "3D cutaway of lift/stair core and AHU room showing vertical risers branching horizontally through sleeved concrete core openings."
      }
    ]
  }
];
