import planetaryNavigationAtlas from '../assets/Planetary_Navigation_Atlas.png'
import astroneerSystemMap from '../assets/Astroneer_System_Map.webp'

export const boardColumns = 4

export const initialBoard = ['raw', 'gases', 'chemistry', 'planets']

const resourceFileNames = {
  Aluminum: ['Icon_Aluminum.png', 'Nugget_Aluminum.png'],
  'Aluminum Alloy': ['Icon_Aluminum_Alloy.png', 'Nugget_Aluminum_Alloy.png'],
  Ammonium: ['Icon_Ammonium.png', 'Nugget_Ammonium.png'],
  Argon: ['Icon_Argon.png', 'Nugget_Argon.png'],
  Astronium: ['Icon_Astronium.png', 'Nugget_Astronium.png'],
  Carbon: ['Icon_Carbon.png', 'Nugget_Carbon.png'],
  Ceramic: ['Icon_Ceramic.png', 'Nugget_Ceramic.png'],
  Clay: ['Icon_Clay.png', 'Nugget_Clay.png'],
  Compound: ['Icon_Compound.png', 'Nugget_Compound.png'],
  Copper: ['Icon_Copper.png', 'Nugget_Copper.png'],
  Diamond: ['Icon_Diamond.png', 'Nugget_Diamond.png'],
  'EXO Chip': ['Icon_EXO_Chip.png', 'Nugget_EXO_Chip.png'],
  Graphene: ['Icon_Graphene.png', 'Nugget_Graphene.png'],
  Graphite: ['Icon_Graphite.png', 'Nugget_Graphite.png'],
  Glass: ['Icon_Glass.png', 'Nugget_Glass.png'],
  Helium: ['Icon_Helium.png', 'Nugget_Helium.png'],
  Hematite: ['Icon_Hematite.png', 'Nugget_Hematite.png'],
  Hydrogen: ['Icon_Hydrogen.png', 'Nugget_Hydrogen.png'],
  Hydrazine: ['Icon_Hydrazine.png', 'Nugget_Hydrazine_Old.png'],
  Iron: ['Icon_Iron.png', 'Nugget_Iron.png'],
  Laterite: ['Icon_Laterite.png', 'Nugget_Laterite.png'],
  Lithium: ['Icon_Lithium.png', 'Nugget_Lithium.png'],
  Malachite: ['Icon_Malachite.png', 'Nugget_Malachite.png'],
  Methane: ['Icon_Methane.png', 'Nugget_Methane.png'],
  'Nanocarbon Alloy': ['Icon_Nanocarbon_Alloy.png', 'Nugget_Nanocarbon_Alloy.png'],
  Nitrogen: ['Icon_Nitrogen.png', 'Nugget_Nitrogen.png'],
  Organic: ['Icon_Organic.png', 'Nugget_Organic.png'],
  Plastic: ['Icon_Plastic.png', 'Nugget_Plastic.png'],
  Quartz: ['Icon_Quartz.png', 'Nugget_Quartz.png'],
  Resin: ['Icon_Resin.png', 'Nugget_Resin.png'],
  Rubber: ['Icon_Rubber.png', 'Nugget_Rubber.png'],
  Silicone: ['Icon_Silicone.png', 'Nugget_Silicone.png'],
  Sphalerite: ['Icon_Sphalerite.webp', 'Nugget_Sphalerite.webp'],
  Steel: ['Icon_Steel.png', 'Nugget_Steel.png'],
  Sulfur: ['Icon_Sulfur.png', 'Nugget_Sulfur.png'],
  Titanite: ['Icon_Titanite.png', 'Nugget_Titanite.png'],
  Titanium: ['Icon_Titanium.png', 'Nugget_Titanium.png'],
  'Titanium Alloy': ['Icon_Titanium_Alloy.png', 'Nugget_Titanium_Alloy.png'],
  Tungsten: ['Icon_Tungsten.png', 'Nugget_Tungsten.png'],
  'Tungsten Carbide': ['Icon_Tungsten_Carbide.png', 'Nugget_Tungsten_Carbide.png'],
  Wolframite: ['Icon_Wolframite.webp', 'Nugget_Wolframite.png'],
  Zinc: ['Icon_Zinc.png', 'Nugget_Zinc.png'],
  'Explosive Powder': ['Icon_Explosive_Powder.png', 'Nugget_ExplosivePowder.png'],
}

function resource(text, display = 'v') {
  const [icon, image] = resourceFileNames[text]

  return {
    type: 'simple',
    display,
    icon,
    image,
    text,
  }
}

function resourceAmount(text, resourceName, display = 'v') {
  const [icon, image] = resourceFileNames[resourceName]

  return {
    type: 'simple',
    display,
    icon,
    image,
    text,
  }
}

