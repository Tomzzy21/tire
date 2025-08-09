
import React from 'react';
import type { NavLink, Service, Project, Testimonial, WhyChooseUsPoint, FAQItem } from './types';
import { 
    EngineeringIcon, PanelIcon, RenewableIcon, MaintenanceIcon, ConsultancyIcon, ProcurementIcon,
    TeamIcon, CostIcon, OEMIcon, QualityIcon,
    HuaweiLogo, PowerGenLogo, DarwayCoastLogo, FrieslandCampinaLogo, CadburyLogo,
    FouaniGroupLogo, PromasidorLogo, JrbSolarLogo, PrimlaksLogo, SolarShopLogo,
    DaystarPowerLogo, GrecoLogo, PaniscoLogo, RensourceLogo, WestaSolarLogo
} from './components/icons';

export const NAV_LINKS: NavLink[] = [
  { href: './index.html', label: 'Home' },
  { href: './services.html', label: 'Services' },
  { href: './portfolio.html', label: 'Portfolio' },
  { href: './index.html#clients', label: 'Testimonials' },
  { href: './index.html#faq', label: 'FAQs' },
];

export const CLIENT_LOGOS: React.FC<React.SVGProps<SVGSVGElement>>[] = [
    HuaweiLogo, PowerGenLogo, DarwayCoastLogo, FrieslandCampinaLogo, CadburyLogo,
    FouaniGroupLogo, PromasidorLogo, JrbSolarLogo, PrimlaksLogo, SolarShopLogo,
    DaystarPowerLogo, GrecoLogo, PaniscoLogo, RensourceLogo, WestaSolarLogo
];

export const HERO_IMAGES = {
    img1: "https://images.pexels.com/photos/834892/pexels-photo-834892.jpeg?auto=compress&cs=tinysrgb&w=860&h=500&fit=crop&dpr=1",
    img2: "https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=860&h=500&fit=crop&dpr=1"
};

export const SERVICES: Service[] = [
  {
    icon: EngineeringIcon,
    imageUrl: 'https://images.pexels.com/photos/1578473/pexels-photo-1578473.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&fit=crop&dpr=1',
    title: 'Engineering, Procurement, Construction (EPC)',
    description: 'End-to-end project management from design to commissioning.',
    longDescription: 'We provide comprehensive EPC services, handling every phase of your project. From initial engineering design and procurement of high-quality components to construction and final commissioning, we ensure seamless execution and superior results for all electrical and mechanical projects.'
  },
  {
    icon: PanelIcon,
    imageUrl: 'https://images.pexels.com/photos/5958253/pexels-photo-5958253.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&fit=crop&dpr=1',
    title: 'Custom Panel Manufacturing',
    description: 'Bespoke electrical panels for any application.',
    longDescription: 'Our state-of-the-art facility manufactures a wide range of custom electrical panels built to the highest standards. Our expertise includes: Automatic Transfer Switch (ATS) Panels (MV and LV), Synchronization Panels, Motor Control Centers (MCC), Starter panels, AC/DC Combiner Panels, Hybrid Multicluster Panels, Feeder Pillars, Distribution Boards, Remote Timer Switches, and Automation/Control Panels.'
  },
  {
    icon: RenewableIcon,
    imageUrl: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&fit=crop&dpr=1',
    title: 'Renewable Energy Solutions',
    description: 'Harness the power of green energy.',
    longDescription: 'We are at the forefront of the green energy transition. Our services include the design, installation, and maintenance of Solar Power Systems, Inverter and Battery Energy Storage Systems (BESS), and the deployment of Electric Vehicle (EV) Charging Stations.'
  },
  {
    icon: MaintenanceIcon,
    imageUrl: 'https://images.pexels.com/photos/421655/pexels-photo-421655.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&fit=crop&dpr=1',
    title: 'Installations, Maintenance & Retrofitting',
    description: 'Ensuring peak performance and safety.',
    longDescription: 'Our certified technicians provide expert installation of MV and LV switchgear. We also offer comprehensive maintenance schedules and retrofitting services for existing LV and MV panels to enhance efficiency, safety, and extend equipment lifespan.'
  },
  {
    icon: ConsultancyIcon,
    imageUrl: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&fit=crop&dpr=1',
    title: 'Consultancy, Audits & Training',
    description: 'Expert guidance to optimize your systems.',
    longDescription: 'Leverage our expertise to improve your operations. We offer professional Electrical Audits to identify safety and efficiency gaps, provide expert consultancy on system design, and conduct professional Trainings for your technical teams.'
  },
  {
    icon: ProcurementIcon,
    imageUrl: 'https://images.pexels.com/photos/1488327/pexels-photo-1488327.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&fit=crop&dpr=1',
    title: 'Component Procurement & Supply',
    description: 'Sourcing high-quality engineering components.',
    longDescription: 'We procure and supply a wide variety of mechanical and electrical engineering components. Thanks to our familiarity with leading OEMs, we can source the best parts for your project needs, ensuring quality and compatibility.'
  }
];


