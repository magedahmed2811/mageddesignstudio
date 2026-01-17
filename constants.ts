
import { ExperienceItem, SkillCategory, ProjectItem } from './types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Sophisticated Living Space',
    category: 'Interior Visualization',
    year: '2024',
    image: 'https://i.ibb.co/gFZPH86p/1s.png',
    link: 'https://www.behance.net/magedahmed2',
    description: 'A study in light and materiality, focusing on seamless transitions between architectural elements and bespoke furniture.',
    details: [
      'Advanced lighting simulation',
      'Custom texture mapping',
      'Realistic material shaders'
    ]
  },
  {
    id: 'p2',
    title: 'Minimalist Kitchen Concept',
    category: 'Kitchen Design',
    year: '2024',
    image: 'https://i.ibb.co/CsVg9jFR/2s.png',
    link: 'https://www.behance.net/magedahmed2',
    description: 'Integration of high-functionality cabinetry with a clean, monochromatic aesthetic for modern residences.',
    details: [
      'Ergonomic layout planning',
      'Seamless hardware integration',
      'Production-ready shop drawings'
    ]
  },
  {
    id: 'p3',
    title: 'Modern Architectural Interior',
    category: '3D Visualization',
    year: '2023',
    image: 'https://i.ibb.co/fYh455Kw/s3.png',
    link: 'https://www.behance.net/magedahmed2',
    description: 'High-fidelity rendering showcasing architectural depth and the interplay of natural light.',
    details: [
      'Corona Renderer optimization',
      'Photometric lighting',
      'Post-production refinement'
    ]
  },
  {
    id: 'p4',
    title: 'Luxury Suite Visualization',
    category: 'Interior Rendering',
    year: '2023',
    image: 'https://i.ibb.co/xqQc6JRw/s4.png',
    link: 'https://www.behance.net/magedahmed2',
    description: 'Bespoke interior design for high-end hospitality sectors, emphasizing comfort and visual luxury.',
    details: [
      'Atmospheric lighting',
      'Furniture rescaling & placement',
      'Material color coordination'
    ]
  },
  {
    id: 'p5',
    title: 'Bespoke Furniture Integration',
    category: 'Furniture Design',
    year: '2024',
    image: 'https://i.ibb.co/YFwNJzs9/s6.png',
    link: 'https://www.behance.net/magedahmed2',
    description: 'Custom furniture pieces designed for specific industrial manufacturing standards and ergonomic excellence.',
    details: [
      '3ds Max modeling',
      'Industrial manufacturing specs',
      'Prototyping visualization'
    ]
  },
  {
    id: 'p6',
    title: 'Contemporary Public Space',
    category: 'Interior Design',
    year: '2024',
    image: 'https://i.ibb.co/JWQR6mHp/s9.png',
    link: 'https://www.behance.net/magedahmed2',
    description: 'A concept for a boutique hospitality lobby focusing on spatial flow and acoustic harmony.',
    details: [
      'Space planning',
      'Architectural lighting design',
      'High-end fit-out supervision'
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '1',
    company: 'Finest Integrated Solutions',
    location: 'Heliopolis',
    period: '01/2025 - Present',
    role: 'Interior Designer - 3D Department',
    category: ['Interiors', '3D Visualization'],
    images: [
      'https://i.ibb.co/gFZPH86p/1s.png',
      'https://i.ibb.co/CsVg9jFR/2s.png'
    ],
    description: [
      'Producing high-quality 3D visualizations and realistic renders.',
      'Leveraging AI tools (Nano Banana, FluxContext, Leonardo) for workflow optimization.',
      'Contributing to integrated hospitality solutions (furniture, cladding, fit-out).',
      'Supervising production from wood and steel factories.',
      'Active involvement in national landmark projects (Tolip Hotels, Cairo Citadel).'
    ],
    isHighlight: true
  },
  {
    id: '2',
    company: 'Marottie Furniture',
    location: '10th of Ramadan',
    period: '11/2022 - 11/2024',
    role: 'Furniture Designer & Rescaler',
    category: ['Furniture', 'Interiors'],
    images: [
      'https://i.ibb.co/YFwNJzs9/s6.png',
      'https://i.ibb.co/JWQR6mHp/s9.png'
    ],
    description: [
      'Rescaling foreign furniture pieces for local production.',
      'Wood CNC Router Designer (ArtCAM).',
      'Interior Designer & Visualizer.',
      'Presentation and Photoshop visualization.'
    ]
  },
  {
    id: '3',
    company: 'Q-Kitchen',
    location: 'West Bank, Palestine',
    period: '2021 - Present',
    role: 'Kitchen Designer Freelancer',
    category: ['Kitchens', '3D Visualization'],
    images: [
      'https://i.ibb.co/CsVg9jFR/2s.png'
    ],
    description: [
      'Visualizer and Shop Drawings specialist.',
      'Interior Designer.'
    ]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: '2D & 3D Modeling',
    skills: [
      { name: 'AutoCAD', level: 95 },
      { name: '3ds Max', level: 98 }
    ]
  },
  {
    title: 'Rendering & Visualization',
    skills: [
      { name: 'Corona Renderer', level: 98 },
      { name: 'V-Ray', level: 90 },
      { name: 'KeyShot', level: 85 }
    ]
  },
  {
    title: 'Post Production & Presentation',
    skills: [
      { name: 'Adobe Photoshop', level: 95 },
      { name: 'Video Production & Presentation', level: 90 },
      { name: 'Camtasia', level: 85 }
    ]
  },
  {
    title: 'AI Workflow (Architecture & Interior Design)',
    skills: [
      { name: 'AI Concept & Mood Generation', level: 0 },
      { name: 'AI Design Enhancement & Iteration', level: 0 },
      { name: 'AI Materials & Lighting Assistance', level: 0 },
      { name: 'AI Style Transfer for Architectural Visualization', level: 0 },
      { name: 'AI Render & Image Refinement', level: 0 }
    ]
  }
];
