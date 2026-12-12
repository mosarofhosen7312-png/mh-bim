import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import type {
  PublicSiteData,
  QuoteEnquiry,
  ContactSubmission,
  CareerApplication,
  UploadedFileMeta,
  CompanyDetails,
  BimService,
  BimProject,
  SoftwareCapability,
  CareerOpening,
} from './src/types/site.ts';

interface StoredAdminCredential {
  salt: string;
  hash: string;
}

interface CmsDatabase extends PublicSiteData {
  adminCredential: StoredAdminCredential | null;
  quotes: QuoteEnquiry[];
  contacts: ContactSubmission[];
  applications: CareerApplication[];
}

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const DB_PATH = path.resolve(DATA_DIR, 'cms-store.json');
const PRIVATE_UPLOADS_DIR = path.resolve(ROOT_DIR, 'uploads_private');

// Session signing secret: uses env var if provided, otherwise generated securely in memory
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

const QUOTE_ALLOWED_EXT = new Set(['.pdf', '.dwg', '.rvt', '.ifc', '.docx', '.zip']);
const RESUME_ALLOWED_EXT = new Set(['.pdf', '.doc', '.docx']);

function ensureDirectories(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(PRIVATE_UPLOADS_DIR)) {
    fs.mkdirSync(PRIVATE_UPLOADS_DIR, { recursive: true });
  }
}

function createInitialDatabase(): CmsDatabase {
  return {
    adminCredential: null,
    emailNotificationConfigured: Boolean(process.env.NOTIFY_WEBHOOK_URL),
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
      heroImage: '/src/assets/images/hero_bim_architecture_1797067367967.jpg',
      introHeading: 'BUILDING THE FUTURE WITH DIGITAL ENGINEERING.',
      introDescription:
        'MH BIM Technology is a remote-first digital engineering practice based in India, supporting MEP consultants, HVAC contractors, architects, and construction firms across India, the UK, USA, UAE, Saudi Arabia, Qatar, Australia, and international markets. We convert design intent into constructible Revit MEP models, clash-checked coordination packages, and shop-ready documentation.',
      introImage: '/src/assets/images/about_digital_engineering_1797067370645.jpg',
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
        image: '/src/assets/images/hvac_shop_drawings_1797067371633.jpg',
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
        image: '/src/assets/images/bim_hospital_hvac_1797062208889.jpg',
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
        image: '/src/assets/images/plumbing_mep_model_1797067371486.jpg',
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
        image: '/src/assets/images/bim_mep_coordination_1797062209193.jpg',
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
        image: '/src/assets/images/about_digital_engineering_1797067370645.jpg',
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
        image: '/src/assets/images/hvac_shop_drawings_1797067371633.jpg',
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
        image: '/src/assets/images/bim_scan_to_bim_1797062209861.jpg',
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
        image: '/src/assets/images/bim_commercial_tower_1797062210001.jpg',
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
        image: '/src/assets/images/bim_automation_1797069440055.jpg',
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
            url: '/src/assets/images/hvac_shop_drawings_1797067371633.jpg',
            alt: 'Demonstration HVAC ductwork and air handling unit 3D BIM model',
          },
          {
            url: '/src/assets/images/bim_mep_coordination_1797062209193.jpg',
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
            url: '/src/assets/images/bim_hospital_hvac_1797062208889.jpg',
            alt: 'Demonstration mechanical plant room piping manifolds',
          },
          {
            url: '/src/assets/images/about_digital_engineering_1797067370645.jpg',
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
            url: '/src/assets/images/plumbing_mep_model_1797067371486.jpg',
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
            url: '/src/assets/images/bim_mep_coordination_1797062209193.jpg',
            alt: 'Demonstration MEP clash coordination isometric model',
          },
          {
            url: '/src/assets/images/hero_bim_architecture_1797067367967.jpg',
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
            url: '/src/assets/images/bim_scan_to_bim_1797062209861.jpg',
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
            url: '/src/assets/images/hvac_shop_drawings_1797067371633.jpg',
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
    quotes: [],
    contacts: [],
    applications: [],
  };
}