function recipe(output, inputs) {
  return {
    type: 'recipe',
    display: 'h',
    inputs: inputs.map((input) => resource(input, 'h')),
    output: resource(output, 'h'),
  }
}

function material(name, amount) {
  const [icon] = resourceFileNames[name]

  return {
    name,
    amount,
    icon,
  }
}

export const paletteBlocks = [
  {
    id: 'raw',
    title: 'Raw Materials',
    tag: ['Resources', 'Raw'],
    tone: 'green',
    size: { columns: 2, rows: 2 },
    items: [
      'Organic',
      'Compound',
      'Resin',
      'Clay',
      'Quartz',
      'Ammonium',
      'Graphite',
      'Laterite',
      'Astronium',
      'Sphalerite',
      'Wolframite',
      'Malachite',
      'Lithium',
      'Hematite',
      'Titanite',
    ].map((name) => resource(name)),
  },
  {
    id: 'smelted',
    title: 'Smelted Materials',
    tag: ['Refinery', 'Smelted'],
    tone: 'rust',
    size: { columns: 2, rows: 2 },
    items: [
      recipe('Carbon', ['Organic']),
      recipe('Ceramic', ['Clay']),
      recipe('Glass', ['Quartz']),
      recipe('Aluminum', ['Laterite']),
      recipe('Zinc', ['Sphalerite']),
      recipe('Tungsten', ['Wolframite']),
      recipe('Copper', ['Malachite']),
      recipe('Iron', ['Hematite']),
      recipe('Titanium', ['Titanite'])
      ],
  },
  {
    id: 'gases',
    title: 'Atmospheric Gases',
    tag: ['Planets', 'Gases'],
    tone: 'blue',
    size: { columns: 1, rows: 2 },
    items: ['Sulfur', 'Hydrogen', 'Methane', 'Helium', 'Argon', 'Nitrogen'].map((name) => resource(name)),
  },
  {
    id: 'chemistry',
    title: 'Chemistry Lab',
    tag: ['Recipes', 'Chemistry'],
    tone: 'gold',
    size: { columns: 2, rows: 3 },
    items: [
      recipe('Rubber', ['Organic', 'Resin']),
      recipe('Plastic', ['Compound', 'Carbon']),
      recipe('Graphene', ['Graphite', 'Hydrazine']),
      recipe('Tungsten Carbide', ['Graphite', 'Hydrazine']),
      recipe('Aluminum Alloy', ['Aluminum', 'Copper']),
      recipe('Diamond', ['Graphene', 'Graphene']),
      recipe('Explosive Powder', ['Carbon', 'Sulfur']),
      recipe('Silicone', ['Resin', 'Quartz', 'Methane']),
      recipe('Hydrazine', ['Ammonium', 'Ammonium', 'Hydrogen']),
      recipe('Steel', ['Carbon', 'Iron', 'Argon']),
      recipe('Titanium Alloy', ['Titanium', 'Graphene', 'Nitrogen']),
      recipe('Nanocarbon Alloy', ['Titanium Alloy', 'Steel', 'Helium']),
    ],
  },
  {
    id: 'planets',
    title: 'Planet Checklist',
    tag: 'Travel',
    tone: 'violet',
    size: { columns: 2, rows: 2 },
    planets: [
      ['All', 'Compound, Resin, Organic, Clay, Graphite, Quartz, Laterite, Ammonium, Astronium'],
      ['Sylva', 'Quartz, Malachite, Sphalerite, Hydrogen, Nitrogen - [Quartz]'],
      ['Desolo', 'Wolframite, Sphalerite - [Zinc]'],
      ['Calidor', 'Malachite, Wolframite, Hydrogen, Sulfur - [Explosive Powder]'],
      ['Vesania', 'Lithium, Titanite, Hydrogen, Argon, Nitrogen - [Graphene]'],
      ['Novus', 'Hematite, Lithium, Hydrogen, Methane - [Silicone]'],
      ['Glacio', 'Titanite, Hematite, Argon - [Diamond]'],
      ['Atrox', 'Hydrogen, Helium, Methane, Nitrogen, Sulfur - [Hydrogen]'],
    ],
  },
  {
    id: 'gateway-power',
    title: 'Gateway Power',
    tag: ['Planets', 'Power'],
    tone: 'blue',
    size: { columns: 1, rows: 2 },
    powerRequirements: [
      { planet: 'Sylva', icon: 'Icon_Sylva.webp', chambers: 6, power: '5 U/s' },
      { planet: 'Desolo', icon: 'Icon_Desolo.webp', chambers: 2, power: '8 U/s' },
      { planet: 'Calidor', icon: 'Icon_Calidor.webp', chambers: 6, power: '12 U/s' },
      { planet: 'Vesania', icon: 'Icon_Vesania.webp', chambers: 6, power: '16 U/s' },
      { planet: 'Novus', icon: 'Icon_Novus.webp', chambers: 2, power: '21 U/s' },
      { planet: 'Glacio', icon: 'Icon_Glacio.webp', chambers: 6, power: '26 U/s' },
      { planet: 'Atrox', icon: 'Icon_Atrox.webp', chambers: 6, power: '30 U/s' },
      { planet: 'Aeoluz', icon: 'Icon_Aeoluz.webp', chambers: 3, power: '5 U/s' },
    ],
    notes: ['Each Gateway Chamber requires sustained power for 30 seconds to activate.'],
  },
  {
    id: 'desolo-mat-hoverboard',
    title: 'Desolo MAT Hoverboard',
    tag: ['Quests', 'Desolo'],
    tone: 'gold',
    size: { columns: 2, rows: 3 },
    quest: {
      summary:
        'The Material Analysis Transmitter on Desolo is used to complete the jet-powered vehicle questline and unlock the Hoverboard.',
      steps: [
        {
          title: 'Find the Vehicle Data Recorder',
          text: 'Search Desolo for the busted EXO prototype marked on your compass, then destroy it with Dynamite to recover an EXO Chip.',
        },
        {
          title: 'Locate the MAT',
          text: 'Trigger Tracing the Transmission in your mission log. Follow the blue compass icon with the white bulb to the MAT.',
        },
        {
          title: 'Slot the Chip',
          text: 'At the MAT, open your mission log to progress the objective, then slot the EXO Chip into the top socket.',
        },
        {
          title: 'Feed the MAT',
          text: 'Provide each requested material over the consecutive analysis missions, then activate the MAT.',
        },
        {
          title: 'Claim the Mission',
          text: 'Return to a Landing Pad and claim the mission rewards.',
        },
      ],
      resourceSections: [
        {
          title: 'Resource Requirements',
          materials: [
            material('Copper', 2),
            material('Zinc', 2),
            material('Plastic', 2),
            material('Aluminum Alloy', 2),
          ],
        },
      ],
      rewards: ['Hoverboard', 'Hoverboard Schematic', 'QT-RTG'],
    },
  },
  {
    id: 'vesania-mat-vtol',
    title: 'Vesania MAT VTOL',
    tag: ['Quests', 'Vesania'],
    tone: 'teal',
    size: { columns: 2, rows: 4 },
    quest: {
      summary:
        'The Material Analysis Transmitter questline on Vesania rewards you with the VTOL and its schematic. Start by blowing up the Vehicle Data Recorder with Dynamite, then slot an EXO Chip into the MAT revealed on your compass.',
      resourceSections: [
        {
          title: 'Part 1: What the Thrust & Substance Selection',
          description: 'Slot the initial resources into the MAT.',
          materials: [
            material('Hydrogen', '2 full'),
            material('Nitrogen', '2 full'),
            material('Graphite', 2),
            material('Titanium', 2),
            material('Tungsten', 2),
          ],
        },
        {
          title: 'Part 2: Further Refinement',
          description: 'After the initial turn-in, complete the next mission with refined materials.',
          materials: [
            material('Silicone', 2),
            material('Tungsten Carbide', 2),
          ],
        },
        {
          title: 'Part 3: Finished Product',
          description: 'Submit the final chips, then interact with the MAT to complete the chain.',
          materials: [material('EXO Chip', 3)],
        },
      ],
      rewards: ['VTOL', 'VTOL Schematic', '2 Hydrazine Fuel Canisters'],
    },
  },
  {
    id: 'planetary-navigation-atlas',
    title: 'Planetary Navigation Atlas',
    tag: ['Planets', 'Navigation'],
    tone: 'violet',
    size: { columns: 2, rows: 2 },
    image: planetaryNavigationAtlas,
    imageAlt: 'Planetary navigation atlas',
  },
    {
    id: 'astroneer-system-map',
    title: 'Astroneer System Map',
    tag: ['Planets', 'Navigation'],
    tone: 'teal',
    size: { columns: 2, rows: 2 },
    image: astroneerSystemMap,
    imageAlt: 'Astroneer System Map',
  },
  {
    id: 'nanocarbon',
    title: 'Nanocarbon Farm Notes',
    tag: 'Automation',
    tone: 'teal',
    size: { columns: 1, rows: 1 },
    notes: [
      'Vesania is strong for the automated farm because most required gases are present.',
      'Route ammonium, graphite, titanite, organic, and hematite into storage buffers.',
      'Use filtered auto arms between chemistry labs, smelters, and storage.',
    ],
  },
  {
    id: 'storage',
    title: 'Auto Sorting Loop',
    tag: 'Automation',
    tone: 'gray',
    size: { columns: 1, rows: 1 },
    notes: [
      'A arms load resources onto X platforms, then turn off.',
      'B arms stay on and pull filtered resources away from X platforms.',
      'C arms move resources from X to Y platforms.',
      'D arms stay on and pull filtered resources away from Y platforms.',
    ],
  },
  {
    id: 'megatech',
    title: 'Megatech Start Path',
    tag: ['DLC', 'Megatech'],
    tone: 'cyan',
    size: { columns: 2, rows: 4 },
    items: [
      {
        type: 'label',
        text: 'DLS Mega-Printer Resources',
      },
      resourceAmount('49 Compound', 'Compound'),
      resourceAmount('29 Zinc', 'Zinc'),
      resourceAmount('23 Copper', 'Copper'),
      resourceAmount('7 Steel', 'Steel'),
      {
        type: 'label',
        text: 'Mission-Gated Materials',
      },
      resource('Rubber'),
      resource('Plastic'),
    ],
    notes: [
      'Complete Unearthed: print an Extractor and extract a resource nugget.',
      'Complete Forward Progress: place a Shelter and Landing Pad on another planet.',
      'Large Scale Learning unlocks the Distribution Launcher System construction site.',
      'Deploy the Construction Anchor into a Mega-Printer Platform, then feed all DLS resources and power.',
      'Use the DLS to launch Construction Anchors to other planets via Construction Anchor Landing Pads.',
      'Intermodal Terminal path also needs Rubberstamp and Materials Matters.',
      'Museum path also needs Take a Byte and Here We Go Sampling.',
      'Orbital Platform anchor unlocks after building and fully upgrading at least one other Megastructure.',
    ],
  },
  {
    id: 'biodome-stage-1',
    title: 'Biodome Stage 1',
    tag: ['Megastructure', 'Biodome'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Resin', 100),
      material('Organic', 150),
      material('Steel', 30),
      material('Glass', 40),
      material('Ammonium', 40),
    ],
  },
  {
    id: 'biodome-stage-2',
    title: 'Biodome Stage 2',
    tag: ['Megastructure', 'Biodome'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Resin', 100),
      material('Graphene', 20),
      material('Aluminum Alloy', 20),
      material('Glass', 75),
      material('Nitrogen', 80),
    ],
  },
  {
    id: 'biodome-stage-3',
    title: 'Biodome Stage 3',
    tag: ['Megastructure', 'Biodome'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Resin', 150),
      material('Rubber', 20),
      material('Plastic', 20),
      material('Glass', 50),
    ],
  },
  {
    id: 'distribution-launcher-system',
    title: 'Distribution Launcher System',
    tag: ['Megastructure', 'DLS'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Compound', 49),
      material('Zinc', 29),
      material('Copper', 23),
      material('Steel', 7),
    ],
  },
  {
    id: 'intermodal-terminal',
    title: 'Intermodal Terminal',
    tag: ['Megastructure', 'Terminal'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Resin', 50),
      material('Aluminum', 20),
      material('Ceramic', 10),
      material('Steel', 5),
      material('Titanium Alloy', 2),
    ],
  },
  {
    id: 'museum-stage-1',
    title: 'Museum Stage 1',
    tag: ['Megastructure', 'Museum'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Compound', 200),
      material('Copper', 30),
      material('Glass', 30),
      material('Silicone', 15),
      material('Titanium Alloy', 10),
    ],
  },
  {
    id: 'museum-stage-2',
    title: 'Museum Stage 2',
    tag: ['Megastructure', 'Museum'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Compound', 50),
      material('Silicone', 30),
      material('Rubber', 30),
      material('Aluminum', 20),
      material('EXO Chip', 5),
    ],
  },
  {
    id: 'orbital-platform-stage-1',
    title: 'Orbital Platform Stage 1',
    tag: ['Megastructure', 'Orbital'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Resin', 250),
      material('Aluminum Alloy', 50),
      material('Titanium', 50),
      material('Steel', 20),
      material('Silicone', 10),
    ],
  },
  {
    id: 'orbital-platform-stage-2',
    title: 'Orbital Platform Stage 2',
    tag: ['Megastructure', 'Orbital'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Compound', 150),
      material('Aluminum', 50),
      material('Copper', 50),
      material('Titanium Alloy', 10),
      material('EXO Chip', 5),
    ],
  },
  {
    id: 'orbital-platform-stage-3',
    title: 'Orbital Platform Stage 3',
    tag: ['Megastructure', 'Orbital'],
    tone: 'cyan',
    size: { columns: 1, rows: 1 },
    materialList: [
      material('Compound', 200),
      material('Steel', 75),
      material('Astronium', 30),
      material('Nanocarbon Alloy', 20),
      material('EXO Chip', 2),
    ],
  },
]
