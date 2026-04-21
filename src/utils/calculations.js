import {
  MATERIALS,
  COPPER_PROTECTION,
  ALUMINUM_PROTECTION,
  BREAKER_SECTION_MAP,
  MOCK_CABLES,
  WIRE_SECTIONS,
  LENGTH_COLUMNS,
} from '../data/constants';

/**
 * Perform all calculations for a given material's constants.
 * Returns null for wire/VD/Pcable if Snorm not provided.
 */
function calcForMaterial(mat, inputs) {
  const { P, Vsource, dVmax, T, L, Snorm } = inputs;
  const { rho20, alpha, beta, gamma } = mat;

  // 1. Calculated Current
  const I = P / Vsource;

  // 2. Max Resistance without losses
  const Rmax = dVmax / I; // Ω

  // 3. Power Loss
  const Ploss = I * I * Rmax;

  // 4. Current with losses
  const Iloss = (P + Ploss) / Vsource;

  // 5. Max Resistance with losses (mΩ)
  const Rloss = (dVmax / Iloss) * 1000;

  // 6. Wire Section for Voltage Drop (mm²)
  const SdV = (2 * rho20 * (1 + alpha * (T - 20)) * L * 1000) / Rloss;

  // 7–9 only if Snorm provided
  let Rwire = null, dVcalc = null, Pcable = null;

  if (Snorm && Snorm > 0) {
    // 7. Wire Resistance (mΩ)
    Rwire = (2 * 1000 * rho20 * (1 + alpha * (T - 20)) * L) / Snorm;

    // 8. Calculated Voltage Drop
    // Kt = 1 if Vsource - dVmax > 35.99, else 0
    const Kt = (Vsource - dVmax) > 35.99 ? 1 : 0;
    dVcalc = ((P * (1 + beta * dVmax)) / Vsource) *
             (2 * rho20 * (1 + alpha * (T - 20)) * L / Snorm) * Kt;

    // 9. Real Cable Power Loss (W)
    Pcable = dVcalc * I;
  }

  return { I, Rmax, Ploss, Iloss, Rloss, SdV, Rwire, dVcalc, Pcable };
}

/**
 * Get the protection table for the given material.
 */
function getProtectionTable(material) {
  return material === 'Copper' ? COPPER_PROTECTION : ALUMINUM_PROTECTION;
}

/**
 * Get minimum wire section based on Iloss.
 */
export function getMinSection(Iloss) {
  for (const row of BREAKER_SECTION_MAP) {
    if (Iloss < row.maxIloss) return row;
  }
  return BREAKER_SECTION_MAP[BREAKER_SECTION_MAP.length - 1];
}

/**
 * Build cable protection filtered table (rows where breaker > Iloss AND fuse > Iloss)
 */
function buildProtectionTable(material, Iloss) {
  const table = getProtectionTable(material);
  return table.filter(row => row.breaker > Iloss && row.fuse > Iloss);
}

/**
 * Build voltage drop matrix.
 * Rows = wire sections that pass protection filter
 * Cols = LENGTH_COLUMNS
 */
function buildVoltageDropTable(material, inputs, Iloss) {
  const { P, Vsource, dVmax, T } = inputs;
  const { rho20, alpha, beta, gamma } = MATERIALS[material];

  // Eligible sections from protection table
  const protTable = buildProtectionTable(material, Iloss);
  const eligibleSections = protTable.map(r => r.section);

  return eligibleSections.map(section => {
    const lengths = LENGTH_COLUMNS.map(L => {
      const Kt = (Vsource - dVmax) > 35.99 ? 1 : 0;
      const vd = ((P * (1 + beta * dVmax)) / Vsource) *
                  (2 * rho20 * (1 + alpha * (T - 20)) * L / section) * Kt;
      return { L, vd, pass: vd < dVmax };
    });

    // Max length
    const Lmax = (dVmax * section) /
                 ((P / Vsource) * 2 * rho20 * (1 + gamma * (T - 20)));

    return { section, lengths, Lmax };
  });
}

/**
 * Get cable suggestions from mock catalog.
 */
function getCableSuggestions(material, minSection, cores) {
  return MOCK_CABLES.filter(c => {
    if (c.material !== material) return false;
    if (c.section < minSection) return false;
    if (cores && cores !== '' && cores !== 'Any') {
      if (c.cores !== parseInt(cores)) return false;
    }
    return true;
  });
}

/**
 * Main calculation function. Returns full results object.
 */
export function calculate(inputs) {
  const { material, P, Vsource, dVmax, T, L, Snorm, cores } = inputs;

  const mat = MATERIALS[material];

  // Calculate for selected material
  const results = calcForMaterial(mat, inputs);

  // Protection table filtered
  const filteredProtection = buildProtectionTable(material, results.Iloss);

  // Voltage drop table
  const voltageDropTable = buildVoltageDropTable(material, inputs, results.Iloss);

  // Min section
  const minSectionRow = getMinSection(results.Iloss);

  // Cable suggestions
  const suggestions = getCableSuggestions(material, minSectionRow.minSection, cores);

  return {
    inputs,
    results,
    filteredProtection,
    voltageDropTable,
    minSectionRow,
    suggestions,
  };
}

/**
 * Format a number to N decimal places, returning '—' for null/undefined.
 */
export function fmt(val, decimals = 3) {
  if (val === null || val === undefined || isNaN(val)) return '—';
  return Number(val).toFixed(decimals);
}
