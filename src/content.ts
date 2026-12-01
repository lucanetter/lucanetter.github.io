export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const person = {
  name: 'Luca Netter',
  field: 'Mechanical Engineering',
  university: 'Lehigh University',
  graduation: 'May 2028',
  location: 'Bethlehem, PA',
  email: 'lun228@lehigh.edu',
  links: {
    linkedin: 'https://www.linkedin.com/in/luca-netter/',
    github: 'https://github.com/lucanetter',
    resume: asset('resume.pdf'),
  },
  interests: ['Aerospace', 'MEP and building systems', 'Software for physical systems'],
};

export type ProjectId = 'cad-grader' | 'weightless' | 'hdr' | 'limerock' | 'swvcs' | 'vehicle-data-analyzer' | 'space-simulations';
export type ProjectIcon = 'cube' | 'building' | 'chart' | 'layers' | 'archive';
type ProjectLink = { label: string; href: string; download?: boolean };
type ProjectImage = { src: string; alt: string; caption: string };
export type Publication = { title: string; authors: string; venue: string; pdf: string; pages: readonly string[] };
type CaseStudy = { problem: string; constraints: string; contribution: string; evidence: string; next?: string };

export interface Project {
  id: ProjectId;
  title: string;
  treeName: string;
  category: string;
  icon: ProjectIcon;
  summary: string;
  role: string;
  tools: string[];
  status: string;
  objective: string;
  study: CaseStudy;
  image?: ProjectImage;
  workflow?: { label: string; detail: string }[];
  publication?: Publication;
  links?: ProjectLink[];
}

const hdr = {
  employer: 'HDR',
  role: 'Mechanical Engineering Intern',
  dates: 'May–Aug 2026',
  summary: 'Supported HVAC design for 12+ commercial and industrial projects at HDR’s Charleston, South Carolina, office, from load modeling to equipment selection and drawing production.',
  project: 'hdr',
} as const;

const weightless = {
  employer: 'Weightless',
  role: 'Co-founder & sole developer',
  dates: 'Jun 2026–present',
  summary: 'Built the software for a gym-equipment procurement platform that helps independent gym owners price equipment lists and evaluate dealer quotes against current listings.',
  project: 'weightless',
} as const;

const limerock = {
  employer: 'Limerock Resources',
  role: 'Intern',
  dates: 'May–Jun 2025',
  summary: 'Analyzed well performance and production decline in Excel and built a valuation model for an upstream natural gas producer.',
  project: 'limerock',
} as const;

export const experience = [
  weightless,
  hdr,
  limerock,
];

export const clubs = [
  {
    name: 'Lehigh Baja SAE',
    role: 'Chassis team member',
    dates: 'Sep 2024–present',
    summary: 'Work with teammates on Lehigh’s off-road competition vehicle. Use SolidWorks and machining tools to prototype chassis components and analyze stresses and strains within manufacturing tolerances.',
  },
  {
    name: 'Lehigh Scholars of Finance',
    role: 'Member',
    dates: 'Sep 2025–present',
    summary: 'Participate in leadership and ethics training and work with mentors and peers to explore principled decision-making in finance.',
  },
];

