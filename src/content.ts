export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const person = {
  name: 'Luca Netter',
  field: 'Mechanical Engineering',
  university: 'Lehigh University',
  graduation: 'May 2028',
  location: 'Bethlehem, PA',
  email: 'lun228@lehigh.edu',
  links: {
    linkedin: 'https://www.linkedin.com/in/luca-netter-227b11258/',
    github: 'https://github.com/lucanetter',
    resume: asset('resume.pdf'),
  },
  interests: ['Aerospace', 'MEP and building systems', 'Software for physical systems'],
};

export type ProjectId = 'cad-grader' | 'weightless' | 'hdr' | 'baja-sae' | 'swvcs' | 'cad-archive';
export type ProjectIcon = 'cube' | 'chip' | 'building' | 'wrench' | 'layers' | 'archive';
type ProjectLink = { label: string; href: string; download?: boolean };
type ProjectImage = { src: string; alt: string; caption: string };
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
  links?: ProjectLink[];
}

export const projects: readonly Project[] = [
  {
    id: 'cad-grader',
    title: 'Grade Before You Submit',
    treeName: 'Grade Before You Submit',
    category: 'CAD Research',
    icon: 'cube',
    summary: 'A SolidWorks self-assessment tool that helps students find modeling mistakes before they submit a part for grading.',
    role: 'CAD research and C++ development',
    tools: ['SolidWorks API', 'C++', 'Geometry comparison'],
    status: 'In development',
    objective: 'Validate checks against reference parts and make geometry differences easy to locate.',
    study: {
      problem: 'Students can build a part that looks right on screen and still miss a dimension, model a feature out of order, or leave a sketch under-constrained. Feedback often arrives after the assignment has been graded.',
      constraints: 'A useful check has to explain both the finished shape and how the student built it. The SolidWorks API exposes mass properties, ordered features, and sketch constraint status. Comparing the exported geometry against a reference can reveal extra or missing material that a global mass check would miss.',
      contribution: 'I worked on the C++ SolidWorks checker and a separate geometry comparison prototype. The checker reads an open part and reports mass properties and features in order. It surfaces the raw sketch constraint status while its interpretation is being verified. The comparison prototype uses solid booleans on two STL meshes to isolate common, extra, and missing volume.',
      evidence: 'The available prototypes show the two workflows separately: a command-line readout of SolidWorks part data and a viewer for the results of the STL volume comparison. The bracket in this portfolio illustrates how a deviation map can localize differences using a deterministic sample field.',
      next: 'Verify sketch status values against known parts, test comparisons across representative assignments, and evaluate how students interpret the feedback. Classroom use and a paper are planned milestones.',
    },
  },
  {
    id: 'weightless',
    title: 'WeightLess Sensor Hardware',
    treeName: 'WeightLess Sensor',
    category: 'Embedded Hardware',
    icon: 'chip',
    summary: 'A radar sensing prototype combining a printed enclosure, a compact PCB assembly, and firmware that filters states before sending updates.',
    role: 'Enclosure design, hardware integration, and firmware',
    tools: ['FDM printing', 'ESP32-C3-MINI', 'HLK-LD2412', 'C++'],
    status: 'Prototype testing',
    objective: 'Test state changes on the assembled prototype and limit updates to meaningful changes.',
    study: {
      problem: 'The prototype needed to turn a radar stream into usable state updates and package the sensing electronics in a physical enclosure.',
      constraints: 'The enclosure needed to accommodate the PCB and components. Firmware needed to handle a continuous UART data stream while keeping network traffic selective.',
      contribution: 'I designed the FDM-printed enclosure, integrated the PCB and components, and wrote C++ firmware for the ESP32-C3-MINI and HLK-LD2412 radar. The firmware parses UART frames, filters the reported state, and sends selective network updates.',
      evidence: 'The assembled hardware was used for prototype testing. The signal-flow diagram shows the path from the radar module to filtered updates. Quantitative test results are pending documentation.',
      next: 'Document how the prototype behaves across repeated state changes and use the results to refine filtering and update thresholds.',
    },
  },
  {
    id: 'hdr',
    title: 'HDR Building Systems',
    treeName: 'HDR Building Systems',
    category: 'Mechanical Internship',
    icon: 'building',
    summary: 'Mechanical engineering internship work connecting HVAC design inputs, distribution layouts, equipment selection, and field conditions.',
    role: 'Mechanical engineering intern',
    tools: ['HVAC load modeling', 'Ductwork and piping', 'Engineering drawings'],
    status: 'Internship experience',
    objective: 'Connect load calculations and field measurements to coordinated mechanical design work.',
    study: {
      problem: 'Building mechanical systems have to serve calculated space loads while fitting the building and coordinating with the drawings.',
      constraints: 'Duct and pipe routes, equipment selections, and drawing details depend on available space and actual site conditions.',
      contribution: 'During my HDR internship, I supported HVAC load modeling, ductwork and piping design, equipment selection, preparation of drawings, and field measurements.',
      evidence: 'My internship work included design calculations, drawings, and on-site measurements. The workflow diagram summarizes these activities.',
      next: 'Develop a deeper understanding of how field observations inform load assumptions, equipment selection, and coordinated mechanical drawings.',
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
      evidence: 'The archive includes original STL exports, a dashboard screenshot, and the ENGR 10 project report. The résumé documents the Java graphics engine.',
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
