export const reportMeta = {
  title: "EJMA 10th Edition Report",
};

export const contactDetails = {
  rows: [
    { label: "Customer",      value: "Galiakotwala Engineering Company Pvt. Ltd." },
    { label: "Project Name",  value: "Technical Re-Equipment Production & Technological Area" },
    { label: "Project Desc.", value: 'SK-20 OPO "Sulfuric Acid Production Site"' },
    { label: "End User",      value: 'Charitable Foundation JSC "Apatit" SKP SK-20/1' },
    { label: "Consultant",    value: "Galiakotwala Technical Services" },
    { label: "PMC",           value: "Chem. composition%: 4.76 - SO2, 7.3 - SO3, 5.96 - O2; 81.97 - N2" },
  ],
  // These rows are split left | right
  splitRows: [
    {
      left:  { label: "Bellows Type", value: "Single | Unreinforced" },
      right: { label: "Drawing No",   value: "REPL-DRG-0191-001-R0" },
    },
    {
      left:  { label: "Item No",  value: "Gas Duct: 2320x10 - 12Х18Н10Т" },
      right: { label: "Calculation No", value: "REPL/2024/2057-R0" },
    },
    {
      left:  { label: "Bellows No", value: "2320ID-UEJ-100-WWL" },
      right: { label: "Calculation By", value: "Bhavin Siddhpura" },
    },
  ],
};

// SECTION 2 — Design Parameters

export const designParameters = [
  {
    left:  { label: "Internal Design temperature", symbol: "T",  value: "620",  unit: "°C"  },
    right: { label: "Bellows Heat Treatment",       symbol: "",   value: "No",   unit: ""    },
  },
  {
    left:  { label: "Internal Design Pressure.",   symbol: "P",  value: "0.1",  unit: "MPa" },
    right: { label: "Bellows Preset",               symbol: "",   value: "No",   unit: ""    },
  },
  {
    left:  { label: "Add. Fatigue Safety Factor",  symbol: "",   value: "1",    unit: ""    },
    right: { label: "Bellows Weld Factor",          symbol: "Cwb", value: "0.7", unit: ""   },
  },
  {
    left:  { label: "Required Fatigue Cycles",     symbol: "",   value: "1000", unit: "Nos" },
    right: { label: "Collar Weld Factor",           symbol: "Cwc", value: "0.7", unit: ""   },
  },
];

// SECTION 3 — Thermal Movement

export const thermalMovement = {
  columns: ["Condition 1", "Condition 2"],
  rows: [
    {
      label: "Axial Movement",
      symbol: "x",
      cond1: { value: "125", qualifier: "Extension" },
      cond2: { value: "-0",  qualifier: "Compression" },
      unit: "mm",
    },
    {
      label: "Lateral Movement",
      symbol: "y",
      cond1: { value: "0",  qualifier: "In Plan"  },
      cond2: { value: "0",  qualifier: "Out Plan" },
      unit: "mm",
    },
    {
      label: "Angular Movement",
      symbol: "Θ",
      cond1: { value: "0", qualifier: "" },
      cond2: { value: "0", qualifier: "" },
      unit: "Degree",
    },
  ],
};


// SECTION 4 — Dimensions

export const dimensions = [
  {
    left:  { label: "Bellows ID",               symbol: "",    value: "2320",    unit: "mm"   },
    right: { label: "Tangent Length",            symbol: "Lt",  value: "25",      unit: "mm"   },
  },
  {
    left:  { label: "Bellows Outside Diameter", symbol: "",    value: "2422.54", unit: "mm"   },
    right: { label: "Collar Length",             symbol: "Lc",  value: "0",       unit: "mm"   },
  },
  {
    left:  { label: "No. of Convolution",       symbol: "N",   value: "9",       unit: "Nos"  },
    right: { label: "Collar Thickness",          symbol: "tc",  value: "0",       unit: "mm"   },
  },
  {
    left:  { label: "Layer Thickness",          symbol: "t",   value: "1.27",    unit: "mm"   },
    right: { label: "Collar Area",              symbol: "Atc", value: "0",       unit: "mm²"  },
  },
  {
    left:  { label: "No. of Layers",            symbol: "n",   value: "1",       unit: "No"   },
    right: { label: "Center Spool Length",       symbol: "",    value: "0",       unit: "mm"   },
  },
  {
    left:  { label: "Mean Radius",              symbol: "rm",  value: "12.5",    unit: "mm"   },
    right: { label: "Center Spool Mass",         symbol: "Wcs", value: "0",       unit: "Kgs"  },
  },
  {
    left:  { label: "Convolution Pitch",        symbol: "q",   value: "50",      unit: "mm"   },
    right: { label: "Center Spool Angle",        symbol: "θu",  value: "0",       unit: "Deg." },
  },
  {
    left:  { label: "Convolution Depth",        symbol: "w",   value: "50",      unit: "mm"   },
    right: { label: "Pipe End Length",           symbol: "",    value: "100",     unit: "mm"   },
  },
  {
    left:  { label: "Tangent End ID",           symbol: "Db",  value: "2320",    unit: "mm"   },
    right: { label: "Pipe End Thickness",        symbol: "tpe", value: "10",      unit: "mm"   },
  },
];


// SECTION 5 — Material

