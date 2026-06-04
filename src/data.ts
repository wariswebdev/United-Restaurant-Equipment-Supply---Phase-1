import { EquipmentItem, IndustryType, ValueProp, Brand } from './types';

export const BRANDS: Brand[] = [
  { name: 'Vulcan', logoText: 'VULCAN', origin: 'Baltimore, MD' },
  { name: 'True Refrigeration', logoText: 'TRUE', origin: 'O\'Fallon, MO' },
  { name: 'Hobart', logoText: 'HOBART', origin: 'Troy, OH' },
  { name: 'Manitowoc Ice', logoText: 'MANITOWOC', origin: 'Manitowoc, WI' },
  { name: 'Robot Coupe', logoText: 'ROBOT COUPE', origin: 'Jackson, MS' },
  { name: 'Advance Tabco', logoText: 'ADVANCE TABCO', origin: 'Edgewood, NY' }
];

export const INDUSTRIES: IndustryType[] = [
  {
    id: 'restaurants',
    title: 'Restaurants & Cafes',
    description: 'High-volume production, high-capacity ranges, and advanced reach-in cooling systems built for fast-paced culinary lines.',
    iconName: 'ChefHat',
    tagline: 'Optimize line throughput & presentation'
  },
  {
    id: 'ghost-kitchens',
    title: 'Ghost Kitchens & Trucks',
    description: 'Ultra-compact foot-print vertical equipment, heavy-duty mobile cold chains, and high-recovery deep fryers for specialized delivery volume.',
    iconName: 'Truck',
    tagline: 'Maximize cubic space & output speed'
  },
  {
    id: 'institutional',
    title: 'Institutional Kitchens',
    description: 'Hospitals, universities, and school district food services requiring high-yield steam kettles, large batch mixers, and energy-star massive warewashing rolls.',
    iconName: 'Building2',
    tagline: 'Mass volumes, certified safety, ultimate reliability'
  },
  {
    id: 'bars-breweries',
    title: 'Bars & Breweries',
    description: 'Under-counter rapid glass washers, high-density back bar keg chillers, direct draught towers, and specialized craft ice cubers.',
    iconName: 'Wine',
    tagline: 'Speed, pour quality, & crystal-clear presentation'
  }
];

