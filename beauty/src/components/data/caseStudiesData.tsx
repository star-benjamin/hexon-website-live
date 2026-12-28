export interface ProjectImage {
  url: string;
  caption: string;
}

export interface CaseStudy {
  sector: 'Solar' | 'Security' | 'Electrical' | 'Civil'; 
  title: string;
  desc: string;
  cover: string;
  coverAlt: string;
  images: ProjectImage[];
}

export const caseStudies: CaseStudy[] = [
  {
    sector: "Civil", 
    title: "Borehole drilling and clean water supply",
    desc: "Heavy-machinery drilling, pump installation and commissioning of manual and solar-powered water networks.",
    cover: "/images/site/borehole.jpg",
    coverAlt: "People pumping water at a completed community borehole",
    images: [
      { 
        url: "/images/Water Drilling/drilling-rig.jpg", 
        caption: "Heavy-machinery borehole drilling operations in progress." 
      },
      { 
        url: "/images/Water Drilling/drilling-machinery.jpg", 
        caption: "High-capacity rotary drilling rig setting the well casing." 
      },
      { 
        url: "/images/Water Drilling/pump-installation.jpg", 
        caption: "Technical team installing the internal stainless steel piping and pump mechanisms." 
      },
      { 
        url: "/images/Water Drilling/completed-borehole.jpg", 
        caption: "Commissioned and fully functional community water supply system." 
      }
    ]
  },
  {
    sector: "Security", 
    title: "Surveillance and biometric integration",
    desc: "Cameras, facial recognition and biometric entry for homes, businesses and corporate headquarters.",
    cover: "/images/security/door control access.jpeg",
    coverAlt: "Biometric access control reader in use",
    images: [
      { url: "/images/security/cameraOnFence.jpeg", caption: "Outdoor IP Surveillance Camera Installation with Perimeter Security Monitoring." },
      { url: "/images/security/smartLock.jpeg", caption: "Smart authentication device" },
      { url: "/images/security/intalledCameraFeed.jpeg", caption: "Live camera feed from an installed security camera." },
      { url: "/images/security/biometric.jpeg", caption: "Security access using biometric machine." },
      { url: "/images/security/camera.jpeg", caption: "CCTV system installation , 2MP tiandy camera at residential home in zana." },
      { url: "/images/security/door control access.jpeg", caption: "Multi-Modal Facial Recognition Access Control for Corporate Offices." },
      { url: "/images/security/solarPoweredInfraRedSecuriityCamera.jpeg", caption: "Integrated dashboard for real-time traffic logs." }
    ]
  },
  {
    sector: "Solar", 
    title: "Solar installation and maintenance",
    desc: "Solar systems designed, installed and serviced for commercial and residential use.",
    cover: "/images/site/array.jpg",
    coverAlt: "Ground-mounted solar array on blue steel frames",
    images: [
      { url: "/images/solar/roofSolarInstallation1.jpeg", caption: "Rooftop photovoltaic array installation for maximum yield." },
      { url: "/images/solar/roofSolarInstallation2.jpeg", caption: "Rooftop solar solar panel installation." },
      { url: "/images/solar/roofSolarInstallation3.jpeg", caption: "Rooftop solar solar panel installation." },
      { url: "/images/solar/solar system installation.jpeg", caption: "1.5kW Hybrid Solar Power System with 200AH GEL Backup Batteries - Namugongo." },
      { url: "/images/solar/solar system with lithiumn b.jpeg", caption: "Solar system with lithium battery& hybrid inverter capacity of 1.5kw." },
      { url: "/images/solar/solar light.jpeg", caption: "Solar lights of 400w installed at Mulongo # cancer Institute." },
      { url: "/images/solar/solar light and camera.jpeg", caption: "Solar light of 400W & solar camera mode of seven star Hikivision with Dual lens at Mulongo cancer Institute." },
      { url: "/images/solar/solar hybrid system.jpeg", caption: "Solar hybrid system with advanced technologies & monitoring system" },
      { url: "/images/solar/solar hospital.jpeg", caption: "Healthcare-Grade Solar Power Grid Installation for Hospital Backup." },
      { url: "/images/solar/soalr internal affairs.jpeg", caption: "Rooftop solar solar panel installation." },
      { url: "/images/solar/pallisa solar.jpeg", caption: "Solar lights # blue carbon 6.0& 3.0 being tested for installation in Pallisa district." },
      { url: "/images/solar/municiple solar light.jpeg", caption: "Municipal solar light installation at Gulu high way." },
      { url: "/images/solar/solar rukunjiri.jpeg", caption: "Solar panel mounting on top roof in Rukungiri residential area." },
      { url: "/images/solar/solarStreetLights.jpeg", caption: "Solar lights installation of 6.0 with 180w lamp panel & 18mm metallic pole." }
    ]
  },
  {
    sector: "Civil", 
    title: "Structural design and infrastructure",
    desc: "Structural design, foundation slabs with integrated piping, and construction management.",
    cover: "/images/site/school.jpg",
    coverAlt: "Completed school building with a teal roof",
    images: [
      { url: "/images/infrastructure/construction site.jpeg", caption: "Construction site." },
      { url: "/images/infrastructure/slab.jpeg", caption: "Piping slab of apartment." },
      { url: "/images/infrastructure/slab2.jpeg", caption: "Piping slab of apartment." },
      { url: "/images/infrastructure/school2.jpg", caption: "Side view showcasing integrated access ramps." },
      { url: "/images/infrastructure/school1.jpg", caption: "Front elevation of the completed institutional classroom block." },
      { url: "/images/infrastructure/structure design.jpeg", caption: "Structure design." }
    ]
  },
  {
    sector: "Civil", 
    title: "Industrial piping and water distribution",
    desc: "Solar-powered pumping, storage piping and perimeter works for community and commercial supply.",
    cover: "/images/site/drill.jpg",
    coverAlt: "Truck-mounted drilling rig on site",
    images: [
      { 
        url: "/images/Water Piping/facility-overview.jpg", 
        caption: "Completed water distribution facility featuring integrated control housing, utility piping, and a secure perimeter installation." 
      },
      { 
        url: "/images/Water Piping/solar-array.jpg", 
        caption: "Ground-mounted solar array infrastructure engineered to power the high-capacity fluid distribution and pumping systems." 
      }
    ]
  },
  {
    sector: "Electrical", 
    title: "Industrial and residential electrical",
    desc: "11KV industrial installations, automated control panels and fire alarm integration.",
    cover: "/images/site/panel.jpg",
    coverAlt: "Open electrical distribution panel with breakers",
    images: [
      { url: "/images/power/Electrical maintenance.jpeg", caption: "Electrical Inspection and Maintenance for Commercial Facilities." },
      { url: "/images/power/house lights.jpeg", caption: "Lighting residential house in kyanja apartment." },
      { url: "/images/power/house light2.jpeg", caption: "Lighting with modern design & Desirable bulbs of 28 wattages." },
      { url: "/images/power/panel room.jpeg", caption: "Panel room with panels contain ACB 600A for utility." },
      { url: "/images/power/industrial installation.jpeg", caption: "11KV High-Voltage Industrial Substation Installation in Hoima, Uganda." },
      { url: "/images/power/fire alarm system.jpeg", caption: "Fire alarm system with modern technology." },
      { url: "/images/power/cables.jpeg", caption: "Cables arrangement on Aluminum cable tray at Hoima." },
      { url: "/images/power/electrical rising.jpeg", caption: "Electrical Rising with ceiling suspenders for industrial at Hoima." },
      { url: "/images/power/induction motor.jpeg", caption: "Production section, three phase induction motor for industrial." },
      { url: "/images/power/control panel.jpeg", caption: "Electric control panels with MCCB, Isolator& Circuit breaker (CB)." }
    ]
  }
];
