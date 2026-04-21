// ─── Material Constants ───────────────────────────────────────────────────────
export const MATERIALS = {
  Copper: {
    rho20: 0.0171,   // Ω·mm²/m
    alpha: 0.00393,  // /°C
    beta: 0.0208,
    gamma: 0.004,
  },
  Aluminum: {
    rho20: 0.0279,
    alpha: 0.004308,
    beta: 0.0208,
    gamma: 0.004308,
  },
};

// ─── Normalized Wire Sections ─────────────────────────────────────────────────
export const WIRE_SECTIONS = [2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185];

// ─── Cable Length columns for VD table ───────────────────────────────────────
export const LENGTH_COLUMNS = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200];

// ─── Voltage source options ───────────────────────────────────────────────────
export const VSOURCE_OPTIONS = [42, 43, 48, 55];

// ─── Temperature options ──────────────────────────────────────────────────────
export const TEMP_OPTIONS = [30, 45, 55, 70, 80];

// ─── Cable Protection Tables ──────────────────────────────────────────────────
// [section, maxCurrent_90C_ERP, maxCurrent_70C_PVC, meltingFuse, breakerCurve]
export const COPPER_PROTECTION = [
  { section: 2.5,  erp90: 33,  pvc70: 27,  fuse: 16,  breaker: 20  },
  { section: 4,    erp90: 45,  pvc70: 36,  fuse: 25,  breaker: 32  },
  { section: 6,    erp90: 58,  pvc70: 46,  fuse: 32,  breaker: 40  },
  { section: 10,   erp90: 80,  pvc70: 63,  fuse: 50,  breaker: 63  },
  { section: 16,   erp90: 107, pvc70: 85,  fuse: 63,  breaker: 80  },
  { section: 25,   erp90: 138, pvc70: 112, fuse: 80,  breaker: 100 },
  { section: 35,   erp90: 171, pvc70: 138, fuse: 100, breaker: 125 },
  { section: 50,   erp90: 209, pvc70: 168, fuse: 132, breaker: 150 },
  { section: 70,   erp90: 269, pvc70: 213, fuse: 165, breaker: 180 },
  { section: 95,   erp90: 328, pvc70: 258, fuse: 197, breaker: 220 },
  { section: 120,  erp90: 382, pvc70: 299, fuse: 235, breaker: 250 },
  { section: 150,  erp90: 441, pvc70: 344, fuse: 250, breaker: 325 },
  { section: 185,  erp90: 506, pvc70: 392, fuse: 300, breaker: 380 },
];

export const ALUMINUM_PROTECTION = [
  { section: 2.5,  erp90: 26,  pvc70: 21,  fuse: 16,  breaker: 20  },
  { section: 4,    erp90: 35,  pvc70: 28,  fuse: 25,  breaker: 32  },
  { section: 6,    erp90: 45,  pvc70: 36,  fuse: 32,  breaker: 40  },
  { section: 10,   erp90: 62,  pvc70: 49,  fuse: 50,  breaker: 63  },
  { section: 16,   erp90: 84,  pvc70: 66,  fuse: 63,  breaker: 80  },
  { section: 25,   erp90: 101, pvc70: 83,  fuse: 80,  breaker: 100 },
  { section: 35,   erp90: 126, pvc70: 103, fuse: 100, breaker: 125 },
  { section: 50,   erp90: 154, pvc70: 125, fuse: 132, breaker: 150 },
  { section: 70,   erp90: 198, pvc70: 160, fuse: 165, breaker: 180 },
  { section: 95,   erp90: 241, pvc70: 195, fuse: 197, breaker: 220 },
  { section: 120,  erp90: 280, pvc70: 226, fuse: 235, breaker: 250 },
  { section: 150,  erp90: 324, pvc70: 261, fuse: 250, breaker: 325 },
  { section: 185,  erp90: 371, pvc70: 298, fuse: 300, breaker: 380 },
];

