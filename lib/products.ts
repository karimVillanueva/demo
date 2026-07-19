export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  badge: string;
  accent: string;
  specs: string[];
};

export const products: Product[] = [
  {
    id: "nebula-pro-14",
    name: "Nebula Pro 14",
    category: "Computación",
    description: "Laptop ultraligera para desarrollo, diseño y trabajo híbrido.",
    price: "$34,990",
    badge: "Nuevo",
    accent: "from-cyan-400 via-blue-500 to-violet-600",
    specs: ["32 GB RAM", "1 TB SSD", "Pantalla OLED"],
  },
  {
    id: "quantum-mini-pc",
    name: "Quantum Mini PC",
    category: "Computación",
    description: "Estación compacta para oficina, automatización y laboratorios.",
    price: "$18,490",
    badge: "Top ventas",
    accent: "from-emerald-400 via-teal-500 to-cyan-600",
    specs: ["Ryzen 9", "Wi-Fi 7", "Triple monitor"],
  },
  {
    id: "orion-phone-x",
    name: "Orion Phone X",
    category: "Movilidad",
    description: "Smartphone premium con fotografía computacional y privacidad.",
    price: "$21,999",
    badge: "Edición 2026",
    accent: "from-fuchsia-400 via-pink-500 to-orange-500",
    specs: ["Cámara 108 MP", "512 GB", "eSIM"],
  },
  {
    id: "pulse-watch-air",
    name: "Pulse Watch Air",
    category: "Wearables",
    description: "Monitoreo de actividad, sueño y productividad cotidiana.",
    price: "$5,799",
    badge: "Ligero",
    accent: "from-lime-400 via-green-500 to-emerald-600",
    specs: ["GPS", "7 días", "Resistencia 5 ATM"],
  },
  {
    id: "sonic-buds-studio",
    name: "Sonic Buds Studio",
    category: "Audio",
    description: "Audio espacial y cancelación adaptativa para concentración.",
    price: "$3,299",
    badge: "Audio IA",
    accent: "from-amber-300 via-orange-500 to-rose-600",
    specs: ["ANC", "36 horas", "Multipunto"],
  },
  {
    id: "vision-ar-one",
    name: "Vision AR One",
    category: "Realidad extendida",
    description: "Visor de realidad mixta para capacitación y colaboración.",
    price: "$28,500",
    badge: "Innovación",
    accent: "from-indigo-400 via-violet-500 to-purple-700",
    specs: ["4K por ojo", "Hand tracking", "Modo passthrough"],
  },
  {
    id: "sentinel-home-hub",
    name: "Sentinel Home Hub",
    category: "Hogar inteligente",
    description: "Centro doméstico local con automatización y cifrado integrado.",
    price: "$4,899",
    badge: "Privacidad local",
    accent: "from-sky-300 via-cyan-500 to-blue-700",
    specs: ["Matter", "Thread", "Procesamiento local"],
  },
  {
    id: "atlas-drone-4k",
    name: "Atlas Drone 4K",
    category: "Creación",
    description: "Drone compacto para contenido, inspección y fotogrametría.",
    price: "$16,990",
    badge: "Pro creator",
    accent: "from-slate-300 via-slate-500 to-slate-800",
    specs: ["Video 4K", "45 min", "Evasión 360°"],
  },
];

export const productIds = new Set(products.map((product) => product.id));