function loadDatabase(): CmsDatabase {
  ensureDirectories();
  if (!fs.existsSync(DB_PATH)) {
    const initial = createInitialDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<CmsDatabase>;
    const defaults = createInitialDatabase();
    return {
      ...defaults,
      ...parsed,
      emailNotificationConfigured: Boolean(process.env.NOTIFY_WEBHOOK_URL),
    };
  } catch {
    const fallback = createInitialDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

function saveDatabase(db: CmsDatabase): void {
  ensureDirectories();
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}

function hashPasswordScrypt(password: string, salt?: string): StoredAdminCredential {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, usedSalt, 64).toString('hex');
  return { salt: usedSalt, hash: derived };
}

function verifyPasswordScrypt(password: string, cred: StoredAdminCredential): boolean {
  const derived = crypto.scryptSync(password, cred.salt, 64).toString('hex');
  const a = Buffer.from(derived, 'hex');
  const b = Buffer.from(cred.hash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function verifyEnvPasscode(input: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function signAdminToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(
    JSON.stringify({ role: 'admin', exp: expiresAt, nonce: crypto.randomBytes(8).toString('hex') })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = auth.slice('Bearer '.length).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Invalid or expired admin session.' });
    return;
  }
  next();
}

async function notifyWebhook(eventType: string, payload: unknown): Promise<boolean> {
  const webhookUrl = process.env.NOTIFY_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;
  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType, payload, timestamp: new Date().toISOString() }),
    });
    return true;
  } catch {
    return false;
  }
}

function savePrivateFile(file: Express.Multer.File): UploadedFileMeta {
  ensureDirectories();
  const ext = path.extname(file.originalname).toLowerCase();
  const storedName = `${crypto.randomUUID()}${ext}`;
  const dest = path.resolve(PRIVATE_UPLOADS_DIR, storedName);
  if (!dest.startsWith(PRIVATE_UPLOADS_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  fs.writeFileSync(dest, file.buffer);
  return {
    storedName,
    originalName: file.originalname.replace(/[^\w.\- ()]/g, '_').slice(0, 120),
    sizeBytes: file.size,
    mimeType: file.mimetype || 'application/octet-stream',
  };
}

const quoteUpload = multer({
  storage: multer.memoryStorage(),
  limits: { files: 5, fileSize: 25 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!QUOTE_ALLOWED_EXT.has(ext)) {
      cb(new Error('Unsupported file type. Allowed: PDF, DWG, RVT, IFC, DOCX, ZIP.'));
      return;
    }
    cb(null, true);
  },
});

const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { files: 1, fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!RESUME_ALLOWED_EXT.has(ext)) {
      cb(new Error('Unsupported resume format. Allowed: PDF, DOC, DOCX.'));
      return;
    }
    cb(null, true);
  },
});