export const projects: readonly Project[] = [
  {
    id: 'cad-grader',
    title: 'Published Research',
    treeName: 'Published Research',
    category: 'CAD Research',
    icon: 'cube',
    summary: 'A C++ tool that predicts a student’s GraderWorks score and shows where a SolidWorks part needs revision before submission.',
    role: 'Lead author and primary developer',
    tools: ['C++', 'SolidWorks API', 'STL comparison'],
    status: 'Tool in development',
    objective: 'Retrospective grades were within 0.5 points of GraderWorks for 67 of 68 students.',
    publication: {
      title: 'Grade Before You Submit: A Self-Assessment Tool for CAD Modeling Assignments',
      authors: 'Luca Netter and Jordan Inacio',
      venue: 'ASEE Mid-Atlantic Section Fall Conference · 2026',
      pdf: asset('files/luca-netter-asee-research-paper.pdf'),
      pages: Array.from({ length: 21 }, (_, page) => asset(`images/research/paper-${String(page + 1).padStart(2, '0')}.webp`)),
    },
    study: {
      problem: 'Students in Lehigh’s introductory CAD course get detailed rubric feedback after the deadline. A part can look correct while missing a dimension, using the wrong feature order, or leaving a sketch under-defined.',
      constraints: 'The tool had to run alongside SolidWorks and reproduce the scores from the course’s existing grader. The checks needed to give students enough information to revise their parts while keeping the reference model on the server.',
      contribution: 'I designed and built the C++ tool and coauthored the paper with Jordan Inacio. The tool combines SolidWorks API checks of file properties, feature order, and sketch definition with a shape-similarity score. A separate 3D volume comparison shows where a part has extra or missing material.',
      evidence: 'We evaluated 263 submissions across four assignments from 68 students in Spring 2026. The tool’s total grade agreed with GraderWorks within 0.5 points for 67 students. This retrospective comparison measured score agreement. The planned classroom study will measure the effect on student outcomes.',
      next: 'The paper outlines a Spring 2027 beta and a Fall 2027 classroom study to evaluate whether pre-submission feedback improves grades and CSWA results.',
    },
  },
  {
    id: 'weightless',
    title: 'Weightless',
    treeName: 'Weightless',
    category: 'Procurement Software',
    icon: 'layers',
    summary: weightless.summary,
    role: weightless.role,
    tools: ['Listing normalization', 'Product matching', 'Price benchmarks'],
    status: 'Early pilot',
    objective: 'Help gym owners build equipment lists, compare available options, and evaluate dealer quotes before committing to a purchase.',
    image: {
      src: asset('images/weightless-sample-list.webp'),
      alt: 'Weightless sample equipment list showing a budget summary and a power rack price plotted against a benchmark range.',
      caption: 'Weightless sample list with illustrative prices',
    },
    study: {
      problem: 'Independent gym owners can get very different quotes for the same equipment purchase. Current prices are spread across dealers, manufacturers, and retailers, making it hard to tell whether a quote is reasonable.',
      constraints: 'Equipment prices are comparable within the same type, tier, and condition. The benchmark counts each product once, then shows the middle 50% of current prices and the median when at least five distinct products qualify.',
      contribution: 'I’ve done all of the technical work on Weightless to date. I built the equipment-list and comparison tools, the daily listing data pipeline, and the benchmark calculations. I also built the workflow for analyst-reviewed quote reports, including the evidence and methodology recorded with each report version.',
      evidence: 'Weightless is in an early pilot with independent gyms. More than 20 owner interviews and feedback on mockups shaped the product. The sample list shows how the interface presents prices and ranges using illustrative data.',
      next: 'Add verified purchase prices as transactions come in so owners can compare quotes with what similar gyms paid.',
    },
    links: [
      { label: 'Visit Weightless', href: 'https://joinweightless.com/' },
      { label: 'Read the pricing methodology', href: 'https://joinweightless.com/methodology' },
    ],
  },
  {
    id: 'hdr',
    title: 'HDR Building Systems',
    treeName: 'HDR Building Systems',
    category: 'Mechanical Internship',
    icon: 'building',
    summary: hdr.summary,
    role: hdr.role,
    tools: ['IESVE', 'AutoCAD', 'Revit'],
    status: hdr.dates,
    objective: 'Translate load calculations into equipment sizing, distribution layouts, and drawings for submittal.',
    workflow: [
      { label: 'Survey', detail: 'Field measurements' },
      { label: 'Calculate', detail: 'HVAC loads and equipment' },
      { label: 'Coordinate', detail: 'Duct, pipe, and drawing layouts' },
    ],
    study: {
      problem: 'Commercial and industrial facilities needed HVAC designs sized for their expected heating and cooling loads. The designs also had to fit the available space.',
      constraints: 'The buildings ranged from 2,000 to 18,000 square feet. Load calculations depended on the envelope, glazing, occupancy, internal loads, ventilation, and local weather.',
      contribution: 'I built IESVE models from architectural drawings and Revit imports for buildings with 5–20 zones. I calculated heating and cooling loads and airflow, sized and routed ductwork and piping, and helped select chillers, heat exchangers, and rooftop units.',
      evidence: 'I produced 25–30 AutoCAD and Revit details, schedules, diagrams, and control sequences for client submittals. I also performed quality checks and took field measurements at three sites.',
      next: 'Use field conditions and operating data to check load assumptions and refine equipment selections.',
    },
  },
  {
    id: 'limerock',
    title: limerock.employer,
    treeName: limerock.employer,
    category: 'Engineering & Investment Internship',
    icon: 'chart',
    summary: limerock.summary,
    role: limerock.role,
    tools: ['Excel', 'Decline curve analysis', 'Financial modeling'],
    status: limerock.dates,
    objective: 'Connect well performance and production forecasts to an upstream asset valuation.',
    workflow: [
      { label: 'Review', detail: 'Well performance and maintenance' },
      { label: 'Forecast', detail: 'Production decline curves' },
      { label: 'Value', detail: 'Commodity prices, production, and reserves' },
    ],
    study: {
      problem: 'The engineering and investment teams needed to evaluate upstream oil and gas assets using well performance and production data.',
      constraints: 'Valuing a natural gas producer required bringing together production forecasts, commodity price assumptions, and reserve data.',
      contribution: 'I analyzed well performance, production decline curves, and maintenance metrics in Excel. I also built a financial valuation model for an upstream natural gas producer.',
      evidence: 'The engineering and investment teams used my findings in internal asset review discussions.',
    },
  },
];

