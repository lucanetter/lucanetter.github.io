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

export type ProjectId = 'cad-grader' | 'weightless' | 'hdr' | 'baja-sae' | 'swvcs' | 'cad-archive';
export type ProjectIcon = 'cube' | 'chip' | 'building' | 'wrench' | 'layers' | 'archive';
type ProjectLink = { label: string; href: string; download?: boolean };
type ProjectImage = { src: string; alt: string; caption: string };
type Publication = { title: string; authors: string; venue: string; pdf: string };
type CaseStudy = { problem: string; constraints: string; contribution: string; evidence: string; next: string };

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
  publication?: Publication;
  links?: ProjectLink[];
}

const hdr = {
  employer: 'HDR',
  role: 'Mechanical Engineering Intern',
  dates: 'May–Aug 2026',
  summary: 'Supported HVAC design for 12+ commercial and industrial projects, from load modeling to equipment selection and drawing production.',
  project: 'hdr',
} as const;

const weightless = {
  employer: 'WeightLess',
  role: 'Co-Founder, Mechanical & Embedded Systems Lead',
  dates: 'Jun 2026–present',
  summary: 'Led enclosure, PCB, and firmware development for a radar sensor that reports live gym equipment availability.',
  project: 'weightless',
} as const;

export const experience: readonly { employer: string; role: string; dates: string; summary: string; project?: ProjectId }[] = [
  weightless,
  hdr,
  {
    employer: 'Limerock Resources',
    role: 'Intern',
    dates: 'May–Jun 2025',
    summary: 'Analyzed well performance and production decline in Excel and built a valuation model for an upstream natural gas producer.',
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
    status: 'ASEE conference paper · Tool in development',
    objective: 'Retrospective grades were within 0.5 points of GraderWorks for 67 of 68 students.',
    publication: {
      title: 'Grade Before You Submit: A Self-Assessment Tool for CAD Modeling Assignments',
      authors: 'Luca Netter and Jordan Inacio',
      venue: 'ASEE Mid-Atlantic Section Fall Conference · 2026',
      pdf: asset('files/luca-netter-asee-research-paper.pdf'),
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
    title: 'WeightLess Sensor Hardware',
    treeName: 'WeightLess Sensor',
    category: 'Embedded Hardware',
    icon: 'chip',
    summary: weightless.summary,
    role: weightless.role,
    tools: ['FDM printing', 'ESP32-C3-MINI', 'HLK-LD2412', 'C++'],
    status: weightless.dates,
    objective: 'Classify gym equipment as in use, resting, or unoccupied and report meaningful changes in availability.',
    study: {
      problem: 'Gym members need to know which equipment is available, and operators need a way to measure utilization. We set out to classify each machine as in use, resting, or unoccupied.',
      constraints: 'The sensor had to fit on standard gym equipment. Radar readings fluctuate, so the firmware needed to filter brief transitions before sending an update.',
      contribution: 'I co-founded the three-person team and led mechanical, electrical, and firmware development. I designed a 120 × 100 × 30 mm FDM-printed enclosure and a custom PCB with an ESP32-C3-MINI and HLK-LD2412 radar. My C++ firmware parses radar data over UART, filters state changes for 3–5 seconds, and sends selected updates over Wi-Fi and HTTP.',
      evidence: 'The assembled prototype fit standard gym equipment and passed initial durability testing. Filtering state changes let the sensor send fewer database updates.',
      next: 'Measure classification accuracy and update latency across different equipment types and levels of gym activity.',
    },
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
    study: {
      problem: 'Commercial and industrial facilities needed HVAC designs sized for their expected heating and cooling loads. The designs also had to fit the available space.',
      constraints: 'The buildings ranged from 2,000 to 18,000 square feet. Load calculations depended on the envelope, glazing, occupancy, internal loads, ventilation, and local weather.',
      contribution: 'I built IESVE models from architectural drawings and Revit imports for buildings with 5–20 zones. I calculated heating and cooling loads and airflow, sized and routed ductwork and piping, and helped select chillers, heat exchangers, and rooftop units.',
      evidence: 'I produced 25–30 AutoCAD and Revit details, schedules, diagrams, and control sequences for client submittals. I also performed quality checks and took field measurements at three sites.',
      next: 'Use field conditions and operating data to check load assumptions and refine equipment selections.',
    },
  },
  {
    id: 'baja-sae',
    title: 'Lehigh Baja SAE',
    treeName: 'Lehigh Baja SAE',
    category: 'Vehicle Engineering',
    icon: 'wrench',
    summary: 'Chassis team work on Lehigh’s student-designed off-road vehicle for the SAE collegiate competition.',
    role: 'Chassis team member',
    tools: ['SolidWorks', 'Machining tools'],
    status: 'Chassis team · joined Sep 2024',
    objective: 'Support chassis prototyping and analysis within manufacturing tolerances.',
    study: {
      problem: 'The team designs and manufactures an off-road vehicle for the annual Baja SAE collegiate competition.',
      constraints: 'Chassis parts have to satisfy fit and manufacturing tolerances while handling expected loads.',
      contribution: 'As a chassis team member, I worked with teammates and used SolidWorks and machining tools to prototype and analyze chassis components for stress and strain.',
      evidence: 'The résumé documents my role on the chassis team and its design, prototyping, and machining work.',
      next: 'Compare a documented design iteration against fit-up and measurement data from fabrication.',
    },
  },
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
    id: 'cad-archive',
    title: 'CAD & Coding Archive',
    treeName: 'CAD & Coding Archive',
    category: 'Coursework & Tools',
    icon: 'archive',
    summary: 'Selected SolidWorks exports, a Python vehicle-data dashboard, and a Java graphics engine.',
    role: 'CAD modeling and software development',
    tools: ['SolidWorks', 'Python', 'Matplotlib', 'Java'],
    status: 'Selected work',
    objective: 'Make the original files and coursework available for inspection.',
    image: { src: asset('images/vehicle_dynamics_1.png'), alt: 'Vehicle data visualization dashboard from the ENGR 10 project', caption: 'ENGR 10 vehicle data dashboard' },
    study: {
      problem: 'These projects explore three engineering workflows: modeling physical parts, making vehicle data readable, and implementing 3D transformations.',
      constraints: 'The dashboard expects structured data and filters valid vehicle and profile combinations. The graphics engine uses Java’s built-in libraries.',
      contribution: 'I modeled SolidWorks practice and reverse-engineering components, developed a Python vehicle dashboard with five plot types, and built a Java graphics engine using vector and matrix transformations.',
      evidence: 'The archive includes original STL exports, a dashboard screenshot, and the ENGR 10 project report.',
      next: 'Add annotated CAD drawings and graphics examples showing the underlying modeling and rendering decisions.',
    },
    links: [
      { label: 'Vehicle dashboard report (PDF)', href: asset('files/ENGR%2010%20Final%20Project.pdf') },
      { label: 'Vehicle dashboard source', href: 'https://github.com/lucanetter/engr10final' },
    ],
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

export const bracket = {
  label: 'Mounting bracket',
  sketch: asset('images/mounting-bracket.webp'),
  regions: [
    { name: 'Bore rim', score: '0.88', anchor: [0.52, 1.98, -0.65], description: 'The sampled bore rim has a local offset. A difference here could affect fit with a mating pin.' },
    { name: 'Mounting hole', score: '0.62', anchor: [1.62, 0.28, 1.02], description: 'The sample highlights a shifted hole edge. Inspecting the rim helps identify where fastener alignment could change.' },
    { name: 'Gusset transition', score: '0.35', anchor: [-1.35, 1.12, -0.08], description: 'The sample shows a smaller difference along the reinforcement where the gusset meets the upright.' },
  ],
} as const;