async function startServer() {
  ensureDirectories();
  let db = loadDatabase();

  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Public health & site CMS data
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/site', (_req, res) => {
    db = loadDatabase();
    const publicData: PublicSiteData = {
      company: db.company,
      services: db.services,
      projects: db.projects,
      software: db.software,
      careers: db.careers,
      emailNotificationConfigured: Boolean(process.env.NOTIFY_WEBHOOK_URL),
    };
    res.json(publicData);
  });

  app.get('/api/company-profile', (_req, res) => {
    db = loadDatabase();
    const lines = [
      `${db.company.name.toUpperCase()} — COMPANY PROFILE`,
      `${db.company.tagline}`,
      `${db.company.brandStatement}`,
      `====================================================================`,
      `Business Type : ${db.company.businessType}`,
      `Location      : ${db.company.location}`,
      `Email         : ${db.company.email}`,
      `Phone         : ${db.company.phone}`,
      `WhatsApp      : ${db.company.whatsapp}`,
      ``,
      `OVERVIEW:`,
      db.company.introDescription,
      ``,
      `CORE SERVICES:`,
      ...db.services.map((s, idx) => `  ${idx + 1}. ${s.title} — ${s.shortDescription}`),
      ``,
      `SOFTWARE CAPABILITIES:`,
      ...db.software.map((sw) => `  - ${sw.name} (${sw.role}): ${sw.description}`),
      ``,
      `TARGET MARKETS:`,
      `  India, United Kingdom, United States, UAE, Saudi Arabia, Qatar, Australia & International`,
    ].join('\n');

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="MH_BIM_Technology_Company_Profile.txt"'
    );
    res.send(lines);
  });

  // Dynamic SEO endpoints
  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const routes = ['/', '/about', '/services', '/projects', '/technology', '/careers', '/contact', '/quote'];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map((r) => `  <url><loc>${baseUrl}${r}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Public Quote Request Submission (with private file upload)
  app.post('/api/quotes', (req, res) => {
    quoteUpload.array('files', 5)(req, res, async (uploadErr) => {
      if (uploadErr) {
        res.status(400).json({ error: uploadErr.message || 'Invalid file upload.' });
        return;
      }
      const body = req.body as Record<string, string>;
      const clientName = (body.clientName || '').trim();
      const companyName = (body.companyName || '').trim();
      const businessEmail = (body.businessEmail || '').trim();
      const phoneNumber = (body.phoneNumber || '').trim();
      const country = (body.country || '').trim();
      const projectType = (body.projectType || '').trim();
      const description = (body.description || '').trim();
      const requiredLod = (body.requiredLod || '').trim();

      let requiredServices: string[] = [];
      try {
        const parsed = JSON.parse(body.requiredServices || '[]');
        if (Array.isArray(parsed)) {
          requiredServices = parsed.map((v) => String(v).trim()).filter(Boolean);
        }
      } catch {
        requiredServices = (body.requiredServices || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }

      if (
        !clientName ||
        !businessEmail ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail) ||
        !country ||
        !projectType ||
        requiredServices.length === 0 ||
        !description
      ) {
        res.status(400).json({ error: 'Please complete all required quote fields accurately.' });
        return;
      }

      const uploadedFiles = ((req.files as Express.Multer.File[] | undefined) || []).map(
        savePrivateFile
      );
      const referenceNumber = `MH-Q-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

      const record: QuoteEnquiry = {
        id: crypto.randomUUID(),
        referenceNumber,
        createdAt: new Date().toISOString(),
        status: 'New',
        clientName,
        companyName,
        businessEmail,
        phoneNumber,
        country,
        projectType,
        requiredServices,
        description,
        buildingSize: (body.buildingSize || '').trim(),
        requiredLod: requiredLod || 'To Be Confirmed',
        softwareRequirements: (body.softwareRequirements || '').trim(),
        expectedTimeline: (body.expectedTimeline || '').trim(),
        budgetRange: (body.budgetRange || '').trim(),
        additionalComments: (body.additionalComments || '').trim(),
        files: uploadedFiles,
      };

      db = loadDatabase();
      db.quotes.unshift(record);
      saveDatabase(db);

      const emailForwarded = await notifyWebhook('quote_enquiry', {
        referenceNumber,
        clientName,
        businessEmail,
        projectType,
        requiredServices,
      });

      res.status(201).json({
        ok: true,
        referenceNumber,
        emailForwarded,
        fileCount: uploadedFiles.length,
      });
    });
  });

  // Public Contact Form Submission
  app.post('/api/contact', async (req, res) => {
    const body = req.body as Record<string, string>;
    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const message = (body.message || '').trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      res.status(400).json({ error: 'Name, valid email, and message are required.' });
      return;
    }

    const referenceNumber = `MH-C-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const entry: ContactSubmission = {
      id: crypto.randomUUID(),
      referenceNumber,
      createdAt: new Date().toISOString(),
      name,
      email,
      phone: (body.phone || '').trim(),
      company: (body.company || '').trim(),
      subject: (body.subject || 'General Engineering Enquiry').trim(),
      message,
    };

    db = loadDatabase();
    db.contacts.unshift(entry);
    saveDatabase(db);

    const emailForwarded = await notifyWebhook('contact_submission', entry);

    res.status(201).json({
      ok: true,
      referenceNumber,
      emailForwarded,
    });
  });

  // Public Career Application Submission (with private resume upload)
  app.post('/api/careers', (req, res) => {
    resumeUpload.single('resume')(req, res, async (uploadErr) => {
      if (uploadErr) {
        res.status(400).json({ error: uploadErr.message || 'Invalid resume upload.' });
        return;
      }

      const body = req.body as Record<string, string>;
      const fullName = (body.fullName || '').trim();
      const email = (body.email || '').trim();
      const phone = (body.phone || '').trim();
      const position = (body.position || '').trim();
      const experience = (body.experience || '').trim();
      const softwareSkills = (body.softwareSkills || '').trim();

      if (
        !fullName ||
        !email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !phone ||
        !position ||
        !softwareSkills
      ) {
        res.status(400).json({ error: 'Please complete all required application fields.' });
        return;
      }

      const resumeFile = req.file ? savePrivateFile(req.file) : null;
      const referenceNumber = `MH-HR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

      const appEntry: CareerApplication = {
        id: crypto.randomUUID(),
        referenceNumber,
        createdAt: new Date().toISOString(),
        status: 'Received',
        fullName,
        email,
        phone,
        position,
        experience,
        softwareSkills,
        portfolioLink: (body.portfolioLink || '').trim(),
        message: (body.message || '').trim(),
        resumeFile,
      };

      db = loadDatabase();
      db.applications.unshift(appEntry);
      saveDatabase(db);

      const emailForwarded = await notifyWebhook('career_application', {
        referenceNumber,
        fullName,
        email,
        position,
      });

      res.status(201).json({
        ok: true,
        referenceNumber,
        emailForwarded,
      });
    });
  });

  // Admin Auth Status & First-Run Setup
  app.get('/api/admin/auth-status', (req, res) => {
    db = loadDatabase();
    const envPass = process.env.ADMIN_PASSWORD?.trim();
    const authHeader = req.headers.authorization;
    const authenticated =
      Boolean(authHeader?.startsWith('Bearer ')) &&
      verifyAdminToken(authHeader!.slice('Bearer '.length).trim());

    res.json({
      configuredViaEnv: Boolean(envPass),
      hasClaimedPassword: Boolean(db.adminCredential),
      authenticated,
    });
  });

  app.post('/api/admin/setup', (req, res) => {
    const envPass = process.env.ADMIN_PASSWORD?.trim();
    if (envPass) {
      res.status(403).json({
        error: 'Admin password is already configured via server environment variables.',
      });
      return;
    }

    db = loadDatabase();
    if (db.adminCredential) {
      res.status(403).json({ error: 'Admin password has already been claimed.' });
      return;
    }

    const password = String((req.body as { password?: string }).password || '');
    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters.' });
      return;
    }

    db.adminCredential = hashPasswordScrypt(password);
    saveDatabase(db);

    const session = signAdminToken();
    res.status(201).json(session);
  });

  app.post('/api/admin/login', (req, res) => {
    const password = String((req.body as { password?: string }).password || '');
    const envPass = process.env.ADMIN_PASSWORD?.trim();
    db = loadDatabase();

    if (envPass) {
      if (!verifyEnvPasscode(password, envPass)) {
        res.status(401).json({ error: 'Invalid admin password.' });
        return;
      }
      res.json(signAdminToken());
      return;
    }

    if (!db.adminCredential) {
      res.status(400).json({ error: 'Admin password has not been configured yet.' });
      return;
    }

    if (!verifyPasswordScrypt(password, db.adminCredential)) {
      res.status(401).json({ error: 'Invalid admin password.' });
      return;
    }

    res.json(signAdminToken());
  });

  // Protected Admin Routes
  app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
    db = loadDatabase();
    res.json({
      company: db.company,
      services: db.services,
      projects: db.projects,
      software: db.software,
      careers: db.careers,
      quotes: db.quotes,
      contacts: db.contacts,
      applications: db.applications,
      emailNotificationConfigured: Boolean(process.env.NOTIFY_WEBHOOK_URL),
    });
  });

  app.put('/api/admin/company', requireAdmin, (req, res) => {
    const nextCompany = req.body as CompanyDetails;
    if (!nextCompany || !nextCompany.name) {
      res.status(400).json({ error: 'Invalid company payload.' });
      return;
    }
    db = loadDatabase();
    db.company = nextCompany;
    saveDatabase(db);
    res.json({ ok: true, company: db.company });
  });

  app.put('/api/admin/services', requireAdmin, (req, res) => {
    const services = req.body as BimService[];
    if (!Array.isArray(services)) {
      res.status(400).json({ error: 'Services list must be an array.' });
      return;
    }
    db = loadDatabase();
    db.services = services;
    saveDatabase(db);
    res.json({ ok: true, services: db.services });
  });

  app.put('/api/admin/projects', requireAdmin, (req, res) => {
    const projects = req.body as BimProject[];
    if (!Array.isArray(projects)) {
      res.status(400).json({ error: 'Projects list must be an array.' });
      return;
    }
    db = loadDatabase();
    db.projects = projects;
    saveDatabase(db);
    res.json({ ok: true, projects: db.projects });
  });

  app.put('/api/admin/software', requireAdmin, (req, res) => {
    const software = req.body as SoftwareCapability[];
    if (!Array.isArray(software)) {
      res.status(400).json({ error: 'Software list must be an array.' });
      return;
    }
    db = loadDatabase();
    db.software = software;
    saveDatabase(db);
    res.json({ ok: true, software: db.software });
  });

  app.put('/api/admin/careers', requireAdmin, (req, res) => {
    const careers = req.body as CareerOpening[];
    if (!Array.isArray(careers)) {
      res.status(400).json({ error: 'Careers list must be an array.' });
      return;
    }
    db = loadDatabase();
    db.careers = careers;
    saveDatabase(db);
    res.json({ ok: true, careers: db.careers });
  });

  app.patch('/api/admin/quotes/:id', requireAdmin, (req, res) => {
    const { status } = req.body as { status: QuoteEnquiry['status'] };
    db = loadDatabase();
    const target = db.quotes.find((q) => q.id === req.params.id);
    if (!target) {
      res.status(404).json({ error: 'Quote enquiry not found.' });
      return;
    }
    target.status = status;
    saveDatabase(db);
    res.json({ ok: true, quote: target });
  });

  app.delete('/api/admin/quotes/:id', requireAdmin, (req, res) => {
    db = loadDatabase();
    db.quotes = db.quotes.filter((q) => q.id !== req.params.id);
    saveDatabase(db);
    res.json({ ok: true });
  });

  app.patch('/api/admin/applications/:id', requireAdmin, (req, res) => {
    const { status } = req.body as { status: CareerApplication['status'] };
    db = loadDatabase();
    const target = db.applications.find((a) => a.id === req.params.id);
    if (!target) {
      res.status(404).json({ error: 'Application not found.' });
      return;
    }
    target.status = status;
    saveDatabase(db);
    res.json({ ok: true, application: target });
  });

  // Authenticated private file download (never public)
  app.get('/api/admin/files/:storedName', requireAdmin, (req, res) => {
    const storedName = String(req.params.storedName || '');
    if (!/^[a-f0-9-]+\.[a-z0-9]+$/i.test(storedName)) {
      res.status(400).json({ error: 'Invalid file identifier.' });
      return;
    }
    const resolvedPath = path.resolve(PRIVATE_UPLOADS_DIR, storedName);
    if (!resolvedPath.startsWith(PRIVATE_UPLOADS_DIR + path.sep)) {
      res.status(403).json({ error: 'Forbidden path.' });
      return;
    }
    if (!fs.existsSync(resolvedPath)) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    const downloadName = String(req.query.name || storedName).replace(/[^\w.\- ()]/g, '_');
    res.download(resolvedPath, downloadName);
  });

  // Vite dev middleware or production static assets
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MH BIM Technology server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
