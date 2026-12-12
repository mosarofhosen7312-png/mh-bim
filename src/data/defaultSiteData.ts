import type { PublicSiteData } from '../types/site';

import heroBimImg from '../assets/images/hero_bim_architecture_1797067367967.jpg';
import aboutDigitalImg from '../assets/images/about_digital_engineering_1797067370645.jpg';
import hvacShopImg from '../assets/images/hvac_shop_drawings_1797067371633.jpg';
import hospitalHvacImg from '../assets/images/bim_hospital_hvac_1797062208889.jpg';
import plumbingMepImg from '../assets/images/plumbing_mep_model_1797067371486.jpg';
import mepCoordImg from '../assets/images/bim_mep_coordination_1797062209193.jpg';
import scanToBimImg from '../assets/images/bim_scan_to_bim_1797062209861.jpg';
import commercialTowerImg from '../assets/images/bim_commercial_tower_1797062210001.jpg';
import bimAutomationImg from '../assets/images/bim_automation_1797069440055.jpg';

const ASSET_BY_FILENAME: Record<string, string> = {
  'hero_bim_architecture_1797067367967.jpg': heroBimImg,
  'about_digital_engineering_1797067370645.jpg': aboutDigitalImg,
  'hvac_shop_drawings_1797067371633.jpg': hvacShopImg,
  'bim_hospital_hvac_1797062208889.jpg': hospitalHvacImg,
  'plumbing_mep_model_1797067371486.jpg': plumbingMepImg,
  'bim_mep_coordination_1797062209193.jpg': mepCoordImg,
  'bim_scan_to_bim_1797062209861.jpg': scanToBimImg,
  'bim_commercial_tower_1797062210001.jpg': commercialTowerImg,
  'bim_automation_1797069440055.jpg': bimAutomationImg,
};

/**
 * Resolves stored paths like "/src/assets/images/..." or "/images/..."
 * to Vite-bundled asset URLs so images load reliably on Vercel, CDN, and dev servers.
 */
export function resolveAssetUrl(src: string): string {
  if (!src) return '';
  const trimmed = src.trim();
  const filename = trimmed.split('/').pop()?.split('?')[0] || '';
  if (
    filename &&
    ASSET_BY_FILENAME[filename] &&
    (trimmed.startsWith('/src/assets/images/') ||
      trimmed.startsWith('/images/') ||
      trimmed.startsWith('src/assets/images/'))
  ) {
    return ASSET_BY_FILENAME[filename];
  }
  return trimmed;
}