export const VALUE_PROPS: ValueProp[] = [
  {
    id: 'shipping',
    title: 'Freight-Ready Shipping',
    description: 'All heavy hardware is double-bracket crated and fully insured. Custom freight coordination enables scheduled drop-offs directly to your loading docks with optional liftgate support.',
    iconName: 'Dolly',
    badge: 'NATIONWIDE DELIVERIES'
  },
  {
    id: 'financing',
    title: 'Flexible Business Leasing',
    description: 'Preserve working capital with custom B2B lease-to-own programs, rapid 15-minute credit reviews, and flexible monthly payments written off as operating expenses.',
    iconName: 'CreditCard',
    badge: 'INSTANT CREDIT ARRAYS'
  },
  {
    id: 'consulting',
    title: 'Project Design Engineering',
    description: 'Receive full CAD and Revit layout and workflow planning services from our seasoned design consultants to eliminate bottlenecking and secure municipal health code Approvals.',
    iconName: 'Layout',
    badge: 'CAD & HEALTH APPROVAL PLANS'
  }
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  // Refrigeration
  {
    id: 'ref-01',
    name: 'Gleaming Solid Door Reach-In Refrigerator',
    modelNumber: 'T-23-HC',
    brand: 'True Refrigeration',
    category: 'refrigeration',
    price: 3489.00,
    specs: [
      'High-capacity temperature holding Range (33°F to 38°F)',
      'Environmentally friendly R290 Hydrocarbon refrigerant',
      'Positive seal self-closing door with lifetime guaranteed hinges',
      '3 heavy-duty PVC coated wire shelves adjustable in 1/2" increments'
    ],
    dimensions: '27.0" W x 29.5" D x 78.4" H',
    power: '115V, 1-Phase, 2.2 Amps, NEMA 5-15P',
    warranty: '3-Year Parts/Labor, 5-Year Compressor',
    description: 'The industry standard reach-in commercial refrigerator. True’s solid door reach-ins are designed with highest-grade steel in the industry and oversized refrigeration systems for rapid temperature pull-downs.',
    imageUrl: 'https://images.unsplash.com/photo-1582234372722-50d7ccc30e51?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: true
  },
  {
    id: 'ref-02',
    name: 'Heavy-Duty Under-counter Glass Door Chiller',
    modelNumber: 'TUC-27G-HC',
    brand: 'True Refrigeration',
    category: 'refrigeration',
    price: 2840.00,
    specs: [
      'Thermal insulated double-pane glass display door',
      'All stainless steel front, top and cabinet ends',
      'Equipped with 3" diameter heavy-duty dual-wheel casters',
      'Zero ozone depletion R290 capillary tube system'
    ],
    dimensions: '27.6" W x 30.1" D x 29.7" H',
    power: '115V, 1-Phase, 2.0 Amps, NEMA 5-15P',
    warranty: '3-Year Parts/Labor, 5-Year Compressor',
    description: 'Engineered with premium materials for space-constricted layouts, providing beautiful product display, fast access, and reliable cooling underneath standard bars and line countertops.',
    imageUrl: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: false
  },
  {
    id: 'ref-03',
    name: 'Heavy Capacity Modular Dice Ice Cuber',
    modelNumber: 'IDT-0500A-161',
    brand: 'Manitowoc Ice',
    category: 'refrigeration',
    price: 4210.00,
    specs: [
      'Up to 520 lbs daily ice yield under standard conditions',
      'Acoustical ice-sensing probe for high reliability in hard water',
      'DuraTech exterior resists corrosion, smudges, and fingerprints',
      'Easy-to-clean food zone with key diagnostic readings'
    ],
    dimensions: '30.0" W x 24.0" D x 21.5" H (Excluding Bin)',
    power: '115V, 1-Phase, 10.8 Amps, NEMA 5-15P',
    warranty: '5-Year Parts/Labor Evaporator, 3-Year Ice Machine',
    description: 'Designed for high volume bars, schools, and institutional dining halls. Features smart diagnostic touch controls and highly insulated mechanics to save on water utility rates.',
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: true
  },

  // Cooking Equipment
  {
    id: 'cook-01',
    name: 'Heavy-Duty 6-Burner Gas Range with Oven Base',
    modelNumber: 'V36-6B',
    brand: 'Vulcan',
    category: 'cooking',
    price: 4899.00,
    specs: [
      'Six 30,000 BTU open-top burners with lift-off cast iron grates',
      'Heavy-duty commercial oven base with 35,000 BTU burner',
      'Stainless steel front, sides, backriser, and high shelf',
      'Adjustable thermostat from 250°F to 500°F with rapid preheat'
    ],
    dimensions: '36.0" W x 32.0" D x 58.0" H',
    power: 'Liquid Propane / Natural Gas connection, 215,000 Total BTU',
    warranty: '1-Year Limited Parts & Labor',
    description: 'An elite powerhouse of hot-line production. The Vulcan 36-inch restaurant range brings unrivaled thermal uniformity and bulletproof durability to busy restaurant kitchens.',
    imageUrl: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: true
  },
  {
    id: 'cook-02',
    name: 'Dual Deck Heavy Commercial Gas Convection Oven',
    modelNumber: 'VC44GD',
    brand: 'Vulcan',
    category: 'cooking',
    price: 11250.00,
    specs: [
      'Double deck layout holding total of 10 adjustable chrome wire racks',
      'Electronic spark igniter and solid-state temperature dials',
      'Two-speed 1/2 HP internal blower fan per oven deck',
      'Independent glass doors with cool-touch stainless steel handles'
    ],
    dimensions: '40.3" W x 41.3" D x 70.0" H',
    power: '120V Control Circuit, 100,000 BTU Gas connection per deck',
    warranty: '2-Year Limited Parts, Labor & Door Frame',
    description: 'The pinnacle of batch baking and slow roasting. Perfect for institutional facilities, banquet kitchens, and bakeries requiring continuous high-airflow cook cycles.',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: true
  },
  {
    id: 'cook-03',
    name: 'High-Recovery Twin-Basket Commercial Fryer',
    modelNumber: '1G45D-1',
    brand: 'Vulcan',
    category: 'cooking',
    price: 1980.00,
    specs: [
      '45-50 lb heavy-test oil capacity with wide cold-zone tank bottom',
      'Three high-efficiency tube burners delivering 120,000 total BTU',
      'Millivolt thermo-control requires no external electrical socket',
      'Includes two heavy-duty chrome-coated wire fry baskets with insulated handles'
    ],
    dimensions: '15.5" W x 30.3" D x 47.1" H',
    power: 'Natural Gas or Liquid Propane, 120,000 BTU',
    warranty: '1-Year Parts/Labor, 10-Year Fry Tank Warranty',
    description: 'Fast thermal tracking allows constant back-to-back crisps without oil temperature drops, making it the perfect compact rig for high volume burger bars, ghost kitchens, and casual diners.',
    imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: false
  },

  // Food Prep
  {
    id: 'prep-01',
    name: 'Automatic Commercial Food Processor',
    modelNumber: 'CL50-ULTRA',
    brand: 'Robot Coupe',
    category: 'prep',
    price: 2470.00,
    specs: [
      'Continuous feed system with large 4.2 Qt hopper',
      'Heavy-duty metallic steel motor base housing constructed for ultimate abuse',
      'Includes 2-disc pack: 4mm slicing disc and 2mm grating disc',
      'Magnetic safety system stops machine immediately if hopper opens'
    ],
    dimensions: '14.8" W x 13.5" D x 23.4" H',
    power: '120V, 1-Phase, 12.0 Amps, 1.5 HP Motor',
    warranty: '1-Year Parts & Labor',
    description: 'Save hours of labor. The CL50 is the gold standard for bulk vegetable slicing, julienning, grating, and dicing, handling hundreds of portion servings a day with unmatched speed.',
    imageUrl: 'https://images.unsplash.com/photo-1578643463396-0997cb5328c1?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: true
  },
  {
    id: 'prep-02',
    name: 'Legacy Commercial Planetary 20-Quart Stand Mixer',
    modelNumber: 'HL200-1STD',
    brand: 'Hobart',
    category: 'prep',
    price: 9240.00,
    specs: [
      'Three fixed speeds plus stir rating with Shift-on-the-Fly control',
      'Stainless steel bowl guard with integrated safety magnetic latch',
      'Patented SmartTimer set loops with auto-stop recall',
      'Includes stainless bowl, spiral dough arm, flat beater, and wire whip'
    ],
    dimensions: '19.1" W x 22.9" D x 29.0" H',
    power: '120V, 1-Phase, 1/2 HP high-torque custom Hobart motor',
    warranty: '1-Year Full Parts, Labor & Travel',
    description: 'A heritage piece of machinery. The Hobart HL200 delivers industrial torque that never bogs down on heavy artisan pizza doughs, sticky batters, and delicate meringues.',
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: true
  },
  {
    id: 'prep-03',
    name: 'Heavy Duty 14-Gauge Stainless Steel Work Table',
    modelNumber: 'SS-3060',
    brand: 'Advance Tabco',
    category: 'prep',
    price: 680.00,
    specs: [
      'Weld-polished 14-gauge 304 Series premium stainless steel top',
      'Heavy durability bullet-feet adjust to compensate for uneven tile layouts',
      'Reinforced hat channels maintain flat load deflection',
      'Undershelf raises and lowers to accommodate bulk dry ingredient bins'
    ],
    dimensions: '60.0" W x 30.0" D x 35.5" H',
    power: 'No Utility Connection Required',
    warranty: '1-Year Limited Material Guarantee',
    description: 'Built like a battlefield. The absolute heavy duty 304 series construction handles massive meat prep, pounding, and structural utility appliance storage without buckling or denting.',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: false
  },

  // Warewashing
  {
    id: 'ware-01',
    name: 'High-Temperature Undercounter Dishwasher',
    modelNumber: 'LXiH-1',
    brand: 'Hobart',
    category: 'warewashing',
    price: 7450.00,
    specs: [
      'Up to 30 racks per hour capacity using only 0.74 gallons of water per rack',
      'Sense-A-Temp booster heating raises final rinse to sanitizing 180°F',
      'Automatic cycle clog detection with heavy-load wash pump system',
      'Compact front-loading profile fits underneath standard commercial bar rails'
    ],
    dimensions: '24.0" W x 26.8" D x 32.5" H',
    power: '208-240V, 1-Phase, 30.5 Amps, built-in internal booster coil',
    warranty: '1-Year Parts, Labor & Commercial On-site Support',
    description: 'Top-tier sanitation with lightning cycles. Perfect for bars, micro-breweries, and medium cafes that need continuous diagnostic alerts and sanitized sparkling glasses on a high-speed rotation.',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: true
  },
  {
    id: 'ware-02',
    name: 'Door-Type High-Efficiency Sanitizing Dishwasher',
    modelNumber: 'AM16-1STD',
    brand: 'Hobart',
    category: 'warewashing',
    price: 15400.00,
    specs: [
      'Massive throughput of 60 standard plate racks per hour',
      'Revolving upper and lower anti-clog rinse and flat water wash arms',
      'Ventless Energy Recovery system condenses steam to preheat incoming water',
      'Highly intuitive digital dashboard with auto-diagnose cycles'
    ],
    dimensions: '29.3" W x 29.8" D x 66.8" H',
    power: '208-240V, 3-Phase, Heavy duty power connection',
    warranty: '1-Year Parts, Labor & Commercial On-site Support',
    description: 'The heavyweight of institutional and high-volume school dining operations. Reclaims exhaust heat to slash B2B utility billing, while cooking sanitation standards to pristine levels.',
    imageUrl: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=600&q=80',
    inStock: false,
    featured: false
  },

  // Smallwares
  {
    id: 'small-01',
    name: 'Professional Tri-Ply Stainless Steel Fry Pan',
    modelNumber: 'FP-10-SS',
    brand: 'Vulcan',
    category: 'smallwares',
    price: 89.00,
    specs: [
      'Heavy-duty 18/10 stainless steel interior cladding',
      'High-conductivity core is sandwiched between layers for rapid thermal reach',
      'Ergonomic stay-cool hollow cast stainless steel auxiliary handle',
      'Fully dishwasher safe and optimized for Induction range burners'
    ],
    dimensions: '10.0" Diameter x 2.2" Depth',
    power: 'No Utility Connection - Induction/Gas Cooktop Ready',
    warranty: 'Lifetime Limited Commercial Warranty',
    description: 'Designed specifically for the intense mechanical stress of restaurant high-output saute lines. Delivers rapid heat tracking and instant response to flame adjustments.',
    imageUrl: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: false
  },
  {
    id: 'small-02',
    name: 'Industrial Chef Knife - Hammered High Carbon Steel',
    modelNumber: 'K-CH-8',
    brand: 'Robot Coupe',
    category: 'smallwares',
    price: 145.00,
    specs: [
      'Tempered high-carbon molybdenum vanadium steel razor edge',
      'Full tang construction triple-riveted to secure synthetic handles',
      'Bolster structure balances weight distribution perfectly for repetitive chopping',
      'Ultra high density composition maintains true edge alignment longer'
    ],
    dimensions: '8.0" Blade Length, 13.2" Overall Length',
    power: 'Manual Utility',
    warranty: '2-Year Direct Edge Guarantee',
    description: 'An ergonomic extension of the chef’s hand. Forged specifically to prevent long-shift fatigue and withstand hours of manual prep line work without continuous honing.',
    imageUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    featured: false
  }
];
