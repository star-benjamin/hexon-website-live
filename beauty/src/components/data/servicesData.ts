import {
  AppWindow, BatteryCharging, Building2, Cctv, CircleCheck, Droplets, Fingerprint,
  HardHat, PanelTop, ShoppingCart, Sun, Waypoints, Zap, type LucideIcon,
} from 'lucide-react';
import type { Category } from './company';

export interface ServiceGroup {
  category: Exclude<Category, 'All'>;
  title: string;
  summary: string;
  cover: string;
  image: string;
  imageAlt: string;
  services: { title: string; desc: string; icon: LucideIcon }[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    category: 'Solar',
    title: 'Solar and backup power',
    summary: 'Solar grids, water heating, inverters and batteries for homes, hospitals and institutions.',
    cover: '/images/site/array.jpg',
    image: '/images/site/array.jpg',
    imageAlt: 'Ground-mounted solar array on blue steel frames',
    services: [
      { icon: Sun, title: 'Industrial solar installation', desc: 'Hospital-grade solar grids, institutional backup and solar water heating.' },
      { icon: BatteryCharging, title: 'UPS and backup systems', desc: 'UPS installation for zero-downtime operations.' },
    ],
  },
  {
    category: 'Security',
    title: 'Security and access',
    summary: 'CCTV, fingerprint and facial recognition, and the network behind them.',
    cover: '/images/security/biometric.jpeg',
    image: '/images/security/door control access.jpeg',
    imageAlt: 'Biometric access control reader in use',
    services: [
      { icon: Cctv, title: 'IP CCTV surveillance', desc: 'Networked HD cameras with remote monitoring and integrated storage.' },
      { icon: Fingerprint, title: 'Facial and biometric access', desc: 'Face and fingerprint entry for secure offices.' },
      { icon: AppWindow, title: 'Security IT apps', desc: 'Integrated security software for facility management.' },
    ],
  },
  {
    category: 'Electrical',
    title: 'Electrical',
    summary: 'Panel wiring, energy audits and ERA-standard safety inspections.',
    cover: '/images/site/panel.jpg',
    image: '/images/site/panel.jpg',
    imageAlt: 'Open electrical distribution panel with breakers',
    services: [
      { icon: CircleCheck, title: 'Energy audits and compliance', desc: 'ERA-standard auditing and safety inspections.' },
      { icon: PanelTop, title: 'Panel and DB dressing', desc: 'Distribution boards, control panel wiring and phase balancing.' },
      { icon: Zap, title: 'Electrical safety', desc: 'Risk assessment to prevent electrical hazards.' },
      { icon: ShoppingCart, title: 'Industrial supply', desc: 'High-grade electrical equipment for large projects.' },
    ],
  },
  {
    category: 'Civil',
    title: 'Civil and water',
    summary: 'Construction, borehole drilling, piping and irrigation.',
    cover: '/images/site/school.jpg',
    image: '/images/site/school.jpg',
    imageAlt: 'Completed school building with a teal roof',
    services: [
      { icon: Droplets, title: 'Borehole drilling and irrigation', desc: 'Manual and solar-powered boreholes, plus irrigation engineering.' },
      { icon: Waypoints, title: 'Professional piping', desc: 'Plumbing, fluid distribution and industrial piping.' },
      { icon: HardHat, title: 'Construction and design', desc: 'Structural design and construction management.' },
      { icon: Building2, title: 'Building management', desc: 'Smart automation for efficient buildings.' },
    ],
  },
];