export const DEFAULT_PUBLIC_SITE_DATA: PublicSiteData = {
  emailNotificationConfigured: false,
  company: {
    name: 'MH BIM Technology',
    tagline: 'NEXT-LEVEL DIGITAL ENGINEERING',
    brandStatement: 'DESIGN • MODEL • INNOVATE • AUTOMATION',
    businessType: 'BIM Engineering and MEP Digital Modelling Services',
    location: 'Remote-first, India',
    email: '[BUSINESS EMAIL PLACEHOLDER]',
    phone: '[PHONE PLACEHOLDER]',
    whatsapp: '[WHATSAPP PLACEHOLDER]',
    businessHours: '[BUSINESS HOURS PLACEHOLDER — Mon–Sat, IST / International Overlap]',
    heroHeadline: 'ENGINEERING THE FUTURE THROUGH BIM.',
    heroSubheadline:
      'Intelligent BIM solutions for smarter buildings, better coordination and more efficient project delivery.',
    heroImage: heroBimImg,
    introHeading: 'BUILDING THE FUTURE WITH DIGITAL ENGINEERING.',
    introDescription:
      'MH BIM Technology is a remote-first digital engineering practice based in India, supporting MEP consultants, HVAC contractors, architects, and construction firms across India, the UK, USA, UAE, Saudi Arabia, Qatar, Australia, and international markets. We convert design intent into constructible Revit MEP models, clash-checked coordination packages, and shop-ready documentation.',
    introImage: aboutDigitalImg,
    leadershipName: '[FOUNDER / PRINCIPAL BIM LEAD PLACEHOLDER]',
    leadershipRole: 'Principal BIM & MEP Engineering Lead',
    leadershipBio:
      'Placeholder leadership profile. Update this section from the Admin Console with actual leadership credentials, engineering background, and domain experience.',
    socialLinks: {
      linkedin: '',
      instagram: '',
      youtube: '',
    },
  },
  services: [
    {
      id: 'hvac-bim',
      slug: 'hvac-bim-modelling',
      title: 'HVAC BIM Modelling',
      shortDescription:
        'Accurate 3D Revit modelling of air handling units, VRF/chilled-water distribution, ductwork sizing, and terminal equipment.',
      overview:
        'We author constructible HVAC BIM models aligned with mechanical schedules, equipment clearances, and ceiling plenum constraints for commercial, healthcare, and industrial facilities.',
      image: hvacShopImg,
      imageAlt: '3D BIM mechanical HVAC ductwork and air handling unit engineering model',
      scopeOfWork: [
        'Supply, return, exhaust, and fresh-air ductwork modelling',
        'Chilled water, condenser water, and VRF refrigerant piping networks',
        'AHU, FCU, VAV box, chiller, and cooling tower placement with maintenance clearance zones',
        'Insulation thickness, damper tagging, and airflow parameter integration',
      ],
      deliverables: [
        'Native Autodesk Revit (.rvt) HVAC models (LOD 300–400)',
        'Coordinated Navisworks (.nwd / .nwc) exports',
        'Ductwork and mechanical equipment schedules',
        'Annotated 2D CAD / PDF sheet views',
      ],
      software: ['Autodesk Revit', 'AutoCAD', 'Navisworks Manage'],
      suitableClients: ['HVAC Contractors', 'MEP Consultants', 'Design-Build Firms'],
    },
    {
      id: 'mechanical-bim',
      slug: 'mechanical-bim-modelling',
      title: 'Mechanical BIM Modelling',
      shortDescription:
        'Comprehensive mechanical plant room, piping manifold, pump skid, and industrial utility modelling for fabrication and installation.',
      overview:
        'Our mechanical BIM workflows translate P&ID schematics and 2D design drawings into clash-free 3D mechanical assemblies with realistic fitting libraries and hanger clearances.',
      image: hospitalHvacImg,
      imageAlt: 'Mechanical plant room piping manifolds and equipment assembly',
      scopeOfWork: [
        'Central utility plant, chiller plant, and boiler room 3D modelling',
        'Pump skids, expansion tanks, heat exchangers, and valve stations',
        'Slope, invert, and structural support clearance verification',
        'Conversion of 2D mechanical CAD drawings into parametric Revit models',
      ],
      deliverables: [
        'Parametric Revit mechanical models',
        'Plant room sections and isometric riser views',
        'Mechanical equipment & valve schedules',
        'IFC / NWC coordination deliverables',
      ],
      software: ['Autodesk Revit', 'AutoCAD', 'Navisworks Manage'],
      suitableClients: ['Mechanical Contractors', 'Industrial Engineering Firms', 'EPC Consultants'],
    },
    {
      id: 'plumbing-bim',
      slug: 'plumbing-bim-modelling',
      title: 'Plumbing BIM Modelling',
      shortDescription:
        'Domestic cold/hot water, sanitary drainage, storm piping, and slope-checked riser BIM models coordinated with structure.',
      overview:
        'We model gravity-sloped drainage networks, pressurized water supply lines, and core risers with full invert elevation verification to prevent structural slab and beam conflicts.',
      image: plumbingMepImg,
      imageAlt: '3D Revit BIM plumbing water supply and sanitary riser cutaway model',
      scopeOfWork: [
        'Sanitary waste, vent, storm, and grease-trap piping with accurate slopes',
        'Domestic cold, hot, and recirculation water supply distribution',
        'Booster pump sets, water tanks, and fixture rough-in coordination',
        'Core riser alignment and slab sleeve penetration tagging',
      ],
      deliverables: [
        'Sloped Revit plumbing BIM models',
        'Riser diagrams and enlarged wet-area plans',
        'Fixture and pipe fitting schedules',
        'Sleeve and penetration coordination layouts',
      ],
      software: ['Autodesk Revit', 'AutoCAD', 'Navisworks Manage'],
      suitableClients: ['Plumbing Contractors', 'MEP Consultants', 'Commercial Builders'],
    },
    {
      id: 'mep-coordination',
      slug: 'mep-bim-coordination',
      title: 'MEP BIM Coordination',
      shortDescription:
        'Multi-discipline federation and clash detection across Mechanical, Electrical, Plumbing, Fire Protection, and Structural trades.',
      overview:
        'Using Navisworks Manage and Autodesk Construction Cloud, we run structured clash-test matrices, document conflicts with clear viewpoints, and propose constructible re-routing solutions.',
      image: mepCoordImg,
      imageAlt: 'Multi-story MEP ductwork, electrical conduits, and structural steel BIM coordination model',
      scopeOfWork: [
        'Federation of Architectural, Structural, and MEP Revit/CAD models',
        'Rule-based hard clash and clearance tolerance testing',
        'Weekly clash issue tracking, viewpoints, and resolution updates',
        'Ceiling plenum optimization and corridor service rack coordination',
      ],
      deliverables: [
        'Federated Navisworks (.nwd) review models',
        'Categorized clash reports (PDF / HTML / XML)',
        'RFI markup sheets for unresolved design conflicts',
        'Sign-off ready coordinated trade models',
      ],
      software: ['Navisworks Manage', 'Autodesk Revit', 'Autodesk Construction Cloud'],
      suitableClients: ['General Contractors', 'BIM Consultants', 'MEP Subcontractors'],
    },
    {
      id: 'revit-families',
      slug: 'revit-family-creation',
      title: 'Revit Family Creation',
      shortDescription:
        'Lightweight, parametric Autodesk Revit (.rfa) MEP equipment, valve, damper, and architectural component families.',
      overview:
        'We build clean, standards-compliant Revit families from manufacturer submittals and CAD blocks—complete with MEP connectors, clearance zones, and schedule parameters.',
      image: aboutDigitalImg,
      imageAlt: 'Parametric Revit family and MEP component modelling workstation',
      scopeOfWork: [
        'Parametric mechanical, HVAC, and plumbing equipment (.rfa) creation',
        'Accurate electrical, duct, and pipe connector definitions',
        'Multi-LOD visibility settings (Coarse, Medium, Fine)',
        'Shared parameter mapping for BIM schedules and COBie readiness',
      ],
      deliverables: [
        'Tested Autodesk Revit Family (.rfa) libraries',
        'Type catalogs (.txt) for multi-size product lines',
        'Family parameter documentation sheets',
      ],
      software: ['Autodesk Revit', 'Microsoft Excel'],
      suitableClients: ['Equipment Manufacturers', 'BIM Managers', 'Engineering Consultancies'],
    },
    {
      id: 'hvac-shop-drawings',
      slug: 'hvac-shop-drawings',
      title: 'HVAC Shop Drawings',
      shortDescription:
        'Installation-ready HVAC ductwork, chilled-water piping, hanger spacing, and sleeve penetration shop drawings.',
      overview:
        'Extracted directly from coordinated LOD 400 BIM models, our shop drawings give site supervisors and fabrication crews unambiguous dimensions, bottom-of-duct elevations, and tag schedules.',
      image: hvacShopImg,
      imageAlt: 'Detailed HVAC ductwork shop drawing dimensions and airflow layout',
      scopeOfWork: [
        'Double-line ductwork layout drawings with elevation and offset tags',
        'Hanger, support, and seismic bracing location plans',
        'Equipment room enlarged plans, sections, and connection details',
        'Penetration, diffuser, and grille coordination schedules',
      ],
      deliverables: [
        'Sheeted DWG and PDF shop drawing sets',
        'Ductwork and fitting take-off schedules',
        'Section views through congested corridors',
      ],
      software: ['Autodesk Revit', 'AutoCAD', 'Microsoft Excel'],
      suitableClients: ['HVAC Contractors', 'Sheet Metal Fabricators', 'Site Construction Teams'],
    },
    {
      id: 'bim-documentation',
      slug: 'bim-documentation',
      title: 'BIM Documentation',
      shortDescription:
        'Structured construction documentation, quantity take-offs, schedules, and sheet packages generated from coordinated models.',
      overview:
        'We produce clean, disciplined drawing sets, schedules, and Excel-backed quantity take-offs directly linked to the Revit database to keep drawings and schedules synchronized.',
      image: scanToBimImg,
      imageAlt: 'Technical BIM documentation and structural drawing extraction',
      scopeOfWork: [
        'CD and IFC sheet setup with standardized title blocks and view templates',
        'Model-derived equipment, pipe, duct, and fitting quantity schedules',
        'As-built documentation updates from site redline markups',
        'QA/QC drawing naming and sheet index management',
      ],
      deliverables: [
        'Print-ready PDF and AutoCAD DWG drawing packages',
        'Excel quantity take-off and BOQ support sheets',
        'Synchronized Revit project files',
      ],
      software: ['Autodesk Revit', 'AutoCAD', 'Microsoft Excel', 'Autodesk Construction Cloud'],
      suitableClients: ['Architects', 'MEP Consultants', 'Construction Companies'],
    },
    {
      id: 'revit-modelling',
      slug: 'revit-modelling-services',
      title: 'Revit Modelling Services',
      shortDescription:
        'CAD-to-BIM and PDF-to-Revit conversion services across architectural, structural, and MEP disciplines from LOD 200 to LOD 400.',
      overview:
        'We convert legacy 2D CAD files, markups, and schematic PDFs into structured, multi-discipline Revit models configured with shared coordinates and project templates.',
      image: commercialTowerImg,
      imageAlt: 'Commercial building facade representing multi-discipline Revit BIM modelling',
      scopeOfWork: [
        '2D AutoCAD / PDF conversion into structured 3D Revit models',
        'Template setup, worksharing configuration, and shared coordinate alignment',
        'LOD 200–400 modelling aligned to client BIM Execution Plans',
        'As-built model updates following construction changes',
      ],
      deliverables: [
        'Clean, audited Autodesk Revit (.rvt) files',
        'IFC 2x3 / IFC 4 openBIM exchange files',
        'Model health and QA checklist summary',
      ],
      software: ['Autodesk Revit', 'AutoCAD', 'Autodesk Construction Cloud'],
      suitableClients: ['Architectural Practices', 'International Engineering Firms', 'BIM Consultants'],
    },
    {
      id: 'bim-automation',
      slug: 'bim-automation',
      title: 'BIM Automation',
      shortDescription:
        'Custom Dynamo scripts, pyRevit workflows, batch sheet creation, and automated parameter/QA checks to accelerate BIM delivery.',
      overview:
        'We eliminate repetitive manual modelling and documentation tasks through tailored Dynamo graphs, Python/pyRevit automation tools, and rule-based Revit model auditing.',
      image: bimAutomationImg,
      imageAlt: 'Autodesk Revit 3D MEP model alongside Dynamo visual programming automation graph',
      scopeOfWork: [
        'Custom Dynamo visual programming graphs for MEP and architectural workflows',
        'Automated sheet creation, view placement, and title block numbering',
        'Batch shared parameter population, family data updates, and Excel bi-directional sync',
        'Automated duct/pipe tagging, hanger placement rules, and QA/QC model health scripts',
      ],
      deliverables: [
        'Documented Dynamo (.dyn) scripts and user guides',
        'Custom pyRevit toolbar commands and automation macros',
        'Automated Excel QA/QC model audit and parameter reports',
      ],
      software: ['Autodesk Revit', 'Dynamo', 'pyRevit / Python', 'Microsoft Excel'],
      suitableClients: ['BIM Consultancies', 'MEP Engineering Firms', 'Design-Build Contractors'],
    },
  ],
  projects: [
    {
      id: 'demo-hvac-tower',
      title: 'Commercial Office Tower — HVAC & Chilled Water BIM (Demo)',
      category: 'HVAC',
      isDemonstration: true,
      shortDescription:
        'Demonstration project showcasing multi-floor VAV ductwork, chilled water risers, and rooftop AHU coordination.',
      scope: 'LOD 350 HVAC Modelling, Plenum Clearance Check & Ductwork Tagging',
      softwareUsed: ['Autodesk Revit', 'Navisworks Manage', 'AutoCAD'],
      deliverables: ['3D HVAC Revit Model', 'Corridor Sections', 'Ductwork Schedules'],
      gallery: [
        {
          url: hvacShopImg,
          alt: 'Demonstration HVAC ductwork and air handling unit 3D BIM model',
        },
        {
          url: mepCoordImg,
          alt: 'Demonstration multi-floor MEP coordination view',
        },
      ],
    },
    {
      id: 'demo-mech-plant',
      title: 'Healthcare Central Mechanical Plant Room (Demo)',
      category: 'Mechanical',
      isDemonstration: true,
      shortDescription:
        'Demonstration project illustrating high-density chiller plant piping, pump skids, and equipment clearance zones.',
      scope: 'LOD 400 Mechanical Plant Room BIM & Isometric Valve Tagging',
      softwareUsed: ['Autodesk Revit', 'Navisworks Manage', 'Microsoft Excel'],
      deliverables: ['Plant Room RVT Model', 'Mechanical Equipment Schedule', 'Enlarged Plant Sections'],
      gallery: [
        {
          url: hospitalHvacImg,
          alt: 'Demonstration mechanical plant room piping manifolds',
        },
        {
          url: aboutDigitalImg,
          alt: 'Demonstration plant room engineering workstation review',
        },
      ],
    },
    {
      id: 'demo-plumbing-core',
      title: 'Mixed-Use Core Plumbing & Fire Protection Risers (Demo)',
      category: 'Plumbing',
      isDemonstration: true,
      shortDescription:
        'Demonstration project highlighting sloped sanitary drainage, domestic water risers, and core shaft coordination.',
      scope: 'LOD 350 Plumbing & Fire Piping Modelling with Sleeve Coordination',
      softwareUsed: ['Autodesk Revit', 'AutoCAD', 'Navisworks Manage'],
      deliverables: ['Sloped Plumbing Model', 'Riser Schematics', 'Slab Sleeve Plan'],
      gallery: [
        {
          url: plumbingMepImg,
          alt: 'Demonstration plumbing water supply and drainage riser BIM model',
        },
      ],
    },
    {
      id: 'demo-mep-coord',
      title: 'Multi-Trade MEP Clash Resolution Package (Demo)',
      category: 'MEP Coordination',
      isDemonstration: true,
      shortDescription:
        'Demonstration coordination workflow integrating HVAC, electrical cable trays, plumbing, and structural steel.',
      scope: 'Federated Navisworks Clash Detection & Service Rack Re-Routing',
      softwareUsed: ['Navisworks Manage', 'Autodesk Revit', 'Autodesk Construction Cloud'],
      deliverables: ['Federated NWD Model', 'Clash Matrix Report', 'Coordinated Trade Models'],
      gallery: [
        {
          url: mepCoordImg,
          alt: 'Demonstration MEP clash coordination isometric model',
        },
        {
          url: heroBimImg,
          alt: 'Demonstration commercial building MEP structural wireframe',
        },
      ],
    },
    {
      id: 'demo-cad-to-bim',
      title: 'Industrial Facility CAD-to-BIM Conversion (Demo)',
      category: 'BIM Modelling',
      isDemonstration: true,
      shortDescription:
        'Demonstration conversion of legacy 2D CAD drawings into a structured LOD 300/350 Revit model.',
      scope: '2D CAD to Revit 3D Modelling & Structural Grid Alignment',
      softwareUsed: ['Autodesk Revit', 'AutoCAD'],
      deliverables: ['Parametric Revit Model', 'IFC Exchange File', 'QA Model Audit'],
      gallery: [
        {
          url: scanToBimImg,
          alt: 'Demonstration structural BIM and CAD-to-Revit model conversion',
        },
      ],
    },
    {
      id: 'demo-hvac-shop',
      title: 'Commercial Floorplate HVAC Shop Drawing Set (Demo)',
      category: 'Shop Drawings',
      isDemonstration: true,
      shortDescription:
        'Demonstration fabrication and installation shop drawing package extracted from a coordinated Revit model.',
      scope: 'LOD 400 Ductwork Shop Drawings, Elevation Tags & Hanger Layouts',
      softwareUsed: ['Autodesk Revit', 'AutoCAD', 'Microsoft Excel'],
      deliverables: ['DWG & PDF Shop Sheets', 'Hanger & Diffuser Schedules'],
      gallery: [
        {
          url: hvacShopImg,
          alt: 'Demonstration HVAC shop drawing ductwork layout',
        },
      ],
    },
  ],
  software: [
    {
      id: 'revit',
      name: 'Autodesk Revit',
      role: 'Primary BIM Authoring',
      description:
        'Parametric MEP, HVAC, plumbing, structural, and architectural modelling, family creation, and documentation.',
    },
    {
      id: 'autocad',
      name: 'AutoCAD',
      role: '2D Drafting & Shop Sheets',
      description:
        '2D CAD detailing, schematic markups, legacy drawing cleanup, and contractor-ready DWG shop deliverables.',
    },
    {
      id: 'navisworks',
      name: 'Navisworks Manage',
      role: 'Federation & Clash Detection',
      description:
        'Multi-discipline model aggregation, hard/clearance clash matrices, viewpoint tracking, and coordination sign-off.',
    },
    {
      id: 'acc',
      name: 'Autodesk Construction Cloud',
      role: 'Cloud Collaboration',
      description:
        'Remote-first model sharing, issue tracking, transmittal versioning, and cross-border team coordination.',
    },
    {
      id: 'excel',
      name: 'Microsoft Excel',
      role: 'Schedules & QA Tracking',
      description:
        'Quantity take-offs, equipment parameter exports, clash logs, and structured drawing register management.',
    },
  ],
  careers: [
    {
      id: 'role-bim-modeller',
      title: 'BIM Modeller (General MEP / Revit)',
      type: 'Full-Time',
      location: 'Remote (India)',
      status: 'Talent Pool — Accepting Applications',
      summary:
        'Expression-of-interest role for engineers experienced in Revit MEP modelling, sheet setup, and BIM documentation.',
      skills: ['Autodesk Revit', 'AutoCAD', 'LOD 300–350 Standards'],
    },
    {
      id: 'role-mech-bim',
      title: 'Mechanical BIM Modeller',
      type: 'Full-Time',
      location: 'Remote (India)',
      status: 'Talent Pool — Accepting Applications',
      summary:
        'Modelling mechanical plant rooms, chilled-water piping, pump skids, and equipment schedules from engineering markups.',
      skills: ['Revit Mechanical', 'Plant Piping', 'Navisworks Clash Review'],
    },
    {
      id: 'role-hvac-bim',
      title: 'HVAC BIM Modeller',
      type: 'Full-Time',
      location: 'Remote (India)',
      status: 'Talent Pool — Accepting Applications',
      summary:
        'Ductwork modelling, VAV/FCU layouts, plenum coordination, and LOD 400 HVAC shop drawing production.',
      skills: ['Revit HVAC', 'Shop Drawings', 'Duct Sizing & Tagging'],
    },
    {
      id: 'role-freelance',
      title: 'Freelance BIM & Revit Specialist',
      type: 'Freelance / Contract',
      location: 'Remote (India / International)',
      status: 'Freelance Roster — Open for Registration',
      summary:
        'Project-based collaboration for experienced MEP modellers, Revit family creators, and CAD-to-BIM specialists.',
      skills: ['Revit Families (.rfa)', 'MEP Coordination', 'Fast Turnaround'],
    },
    {
      id: 'role-internship',
      title: 'BIM Engineering Intern',
      type: 'Internship',
      location: 'Remote (India)',
      status: 'Internship Intake — Open for Applications',
      summary:
        'Mentored learning track for mechanical or civil engineering graduates building hands-on Revit MEP and BIM drafting skills.',
      skills: ['Mechanical / Civil Basics', 'Revit Fundamentals', 'AutoCAD'],
    },
  ],
};