export const material = [
  {
    col1: { label: "Bellows Element", value: "Inconel 625"      },
    col2: { label: "Center Spool",    value: "N.A"              },
  },
  {
    col1: { label: "Collar",          value: "N.A"              },
    col2: { label: "Bellows in Creep Range", value: "No"        },
  },
  {
    col1: { label: "Pipe End",        value: "SA 240 TYPE 304L" },
    col2: { label: "Bellows Material Yield", value: "414", unit: "MPa" },
  },
];


// PAGE 1 — bottom four rows (Cd, Cf, Cp, Ku)
export const resultSummaryPage1 = [
  {
    type: "factor",
    rows: [
      { symbol: "Cd", value: "1.7048" },
      { symbol: "Cf", value: "1.7033" },
      { symbol: "Cp", value: "0.6634" },
    ],
    description:
      "Factor used in specific design calculation to relate U–shaped bellows convolutions segment behaviour to simple strip beam",
  },
  {
    type: "factor",
    rows: [
      { symbol: "Ku", value: "N.A" },
    ],
    description:
      "Factor establishing relationship between equivalent axial displacement per convolution due to lateral deflection and the ration",
  },
];

// PAGE 2 — full Result / Summary
export const resultSummaryPage2 = [
  // Stress rows — symbol | description | value | unit
  { type: "stress", symbol: "S1",  description: "Bellows Tangent Circumferential Membrane Stress Due to Pressure",  value: "28.0563",     unit: "MPa" },
  { type: "stress", symbol: "S'1", description: "Collar Circumferential Membrane Stress Due to Pressure",           value: "N.A.",        unit: "MPa" },
  { type: "stress", symbol: "S2",  description: "Bellows Circumferential Membrane Stress Due to Pressure",          value: "46.9124",     unit: "MPa" },
  { type: "stress", symbol: "S3",  description: "Bellows Meridional Membrane Stress Due to Pressure",               value: "1.9901",      unit: "MPa" },
  { type: "stress", symbol: "S4",  description: "Bellows Meridional Bending Stress Due to Pressure",                value: "52.5494",     unit: "MPa" },
  { type: "stress", symbol: "S5",  description: "Bellows Meridional Membrane Stress Due to Deflection",             value: "10.6543",     unit: "MPa" },
  { type: "stress", symbol: "S6",  description: "Bellows Meridional Bending Stress Due to Deflection",              value: "1412.3173",   unit: "MPa" },

  // General param rows — label | condition | symbol | value | unit
  { type: "param", label: "Bellows Allowable Stress",      condition: "",           symbol: "Sab", value: "147.2",        unit: "MPa"       },
  { type: "param", label: "Bellows E at temperature",      condition: "",           symbol: "Eb",  value: "170800",       unit: "MPa"       },
  { type: "param", label: "Bellows Yield at temperature",  condition: "",           symbol: "Sy",  value: "409.203",      unit: "MPa"       },
  { type: "param", label: "Rated Max Axial Movement",      condition: "",           symbol: "ec",  value: "213.57",       unit: "mm"        },
  { type: "param", label: "Rated Max Axial Movement",      condition: "",           symbol: "ee",  value: "225",          unit: "mm"        },
  { type: "param", label: "Total Equiv. Axial Movement",   condition: "",           symbol: "",    value: "125.0001",     unit: "mm"        },
  { type: "param", label: "Axial Spring Rate",             condition: "",           symbol: "fiu", value: "712.2796",     unit: "N/mm"      },
  { type: "param", label: "Lateral Spring Rate",           condition: "condition 1", symbol: "Vl", value: "N.A.",         unit: "N/mm"      },
  { type: "param", label: "Lateral Spring Rate",           condition: "condition 2", symbol: "Vl", value: "N.A",          unit: "N/mm"      },
  { type: "param", label: "Bending Spring Rate",           condition: "condition 1", symbol: "Mθ", value: "0",            unit: "N.m / Deg." },
  { type: "param", label: "Bending Spring Rate",           condition: "condition 2", symbol: "Mθ", value: "0",            unit: "N.m / Deg." },
  { type: "param", label: "Inplane Instability",           condition: "",           symbol: "Psi", value: "0.3846",       unit: "MPa"       },
  { type: "param", label: "Column Instability",            condition: "condition 1", symbol: "Psc", value: "1.6907",      unit: "MPa"       },
  { type: "param", label: "Column Instability",            condition: "condition 2", symbol: "Psc", value: "1.6907",      unit: "MPa"       },
  { type: "param", label: "Allowed Cycle",                 condition: "",           symbol: "Nc",  value: "27496",        unit: "Nos."      },
  { type: "param", label: "Bellows Length",                condition: "",           symbol: "Le",  value: "500",          unit: "mm"        },
  { type: "param", label: "Bellows Convoluted Length",     condition: "",           symbol: "Lb",  value: "450",          unit: "mm"        },
  { type: "param", label: "Bellows Length",                condition: "",           symbol: "Lu",  value: "0",            unit: "mm"        },
  { type: "param", label: "Total Length",                  condition: "",           symbol: "",    value: "650",          unit: "mm"        },
  { type: "param", label: "Thickness",                     condition: "",           symbol: "tp",  value: "1.2562",       unit: "mm"        },
  { type: "param", label: "Effective Area",                condition: "",           symbol: "Ae",  value: "4416232.1506", unit: "mm²"       },
  { type: "param", label: "Thrust Force",                  condition: "",           symbol: "",    value: "441.6232",     unit: "kN"        },
];


// SECTION 7 — Evaluation

export const evaluation = {
  text: "Bellows element is equal or stronger than weld ends/pipe ends against vacuum.",
};