export const WHY_CHOOSE_US_POINTS: WhyChooseUsPoint[] = [
  {
    icon: TeamIcon,
    title: 'Experienced Team',
    description: 'We have experienced Engineers and Technicians to deliver the best engineering solutions.',
  },
  {
    icon: CostIcon,
    title: 'Cost-Effective Solutions',
    description: 'We proffer solutions to...save cost, and render complete solutions.',
  },
  {
    icon: OEMIcon,
    title: 'OEM Familiarity',
    description: 'We procure and supply all kinds of components...as we are very familiar with OEMs like Schneider, ABB, Siemens, and more.',
  },
    {
    icon: QualityIcon,
    title: 'Commitment to Quality',
    description: 'We will complete your project to your satisfaction in a professional and timely manner.',
  },
];

export const WHY_CHOOSE_US_IMAGE_URL = "https://images.pexels.com/photos/3862632/pexels-photo-3862632.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&fit=crop&dpr=1";


export const VISION_IMAGE_URL = "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1";

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Power Control & Management Panels',
  'Distribution & Transfer Panels',
  'Renewable Energy & Grid Integration Panels',
  'Switchgear Installations'
];

export const PROJECTS: Project[] = [
  {
    title: '3200A Synchronizing Panel',
    category: 'Power Control & Management Panels',
    year: '2023',
    location: 'Lagos',
    imageUrl: 'https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: '800A MCC with Softstarters',
    category: 'Power Control & Management Panels',
    year: '2022',
    location: 'Port Harcourt',
    imageUrl: 'https://images.pexels.com/photos/8292797/pexels-photo-8292797.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: 'PLC + HMI Control Panel',
    category: 'Power Control & Management Panels',
    year: '2023',
    location: 'Abuja',
    imageUrl: 'https://images.pexels.com/photos/4481329/pexels-photo-4481329.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: '4000A Auto Transfer Switch',
    category: 'Distribution & Transfer Panels',
    year: '2023',
    location: 'Kano',
    imageUrl: 'https://images.pexels.com/photos/8346332/pexels-photo-8346332.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: '2000A Distribution Board',
    category: 'Distribution & Transfer Panels',
    year: '2022',
    location: 'Ibadan',
    imageUrl: 'https://images.pexels.com/photos/8292825/pexels-photo-8292825.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: 'Schneider Prisma P Panel',
    category: 'Distribution & Transfer Panels',
    year: '2023',
    location: 'Lagos',
    imageUrl: 'https://images.pexels.com/photos/7238799/pexels-photo-7238799.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: '1600A ON/OFF Grid Totalizing Panel',
    category: 'Renewable Energy & Grid Integration Panels',
    year: '2023',
    location: 'Delta',
    imageUrl: 'https://images.pexels.com/photos/7249185/pexels-photo-7249185.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: 'GTAG Solar Installation',
    category: 'Renewable Energy & Grid Integration Panels',
    year: '2022',
    location: 'Kaduna',
    imageUrl: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: 'AC Combiner Panel',
    category: 'Renewable Energy & Grid Integration Panels',
    year: '2023',
    location: 'Ogun',
    imageUrl: 'https://images.pexels.com/photos/6908502/pexels-photo-6908502.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: 'Schneider SM6 Switchgear',
    category: 'Switchgear Installations',
    year: '2022',
    location: 'Lagos',
    imageUrl: 'https://images.pexels.com/photos/6805612/pexels-photo-6805612.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: '800A Dual ATS Panel',
    category: 'Distribution & Transfer Panels',
    year: '2021',
    location: 'Anambra',
    imageUrl: 'https://images.pexels.com/photos/8346337/pexels-photo-8346337.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  },
  {
    title: 'DOL Motor Control Centre',
    category: 'Power Control & Management Panels',
    year: '2022',
    location: 'Enugu',
    imageUrl: 'https://images.pexels.com/photos/6805650/pexels-photo-6805650.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&dpr=1',
  }
];


export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Cancal Engineering's solar solution was a game-changer for our business. We've seen significant savings on our energy bills, and their team was professional from start to finish.",
    author: 'Tunde Adebayo',
    title: 'COO, Fintech Corp',
    avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&dpr=1'
  },
  {
    quote: "The custom MCC panel they manufactured for our factory is top-notch. It integrated seamlessly with our existing systems. Highly recommend their expertise.",
    author: 'Ngozi Okonjo',
    title: 'Plant Manager, Pro-Manufacturing',
    avatarUrl: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&dpr=1'
  },
  {
    quote: "Their energy audit was incredibly thorough, identifying several areas for improvement we hadn't considered. The retrofitting project was completed on time and on budget.",
    author: 'Femi Johnson',
    title: 'Facilities Director, Major Hotel Group',
    avatarUrl: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&dpr=1'
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "What services does Cancal Engineering Company offer?",
    answer: "We provide solar energy solutions, electrical installations, energy audits, and consultancy. Our team designs, installs, and maintains power systems for residential, commercial, and industrial clients."
  },
  {
    question: "Do you only work with solar energy?",
    answer: "No. While solar is a major focus, we also offer full-scale electrical engineering services including wiring, rewiring, backup systems, and surge protection."
  },
  {
    question: "Where are you located, and do you serve clients outside your region?",
    answer: "We are based in Nigeria and serve clients across various states. For large-scale or specialized projects, we’re open to working nationwide or regionally."
  },
  {
    question: "Can I get a custom solar system designed for my home or business?",
    answer: "Yes. We design solar systems tailored to your specific power needs, space, and budget—whether it’s off-grid, hybrid, or backup solutions."
  },
  {
    question: "What kind of clients have you worked with?",
    answer: "Our clients range from individuals to institutions like banks, universities, churches, and hotels. Notable clients include First Bank, Zenith Bank, and Covenant University."
  },
  {
    question: "Are your products and installations guaranteed?",
    answer: "Absolutely. We use high-quality, certified components and provide warranties on installations and equipment, depending on the product and service type."
  },
  {
    question: "Do you offer maintenance and after-sales support?",
    answer: "Yes, we offer scheduled maintenance, system checks, and support services to ensure optimal system performance over time."
  },
  {
    question: "How do I get a quote or consultation?",
    answer: "You can contact us via phone, email, or through our website to book a free consultation or request a project quote."
  },
  {
    question: "How long does it take to complete a solar installation?",
    answer: "Project duration depends on system size and complexity. Most standard home or office installations are completed within a few days."
  },
  {
    question: "What makes Cancal different from other engineering companies?",
    answer: "Our commitment to quality, innovation, and customer satisfaction. We combine technical expertise with the best equipment and a client-first approach."
  }
];


export const FOOTER_LINKS = {
    company: [
        { href: './index.html', label: 'Home' },
        { href: './portfolio.html', label: 'Portfolio' },
        { href: './services.html', label: 'Services' },
        { href: './index.html#clients', label: 'Testimonials' },
        { href: './index.html#faq', label: 'FAQs' },
        { href: './index.html#contact', label: 'Contact Us' },
    ],
    services: [
        { href: './services.html#', label: 'EPC' },
        { href: './services.html#', label: 'Panel Manufacturing' },
        { href: './services.html#', label: 'Renewable Energy' },
        { href: './services.html#', label: 'Installations' },
        { href: './services.html#', label: 'Consultancy' },
    ],
    legal: [
        { href: '#', label: 'Terms & Conditions' },
        { href: '#', 'label': 'Privacy Policy' },
        { href: '#', label: 'Cookie Policy' },
    ]
};
