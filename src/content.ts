// All site text lives here. Edit this file, then run: node build.ts

export interface Link { label: string; href: string }
export interface Project { title: string; status: string; problem: string; work: string; tags: string[]; link?: Link }
export interface Role { title: string; org: string; dates: string; points: string[] }
export interface Talk { title: string; venue: string; date: string; award?: string }

export const profile = {
  name: "Denis Mulumba",
  role: "Computational Scientist",
  headline: "I build 2D and 3D Immersed interface based numerical solvers for elliptic equations and run quantum simulations to study materials for catalysts.",
  status: "Ph.D. candidate, Boise State University · expected May 2027",
  location: "Boise, Idaho USA",
  email: "denismulumba@u.boisestate.edu",
  resume: "pages/Denis_resume_CS.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/denismulumba/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mulumba-denis/" },
    { label: "ORCID", href: "https://orcid.org/0009-0002-3061-281X" },
  ] satisfies Link[],
};

// Opening paragraph of each page except Home.
export const intros = {
  research: " I develop the Immersed interface method for 2D and 3D Elliptic equations with emphasis on the generalized Poisson Equation for continuum solvation models and I use  DFT quantum simulations to find better catalysts for CO₂ reduction to methanol. The goal is to make molecular and materials analysis faster, more systematic and more reproducible.",
  career: "I hold a Bachelor of Science with Education majoring in mathematics and  minor in physics from Makerere University, Uganda, I graduated with a masters degree in Mathematical Sciences from AIMS Rwanda, before starting my Ph.D. at Boise State University in 2022. Since then I have combined research with teaching.",
  skills: "My work sits between mathematics, computing and chemistry. These are the methods and tools I use to build solvers, run simulations on computing clusters and support students.",
  talks: "Research only matters when it is shared, debated and sharpened by other scientists. Here are talks I have given since 2024, and the awards and funding that have supported my work.",
  contact: "I enjoy exchanging ideas with people across disciplines. I am open to research collaborations, speaking invitations and computational science roles, so if something here caught your interest, please write to me.",
};

export const projects: Project[] = [
  {
    title: "2D-3D Immersed Interface Method",
    status: "2 manuscripts in preparation",
    problem: "Standard numerical methods struggle where material properties jump across a sharp boundary.",
    work: "Developing a 3D solver for elliptic PDEs with embedded interfaces, including the generalized Poisson equation and Hermite RBF-based interpolation.",
    tags: ["Numerical PDEs", "Python", "Hermite RBF interpolation"],
  },
  {
    title: "Catalysts for turning CO₂ into methanol",
    status: "Manuscript in preparation",
    problem: "Finding materials that outperform molybdenum disulfide could help turn emissions into fuel.",
    work: "Screening transition metal dichalcogenides with double vacancies using DFT on HPC clusters.",
    tags: ["DFT", "QUANTUM ESPRESSO", "HPC"],
  },
  {
    title: "Environment interaction mapping",
    status: "Published 2025",
    problem: "Analyzing how reactive a substrate surface is takes repetitive manual work.",
    work: "Contributed to surface topology maps that automate substrate reactivity analysis.",
    tags: ["Automation", "Computational chemistry"],
    link: { label: "Read the paper", href: "https://pubs.acs.org/doi/10.1021/acs.jcim.5c00474" },
  },
];

export const experience: Role[] = [
  {
    title: "Graduate Researcher, Computational Science",
    org: "Boise State University",
    dates: "Aug 2022 – present",
    points: ["Numerical methods for elliptic interface problems.", "DFT simulations of CO₂ reduction on HPC clusters."],
  },
  {
    title: "Teaching Assistant",
    org: "Boise State University",
    dates: "Fall 2022 – Spring 2026",
    points: ["Debugged students' Python code for lab data analysis (Physical Chemistry Lab).", "Teaching Assistant in Introduction to Computational Mathematics with MATLAB"],
  },
  {
    title: "Data Analyst (remote)",
    org: "VoxCroft Analytics",
    dates: "Oct 2021 – Jan 2022",
    points: ["Curated Luganda-language datasets and ran quality assurance for downstream analysis."],
  },
];

export const education: [degree: string, school: string, dates: string][] = [
  ["Ph.D. Computational Mathematics, Science & Engineering", "Boise State University", "2022 – 2027 (expected)"],
  ["M.Sc. Mathematical Sciences", "AIMS Rwanda · Mastercard Foundation Scholar", "2020 – 2021"],
  ["B.Sc. (Education) Physics & Mathematics", "Makerere University, Uganda", "2014 – 2018"],
];

export const skills: [group: string, items: string[]][] = [
  ["Methods", ["Immersed Interface Method", "Multiscale / multiphysics modeling", "Density functional theory", "Continuum solvation"]],
  ["Programming", ["Python", "MATLAB"]],
  ["Tools", ["Quantum Espresso", "HPC clusters", "Linux", "Git", "LaTeX", "VASP"]],
  ["Languages", ["English (fluent)", "Luganda (native)"]],
];

export const talks: Talk[] = [
  { title: "Transition metal dichalcogenides with double vacancies for CO₂ reduction", venue: "Interfaces for Energy and the Environment, PNNL", date: "May 2025" },
  { title: "Immersed interface method for the generalized Poisson equation", venue: "Cascade RAIN Meeting, Oregon State", date: "Apr 2025" },
  { title: "The immersed interface method for continuum solvation models", venue: "SPUDS Seminar, Boise State", date: "Sep 2024" },
  { title: "Tailoring surface topology maps for catalysis simulations", venue: "ACS Fall 2024, Denver", date: "Aug 2024", award: "Best Oral Presentation" },
];

export const awards: [name: string, detail: string][] = [
  ["Best Oral Presentation", "ACS Fall 2024"],
  ["Travel awards", "SIAM-PNW and CASCADE RAIN, 2025"],
  ["GEM Scholarship", "Boise State University"],
  ["Graduate Research Assistantship", "Research funding"],
  ["Master's Scholarship", "AIMS, Mastercard Foundation"],
  ["National Merit Scholarship", "Government of Uganda"],
];

export const press: Link[] = [
  { label: "Boise State Chemistry: student recap featuring the ACS award", href: "https://www.boisestate.edu/chemistry/2024/10/09/spring-summer-student-recap/" },
  { label: "AIMS Rwanda: my M.Sc. community", href: "https://www.aims.ac.rw/" },
  { label: "Makerere University: my B.Sc. community", href: "https://www.mak.ac.ug/" },

];