export const codingProjects: readonly Project[] = [
  {
    id: 'swvcs',
    title: 'SolidWorks Version Control',
    treeName: 'SolidWorks Version Control',
    category: 'CAD Software',
    icon: 'layers',
    summary: 'A standalone snapshot and restore tool for tracking iterations of SolidWorks files.',
    role: 'Desktop application and storage development',
    tools: ['C++', 'Qt', 'SQLite', 'SolidWorks API'],
    status: 'Working prototype',
    objective: 'Restore past iterations and compare the metadata behind each revision.',
    image: { src: asset('images/swvcs_gui1.png'), alt: 'Version control application showing a SolidWorks file and its snapshot history', caption: 'Version control application screenshot' },
    study: {
      problem: 'Binary SolidWorks files are difficult to compare with line-based version control, so earlier iterations can be hard to recover and identify.',
      constraints: 'The initial workflow works with single files and preserves full copies for restoration. Identical files should share storage.',
      contribution: 'I built a C++ backend with SQLite and SHA-256 deduplication, a Qt interface, and a command-line workflow. The SolidWorks API extracts properties such as mass, volume, surface area, and feature counts.',
      evidence: 'The application screenshot shows the desktop workflow for viewing saved revisions. The original project documents snapshots, history, and restoration.',
      next: 'Explore versioning the references that belong to an assembly so an entire revision can be restored together.',
    },
    links: [{ label: 'Source on GitHub', href: 'https://github.com/lucanetter/swvcs' }],
  },
  {
    id: 'vehicle-data-analyzer',
    title: 'Vehicle Dynamics Dashboard',
    treeName: 'Vehicle Dynamics Dashboard',
    category: 'Engineering Data Visualization',
    icon: 'archive',
    summary: 'A Python desktop application for filtering vehicle test data and plotting speed, acceleration, fuel consumption, and braking.',
    role: 'Desktop dashboard development',
    tools: ['Python', 'PyQt6', 'Matplotlib', 'pandas'],
    status: 'ENGR 10 final project',
    objective: 'Make it easy to inspect vehicle behavior across different driving profiles.',
    image: { src: asset('images/vehicle_dynamics_1.png'), alt: 'Vehicle data visualization dashboard from the ENGR 10 project', caption: 'ENGR 10 vehicle data dashboard' },
    study: {
      problem: 'A CSV of vehicle test data makes it hard to see where a driving profile changes speed, fuel consumption, or braking behavior.',
      constraints: 'Vehicle types and driving profiles vary by file. The dashboard limits filter choices to combinations that exist in the loaded data.',
      contribution: 'I built the PyQt6 dashboard around CSV import, linked vehicle and driving-profile selectors, and five Matplotlib plots. A separate control runs the provided data generator and loads the resulting test file.',
      evidence: 'The project report and screenshots show the controls and example plots. The source documents how to run the dashboard.',
    },
    links: [
      { label: 'Vehicle dashboard report (PDF)', href: asset('files/ENGR%2010%20Final%20Project.pdf') },
      { label: 'Source on GitHub', href: 'https://github.com/lucanetter/engr10final' },
    ],
  },
  {
    id: 'space-simulations',
    title: 'Space Simulations',
    treeName: 'Space Simulations',
    category: 'Physics & 3D Graphics',
    icon: 'cube',
    summary: 'Two Processing sketches explore post-impact lunar debris and the geometry of a speculative Dyson shell.',
    role: 'Simulation and visualization development',
    tools: ['Processing', 'Java', 'Vector math', 'PeasyCam'],
    status: 'Exploratory prototypes',
    objective: 'Use interactive 3D sketches to explore how model assumptions affect what appears on screen.',
    workflow: [
      { label: 'Lunar debris', detail: 'Track particles under mutual gravity and merge overlapping bodies' },
      { label: 'Dyson shell', detail: 'Resize the star and inspect a rotating dodecahedral structure' },
    ],
    study: {
      problem: 'A lunar giant-impact scenario and a conceptual shell around a star both benefit from a 3D view of how their parts move and fit together.',
      constraints: 'The lunar sketch starts after the impact with idealized debris particles and merges overlapping particles. The Dyson shell sketch uses a dodecahedral frame with simplified geometry and rotation assumptions.',
      contribution: 'I implemented vector operations, pairwise gravitational acceleration, position updates, and momentum-based merges for the lunar sketch. For the Dyson shell, I built the structure geometry, star-radius controls, and an orbit camera.',
      evidence: 'The lunar sketch visualizes debris motion and merging over time. The shell sketch updates the displayed geometry and estimated mass as the star radius changes.',
    },
  },
];

