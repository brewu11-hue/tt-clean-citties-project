export type Product = {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  partNumber: string;
  shortDesc: string;
  application: string[];
  specs: Record<string, string>;
  price: number;
  location: string;
  stock: number;
  leadTime: string;
  compliance: string;
  image?: string;
};

export const CATEGORIES = [
  { id: 'hydraulic', label: 'Hydraulic Systems', icon: 'Droplets', desc: 'Hoses, fittings & pumps' },
  { id: 'fasteners', label: 'Fasteners & Anchors', icon: 'Wrench', desc: 'Bolts, nuts & washers' },
  { id: 'conveyor', label: 'Conveyor & Plant', icon: 'Repeat', desc: 'Rollers, belts & scrapers' },
  { id: 'power-trans', label: 'Power Transmission', icon: 'Settings', desc: 'Bearings, belts & chains' },
  { id: 'piping', label: 'Piping & Valves', icon: 'Pipette', desc: 'HDPE, steel & valves' },
  { id: 'tools', label: 'Tools & Workshop', icon: 'Hammer', desc: 'Wrenches, LOTO & power' },
  { id: 'electrical', label: 'Electrical', icon: 'Zap', desc: 'Cable, lights & motors' },
  { id: 'emergency', label: 'Emergency Breakdown', icon: 'AlertTriangle', desc: '2hr delivery items', variant: 'destructive' as const },
];

export const MACHINES = ['CAT 777D', 'Bell B40D', 'Komatsu HD785', 'Sandvik Drill', 'Scania Side Tipper'];

export const PRODUCTS: Product[] = [
  // Hydraulics
  {
    id: 'h-1',
    name: 'TMM Hydraulic Hose Assembly R2R1 AT',
    category: 'hydraulic',
    subcategory: 'Hoses',
    partNumber: 'TMM-R2R1-12-34-JIC-BSP-2M',
    shortDesc: '2-wire braid hose for TMM hoist/steering. 3/4" JIC swivel to 1/2" BSP male.',
    application: ['CAT 777D Hoist', 'Bell B40D Dump Cylinder', 'Komatsu HD785 Steering'],
    specs: {
      'Size': 'DN19 (3/4")',
      'Fitting A': '3/4" JIC Female Swivel',
      'Fitting B': '1/2" BSPP Male',
      'Length': '2000mm',
      'WP': '350 Bar',
      'Standard': 'SAE 100R2AT'
    },
    price: 485.00,
    location: 'Rustenburg',
    stock: 42,
    leadTime: '3 days',
    compliance: 'Pressure tested to 525 Bar. Test cert available.',
  },
  {
    id: 'h-2',
    name: 'Hydraulic Hose R2AT 1" BSP-JIC',
    category: 'hydraulic',
    subcategory: 'Hoses',
    partNumber: 'TMM-H-1-BJ',
    shortDesc: 'Heavy duty high pressure industrial hydraulic hose assembly with reinforced steel braiding.',
    application: ['CAT 777D Steering', 'Komatsu HD785 Lift', 'Industrial Press'],
    specs: { 'Size': '1"', 'Length': '1500mm', 'WP': '280 Bar', 'Fittings': 'BSP to JIC Swivel' },
    price: 620.00,
    location: 'Steelpoort',
    stock: 12,
    leadTime: '2 days',
    compliance: 'SAE 100R2AT compliant',
  },
  // Fasteners
  {
    id: 'f-1',
    name: 'M24 x 120 Hex Bolt Gr 8.8 HT',
    category: 'fasteners',
    subcategory: 'HT Bolts',
    partNumber: 'BOLT-M24-120-HT',
    shortDesc: 'High Tensile Grade 8.8 Hex Bolt, Hot Dip Galvanized.',
    application: ['Crusher Liner', 'TMM Chassis', 'Screening Plant'],
    specs: {
      'Size': 'M24',
      'Length': '120mm',
      'Grade': '8.8 HT',
      'Finish': 'Hot Dip Galv',
      'Standard': 'DIN 931'
    },
    price: 85.50,
    location: 'Rustenburg',
    stock: 250,
    leadTime: 'Next day',
    compliance: 'ISO 9001 certified batch',
  },
  {
    id: 'f-2',
    name: 'M30 x 150 Structural Bolt Gr 10.9',
    category: 'fasteners',
    subcategory: 'Structural',
    partNumber: 'BOLT-M30-150-109',
    shortDesc: 'Very high tensile structural bolt for plant infrastructure.',
    application: ['Steel Structures', 'Heavy Gantry'],
    specs: { 'Size': 'M30', 'Grade': '10.9', 'Standard': 'ISO 4014' },
    price: 142.00,
    location: 'Steelpoort',
    stock: 80,
    leadTime: '5 days',
    compliance: 'DMRE Approved for Structural',
  },
  // Conveyor
  {
    id: 'c-1',
    name: 'Troughing Idler Roller 127mm x 458mm',
    category: 'conveyor',
    subcategory: 'Rollers',
    partNumber: 'ROLL-TRO-127-458',
    shortDesc: 'Steel troughing roller with heavy duty bearings and seals.',
    application: ['1050mm Conveyor Belt', 'Main Decline Belt'],
    specs: {
      'Diameter': '127mm',
      'Face Length': '458mm',
      'Bearing': '6305 2RS',
      'Shaft': '25mm'
    },
    price: 745.00,
    location: 'Steelpoort',
    stock: 110,
    leadTime: '7 days',
    compliance: 'SANS 1313-1 compliant',
  },
  // Power Trans
  {
    id: 'p-1',
    name: 'Spherical Roller Bearing 22220 EK',
    category: 'power-trans',
    subcategory: 'Bearings',
    partNumber: 'BEAR-22220-EK',
    shortDesc: 'Premium spherical roller bearing for vibrating screens and crushers.',
    application: ['Vibrating Screen', 'Jaw Crusher Tail Shaft'],
    specs: {
      'Bore': '100mm',
      'OD': '180mm',
      'Width': '46mm',
      'Taper': '1:12'
    },
    price: 2850.00,
    location: 'Rustenburg',
    stock: 8,
    leadTime: '14 days if OOS',
    compliance: 'SKF/FAG Premium Quality',
  }
];