/* MEDNEXCON — Main Interactive Controller (100% Online Platform) */
(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. Shared Virtual Conference Catalog
  // ---------------------------------------------------------------------------
  const CONFERENCES = [
    {
      id: "global-health-informatics-2027",
      title: "Global Health Informatics",
      dates: "APR 15–16, 2027",
      month: "April",
      timezone: "UTC (Global)",
      domain: "Health",
      format: "Interactive Workshop",
      venue: "100% Online • Clinical Informatics Stream",
      url: "registration-checkout.html?conference=global-health-informatics-2027",
      summary:
        "Interoperable electronic health record protocols, predictive epidemiological modeling, and clinical data ecosystems."
    },
    {
      id: "cardiology-tokyo-2027",
      title: "International Cardiology Forum",
      dates: "APR 19–20, 2027",
      month: "April",
      timezone: "JST (UTC+9)",
      domain: "Health",
      format: "Live Stream",
      venue: "100% Online • Medical Broadcast Hall",
      url: "registration-checkout.html?conference=cardiology-tokyo-2027",
      summary:
        "Breakthroughs in minimally invasive valvular repair, molecular cardiology, and cardiac rhythm monitoring."
    },
    {
      id: "dentistry-japan-2027",
      title: "Global Dentistry & Oral Science Summit",
      dates: "APR 26–27, 2027",
      month: "April",
      timezone: "JST (UTC+9)",
      domain: "Health",
      format: "On-Demand + Q&A",
      venue: "100% Online • Clinical Case Theater",
      url: "registration-checkout.html?conference=dentistry-japan-2027",
      summary:
        "Bioceramic scaffolds in endodontics, digital cephalometric diagnostics, and regenerative oral surgery."
    },
    {
      id: "london-pharma-forum-2027",
      title: "European Pharma & Biologics Forum",
      dates: "MAY 11–12, 2027",
      month: "May",
      timezone: "BST (UTC+1)",
      domain: "Pharma",
      format: "Live Stream",
      venue: "100% Online • European Broadcast Stream",
      url: "registration-checkout.html?conference=london-pharma-forum-2027",
      summary:
        "Next-generation mRNA therapeutics, continuous biomanufacturing, and regulatory harmonization in clinical trials."
    },
    {
      id: "geneva-global-health-2027",
      title: "Global Health & Epidemiology Assembly",
      dates: "MAY 24–25, 2027",
      month: "May",
      timezone: "CEST (UTC+2)",
      domain: "Health",
      format: "Live Stream",
      venue: "100% Online • Public Health Assembly Room",
      url: "registration-checkout.html?conference=geneva-global-health-2027",
      summary:
        "Pandemic preparedness, antimicrobial resistance policy, and cross-border epidemiological surveillance protocols."
    },
    {
      id: "dubai-environmental-2027",
      title: "Climate & Environmental Systems Symposium",
      dates: "JUN 7–8, 2027",
      month: "June",
      timezone: "GST (UTC+4)",
      domain: "Environmental",
      format: "Interactive Workshop",
      venue: "100% Online • Environmental Science Forum",
      url: "registration-checkout.html?conference=dubai-environmental-2027",
      summary:
        "Desalination membrane sustainability, arid-zone carbon sequestration, and grid-scale renewable storage."
    },
    {
      id: "boston-biopharma-2027",
      title: "Precision Medicine & Pharma Congress",
      dates: "JUN 17–18, 2027",
      month: "June",
      timezone: "EDT (UTC-4)",
      domain: "Pharma",
      format: "Live Stream",
      venue: "100% Online • Americas Biopharma Stream",
      url: "registration-checkout.html?conference=boston-biopharma-2027",
      summary:
        "Targeted oncology biologics, structure-based molecular docking, and pharmacogenomic trial stratification."
    },
    {
      id: "global-climate-virtual-2027",
      title: "Global Earth Observation & Carbon Forum",
      dates: "JUL 19–20, 2027",
      month: "July",
      timezone: "UTC (Global)",
      domain: "Environmental",
      format: "Live Stream",
      venue: "100% Online • Interactive Remote Auditorium",
      url: "registration-checkout.html?conference=global-climate-virtual-2027",
      summary:
        "Satellite hyperspectral monitoring, methane plume attribution, and international climate modeling benchmarks."
    }
  ];

  const ARCHIVE_TRACKS = {
    "infectious-diseases": [
      {
        doi: "10.1016/mednexcon.2026.0194",
        title: "Genomic Surveillance of Antimicrobial Resistance Vectors in Post-Pandemic Metropolises",
        author: "Dr. H. Al-Mansoor",
        institution: "Geneva Institute of Virology"
      },
      {
        doi: "10.1016/mednexcon.2026.0195",
        title: "Stochastic Modeling of Viral Mutation Rates in Zoonotic Spillover Events",
        author: "Prof. E. Vance",
        institution: "Oxford Centre for Tropical Medicine"
      },
      {
        doi: "10.1016/mednexcon.2026.0196",
        title: "Efficacy Profile of Novel Monoclonal Antibodies Against Resistant Pathogens",
        author: "Dr. S. Kurosawa",
        institution: "Tokyo Medical Research Hub"
      },
      {
        doi: "10.1016/mednexcon.2026.0197",
        title: "Nosocomial Transmission Dynamics in High-Density Intensive Care Units",
        author: "Dr. M. Dupont",
        institution: "Sorbonne University Hospital"
      },
      {
        doi: "10.1016/mednexcon.2026.0198",
        title: "Metagenomic Analysis of Wastewater Microbiomes for Early Pathogen Detection",
        author: "Prof. L. Chen",
        institution: "National University of Singapore"
      }
    ],
    "ent-audiology": [
      {
        doi: "10.1016/mednexcon.2026.0301",
        title: "Otoacoustic Biomarkers for Early-Stage Noise-Induced Cochlear Synaptopathy",
        author: "Prof. J. Gomez",
        institution: "University of Melbourne Audiology"
      },
      {
        doi: "10.1016/mednexcon.2026.0302",
        title: "Endoscopic Endonasal Skull Base Reconstruction: 5-Year Multi-Center Outcomes",
        author: "Dr. N. Shah",
        institution: "All India Institute of Medical Sciences"
      },
      {
        doi: "10.1016/mednexcon.2026.0303",
        title: "Adaptive Speech Enhancement Processing in Bilateral Cochlear Implant Systems",
        author: "Dr. R. Lindqvist",
        institution: "Karolinska Hearing Research Lab"
      },
      {
        doi: "10.1016/mednexcon.2026.0304",
        title: "Robotic Micro-Stapedotomy Precision and Post-Operative Vestibular Recovery",
        author: "Prof. T. Watanabe",
        institution: "Kyoto University Hospital"
      }
    ],
    "nursing-healthcare": [
      {
        doi: "10.1016/mednexcon.2026.0401",
        title: "Nurse-Led Acute Sepsis Escalation Protocols in Regional Emergency Departments",
        author: "Dr. C. O'Connor",
        institution: "King's College London Nursing"
      },
      {
        doi: "10.1016/mednexcon.2026.0402",
        title: "Preventing Moral Injury and Shift Fatigue in Critical Care Nursing Teams",
        author: "Prof. A. Fernandez",
        institution: "University of Toronto Health Systems"
      },
      {
        doi: "10.1016/mednexcon.2026.0403",
        title: "Remote Continuous Telemetry for Post-Discharge Heart Failure Readmission Reduction",
        author: "Dr. M. Al-Harbi",
        institution: "King Faisal Specialist Hospital"
      }
    ],
    "climate-change": [
      {
        doi: "10.1016/mednexcon.2026.0501",
        title: "Hyperspectral Satellite Attribution of Industrial Methane Point Sources",
        author: "Dr. K. Takahashi",
        institution: "JAXA Earth Observation Center"
      },
      {
        doi: "10.1016/mednexcon.2026.0502",
        title: "Urban Heat Island Mitigation Through High-Albedo Permeable Pavement Grids",
        author: "Prof. B. Meyer",
        institution: "ETH Zurich Environmental Engineering"
      },
      {
        doi: "10.1016/mednexcon.2026.0503",
        title: "Coastal Mangrove Carbon Flux Accounting Across Southeast Asian Estuaries",
        author: "Dr. W. Tan",
        institution: "Nanyang Technological University"
      }
    ],
    "vision-science": [
      {
        doi: "10.1016/mednexcon.2026.0601",
        title: "Adaptive Optics Retinal Imaging in Early Diabetic Microaneurysm Screening",
        author: "Prof. H. Weiling",
        institution: "Singapore National Eye Centre"
      },
      {
        doi: "10.1016/mednexcon.2026.0602",
        title: "Gene Therapy Vector Durability in Inherited Leber Congenital Amaurosis",
        author: "Dr. P. Moreau",
        institution: "Institut de la Vision, Paris"
      },
      {
        doi: "10.1016/mednexcon.2026.0603",
        title: "Automated OCT Segmentation for Wet AMD Anti-VEGF Interval Optimization",
        author: "Dr. S. Patel",
        institution: "Moorfields Eye Hospital"
      }
    ],
    neurology: [
      {
        doi: "10.1016/mednexcon.2026.0701",
        title: "Plasma Phospho-Tau 217 Stratification in Preclinical Alzheimer's Cohorts",
        author: "Prof. D. Schneider",
        institution: "Charité Universitätsmedizin Berlin"
      },
      {
        doi: "10.1016/mednexcon.2026.0702",
        title: "Closed-Loop Deep Brain Stimulation for Refractory Essential Tremor",
        author: "Dr. R. Subramanian",
        institution: "Johns Hopkins Neurology"
      },
      {
        doi: "10.1016/mednexcon.2026.0703",
        title: "High-Resolution Tractography Mapping Prior to Awake Glioma Resection",
        author: "Dr. E. Rossi",
        institution: "San Raffaele Hospital Milan"
      }
    ]
  };

  const KEYNOTE_DETAILS = {
    "Huang Weiling": {
      field: "Ophthalmology",
      institution: "Singapore National Eye Centre",
      talk: "Adaptive Optics & High-Resolution Retinal Microvascular Diagnostics",
      duration: "42 min • Virtual Keynote",
      synopsis:
        "An examination of sub-cellular retinal imaging paired with multi-center diagnostic biomarkers to detect diabetic and glaucomatous progression years prior to symptomatic loss."
    },
    "John Gomez": {
      field: "Audiology",
      institution: "University of Melbourne Audiology",
      talk: "Acoustic Signal Separation for Next-Generation Auditory Implants",
      duration: "38 min • Virtual Keynote",
      synopsis:
        "Clinical evaluation of low-latency adaptive auditory filtering in multi-talker acoustic environments, demonstrating significant gains in speech intelligibility."
    },
    "Abdalla Abotaleb": {
      field: "Infectious Diseases",
      institution: "Global Health & Epidemiology Consortium",
      talk: "Wastewater Metagenomics & Real-Time Outbreak Forecasting",
      duration: "45 min • Virtual Keynote",
      synopsis:
        "Deploying municipal wastewater genomic sequencing pipelines across international hubs to detect emerging viral lineages before clinical surge."
    },
    "Neha Shah": {
      field: "ENT",
      institution: "All India Institute of Medical Sciences",
      talk: "Precision Endoscopic Skull Base Surgery & Intraoperative Navigation",
      duration: "36 min • Virtual Keynote",
      synopsis:
        "Sub-millimeter optical tracking and augmented vascular overlays for complex anterior skull base tumor resections with reduced post-operative morbidity."
    }
  };

  const SUMMIT_SPEAKERS = {
    keynotes: [
      {
        name: "Dr. Ganapathi Pulipaka",
        affil: "Accenture • USA",
        bio: "Chief AI Scientist focusing on enterprise-scale neural systems and applied cognitive automation architectures.",
        initials: "GP",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDJ2xaywuAnxSfkkzNdk1eu7kBkUcD0RstP_b0RCyOkDl8-Kqt3mGisqbuNFL3h_rZYWbY1Ir_iCFosUg1Td-jbsaztmmwl4AguKxbJ97Gb5thu_FKcVGjgVALoTxSrEClm86woJJ36gPdbp8fkRDnpdhhUODQAzo3gkL8E8N-dWKKE_u-Tvh5x2B2qK51PukIxxB0XEFKWN4MQaPG6uwZz1Hq0oSQHsuvnRcOHGV9N"
      },
      {
        name: "Dr. Swati Saxena",
        affil: "NASA • USA",
        bio: "Senior Research Scientist specializing in deep space telemetry analysis and automated planetary climate modeling.",
        initials: "SS",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuAxHz9Th1WgZN9y3ub84vWIb6isIonDw_ykzU-OEP1Q9U3WB8U3kh5iOIlfrIo8YlG9LkiU0OD5a_-UEsSUUcCfHvDKqfqU2HpQ1n4Oj5uJ4Xabhg6P_JOD_OxC6OKCcVlQBm6OxufkjChxftB-qh_ulQitFdKu-5DqQMQVFIkH-T-K5K-3P3zckD9ft04rgzIHnvNMwdtYRl-iCJodMJGVvJJLJpHXFJkxN5sjZpmw"
      },
      {
        name: "Dr. Vamshi Mugu",
        affil: "Mayo Clinic • USA",
        bio: "Director of Clinical Machine Learning, advancing predictive diagnostic pipelines and patient outcome models.",
        initials: "VM",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuCq8chne279xJ_AZ-2VxiDtSMMbdlMEGK-iOnn3Yxv01-mzWMsSfUfuH--cwQUDlTQgCfGkebQ-LS312vj2USPEv1N9TKd34aEiKRpSlas5092x4WBdJubqhPvgjBLV0n8KwlHJPMsNyXjyGlDRTjGpSfOEQFyrRMkwWhUrxZ6DCdv8Q017Yk3VVIGvAdfHTkmjLnUa56p54HCWDpChKeZ1V9kC8cs_aOwsYJ2D0968"
      },
      {
        name: "Dr. Idoia Salazar",
        affil: "OdiseIA • Spain",
        bio: "President of OdiseIA and leading authority on European algorithmic governance, AI ethics, and legislative compliance.",
        initials: "IS",
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuAAO94nxzAASUQzPVRlRYhtQNXa7ubD8GocFQSacJarstdw9z86GZ375nmruZQ-vl0A7ZWw4ornk7uPBcGLBCKup2olHnEu1kbI3gcqk2nLMV2YLJNCSMtQjLBMnOnWI8LfuW7mHUXqoS-aI-uPJOoBJy8pGZlF6F8unLfEt1p_Bs2dgbN6SLT_w0hRtZzC8NZ7q7XtbGXIrNgSPE8xmmXSr3aTAR0NtoVKzUUZpNMf"
      }
    ],
    committee: [
      {
        name: "Prof. Lim Wei-Ming",
        affil: "National University of Singapore • Virtual Chair",
        bio: "Summit General Chair and Director of the Institute for Trustworthy Foundation Models.",
        initials: "LW"
      },
      {
        name: "Dr. Elena Rostova",
        affil: "ETH Zurich • Virtual Co-Chair",
        bio: "Program Committee Co-Chair overseeing Track 01 (Generative AI) and Track 05 (ML Security & Privacy).",
        initials: "ER"
      },
      {
        name: "Dr. Kenji Takahashi",
        affil: "University of Tokyo • Review Chair",
        bio: "Scientific Review Chair for Satellite Imagery, Earth Observation & Climate Modeling.",
        initials: "KT"
      },
      {
        name: "Prof. Priya Nair",
        affil: "Imperial College London • Standards Lead",
        bio: "Clinical AI Standards Lead coordinating Track 02 peer review and CPD accreditation.",
        initials: "PN"
      }
    ],
    past2026: [
      {
        name: "Dr. Marcus Lindqvist",
        affil: "Karolinska Institutet • Sweden",
        bio: "2026 Virtual Plenary Speaker on clinical validation of multimodal diagnostic foundation models.",
        initials: "ML"
      },
      {
        name: "Prof. Mei-Ling Zhou",
        affil: "NTU Singapore • Singapore",
        bio: "2026 Virtual Keynote on energy-efficient inference architectures for edge scientific instruments.",
        initials: "MZ"
      },
      {
        name: "Dr. Henrik Lindholm",
        affil: "TU Munich • Germany",
        bio: "2026 Virtual Keynote on formal verification and adversarial robustness in autonomous industrial agents.",
        initials: "HL"
      },
      {
        name: "Dr. Amara Okafor",
        affil: "University of Oxford • UK",
        bio: "2026 Virtual Plenary on equitable global datasets and algorithmic audit frameworks.",
        initials: "AO"
      }
    ]
  };

  const SUMMIT_PROGRAM = {
    day1: [
      { time: "08:30 – 09:30", session: "Virtual Lobby Open & Speaker AV Check-In", track: "Digital Portal • Stream A", speaker: "Summit Technical Desk" },
      { time: "09:30 – 10:30", session: "Opening Live Plenary: Enterprise-Scale Cognitive Architectures", track: "Main Virtual Auditorium", speaker: "Dr. Ganapathi Pulipaka" },
      { time: "11:00 – 12:30", session: "Track 01: Transformer Scaling & Low-Latency Inference", track: "Virtual Stream B", speaker: "Peer-Reviewed Oral Papers (4)" },
      { time: "14:00 – 15:30", session: "Track 02: Explainable Neural Diagnostics in Clinical Trials", track: "Virtual Stream C", speaker: "Dr. Vamshi Mugu & Panel" },
      { time: "16:00 – 17:30", session: "Interactive E-Poster Gallery & Live Author Q&A Booths", track: "Digital Exhibition Hall", speaker: "All Tracks" }
    ],
    day2: [
      { time: "09:00 – 10:00", session: "Live Plenary: Deep Space Telemetry & Planetary Climate Modeling", track: "Main Virtual Auditorium", speaker: "Dr. Swati Saxena" },
      { time: "10:30 – 12:00", session: "Track 03: Real-Time Data Observability & Mesh Governance", track: "Virtual Stream B", speaker: "Enterprise Architecture Panel" },
      { time: "13:30 – 15:00", session: "Track 04: EU AI Act Compliance & Global Algorithmic Audits", track: "Main Virtual Auditorium", speaker: "Dr. Idoia Salazar" },
      { time: "15:30 – 17:00", session: "Track 05: Differential Privacy & Federated Learning Protocols", track: "Virtual Stream C", speaker: "Peer-Reviewed Oral Papers (4)" },
      { time: "18:30 – 20:00", session: "Virtual Networking Roundtable & Young Researcher Awards", track: "Main Virtual Auditorium", speaker: "All Registered Delegates" }
    ],
    day3: [
      { time: "09:30 – 11:00", session: "Track 06: Hyperspectral Satellite Analytics for Climate Mitigation", track: "Virtual Stream B", speaker: "Dr. Kenji Takahashi & Panel" },
      { time: "11:30 – 13:00", session: "Interactive Breakout Lab: Auditing Clinical Foundation Models", track: "Breakout Room 04", speaker: "Prof. Priya Nair" },
      { time: "14:30 – 16:00", session: "Closing Panel: 2027–2028 Global AI Governance Charter", track: "Main Virtual Auditorium", speaker: "Organizing Committee" },
      { time: "16:00 – 16:30", session: "Digital CPD Certificate Release & Closing Remarks", track: "Main Virtual Auditorium", speaker: "Prof. Lim Wei-Ming" }
    ]
  };

  const LEGAL_CONTENT = {
    accreditation: {
      title: "Institutional Accreditation & CPD",
      subtitle: "ONLINE ACADEMIC STANDARDS",
      body: "MEDNEXCON 100% online symposia operate under international Continuing Professional Development (CPD) and Continuing Medical Education (CME) review standards. All accepted abstracts undergo double-blind peer review prior to live virtual presentation and DOI indexing."
    },
    board: {
      title: "International Scientific Board",
      subtitle: "EDITORIAL & REVIEW GOVERNANCE",
      body: "Our Scientific Advisory Board comprises 48 tenured faculty chairs, chief hospital informatics officers, and principal research scientists collaborating globally across our digital review and broadcast platform."
    },
    ethics: {
      title: "Ethics & Publication Guidelines",
      subtitle: "RESEARCH INTEGRITY",
      body: "Authors must disclose conflicts of interest, institutional review board (IRB) approvals for human or clinical studies, and funding sources. Plagiarism screening and reproducibility checklists are mandatory for all virtual oral and e-poster submissions."
    },
    press: {
      title: "Press & Digital Media",
      subtitle: "MEDIA ACCREDITATION",
      body: "Accredited science journalists and institutional communications officers may request complimentary virtual press credentials, embargoed keynote briefs, and remote speaker interview slots via contact@mednexcon.com."
    },
    terms: {
      title: "Terms & Conditions",
      subtitle: "VIRTUAL REGISTRATION POLICY",
      body: "All MEDNEXCON symposia are delivered 100% online with live multi-track streaming and 90-day on-demand replay. Registrations are transferable to a colleague from the same institution at no fee up to 7 days prior to broadcast."
    },
    privacy: {
      title: "Privacy & Data Protection",
      subtitle: "GDPR & PDPA COMPLIANCE",
      body: "MEDNEXCON processes delegate registration records, manuscript submissions, and digital attendance logs strictly for virtual portal access, peer review, and CPD certificate issuance in alignment with GDPR and PDPA standards."
    },
    support: {
      title: "Virtual Delegate Concierge & Support",
      subtitle: "ONLINE SECRETARIAT DESK",
      body: "For streaming access links, institutional bank invoices, presenter AV checks, or abstract status inquiries, contact contact@mednexcon.com. Online support operates Monday–Friday, 08:30–18:00 UTC+8 and live during all broadcast hours."
    }
  };

  // ---------------------------------------------------------------------------
  // 2. Helpers (escaping, downloads, toast, modal)
  // ---------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getQueryParam(key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (_) {
      return null;
    }
  }

  function formatMoney(amount) {
    return "$" + Number(amount || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function showToast(message, variant) {
    let container = document.getElementById("mednex-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "mednex-toast-container";
      container.className = "fixed top-24 right-6 z-[70] flex flex-col gap-2 max-w-sm pointer-events-none";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    const borderClass =
      variant === "error"
        ? "border-red-400/70 bg-[#2a121d]/85 backdrop-blur-xl text-red-100"
        : "border-[#f5c842]/45 bg-[#09090b]/80 backdrop-blur-xl text-[#f6f6f3]";
    toast.className = `pointer-events-auto border ${borderClass} rounded-2xl px-4 py-3 shadow-2xl text-xs font-mono tracking-wide flex items-start gap-2 mednex-modal-panel`;
    toast.innerHTML = `<span class="text-[#d4a017] font-bold">${variant === "error" ? "!" : "✓"}</span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3600);
  }

  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // Minimal CRC32 + Uncompressed ZIP builder so .docx downloads are valid OOXML files
  const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function createDocxBlob(title, lines) {
    const encoder = new TextEncoder();
    const escXml = (s) =>
      String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const paragraphs = [title, ...lines]
      .map(
        (line, idx) =>
          `<w:p><w:r>${idx === 0 ? "<w:rPr><w:b/><w:sz w:val=\"32\"/></w:rPr>" : ""}<w:t xml:space="preserve">${escXml(line)}</w:t></w:r></w:p>`
      )
      .join("");

    const files = [
      {
        name: "[Content_Types].xml",
        data: encoder.encode(
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
            '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
            '<Default Extension="xml" ContentType="application/xml"/>' +
            '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
            "</Types>"
        )
      },
      {
        name: "_rels/.rels",
        data: encoder.encode(
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
            "</Relationships>"
        )
      },
      {
        name: "word/document.xml",
        data: encoder.encode(
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
            `<w:body>${paragraphs}<w:sectPr/></w:body></w:document>`
        )
      }
    ];

    const localParts = [];
    const centralParts = [];
    let offset = 0;

    files.forEach((file) => {
      const nameBytes = encoder.encode(file.name);
      const data = file.data;
      const crc = crc32(data);

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, data);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + data.length;
    });

    const centralSize = centralParts.reduce((sum, p) => sum + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    });
  }

  function downloadConferenceProspectus(conferenceTitle) {
    const match =
      CONFERENCES.find((c) => c.title.toLowerCase() === String(conferenceTitle || "").toLowerCase()) ||
      CONFERENCES[0];
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>${escapeHtml(match.title)} — 2027 Virtual Prospectus</title>
<style>
  body { font-family: Georgia, serif; background: #f6f6f3; color: #09090b; margin: 0; padding: 48px; }
  .sheet { max-width: 780px; margin: 0 auto; background: #fff; border: 1px solid #d4a017; padding: 48px; }
  .eyebrow { font-family: monospace; font-size: 11px; letter-spacing: 0.14em; color: #8f6800; text-transform: uppercase; }
  h1 { font-size: 32px; margin: 12px 0; }
  .meta { font-family: monospace; font-size: 12px; color: #34343a; border-top: 1px solid #e4e4e7; border-bottom: 1px solid #e4e4e7; padding: 14px 0; margin: 20px 0; }
  h2 { font-size: 18px; margin-top: 28px; border-bottom: 1px solid #e4e4e7; padding-bottom: 6px; }
  p, li { font-family: sans-serif; font-size: 14px; line-height: 1.65; color: #333; }
</style>
</head>
<body>
  <div class="sheet">
    <div class="eyebrow">MEDNEXCON • 100% Online 2027 Virtual Symposium Prospectus</div>
    <h1>${escapeHtml(match.title)}</h1>
    <div class="meta">${escapeHtml(match.dates)} • ${escapeHtml(match.timezone)} • 100% Online (${escapeHtml(match.format)}) • Domain: ${escapeHtml(match.domain)}</div>
    <p>${escapeHtml(match.summary)}</p>
    <h2>Virtual Delivery &amp; Access</h2>
    <p>${escapeHtml(match.venue)} — Includes HD live multi-track streams, interactive Q&amp;A, digital E-Poster booths, and 90-day on-demand replay.</p>
    <h2>Registration &amp; Abstract Deadlines</h2>
    <ul>
      <li>Early Bird Online Registration Deadline: January 15, 2027</li>
      <li>Final Abstract Submission Deadline: February 20, 2027</li>
      <li>Peer-Review Notification: Within 5 business days of submission</li>
    </ul>
    <h2>Online Secretariat</h2>
    <p>Email: contact@mednexcon.com | 100% Online Global Conference Platform</p>
  </div>
</body>
</html>`;
    const slug = match.id + "-virtual-prospectus.html";
    downloadBlob(slug, new Blob([html], { type: "text/html;charset=utf-8" }));
    showToast(`Downloaded virtual prospectus for ${match.title}.`);
  }

  // ---------------------------------------------------------------------------
  // 3. Accessible Global Modal Engine
  // ---------------------------------------------------------------------------
  let activeModalRoot = null;

  function closeModal() {
    if (activeModalRoot) {
      activeModalRoot.remove();
      activeModalRoot = null;
      document.body.style.overflow = "";
    }
  }

  function openModal({ title, subtitle, bodyHtml, maxWidth = "max-w-2xl", onMount }) {
    closeModal();
    const root = document.createElement("div");
    root.className = "fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm mednex-modal-backdrop";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");

    root.innerHTML = `
      <div class="w-full ${maxWidth} mednex-modal-glass rounded-3xl text-[#f6f6f3] mednex-modal-panel max-h-[90vh] flex flex-col overflow-hidden">
        <div class="flex items-start justify-between gap-4 p-6 sm:p-7 border-b border-white/10">
          <div>
            ${subtitle ? `<div class="font-label-sm uppercase tracking-[0.18em] text-[#d4a017] mb-1.5">${escapeHtml(subtitle)}</div>` : ""}
            <h3 class="font-serif text-3xl font-semibold text-[#f6f6f3]">${escapeHtml(title)}</h3>
          </div>
          <button type="button" data-modal-close aria-label="Close modal" class="w-9 h-9 rounded-full border border-white/15 bg-white/5 text-[#d4d4d8] hover:border-[#d4a017] hover:text-[#d4a017] flex items-center justify-center transition-colors shrink-0">
            <span class="material-symbols-outlined text-lg" aria-hidden="true">close</span>
          </button>
        </div>
        <div class="p-6 sm:p-7 overflow-y-auto space-y-4 text-sm leading-relaxed text-[#d4d4d8]">
          ${bodyHtml}
        </div>
      </div>
    `;

    root.addEventListener("click", (e) => {
      if (e.target === root || e.target.closest("[data-modal-close]")) {
        closeModal();
      }
    });

    document.body.appendChild(root);
    document.body.style.overflow = "hidden";
    activeModalRoot = root;

    if (typeof onMount === "function") {
      onMount(root);
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModalRoot) {
      closeModal();
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Shared Header Mobile Menu, Brochure Buttons & Info Links
  // ---------------------------------------------------------------------------
  function initSharedChrome() {
    // Dynamic Island scroll-morph behavior
    const islandHeader = document.getElementById("mednex-island-header");
    if (islandHeader) {
      const syncIsland = () => {
        islandHeader.classList.toggle("is-scrolled", window.scrollY > 36);
      };
      syncIsland();
      window.addEventListener("scroll", syncIsland, { passive: true });
    }

    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-menu-drawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const isHidden = mobileDrawer.classList.contains("hidden");
        mobileDrawer.classList.toggle("hidden", !isHidden);
        mobileBtn.setAttribute("aria-expanded", String(isHidden));
      });
      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileDrawer.classList.add("hidden");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
      document.addEventListener("click", (e) => {
        if (
          !mobileDrawer.classList.contains("hidden") &&
          !mobileDrawer.contains(e.target) &&
          !mobileBtn.contains(e.target)
        ) {
          mobileDrawer.classList.add("hidden");
          mobileBtn.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !mobileDrawer.classList.contains("hidden")) {
          mobileDrawer.classList.add("hidden");
          mobileBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Ultra-thin gold reading progress hairline
    const progressBar = document.createElement("div");
    progressBar.id = "mednex-scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);

    // Floating Back-to-Top button
    const backToTop = document.createElement("button");
    backToTop.id = "mednex-back-to-top";
    backToTop.type = "button";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.innerHTML = '<span class="material-symbols-outlined text-lg" aria-hidden="true">keyboard_arrow_up</span>';
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(backToTop);

    const syncScrollChrome = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
      backToTop.classList.toggle("is-visible", scrollTop > 420);
    };
    syncScrollChrome();
    window.addEventListener("scroll", syncScrollChrome, { passive: true });
    window.addEventListener("resize", syncScrollChrome, { passive: true });

    // Gentle scroll-reveal animations for cards and sections
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion && "IntersectionObserver" in window) {
      const targets = Array.from(document.querySelectorAll(".mednex-card-luxury, .mednex-surface-soft"));
      const revealTargets = targets.filter((el) => {
        if (el.closest("#mednex-island-header") || el.classList.contains("hidden")) return false;
        const rect = el.getBoundingClientRect();
        return rect.top > window.innerHeight * 0.92;
      });
      revealTargets.forEach((el) => el.classList.add("mednex-reveal"));

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealTargets.forEach((el) => observer.observe(el));
    }

    // Active Scroll-Spy for Dynamic Island (home) and Guidelines quick-jump bar
    const pageKey = document.body.getAttribute("data-page");
    if (pageKey === "home" && "IntersectionObserver" in window) {
      const spySections = ["about", "keynotes", "archive", "contact"]
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      const navLinks = Array.from(document.querySelectorAll('#mednex-island-header nav a'));
      const setActiveHref = (href) => {
        navLinks.forEach((a) => {
          const match = a.getAttribute("href") === href;
          a.className = match
            ? "px-3.5 py-1.5 rounded-full bg-[#f5c842]/15 text-[#f5c842] border border-[#f5c842]/30 font-semibold whitespace-nowrap transition-colors"
            : "px-3 py-1.5 rounded-full text-[#f4f4f5] font-medium hover:bg-white/10 hover:text-[#f5c842] whitespace-nowrap transition-colors";
        });
      };
      const spyObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length) {
            setActiveHref(`#${visible[0].target.id}`);
          } else if (window.scrollY < 320) {
            setActiveHref("index.html");
          }
        },
        { threshold: [0.2, 0.5], rootMargin: "-18% 0px -55% 0px" }
      );
      spySections.forEach((sec) => spyObserver.observe(sec));
      window.addEventListener("scroll", () => {
        if (window.scrollY < 260) setActiveHref("index.html");
      }, { passive: true });
    }

    if (pageKey === "guidelines" && "IntersectionObserver" in window) {
      const jumpLinks = Array.from(document.querySelectorAll('nav[aria-label="Guidelines sections"] a'));
      const secs = jumpLinks
        .map((a) => document.getElementById((a.getAttribute("href") || "").replace("#", "")))
        .filter(Boolean);
      const glObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (!visible.length) return;
          const id = "#" + visible[0].target.id;
          jumpLinks.forEach((a) => {
            const active = a.getAttribute("href") === id;
            a.className = active
              ? "px-4 py-1.5 rounded-full bg-[#f5c842] text-[#09090b] font-bold transition-colors"
              : "px-4 py-1.5 rounded-full bg-white/5 hover:bg-[#d4a017]/15 hover:text-[#f5c842] transition-colors";
          });
        },
        { threshold: [0.15, 0.45], rootMargin: "-22% 0px -55% 0px" }
      );
      secs.forEach((s) => glObserver.observe(s));
    }

    document.querySelectorAll("[data-download-brochure]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const name = btn.getAttribute("data-download-brochure");
        downloadConferenceProspectus(name);
      });
    });

    document.querySelectorAll("[data-info-modal]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const key = link.getAttribute("data-info-modal");
        const entry = LEGAL_CONTENT[key];
        if (!entry) return;
        openModal({
          title: entry.title,
          subtitle: entry.subtitle,
          bodyHtml: `
            <p class="text-[#e2e2e2]">${escapeHtml(entry.body)}</p>
            <div class="pt-4 border-t border-[#2d2d34] flex justify-end">
              <button type="button" data-modal-close class="px-5 py-2 bg-[#d4a017] text-[#09090b] rounded-full font-mono text-xs font-bold uppercase tracking-wider">Close</button>
            </div>
          `
        });
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Home Page (index.html)
  // ---------------------------------------------------------------------------
  function initHomePage() {
    const eventsSection = document.getElementById("events");
    if (eventsSection) {
      const grid = eventsSection.querySelector("[data-carousel-grid]");
      const prevBtn = eventsSection.querySelector("[data-carousel-prev]");
      const nextBtn = eventsSection.querySelector("[data-carousel-next]");
      const cards = grid ? Array.from(grid.children) : [];
      const pageSize = 4;
      let startIdx = 0;

      const renderSlice = () => {
        if (cards.length <= pageSize) return;
        cards.forEach((card, idx) => {
          const visible = idx >= startIdx && idx < startIdx + pageSize;
          card.classList.toggle("hidden", !visible);
        });
      };

      if (cards.length > pageSize) {
        renderSlice();
        prevBtn?.addEventListener("click", () => {
          startIdx = startIdx - pageSize < 0 ? Math.max(0, cards.length - pageSize) : startIdx - pageSize;
          renderSlice();
        });
        nextBtn?.addEventListener("click", () => {
          startIdx = startIdx + pageSize >= cards.length ? 0 : startIdx + pageSize;
          renderSlice();
        });
      }
    }

    const keynotesSection = document.getElementById("keynotes");
    if (keynotesSection) {
      const grid = keynotesSection.querySelector("[data-carousel-grid]");
      const prevBtn = keynotesSection.querySelector("[data-carousel-prev]");
      const nextBtn = keynotesSection.querySelector("[data-carousel-next]");
      const keynoteCards = Array.from(keynotesSection.querySelectorAll("[data-keynote-card]"));

      const rotateCards = (dir) => {
        if (!grid || keynoteCards.length < 2) return;
        if (dir > 0) {
          grid.appendChild(grid.firstElementChild);
        } else {
          grid.insertBefore(grid.lastElementChild, grid.firstElementChild);
        }
      };

      prevBtn?.addEventListener("click", () => rotateCards(-1));
      nextBtn?.addEventListener("click", () => rotateCards(1));

      keynoteCards.forEach((card) => {
        card.addEventListener("click", () => {
          const speaker = card.getAttribute("data-speaker") || "Keynote Speaker";
          const field = card.getAttribute("data-field") || "Scientific Discourse";
          const detail = KEYNOTE_DETAILS[speaker] || {
            field,
            institution: "MEDNEXCON Scientific Board",
            talk: `Advances in ${field}`,
            duration: "40 min • Virtual Keynote",
            synopsis: "Recorded plenary lecture from the MEDNEXCON Online Scientific Symposia."
          };

          openModal({
            title: detail.talk,
            subtitle: `${speaker} • ${detail.field}`,
            bodyHtml: `
              <div class="bg-[#101014] border border-[#2d2d34] p-4 flex items-center justify-between gap-4">
                <div>
                  <div class="font-semibold text-[#f6f6f3]">${escapeHtml(speaker)}</div>
                  <div class="font-mono text-xs text-[#d4a017]">${escapeHtml(detail.institution)}</div>
                </div>
                <span class="font-mono text-xs px-3 py-1 border border-[#2d2d34] text-[#d4d4d8]">${escapeHtml(detail.duration)}</span>
              </div>
              <p class="text-[#e2e2e2]">${escapeHtml(detail.synopsis)}</p>
              <div class="pt-4 border-t border-[#2d2d34] flex flex-wrap justify-between items-center gap-3">
                <a href="conferences.html" class="font-mono text-xs text-[#f5c842] hover:underline">Explore 2027 Online Symposia →</a>
                <a href="registration-checkout.html" class="px-5 py-2.5 bg-[#d4a017] text-[#09090b] rounded-full font-mono text-xs font-bold uppercase tracking-wider">Get Online Archive Pass</a>
              </div>
            `
          });
        });
      });
    }

    const trackLinks = Array.from(document.querySelectorAll("[data-archive-track]"));
    const papersList = document.getElementById("archive-papers-list");
    const searchInput = document.getElementById("archive-search-input");
    let activeTrack = "infectious-diseases";

    function renderArchive() {
      if (!papersList) return;
      const query = (searchInput?.value || "").trim().toLowerCase();

      let items = [];
      if (query) {
        Object.values(ARCHIVE_TRACKS).forEach((list) => {
          list.forEach((paper) => {
            if (
              paper.title.toLowerCase().includes(query) ||
              paper.author.toLowerCase().includes(query) ||
              paper.institution.toLowerCase().includes(query) ||
              paper.doi.toLowerCase().includes(query)
            ) {
              items.push(paper);
            }
          });
        });
      } else {
        items = ARCHIVE_TRACKS[activeTrack] || [];
      }

      if (items.length === 0) {
        papersList.innerHTML = `
          <div class="p-10 text-center">
            <p class="font-headline-sm text-[#111114] mb-2">No matching archival papers found</p>
            <p class="font-body-sm text-[#34343a]">Try another author name, DOI, institution, or clear your search query.</p>
          </div>
        `;
        return;
      }

      papersList.innerHTML = items
        .map(
          (paper) => `
          <div class="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#f6f6f3]/50 transition-colors">
            <div class="space-y-1">
              <span class="font-mono text-[11px] text-[#8f6800]">DOI: ${escapeHtml(paper.doi)}</span>
              <h4 class="font-headline-sm text-[#111114]">${escapeHtml(paper.title)}</h4>
            </div>
            <div class="text-left md:text-right shrink-0">
              <div class="font-body-sm font-medium text-[#111114]">${escapeHtml(paper.author)}</div>
              <div class="font-label-sm text-[#34343a]">${escapeHtml(paper.institution)}</div>
            </div>
          </div>
        `
        )
        .join("");
    }

    if (trackLinks.length && papersList) {
      trackLinks.forEach((link) => {
        const trackKey = link.getAttribute("data-archive-track");
        const badge = link.querySelector("span:last-child");
        if (badge && ARCHIVE_TRACKS[trackKey]) {
          badge.textContent = `[${ARCHIVE_TRACKS[trackKey].length}]`;
        }
        link.addEventListener("click", (e) => {
          e.preventDefault();
          activeTrack = trackKey;
          if (searchInput) searchInput.value = "";
          trackLinks.forEach((el) => {
            const isSelected = el === link;
            el.classList.toggle("bg-white", isSelected);
            el.classList.toggle("border-[#d4a017]/50", isSelected);
            el.classList.toggle("text-[#111114]", isSelected);
            el.classList.toggle("font-medium", isSelected);
            el.classList.toggle("shadow-[0_8px_24px_-14px_rgba(9,9,11,0.14)]", isSelected);
            el.classList.toggle("text-[#34343a]", !isSelected);
            el.classList.toggle("border-transparent", !isSelected);
          });
          renderArchive();
        });
      });

      searchInput?.addEventListener("input", renderArchive);
      renderArchive();
    }

    const chatToggle = document.getElementById("mednex-chat-toggle");
    if (chatToggle) {
      chatToggle.addEventListener("click", () => {
        const badge = document.getElementById("mednex-chat-badge");
        if (badge) badge.classList.add("hidden");

        closeModal();
        const root = document.createElement("div");
        root.className = "fixed inset-0 z-[80] flex items-end sm:items-center justify-center sm:justify-end p-4 sm:p-6 bg-[#070709]/50 backdrop-blur-sm mednex-modal-backdrop";
        root.setAttribute("role", "dialog");
        root.setAttribute("aria-modal", "true");
        root.setAttribute("aria-label", "MEDNEXCON Virtual Concierge Chat");

        root.innerHTML = `
          <div class="w-full max-w-[410px] mednex-chat-panel overflow-hidden flex flex-col max-h-[82vh] mednex-modal-panel">
            <!-- Branded Gradient Header -->
            <div class="mednex-chat-header px-5 py-4 flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="relative w-10 h-10 rounded-full bg-white p-1 shrink-0 shadow-sm">
                  <img src="images/Mednexcon%20Fevicon.png" alt="MEDNEXCON" class="w-full h-full object-contain rounded-full"/>
                  <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#f5c842] border-2 border-[#111114] mednex-pulse-dot" aria-hidden="true"></span>
                </div>
                <div class="min-w-0">
                  <h3 class="font-serif text-xl font-semibold text-white leading-tight truncate">MEDNEXCON Concierge</h3>
                  <p class="text-[11px] text-[#fef3c7] font-medium">Online Secretariat • Instant Help</p>
                </div>
              </div>
              <button type="button" data-modal-close aria-label="Close chat" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0">
                <span class="material-symbols-outlined text-lg" aria-hidden="true">close</span>
              </button>
            </div>

            <!-- Conversation Body -->
            <div id="mednex-chat-log" class="p-4 sm:p-5 space-y-3 overflow-y-auto flex-1 bg-gradient-to-b from-[#f5f4f0] to-[#fafaf8] min-h-[210px] max-h-[340px]">
              <div class="bg-white border border-[#111114]/[0.07] rounded-2xl rounded-tl-sm p-3.5 text-[13px] leading-relaxed text-[#111114] shadow-sm mr-6">
                <span class="text-[#8f6800] font-mono text-[10px] font-bold uppercase tracking-wider block mb-1">MEDNEXCON Secretariat</span>
                Welcome to MEDNEXCON. All 2027 symposia take place <strong>100% online</strong> with live streaming and 90-day replay. How can we help you today?
              </div>
            </div>

            <!-- Quick Reply Chips -->
            <div class="px-4 pt-3 pb-2 bg-white/85 border-t border-[#111114]/[0.06] flex flex-wrap gap-1.5">
              <button type="button" data-chat-q="Are all conferences 100% online?" class="px-3 py-1.5 rounded-full bg-[#f5f4f0] border border-[#8f6800]/20 hover:bg-[#f5c842] hover:text-[#09090b] hover:border-[#d4a017] text-[11px] font-medium text-[#111114] transition-all">Online Format</button>
              <button type="button" data-chat-q="How do I access the live stream?" class="px-3 py-1.5 rounded-full bg-[#f5f4f0] border border-[#8f6800]/20 hover:bg-[#f5c842] hover:text-[#09090b] hover:border-[#d4a017] text-[11px] font-medium text-[#111114] transition-all">Stream Access</button>
              <button type="button" data-chat-q="What registration promo codes are active?" class="px-3 py-1.5 rounded-full bg-[#f5f4f0] border border-[#8f6800]/20 hover:bg-[#f5c842] hover:text-[#09090b] hover:border-[#d4a017] text-[11px] font-medium text-[#111114] transition-all">Promo Codes</button>
              <button type="button" data-chat-q="How do I submit an abstract?" class="px-3 py-1.5 rounded-full bg-[#f5f4f0] border border-[#8f6800]/20 hover:bg-[#f5c842] hover:text-[#09090b] hover:border-[#d4a017] text-[11px] font-medium text-[#111114] transition-all">Abstracts</button>
            </div>

            <!-- Input Composer -->
            <form id="mednex-chat-form" class="p-3.5 bg-white flex items-center gap-2 border-t border-[#111114]/[0.06]">
              <label for="mednex-chat-input" class="sr-only">Type your question</label>
              <input id="mednex-chat-input" type="text" placeholder="Ask about live streams, CPD, or fees..." class="flex-1 min-w-0 bg-[#f6f6f3] border border-[#111114]/10 rounded-full px-4 py-2.5 text-[13px] text-[#111114] placeholder:text-[#71717a] focus:border-[#d4a017] focus:bg-white focus:outline-none"/>
              <button type="submit" aria-label="Send message" class="w-10 h-10 rounded-full bg-[#111114] hover:bg-[#d4a017] text-[#09090b] flex items-center justify-center shadow-sm transition-colors shrink-0">
                <span class="material-symbols-outlined text-lg" aria-hidden="true">send</span>
              </button>
            </form>
          </div>
        `;

        root.addEventListener("click", (e) => {
          if (e.target === root || e.target.closest("[data-modal-close]")) {
            closeModal();
          }
        });

        document.body.appendChild(root);
        document.body.style.overflow = "hidden";
        activeModalRoot = root;

        const log = root.querySelector("#mednex-chat-log");
        const form = root.querySelector("#mednex-chat-form");
        const input = root.querySelector("#mednex-chat-input");

        const replyFor = (q) => {
          const lower = q.toLowerCase();
          if (lower.includes("online") || lower.includes("visit") || lower.includes("travel") || lower.includes("person")) {
            return 'Yes — every MEDNEXCON symposium is <strong>100% online</strong>. No travel is required; all keynotes, panels, and E-Posters stream live with 90-day replay.';
          }
          if (lower.includes("stream") || lower.includes("access") || lower.includes("link")) {
            return 'After completing <a href="registration-checkout.html" class="text-[#8f6800] font-semibold underline hover:text-[#d4a017]">Virtual Registration</a>, you receive your portal access link and calendar invites for your timezone.';
          }
          if (lower.includes("promo") || lower.includes("discount") || lower.includes("code") || lower.includes("fee") || lower.includes("price")) {
            return 'Current passes start at <strong>$99</strong> (Student Oral), <strong>$149</strong> (Speaker), <strong>$159</strong> (E-Poster), and <strong>$199</strong> (Delegate). Apply <strong>MEDNEX10</strong> or <strong>ACADEMIC20</strong> at <a href="registration-checkout.html" class="text-[#8f6800] font-semibold underline hover:text-[#d4a017]">Checkout</a>.';
          }
          if (lower.includes("abstract") || lower.includes("submit") || lower.includes("paper")) {
            return 'Submit manuscripts (.DOC, .DOCX, .PDF up to 10 MB) on our <a href="abstract-submission.html" class="text-[#8f6800] font-semibold underline hover:text-[#d4a017]">Abstract Submission Portal</a>. Peer review takes 5 business days.';
          }
          if (lower.includes("guideline") || lower.includes("poster") || lower.includes("speaker")) {
            return 'Read all speaker, E-poster, delegate, student, and registration policies on our <a href="guidelines.html" class="text-[#8f6800] font-semibold underline hover:text-[#d4a017]">Guidelines Page</a>.';
          }
          return 'Our Secretariat is available at <a href="mailto:contact@mednexcon.com" class="text-[#8f6800] font-semibold underline">contact@mednexcon.com</a>. Browse upcoming events in our <a href="conferences.html" class="text-[#8f6800] font-semibold underline hover:text-[#d4a017]">Online Directory</a>.';
        };

        const appendTurn = (question) => {
          if (!question.trim()) return;
          log.insertAdjacentHTML(
            "beforeend",
            `<div class="bg-[#111114] text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-[13px] leading-relaxed ml-10 shadow-sm"><span class="text-[#f5c842] font-mono text-[10px] uppercase tracking-wider block mb-0.5">You</span>${escapeHtml(question)}</div>`
          );
          log.insertAdjacentHTML(
            "beforeend",
            `<div class="bg-white border border-[#111114]/[0.07] rounded-2xl rounded-tl-sm p-3.5 text-[13px] leading-relaxed text-[#111114] shadow-sm mr-6"><span class="text-[#8f6800] font-mono text-[10px] font-bold uppercase tracking-wider block mb-1">MEDNEXCON Secretariat</span>${replyFor(question)}</div>`
          );
          log.scrollTop = log.scrollHeight;
        };

        root.querySelectorAll("[data-chat-q]").forEach((btn) => {
          btn.addEventListener("click", () => appendTurn(btn.getAttribute("data-chat-q")));
        });

        form.addEventListener("submit", (e) => {
          e.preventDefault();
          appendTurn(input.value);
          input.value = "";
        });
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 6. Online Conferences Directory Page (conferences.html)
  // ---------------------------------------------------------------------------
  function initConferencesPage() {
    const searchEl = document.getElementById("dir-search");
    const domainEl = document.getElementById("dir-domain");
    const monthBtns = Array.from(document.querySelectorAll("[data-month-filter]"));
    const formatBtns = Array.from(document.querySelectorAll("[data-format-filter]"));
    const cards = Array.from(document.querySelectorAll("[data-conf-card]"));
    const sections = Array.from(document.querySelectorAll("[data-month-section]"));
    const emptyState = document.getElementById("dir-empty-state");
    const resetBtn = document.getElementById("dir-reset-btn");
    const signInBtn = document.getElementById("dir-signin-btn");

    let activeMonth = "all";
    let activeFormat = "all";

    function updateButtonStates() {
      monthBtns.forEach((btn) => {
        const selected = btn.getAttribute("data-month-filter") === activeMonth;
        btn.className = selected
          ? "px-4 py-1.5 rounded-full bg-primary text-on-primary text-label-sm font-label-sm whitespace-nowrap font-bold transition-all"
          : "px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-on-surface-variant hover:text-on-surface hover:border-primary/40 text-label-sm font-label-sm whitespace-nowrap transition-all";
      });
      formatBtns.forEach((btn) => {
        const selected = btn.getAttribute("data-format-filter") === activeFormat;
        btn.className = selected
          ? "px-3.5 py-1.5 rounded-full bg-primary/15 text-primary text-label-sm font-label-sm font-bold whitespace-nowrap transition-all"
          : "px-3.5 py-1.5 rounded-full text-on-surface-variant hover:text-on-surface text-label-sm font-label-sm whitespace-nowrap transition-all";
      });
    }

    function applyFilters() {
      const q = (searchEl?.value || "").trim().toLowerCase();
      const domain = domainEl?.value || "all";
      let totalVisible = 0;

      cards.forEach((card) => {
        const cDomain = card.getAttribute("data-domain") || "";
        const cMonth = card.getAttribute("data-month") || "";
        const cFormat = card.getAttribute("data-format") || "";
        const text = card.textContent.toLowerCase();

        const matchQ = !q || text.includes(q) || cMonth.toLowerCase().includes(q);
        const matchDomain = domain === "all" || cDomain === domain;
        const matchMonth = activeMonth === "all" || cMonth === activeMonth;
        const matchFormat = activeFormat === "all" || cFormat === activeFormat;

        const visible = matchQ && matchDomain && matchMonth && matchFormat;
        card.classList.toggle("hidden", !visible);
        if (visible) totalVisible++;
      });

      sections.forEach((section) => {
        const visibleInSection = section.querySelectorAll("[data-conf-card]:not(.hidden)").length;
        section.classList.toggle("hidden", visibleInSection === 0);
      });

      if (emptyState) {
        emptyState.classList.toggle("hidden", totalVisible > 0);
      }
      updateButtonStates();
    }

    const paramDomain = getQueryParam("domain");
    const paramMonth = getQueryParam("month");
    const paramFormat = getQueryParam("format");
    const paramQ = getQueryParam("q");

    if (paramDomain && domainEl) {
      const hasOption = Array.from(domainEl.options).some((opt) => opt.value === paramDomain);
      if (hasOption) domainEl.value = paramDomain;
    }
    if (paramMonth && monthBtns.some((b) => b.getAttribute("data-month-filter") === paramMonth)) {
      activeMonth = paramMonth;
    }
    if (paramFormat && formatBtns.some((b) => b.getAttribute("data-format-filter") === paramFormat)) {
      activeFormat = paramFormat;
    }
    if (paramQ && searchEl) {
      searchEl.value = paramQ;
    }

    searchEl?.addEventListener("input", applyFilters);
    domainEl?.addEventListener("change", applyFilters);
    monthBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        activeMonth = btn.getAttribute("data-month-filter") || "all";
        applyFilters();
      })
    );
    formatBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        activeFormat = btn.getAttribute("data-format-filter") || "all";
        applyFilters();
      })
    );
    resetBtn?.addEventListener("click", () => {
      if (searchEl) searchEl.value = "";
      if (domainEl) domainEl.value = "all";
      activeMonth = "all";
      activeFormat = "all";
      applyFilters();
    });

    applyFilters();

    if (signInBtn) {
      signInBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const savedRegs = JSON.parse(localStorage.getItem("mednex_registrations") || "[]");
        const savedAbs = JSON.parse(localStorage.getItem("mednex_abstracts") || "[]");

        openModal({
          title: "Online Delegate & Author Portal",
          subtitle: "VIRTUAL SESSION & RECORD LOOKUP",
          maxWidth: "max-w-lg",
          bodyHtml: `
            <form id="dir-portal-form" class="space-y-4">
              <div>
                <label for="portal-email" class="block font-mono text-[11px] uppercase text-[#d4d4d8] mb-1">Institutional Email</label>
                <input id="portal-email" required type="email" placeholder="researcher@institution.edu" class="w-full bg-[#101014] border border-[#2d2d34] px-3 py-2.5 text-sm text-white focus:border-[#d4a017] focus:outline-none"/>
              </div>
              <div>
                <label for="portal-ref" class="block font-mono text-[11px] uppercase text-[#d4d4d8] mb-1">Access / Reference ID (Optional)</label>
                <input id="portal-ref" type="text" placeholder="e.g. MEDNEX-REG-2027-1042" class="w-full bg-[#101014] border border-[#2d2d34] px-3 py-2.5 text-sm text-white focus:border-[#d4a017] focus:outline-none"/>
              </div>
              <button type="submit" class="w-full py-2.5 bg-[#d4a017] text-[#09090b] rounded-full font-mono text-xs font-bold uppercase tracking-wider">Enter Virtual Portal</button>
            </form>
            <div id="portal-lookup-result" class="pt-4 border-t border-[#2d2d34] text-xs space-y-2">
              <div class="font-mono text-[#d4a017] uppercase">Local Session Records (${savedRegs.length} Online Passes • ${savedAbs.length} Abstracts)</div>
              ${
                savedRegs.length + savedAbs.length === 0
                  ? '<p class="text-[#d4d4d8]">No local submissions recorded in this browser yet. Submit an abstract or complete an online registration to access stream passes here.</p>'
                  : [
                      ...savedRegs.map(
                        (r) =>
                          `<div class="p-2.5 bg-[#101014] border border-[#2d2d34] flex justify-between"><span>${escapeHtml(r.refId)} — ${escapeHtml(r.conference)}</span><span class="text-[#d4a017]">${escapeHtml(r.totalFormatted)}</span></div>`
                      ),
                      ...savedAbs.map(
                        (a) =>
                          `<div class="p-2.5 bg-[#101014] border border-[#2d2d34] flex justify-between"><span>${escapeHtml(a.refId)} — ${escapeHtml(a.title)}</span><span class="text-[#d4a017]">Under Review</span></div>`
                      )
                    ].join("")
              }
            </div>
          `,
          onMount: (root) => {
            const form = root.querySelector("#dir-portal-form");
            form?.addEventListener("submit", (ev) => {
              ev.preventDefault();
              const email = root.querySelector("#portal-email").value.trim();
              signInBtn.textContent = email.split("@")[0];
              showToast(`Signed in to Virtual Portal as ${email}.`);
              closeModal();
            });
          }
        });
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 7. AI & Data Science Summit 2027 Page (ai-summit-2027.html)
  // ---------------------------------------------------------------------------
  function initSummitPage() {
    const speakerTabs = Array.from(document.querySelectorAll("[data-speaker-tab]"));
    const speakersGrid = document.getElementById("summit-speakers-grid");

    if (speakerTabs.length && speakersGrid) {
      speakerTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const key = tab.getAttribute("data-speaker-tab");
          const list = SUMMIT_SPEAKERS[key] || SUMMIT_SPEAKERS.keynotes;

          speakerTabs.forEach((btn) => {
            const active = btn === tab;
            btn.className = active
              ? "px-4 py-2 border border-[#d4a017] bg-[#101014] text-[#d4a017] font-label-md"
              : "px-4 py-2 border border-[#2d2d34] text-[#101014] font-label-md hover:border-[#d4a017] transition-all";
          });

          speakersGrid.innerHTML = list
            .map((sp) => {
              const avatar = sp.image
                ? `<div class="w-full h-64 mb-space-md bg-cover bg-center border border-[#2d2d34]/20" role="img" aria-label="${escapeHtml(sp.name)}" style="background-image: url('${escapeHtml(sp.image)}')"></div>`
                : `<div class="w-full h-64 mb-space-md bg-[#09090b] border border-[#d4a017]/40 flex flex-col items-center justify-center"><span class="font-headline-xl text-[#d4a017]">${escapeHtml(sp.initials)}</span><span class="font-label-sm text-[#d4d4d8] mt-2 uppercase">Virtual Faculty Fellow</span></div>`;
              return `
                <div class="bg-[#FFFFFF] border border-[#2d2d34]/20 p-space-md flex flex-col justify-between">
                  <div>
                    ${avatar}
                    <h3 class="font-headline-sm text-[#101014] mb-1">${escapeHtml(sp.name)}</h3>
                    <p class="font-label-md text-[#8f6800] mb-space-sm">${escapeHtml(sp.affil)}</p>
                    <p class="font-body-sm text-[#34343a]">${escapeHtml(sp.bio)}</p>
                  </div>
                </div>
              `;
            })
            .join("");
        });
      });
    }

    const programTabs = Array.from(document.querySelectorAll("[data-program-day]"));
    const programBody = document.getElementById("summit-program-rows");
    if (programTabs.length && programBody) {
      const renderDay = (dayKey) => {
        const rows = SUMMIT_PROGRAM[dayKey] || SUMMIT_PROGRAM.day1;
        programBody.innerHTML = rows
          .map(
            (r) => `
            <tr class="border-b border-[#2d2d34]/20">
              <td class="py-4 pr-4 font-mono text-xs text-[#8f6800] whitespace-nowrap">${escapeHtml(r.time)}</td>
              <td class="py-4 pr-4 font-body-md font-medium text-[#101014]">${escapeHtml(r.session)}</td>
              <td class="py-4 pr-4 font-label-sm text-[#34343a]">${escapeHtml(r.track)}</td>
              <td class="py-4 font-body-sm text-[#101014]">${escapeHtml(r.speaker)}</td>
            </tr>
          `
          )
          .join("");
      };

      programTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const day = tab.getAttribute("data-program-day");
          programTabs.forEach((btn) => {
            const active = btn === tab;
            btn.className = active
              ? "px-4 py-2 border border-[#d4a017] bg-[#101014] text-[#d4a017] font-label-md"
              : "px-4 py-2 border border-[#2d2d34] text-[#101014] font-label-md hover:border-[#d4a017] transition-all";
          });
          renderDay(day);
        });
      });
      renderDay("day1");
    }

    document.querySelectorAll("[data-faq-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-faq-toggle");
        const panel = targetId ? document.getElementById(targetId) : null;
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.classList.toggle("hidden", expanded);
        const icon = btn.querySelector(".material-symbols-outlined");
        if (icon) icon.textContent = expanded ? "add" : "remove";
      });
    });

    document.getElementById("summit-brochure-btn")?.addEventListener("click", (e) => {
      e.preventDefault();
      downloadConferenceProspectus("AI & Data Science Summit");
    });

    document.getElementById("summit-tech-btn")?.addEventListener("click", (e) => {
      e.preventDefault();
      openModal({
        title: "Virtual Stream & Presenter Tech Check",
        subtitle: "100% ONLINE BROADCAST SPECIFICATIONS",
        maxWidth: "max-w-lg",
        bodyHtml: `
          <div class="bg-[#101014] border border-[#2d2d34] p-4 space-y-2 text-xs">
            <div><span class="text-[#f5c842] font-mono">PLATFORM:</span> Browser-based HD WebRTC / HLS (Chrome, Edge, Safari, Firefox — no install required)</div>
            <div><span class="text-[#f5c842] font-mono">BANDWIDTH:</span> Minimum 5 Mbps stable connection recommended for live Q&amp;A</div>
            <div><span class="text-[#f5c842] font-mono">REPLAY ACCESS:</span> All sessions archived in HD within 2 hours of broadcast for 90 days</div>
          </div>
          <form id="tech-check-form" class="space-y-4">
            <div>
              <label for="tech-email" class="block font-mono text-[11px] uppercase text-[#d4d4d8] mb-1">Registered Delegate / Presenter Email</label>
              <input id="tech-email" required type="email" placeholder="delegate@institution.edu" class="w-full bg-[#101014] border border-[#2d2d34] px-3 py-2.5 text-sm text-white focus:border-[#d4a017] focus:outline-none"/>
            </div>
            <div>
              <label for="tech-role" class="block font-mono text-[11px] uppercase text-[#d4d4d8] mb-1">Session Role</label>
              <select id="tech-role" class="mednex-select-dark w-full bg-[#101014] border border-white/20 rounded-xl px-3 py-2.5 text-sm text-white focus:border-[#f5c842] focus:outline-none">
                <option value="Live Oral / Keynote Presenter">Live Oral / Keynote Presenter (AV Sound-Check)</option>
                <option value="E-Poster Presenter">E-Poster Presenter (Booth Upload Guide)</option>
                <option value="Virtual Attendee">Virtual Attendee (Calendar &amp; Stream Test)</option>
              </select>
            </div>
            <button type="submit" class="w-full py-3 bg-[#d4a017] text-[#09090b] rounded-full font-mono text-xs font-bold uppercase tracking-wider">Send Stream Test &amp; Calendar Invite</button>
          </form>
        `,
        onMount: (root) => {
          root.querySelector("#tech-check-form")?.addEventListener("submit", (ev) => {
            ev.preventDefault();
            const email = root.querySelector("#tech-email").value.trim();
            showToast(`Virtual portal test link queued for ${email}.`);
            closeModal();
          });
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 8. Abstract Submission Page (abstract-submission.html)
  // ---------------------------------------------------------------------------
  function initAbstractPage() {
    const form = document.getElementById("abstract-submission-form");
    const confSelect = document.getElementById("abs-conference");
    const templateBtn = document.getElementById("abstract-template-btn");
    const dropzone = document.getElementById("abstract-dropzone");
    const fileInput = document.getElementById("abstract-file-input");
    const fileStatus = document.getElementById("abstract-file-status");
    const clearFileBtn = document.getElementById("abstract-file-clear");

    const paramConf = getQueryParam("conference");
    if (confSelect && paramConf) {
      const opt = Array.from(confSelect.options).find((o) => o.value === paramConf);
      if (opt) confSelect.value = paramConf;
    }

    templateBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      const blob = createDocxBlob("MEDNEXCON 2027 — ONLINE ABSTRACT TEMPLATE", [
        "Target Virtual Symposium: Global Health Informatics 2027 (100% Online)",
        "Scientific Track: [Insert Track 01–06]",
        "Presentation Category: [Keynote / Oral / E-Poster / Young Researcher]",
        "",
        "PAPER TITLE: [Insert Full Manuscript Title Here]",
        "AUTHORS: [Presenting Author Name*], [Co-Author Name]",
        "AFFILIATION: [Department, Institution, Country]",
        "EMAIL: [name@example.com] | PHONE: [+country code number]",
        "",
        "1. BACKGROUND & OBJECTIVES: State the scientific context and core research hypothesis (max 100 words).",
        "2. METHODOLOGY: Summarize experimental design, cohort size, or study protocol (max 120 words).",
        "3. RESULTS: Report quantitative outcomes, confidence intervals, or clinical findings (max 120 words).",
        "4. CONCLUSION: Outline clinical, pharmaceutical, or environmental significance (max 80 words).",
        "",
        "KEYWORDS: [Keyword 1; Keyword 2; Keyword 3; Keyword 4]"
      ]);
      downloadBlob("MEDNEXCON-2027-Abstract-Template.docx", blob);
      showToast("Downloaded MEDNEXCON-2027-Abstract-Template.docx");
    });

    function syncRadioCards(groupName) {
      const radios = Array.from(document.querySelectorAll(`input[type="radio"][name="${groupName}"]`));
      const update = () => {
      radios.forEach((r) => {
        const label = r.closest("label");
        if (!label) return;
        label.classList.toggle("border-[#d4a017]", r.checked);
        label.classList.toggle("bg-[#d4a017]/[0.07]", r.checked);
        label.classList.toggle("shadow-[0_6px_20px_-12px_rgba(212,160,23,0.45)]", r.checked);
        label.classList.toggle("border-[#e4e4e7]", !r.checked);
        label.classList.toggle("bg-white", !r.checked);
      });
      };
      radios.forEach((r) => r.addEventListener("change", update));
      update();
    }
    syncRadioCards("category");
    syncRadioCards("mode");

    let selectedFile = null;

    function handleFile(file) {
      if (!file) return;
      const extOk = /\.(doc|docx|pdf)$/i.test(file.name);
      const sizeOk = file.size <= 10 * 1024 * 1024;
      if (!extOk) {
        showToast("Invalid file format. Please upload .DOC, .DOCX, or .PDF.", "error");
        return;
      }
      if (!sizeOk) {
        showToast("File exceeds 10 MB limit. Please upload a smaller file.", "error");
        return;
      }
      selectedFile = file;
      const kb = Math.max(1, Math.round(file.size / 1024));
      if (fileStatus) {
        fileStatus.textContent = `ATTACHED: ${file.name} (${kb} KB)`;
        fileStatus.classList.remove("text-[#52525b]");
        fileStatus.classList.add("text-[#111114]", "font-bold");
      }
      clearFileBtn?.classList.remove("hidden");
    }

    dropzone?.addEventListener("click", (e) => {
      if (e.target === clearFileBtn) return;
      fileInput?.click();
    });
    dropzone?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput?.click();
      }
    });
    fileInput?.addEventListener("change", () => {
      if (fileInput.files && fileInput.files[0]) {
        handleFile(fileInput.files[0]);
      }
    });
    dropzone?.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("bg-[#f0f0ec]");
    });
    dropzone?.addEventListener("dragleave", () => {
      dropzone.classList.remove("bg-[#f0f0ec]");
    });
    dropzone?.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("bg-[#f0f0ec]");
      if (e.dataTransfer?.files && e.dataTransfer.files[0]) {
        handleFile(e.dataTransfer.files[0]);
      }
    });
    clearFileBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      selectedFile = null;
      if (fileInput) fileInput.value = "";
      if (fileStatus) {
        fileStatus.textContent = "ACCEPTED FORMATS: .DOC, .DOCX, .PDF • MAX SIZE 10MB";
        fileStatus.classList.add("text-[#52525b]");
        fileStatus.classList.remove("text-[#111114]", "font-bold");
      }
      clearFileBtn.classList.add("hidden");
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      if (!selectedFile) {
        showToast("Please attach your abstract manuscript (.DOC, .DOCX, or .PDF).", "error");
        dropzone?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const authorTitle = document.getElementById("abs-title")?.value || "Dr.";
      const authorName = document.getElementById("abs-author-name")?.value.trim() || "";
      const authorEmail = document.getElementById("abs-email")?.value.trim() || "";
      const authorPhone = document.getElementById("abs-phone")?.value.trim() || "";
      const institution = document.getElementById("abs-institution")?.value.trim() || "";
      const conferenceLabel = confSelect?.options[confSelect.selectedIndex]?.text || "Global Health Informatics — 100% Online";
      const session = document.getElementById("abs-session")?.value || "";
      const category = document.querySelector('input[name="category"]:checked')?.value || "Oral Presentation";
      const mode = document.querySelector('input[name="mode"]:checked')?.value || "Live Virtual Stream";
      const paperTitle = document.getElementById("abs-paper-title")?.value.trim() || "";

      const refId = "MEDNEX-ABS-2027-" + Math.floor(1000 + Math.random() * 9000);
      const saved = JSON.parse(localStorage.getItem("mednex_abstracts") || "[]");
      saved.push({
        refId,
        author: `${authorTitle} ${authorName}`,
        email: authorEmail,
        phone: authorPhone,
        institution,
        conference: conferenceLabel,
        session,
        category,
        mode,
        title: paperTitle,
        fileName: selectedFile.name,
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem("mednex_abstracts", JSON.stringify(saved));

      showToast(`Abstract ${refId} submitted for peer review.`);

      openModal({
        title: "Abstract Manuscript Submitted",
        subtitle: `REFERENCE ID: ${refId}`,
        bodyHtml: `
          <div class="bg-[#101014] border border-[#d4a017]/50 p-4 space-y-2 text-xs">
            <div><span class="text-[#d4d4d8] font-mono">PRESENTING AUTHOR:</span> <span class="text-white">${escapeHtml(authorTitle)} ${escapeHtml(authorName)} (${escapeHtml(institution)})</span></div>
            <div><span class="text-[#d4d4d8] font-mono">CONTACT:</span> <span class="text-white">${escapeHtml(authorEmail)}${authorPhone ? ` • ${escapeHtml(authorPhone)}` : ""}</span></div>
            <div><span class="text-[#d4d4d8] font-mono">SYMPOSIUM:</span> <span class="text-white">${escapeHtml(conferenceLabel)}</span></div>
            <div><span class="text-[#d4d4d8] font-mono">TRACK &amp; DELIVERY:</span> <span class="text-white">${escapeHtml(session)} • ${escapeHtml(category)} (${escapeHtml(mode)})</span></div>
            <div><span class="text-[#d4d4d8] font-mono">MANUSCRIPT TITLE:</span> <span class="text-white">${escapeHtml(paperTitle)}</span></div>
            <div><span class="text-[#d4d4d8] font-mono">FILE ATTACHED:</span> <span class="text-[#d4a017]">${escapeHtml(selectedFile.name)}</span></div>
          </div>
          <p class="text-xs text-[#d4d4d8]">A confirmation dossier has been logged for <strong>${escapeHtml(authorEmail)}</strong>. Our Scientific Committee issues virtual peer-review decisions within 5 business days.</p>
          <div class="pt-4 border-t border-[#2d2d34] flex flex-wrap justify-between gap-3">
            <button type="button" onclick="window.print()" class="px-4 py-2 border border-[#2d2d34] text-[#d4d4d8] hover:border-[#d4a017] font-mono text-xs uppercase">Print Receipt</button>
            <a href="registration-checkout.html" class="px-5 py-2.5 bg-[#d4a017] text-[#09090b] rounded-full font-mono text-xs font-bold uppercase tracking-wider">Proceed to Virtual Registration →</a>
          </div>
        `
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 9. Virtual Registration & Checkout Page (registration-checkout.html)
  // ---------------------------------------------------------------------------
  function initCheckoutPage() {
    const confSelect = document.getElementById("checkout-conference");
    const confMetaEl = document.getElementById("checkout-conference-meta");
    const passQtyEl = document.getElementById("checkout-pass-qty");
    const passDecBtn = document.getElementById("checkout-pass-dec");
    const passIncBtn = document.getElementById("checkout-pass-inc");
    const seatQtyEl = document.getElementById("checkout-seat-qty");
    const seatDecBtn = document.getElementById("checkout-seat-dec");
    const seatIncBtn = document.getElementById("checkout-seat-inc");
    const lineItemsEl = document.getElementById("summary-line-items");
    const grandTotalEl = document.getElementById("summary-grand-total");
    const promoInput = document.getElementById("checkout-promo-input");
    const promoBtn = document.getElementById("checkout-promo-btn");
    const promoFeedback = document.getElementById("checkout-promo-feedback");
    const payCardBtn = document.getElementById("checkout-pay-card");
    const payInvoiceBtn = document.getElementById("checkout-pay-invoice");
    const payCardPanel = document.getElementById("checkout-card-panel");
    const payInvoicePanel = document.getElementById("checkout-invoice-panel");
    const completeBtn = document.getElementById("checkout-complete-btn");
    const attendeeForm = document.getElementById("checkout-attendee-form");

    const PROMOS = {
      MEDNEX10: { rate: 0.1, label: "10% Institutional Discount" },
      EARLY15: { rate: 0.15, label: "15% Early Bird Institutional Grant" },
      ACADEMIC20: { rate: 0.2, label: "20% Academic Fellow Rate" }
    };

    let passQty = 1;
    let extraSeats = 0;
    let activePromo = null;
    let paymentMode = "card";

    function syncConferenceMeta(confId) {
      const conf = CONFERENCES.find((c) => c.id === confId) || CONFERENCES[0];
      if (confMetaEl) {
        confMetaEl.textContent = `${conf.dates} • ${conf.timezone} • ${conf.venue}`;
      }
    }

    const paramConf = getQueryParam("conference");
    if (confSelect) {
      if (paramConf && Array.from(confSelect.options).some((o) => o.value === paramConf)) {
        confSelect.value = paramConf;
      }
      syncConferenceMeta(confSelect.value);
      confSelect.addEventListener("change", () => {
        syncConferenceMeta(confSelect.value);
        recalculate();
      });
    }

    function syncRadioCards(groupName) {
      const radios = Array.from(document.querySelectorAll(`input[type="radio"][name="${groupName}"]`));
      const update = () => {
      radios.forEach((r) => {
        const label = r.closest("label");
        if (!label) return;
        label.classList.toggle("border-[#d4a017]", r.checked);
        label.classList.toggle("bg-[#d4a017]/[0.07]", r.checked);
        label.classList.toggle("shadow-[0_6px_22px_-12px_rgba(212,160,23,0.45)]", r.checked);
        label.classList.toggle("border-[#111114]/10", !r.checked);
        label.classList.toggle("bg-white", !r.checked);
      });
      };
      radios.forEach((r) =>
        r.addEventListener("change", () => {
          update();
          recalculate();
        })
      );
      update();
    }

    function recalculate() {
      const regRadio = document.querySelector('input[name="reg_category"]:checked');
      const vodRadio = document.querySelector('input[name="vod_tier"]:checked');

      const regLabel = regRadio?.getAttribute("data-label") || "Virtual Speaker Pass";
      const regPrice = Number(regRadio?.getAttribute("data-price") || 149);

      const vodLabel = vodRadio?.getAttribute("data-label") || "Standard Live + 90-Day Replay";
      const vodPrice = Number(vodRadio?.getAttribute("data-price") || 0);

      const passSubtotal = regPrice * passQty;
      const seatSubtotal = extraSeats * 149;
      const rawSubtotal = passSubtotal + vodPrice + seatSubtotal;
      const discount = activePromo ? Math.round(rawSubtotal * activePromo.rate * 100) / 100 : 0;
      const grandTotal = Math.max(0, rawSubtotal - discount);

      if (lineItemsEl) {
        const rows = [
          `<div class="flex justify-between items-start gap-3">
            <div>
              <span class="font-semibold text-white block">${escapeHtml(regLabel)}</span>
              <span class="text-xs text-[#d4d4d8]">Quantity: ${passQty} × ${formatMoney(regPrice)}</span>
            </div>
            <span class="font-mono text-white shrink-0">${formatMoney(passSubtotal)}</span>
          </div>`
        ];

        rows.push(
          `<div class="flex justify-between items-start gap-3">
            <div>
              <span class="font-semibold text-white block">${escapeHtml(vodLabel)}</span>
              <span class="text-xs text-[#d4d4d8]">Digital Streaming &amp; VOD Archive</span>
            </div>
            <span class="font-mono text-white shrink-0">${vodPrice > 0 ? formatMoney(vodPrice) : "Included"}</span>
          </div>`
        );

        if (extraSeats > 0) {
          rows.push(
            `<div class="flex justify-between items-start gap-3">
              <div>
                <span class="font-semibold text-white block">Additional Team Stream Seats</span>
                <span class="text-xs text-[#d4d4d8]">Quantity: ${extraSeats} × $149.00</span>
              </div>
              <span class="font-mono text-white shrink-0">${formatMoney(seatSubtotal)}</span>
            </div>`
          );
        }

        if (discount > 0 && activePromo) {
          rows.push(
            `<div class="flex justify-between items-start gap-3 text-[#f5c842]">
              <div>
                <span class="font-semibold block">Promo (${escapeHtml(activePromo.code)})</span>
                <span class="text-xs text-[#d4d4d8]">${escapeHtml(activePromo.label)}</span>
              </div>
              <span class="font-mono shrink-0">-${formatMoney(discount)}</span>
            </div>`
          );
        }

        lineItemsEl.innerHTML = rows.join("");
      }

      if (grandTotalEl) {
        grandTotalEl.textContent = formatMoney(grandTotal);
      }

      return { regLabel, vodLabel, vodPrice, grandTotal, discount };
    }

    syncRadioCards("reg_category");
    syncRadioCards("vod_tier");

    passDecBtn?.addEventListener("click", () => {
      if (passQty > 1) {
        passQty--;
        if (passQtyEl) passQtyEl.textContent = String(passQty);
        recalculate();
      }
    });
    passIncBtn?.addEventListener("click", () => {
      if (passQty < 25) {
        passQty++;
        if (passQtyEl) passQtyEl.textContent = String(passQty);
        recalculate();
      }
    });

    seatDecBtn?.addEventListener("click", () => {
      if (extraSeats > 0) {
        extraSeats--;
        if (seatQtyEl) seatQtyEl.textContent = String(extraSeats);
        recalculate();
      }
    });
    seatIncBtn?.addEventListener("click", () => {
      if (extraSeats < 20) {
        extraSeats++;
        if (seatQtyEl) seatQtyEl.textContent = String(extraSeats);
        recalculate();
      }
    });

    promoBtn?.addEventListener("click", () => {
      const code = (promoInput?.value || "").trim().toUpperCase();
      if (!promoFeedback) return;
      if (!code) {
        activePromo = null;
        promoFeedback.textContent = "Enter an institutional code (e.g., MEDNEX10, EARLY15, ACADEMIC20).";
        promoFeedback.className = "mt-2 text-xs text-[#d4d4d8]";
        recalculate();
        return;
      }
      if (PROMOS[code]) {
        activePromo = { code, ...PROMOS[code] };
        promoFeedback.textContent = `Applied ${code}: ${PROMOS[code].label}.`;
        promoFeedback.className = "mt-2 text-xs text-[#f5c842]";
        recalculate();
      } else {
        activePromo = null;
        promoFeedback.textContent = `Code "${code}" not recognized. Try MEDNEX10 or ACADEMIC20.`;
        promoFeedback.className = "mt-2 text-xs text-[#ffb4ab]";
        recalculate();
      }
    });

    function setPaymentMode(mode) {
      paymentMode = mode;
      const isCard = mode === "card";
      if (payCardBtn) {
        payCardBtn.className = isCard
          ? "py-2.5 px-3 bg-[#d4a017]/25 border border-[#f5c842] text-white font-label-md text-xs rounded-full text-center transition-all"
          : "py-2.5 px-3 bg-white/5 border border-white/20 text-[#e4e4e7] font-label-md text-xs rounded-full text-center hover:border-[#f5c842]/60 hover:text-white transition-all";
      }
      if (payInvoiceBtn) {
        payInvoiceBtn.className = !isCard
          ? "py-2.5 px-3 bg-[#d4a017]/25 border border-[#f5c842] text-white font-label-md text-xs rounded-full text-center transition-all"
          : "py-2.5 px-3 bg-white/5 border border-white/20 text-[#e4e4e7] font-label-md text-xs rounded-full text-center hover:border-[#f5c842]/60 hover:text-white transition-all";
      }
      payCardPanel?.classList.toggle("hidden", !isCard);
      payInvoicePanel?.classList.toggle("hidden", isCard);
      if (completeBtn) {
        completeBtn.textContent = isCard ? "Complete Virtual Registration" : "Generate Institutional Invoice";
      }
    }

    payCardBtn?.addEventListener("click", () => setPaymentMode("card"));
    payInvoiceBtn?.addEventListener("click", () => setPaymentMode("invoice"));

    completeBtn?.addEventListener("click", () => {
      if (attendeeForm && !attendeeForm.reportValidity()) {
        attendeeForm.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const summary = recalculate();
      const titleVal = document.getElementById("checkout-title")?.value || "Dr.";
      const nameVal = document.getElementById("checkout-name")?.value.trim() || "Delegate";
      const emailVal = document.getElementById("checkout-email")?.value.trim() || "";
      const orgVal = document.getElementById("checkout-org")?.value.trim() || "";
      const confName =
        confSelect?.options[confSelect.selectedIndex]?.text || "Global Health Informatics — 100% Online";

      const refId = "MEDNEX-REG-2027-" + Math.floor(1000 + Math.random() * 9000);
      const totalFormatted = formatMoney(summary.grandTotal);

      const saved = JSON.parse(localStorage.getItem("mednex_registrations") || "[]");
      saved.push({
        refId,
        attendee: `${titleVal} ${nameVal}`,
        email: emailVal,
        organization: orgVal,
        conference: confName,
        pass: summary.regLabel,
        qty: passQty,
        vodTier: summary.vodLabel,
        extraSeats,
        paymentMode,
        totalFormatted,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem("mednex_registrations", JSON.stringify(saved));

      showToast(`Online pass ${refId} confirmed.`);

      openModal({
        title: paymentMode === "card" ? "Virtual Registration Confirmed" : "Proforma Bank Invoice Issued",
        subtitle: `ACCESS REFERENCE: ${refId}`,
        bodyHtml: `
          <div class="bg-[#101014] border border-[#d4a017]/50 p-4 space-y-2 text-xs">
            <div><span class="text-[#d4d4d8] font-mono">DELEGATE:</span> <span class="text-white">${escapeHtml(titleVal)} ${escapeHtml(nameVal)} (${escapeHtml(orgVal)})</span></div>
            <div><span class="text-[#d4d4d8] font-mono">VIRTUAL SYMPOSIUM:</span> <span class="text-white">${escapeHtml(confName)}</span></div>
            <div><span class="text-[#d4d4d8] font-mono">ONLINE PASS:</span> <span class="text-white">${escapeHtml(summary.regLabel)} × ${passQty}</span></div>
            <div><span class="text-[#d4d4d8] font-mono">REPLAY TIER:</span> <span class="text-white">${escapeHtml(summary.vodLabel)}${extraSeats > 0 ? ` (+${extraSeats} extra stream seats)` : ""}</span></div>
            <div><span class="text-[#d4d4d8] font-mono">SETTLEMENT:</span> <span class="text-white">${paymentMode === "card" ? "Authorized Card Settlement" : "Institutional Wire / Bank Invoice (NET 14 Days)"}</span></div>
            <div class="pt-2 border-t border-[#2d2d34] flex justify-between font-mono text-sm">
              <span class="text-[#d4d4d8]">TOTAL USD</span>
              <span class="text-[#f5c842] font-bold">${escapeHtml(totalFormatted)}</span>
            </div>
          </div>
          <p class="text-xs text-[#d4d4d8]">Your Virtual Auditorium Portal credentials, calendar invites, and CPD certificate eligibility record have been issued for <strong>${escapeHtml(emailVal)}</strong>.</p>
          <div class="pt-4 border-t border-[#2d2d34] flex flex-wrap justify-between gap-3">
            <button type="button" onclick="window.print()" class="px-4 py-2 border border-[#2d2d34] text-[#d4d4d8] hover:border-[#d4a017] font-mono text-xs uppercase">Print Receipt</button>
            <a href="guidelines.html#delegate-guidelines" class="px-5 py-2.5 bg-[#d4a017] text-[#09090b] rounded-full font-mono text-xs font-bold uppercase tracking-wider">View Delegate Guidelines →</a>
          </div>
        `
      });
    });

    recalculate();
  }

  // ---------------------------------------------------------------------------
  // 10. Boot
  // ---------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    initSharedChrome();
    const page = document.body.getAttribute("data-page");
    if (page === "home") initHomePage();
    if (page === "conferences") initConferencesPage();
    if (page === "summit") initSummitPage();
    if (page === "abstract") initAbstractPage();
    if (page === "checkout") initCheckoutPage();
  });
})();