export const cadGroups = ['Mechanical parts', 'Mortise lock', 'CAD exercises'] as const;

export const cadFiles = [
  ['Pivot Arm', 'PivotArm', 'pivot-arm', 'Mechanical parts'],
  ['Mortise Lock Part 1', 'Part_1', 'part-1', 'Mortise lock'],
  ['Mortise Lock Part 3', 'Part_3', 'part-3', 'Mortise lock'],
  ['Mortise Lock Part 4', 'Part_4', 'part-4', 'Mortise lock'],
  ['Mortise Lock Part 8', 'Part_8', 'part-8', 'Mortise lock'],
  ['Homework 2', 'Homework2', 'homework-2', 'CAD exercises'],
  ['Model 17', 'Model17', 'model-17', 'CAD exercises'],
  ['MPD 160', 'MPD160', 'mpd-160', 'CAD exercises'],
  ['MPD 187', 'MPD187', 'mpd-187', 'CAD exercises'],
  ['PP4-6', 'PP4_6', 'pp4-6', 'CAD exercises'],
  ['PP6-1', 'PP6_1', 'pp6-1', 'CAD exercises'],
  ['PP6-4', 'PP6_4', 'pp6-4', 'CAD exercises'],
].map(([label, file, id, group]) => ({
  label, id, group,
  href: asset(`models/Luca_Netter_${file}.stl`),
  preview: asset(`images/cad/${id}.webp`),
}));

export type CadFile = (typeof cadFiles)[number];
