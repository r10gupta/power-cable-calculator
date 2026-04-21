import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { LENGTH_COLUMNS } from '../data/constants';
import { fmt } from './calculations';

const NOKIA_BLUE = [18, 65, 145];
const NOKIA_CYAN = [0, 184, 241];
const DARK_BG = [10, 15, 30];

export function exportToPDF(calcResults) {
  const { inputs, results, filteredProtection, voltageDropTable, minSectionRow, suggestions } = calcResults;

  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // ── Header ─────────────────────────────────────────────────────────────────
  doc.setFillColor(...NOKIA_BLUE);
  doc.rect(0, 0, pageW, 22, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('NOKIA', 14, 13);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('DC Power Cable Calculator — Report', 40, 13);

  // Right side header info
  doc.setFontSize(8);
  const now = new Date().toLocaleString();
  doc.text(`Generated: ${now}`, pageW - 14, 9, { align: 'right' });
  doc.text(`Project: ${inputs.projectName || '—'}`, pageW - 14, 15, { align: 'right' });

  // ── Input Summary ──────────────────────────────────────────────────────────
  let y = 30;
  doc.setTextColor(...NOKIA_BLUE);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Input Parameters', 14, y);

  const inputRows = [
    ['Material', inputs.material],
    ['Power Consumption (P)', `${inputs.P} W`],
    ['DC Voltage Source (Vsource)', `${inputs.Vsource} V`],
    ['Max Allowed Voltage Drop (ΔVmax)', `${inputs.dVmax} V`],
    ['Temperature (T)', `${inputs.T} °C`],
    ['Single Cable Length (L)', `${inputs.L} m`],
    ['Normalized Wire Section (Snorm)', inputs.Snorm ? `${inputs.Snorm} mm²` : 'Not provided'],
    ['No. of Cores', inputs.cores || 'Any'],
  ];

  autoTable(doc, {
    startY: y + 4,
    head: [['Parameter', 'Value']],
    body: inputRows,
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: NOKIA_BLUE, textColor: 255, fontStyle: 'bold' },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 80 } },
    margin: { left: 14 },
    tableWidth: 140,
  });

  // ── Calculated Results ─────────────────────────────────────────────────────
  const r = results;
  const calcRows = [
    ['Calculated Current (I)', `${fmt(r.I, 3)} A`],
    ['Max Resistance without Losses (Rmax)', `${fmt(r.Rmax, 3)} Ω`],
    ['Power Loss (Ploss)', `${fmt(r.Ploss, 3)} W`],
    ['Current with Losses (Iloss)', `${fmt(r.Iloss, 3)} A`],
    ['Max Resistance with Losses (Rloss)', `${fmt(r.Rloss, 3)} mΩ`],
    ['Wire Section for Voltage Drop (SΔV)', `${fmt(r.SdV, 3)} mm²`],
  ];
  if (inputs.Snorm) {
    calcRows.push(
      ['Wire Resistance (Rwire)', `${fmt(r.Rwire, 3)} mΩ`],
      ['Calculated Voltage Drop (ΔVcalc)', `${fmt(r.dVcalc, 3)} V`],
      ['Real Cable Power Loss (Pcable)', `${fmt(r.Pcable, 3)} W`],
    );
  }

  const afterInputs = doc.lastAutoTable.finalY + 6;
  doc.setTextColor(...NOKIA_BLUE);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Calculated Results', 165, 30);

  autoTable(doc, {
    startY: 34,
    head: [['Parameter', 'Value']],
    body: calcRows,
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: NOKIA_BLUE, textColor: 255, fontStyle: 'bold' },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 90 } },
    margin: { left: 165 },
    tableWidth: 118,
  });

  // ── Min Section ────────────────────────────────────────────────────────────
  const afterCalc = Math.max(doc.lastAutoTable.finalY, afterInputs) + 8;
  doc.setFillColor(...NOKIA_BLUE);
  doc.roundedRect(14, afterCalc, 260, 10, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(
    `Minimum Wire Section: ${minSectionRow.minSection} mm²   |   Breaker Curve B/C: ${minSectionRow.breaker} A   |   Iloss: ${fmt(r.Iloss, 2)} A`,
    144, afterCalc + 6.5, { align: 'center' }
  );

  // ── Cable Protection Table ─────────────────────────────────────────────────
  let nextY = afterCalc + 16;
  doc.setTextColor(...NOKIA_BLUE);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Cable Protection Table', 14, nextY);

  autoTable(doc, {
    startY: nextY + 4,
    head: [['Section (mm²)', 'Max Current +90°C ERP (A)', 'Max Current +70°C PVC (A)', 'Melting Fuse gG/gL (A)', 'Breaker Curve B/C (A)']],
    body: filteredProtection.map(row => [row.section, row.erp90, row.pvc70, row.fuse, row.breaker]),
    theme: 'grid',
    styles: { fontSize: 8, cellPadding: 2, halign: 'center' },
    headStyles: { fillColor: NOKIA_BLUE, textColor: 255, fontStyle: 'bold', halign: 'center' },
    columnStyles: { 0: { fontStyle: 'bold' } },
    margin: { left: 14 },
  });

  // ── New Page: Voltage Drop Table ───────────────────────────────────────────
  doc.addPage();
  doc.setFillColor(...NOKIA_BLUE);
  doc.rect(0, 0, pageW, 14, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Voltage Drop @ Temperature Table', 14, 9);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(`T = ${inputs.T}°C | Material: ${inputs.material} | ΔVmax = ${inputs.dVmax} V`, pageW - 14, 9, { align: 'right' });

  const vdHead = [['Section (mm²)', ...LENGTH_COLUMNS.map(l => `${l} m`), 'Lmax (m)']];
  const vdBody = voltageDropTable.map(row => [
    `${row.section} mm²`,
    ...row.lengths.map(cell => `${fmt(cell.vd, 2)} ${cell.pass ? '✓' : '✗'}`),
    fmt(row.Lmax, 1),
  ]);

  autoTable(doc, {
    startY: 18,
    head: vdHead,
    body: vdBody,
    theme: 'grid',
    styles: { fontSize: 7, cellPadding: 1.5, halign: 'center' },
    headStyles: { fillColor: NOKIA_BLUE, textColor: 255, fontStyle: 'bold', halign: 'center', fontSize: 7 },
    columnStyles: { 0: { fontStyle: 'bold', halign: 'left' } },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index > 0 && data.column.index <= LENGTH_COLUMNS.length) {
        const txt = data.cell.raw || '';
        if (txt.includes('✓')) {
          data.cell.styles.textColor = [46, 168, 74];
        } else if (txt.includes('✗')) {
          data.cell.styles.textColor = [220, 53, 69];
        }
      }
    },
    margin: { left: 14, right: 14 },
  });

  // ── Cable Suggestions ──────────────────────────────────────────────────────
  if (suggestions.length > 0) {
    doc.addPage();
    doc.setFillColor(...NOKIA_BLUE);
    doc.rect(0, 0, pageW, 14, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Cable Suggestions', 14, 9);

    autoTable(doc, {
      startY: 18,
      head: [['SI Code', 'Description', 'Material', 'Section (mm²)', 'Cores']],
      body: suggestions.slice(0, 30).map(c => [c.siCode, c.description, c.material, c.section, c.cores]),
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: NOKIA_BLUE, textColor: 255, fontStyle: 'bold' },
      columnStyles: { 1: { cellWidth: 120 } },
      margin: { left: 14, right: 14 },
    });
  }

  // ── Footer on all pages ────────────────────────────────────────────────────
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFillColor(240, 242, 247);
    doc.rect(0, pageH - 10, pageW, 10, 'F');
    doc.setTextColor(100, 100, 120);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text('Nokia DC Power Cable Calculator — Confidential', 14, pageH - 4);
    doc.text(`Page ${i} of ${totalPages}`, pageW - 14, pageH - 4, { align: 'right' });
  }

  doc.save(`Nokia_Cable_Report_${inputs.projectName || 'Project'}_${Date.now()}.pdf`);
}