// ─── Breaker Curve → Minimum Section mapping ──────────────────────────────────
export const BREAKER_SECTION_MAP = [
  { maxIloss: 20,  breaker: 20,  minSection: 2.5 },
  { maxIloss: 32,  breaker: 32,  minSection: 4   },
  { maxIloss: 40,  breaker: 40,  minSection: 6   },
  { maxIloss: 63,  breaker: 63,  minSection: 10  },
  { maxIloss: 80,  breaker: 80,  minSection: 16  },
  { maxIloss: 100, breaker: 100, minSection: 25  },
  { maxIloss: 125, breaker: 125, minSection: 35  },
  { maxIloss: 150, breaker: 150, minSection: 50  },
  { maxIloss: 180, breaker: 180, minSection: 70  },
  { maxIloss: 220, breaker: 220, minSection: 95  },
  { maxIloss: 250, breaker: 250, minSection: 120 },
  { maxIloss: 325, breaker: 325, minSection: 150 },
  { maxIloss: 380, breaker: 380, minSection: 185 },
];

// ─── Mock Cable Catalog ───────────────────────────────────────────────────────
export const MOCK_CABLES = [
  // Copper 2-core
  { siCode: 'NK-CU-2.5-2C',  description: '2×2.5mm² Copper Power Cable, 90°C XLPE, 0.6/1kV', material: 'Copper',   section: 2.5,  cores: 2 },
  { siCode: 'NK-CU-4-2C',    description: '2×4mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',   material: 'Copper',   section: 4,    cores: 2 },
  { siCode: 'NK-CU-6-2C',    description: '2×6mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',   material: 'Copper',   section: 6,    cores: 2 },
  { siCode: 'NK-CU-10-2C',   description: '2×10mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 10,   cores: 2 },
  { siCode: 'NK-CU-16-2C',   description: '2×16mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 16,   cores: 2 },
  { siCode: 'NK-CU-25-2C',   description: '2×25mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 25,   cores: 2 },
  { siCode: 'NK-CU-35-2C',   description: '2×35mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 35,   cores: 2 },
  { siCode: 'NK-CU-50-2C',   description: '2×50mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 50,   cores: 2 },
  { siCode: 'NK-CU-70-2C',   description: '2×70mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 70,   cores: 2 },
  { siCode: 'NK-CU-95-2C',   description: '2×95mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 95,   cores: 2 },
  { siCode: 'NK-CU-120-2C',  description: '2×120mm² Copper Power Cable, 90°C XLPE, 0.6/1kV', material: 'Copper',   section: 120,  cores: 2 },
  { siCode: 'NK-CU-150-2C',  description: '2×150mm² Copper Power Cable, 90°C XLPE, 0.6/1kV', material: 'Copper',   section: 150,  cores: 2 },
  { siCode: 'NK-CU-185-2C',  description: '2×185mm² Copper Power Cable, 90°C XLPE, 0.6/1kV', material: 'Copper',   section: 185,  cores: 2 },
  // Copper 3-core
  { siCode: 'NK-CU-2.5-3C',  description: '3×2.5mm² Copper Power Cable, 70°C PVC, 0.6/1kV',  material: 'Copper',   section: 2.5,  cores: 3 },
  { siCode: 'NK-CU-4-3C',    description: '3×4mm² Copper Power Cable, 70°C PVC, 0.6/1kV',    material: 'Copper',   section: 4,    cores: 3 },
  { siCode: 'NK-CU-6-3C',    description: '3×6mm² Copper Power Cable, 70°C PVC, 0.6/1kV',    material: 'Copper',   section: 6,    cores: 3 },
  { siCode: 'NK-CU-10-3C',   description: '3×10mm² Copper Power Cable, 70°C PVC, 0.6/1kV',   material: 'Copper',   section: 10,   cores: 3 },
  { siCode: 'NK-CU-16-3C',   description: '3×16mm² Copper Power Cable, 70°C PVC, 0.6/1kV',   material: 'Copper',   section: 16,   cores: 3 },
  { siCode: 'NK-CU-25-3C',   description: '3×25mm² Copper Power Cable, 70°C PVC, 0.6/1kV',   material: 'Copper',   section: 25,   cores: 3 },
  { siCode: 'NK-CU-35-3C',   description: '3×35mm² Copper Power Cable, 70°C PVC, 0.6/1kV',   material: 'Copper',   section: 35,   cores: 3 },
  { siCode: 'NK-CU-50-3C',   description: '3×50mm² Copper Power Cable, 70°C PVC, 0.6/1kV',   material: 'Copper',   section: 50,   cores: 3 },
  { siCode: 'NK-CU-70-3C',   description: '3×70mm² Copper Power Cable, 70°C PVC, 0.6/1kV',   material: 'Copper',   section: 70,   cores: 3 },
  { siCode: 'NK-CU-95-3C',   description: '3×95mm² Copper Power Cable, 70°C PVC, 0.6/1kV',   material: 'Copper',   section: 95,   cores: 3 },
  { siCode: 'NK-CU-120-3C',  description: '3×120mm² Copper Power Cable, 70°C PVC, 0.6/1kV',  material: 'Copper',   section: 120,  cores: 3 },
  // Copper 4-core
  { siCode: 'NK-CU-4-4C',    description: '4×4mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',   material: 'Copper',   section: 4,    cores: 4 },
  { siCode: 'NK-CU-6-4C',    description: '4×6mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',   material: 'Copper',   section: 6,    cores: 4 },
  { siCode: 'NK-CU-10-4C',   description: '4×10mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 10,   cores: 4 },
  { siCode: 'NK-CU-16-4C',   description: '4×16mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 16,   cores: 4 },
  { siCode: 'NK-CU-25-4C',   description: '4×25mm² Copper Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Copper',   section: 25,   cores: 4 },
  // Aluminum 2-core
  { siCode: 'NK-AL-2.5-2C',  description: '2×2.5mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV', material: 'Aluminum', section: 2.5,  cores: 2 },
  { siCode: 'NK-AL-4-2C',    description: '2×4mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV',   material: 'Aluminum', section: 4,    cores: 2 },
  { siCode: 'NK-AL-6-2C',    description: '2×6mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV',   material: 'Aluminum', section: 6,    cores: 2 },
  { siCode: 'NK-AL-10-2C',   description: '2×10mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Aluminum', section: 10,   cores: 2 },
  { siCode: 'NK-AL-16-2C',   description: '2×16mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Aluminum', section: 16,   cores: 2 },
  { siCode: 'NK-AL-25-2C',   description: '2×25mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Aluminum', section: 25,   cores: 2 },
  { siCode: 'NK-AL-35-2C',   description: '2×35mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Aluminum', section: 35,   cores: 2 },
  { siCode: 'NK-AL-50-2C',   description: '2×50mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Aluminum', section: 50,   cores: 2 },
  { siCode: 'NK-AL-70-2C',   description: '2×70mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Aluminum', section: 70,   cores: 2 },
  { siCode: 'NK-AL-95-2C',   description: '2×95mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV',  material: 'Aluminum', section: 95,   cores: 2 },
  { siCode: 'NK-AL-120-2C',  description: '2×120mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV', material: 'Aluminum', section: 120,  cores: 2 },
  { siCode: 'NK-AL-150-2C',  description: '2×150mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV', material: 'Aluminum', section: 150,  cores: 2 },
  { siCode: 'NK-AL-185-2C',  description: '2×185mm² Aluminum Power Cable, 90°C XLPE, 0.6/1kV', material: 'Aluminum', section: 185,  cores: 2 },
  // Aluminum 3-core
  { siCode: 'NK-AL-4-3C',    description: '3×4mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',    material: 'Aluminum', section: 4,    cores: 3 },
  { siCode: 'NK-AL-6-3C',    description: '3×6mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',    material: 'Aluminum', section: 6,    cores: 3 },
  { siCode: 'NK-AL-10-3C',   description: '3×10mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',   material: 'Aluminum', section: 10,   cores: 3 },
  { siCode: 'NK-AL-16-3C',   description: '3×16mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',   material: 'Aluminum', section: 16,   cores: 3 },
  { siCode: 'NK-AL-25-3C',   description: '3×25mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',   material: 'Aluminum', section: 25,   cores: 3 },
  { siCode: 'NK-AL-35-3C',   description: '3×35mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',   material: 'Aluminum', section: 35,   cores: 3 },
  { siCode: 'NK-AL-50-3C',   description: '3×50mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',   material: 'Aluminum', section: 50,   cores: 3 },
  { siCode: 'NK-AL-70-3C',   description: '3×70mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',   material: 'Aluminum', section: 70,   cores: 3 },
  { siCode: 'NK-AL-95-3C',   description: '3×95mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',   material: 'Aluminum', section: 95,   cores: 3 },
  { siCode: 'NK-AL-120-3C',  description: '3×120mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',  material: 'Aluminum', section: 120,  cores: 3 },
  { siCode: 'NK-AL-150-3C',  description: '3×150mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',  material: 'Aluminum', section: 150,  cores: 3 },
  { siCode: 'NK-AL-185-3C',  description: '3×185mm² Aluminum Power Cable, 70°C PVC, 0.6/1kV',  material: 'Aluminum', section: 185,  cores: 3 },
];
