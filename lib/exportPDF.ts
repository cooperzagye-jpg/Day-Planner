// ================================================
// Day Planner — PDF Export
// Uses jsPDF + autoTable for a clean printable layout
// Format: Landscape A4
// ================================================

import { Task, Priority } from './types';
import { PRIORITY_CONFIG } from './constants';
import {
  sortTasksByTime,
  formatDateDisplay,
  getDurationMinutes,
  formatDuration,
} from './utils';

/** RGB tuple helper */
type RGB = [number, number, number];

const COLORS = {
  ink:      [15,  14,  13]  as RGB,
  inkSoft:  [42,  40,  37]  as RGB,
  inkMuted: [107, 102, 96]  as RGB,
  inkFaint: [168, 163, 157] as RGB,
  bg:       [250, 248, 245] as RGB,
  bgWarm:   [242, 237, 230] as RGB,
  white:    [255, 255, 255] as RGB,
  border:   [232, 226, 218] as RGB,
  accent:   [200, 169, 110] as RGB,
  // Priority colors
  low:      [74,  222, 128] as RGB,
  medium:   [251, 146, 60]  as RGB,
  high:     [244, 63,  94]  as RGB,
};

const PRIORITY_COLORS: Record<Priority, { dot: RGB; bg: RGB; text: string }> = {
  low:    { dot: COLORS.low,    bg: [240, 253, 244], text: 'Faible' },
  medium: { dot: COLORS.medium, bg: [255, 247, 237], text: 'Moyen'  },
  high:   { dot: COLORS.high,   bg: [255, 241, 242], text: 'Élevé'  },
};

/**
 * Generate and download a landscape PDF for the given day's tasks.
 * @param tasks   - Array of tasks to include
 * @param dateKey - ISO date string "YYYY-MM-DD"
 */
export async function exportToPDF(tasks: Task[], dateKey: string): Promise<void> {
  // Dynamic import to avoid SSR issues
  const { default: jsPDF } = await import('jspdf');
  const { default: autoTable } = await import('jspdf-autotable');

  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  // Page dimensions (landscape A4)
  const PW = 297; // page width
  const PH = 210; // page height
  const MARGIN = 16;
  const CONTENT_W = PW - MARGIN * 2;

  const sorted = sortTasksByTime(tasks);
  const displayDate = formatDateDisplay(dateKey);
  const totalMinutes = tasks.reduce(
    (acc, t) => acc + getDurationMinutes(t.startTime, t.endTime), 0
  );

  // ── Header background ─────────────────────────
  doc.setFillColor(...COLORS.ink);
  doc.rect(0, 0, PW, 38, 'F');

  // Accent bar
  doc.setFillColor(...COLORS.accent);
  doc.rect(0, 0, 5, 38, 'F');

  // App title
  doc.setTextColor(...COLORS.white);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('DAY PLANNER', MARGIN + 6, 15);

  // Subtitle / date
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...COLORS.accent);
  doc.text(displayDate.toUpperCase(), MARGIN + 6, 23);

  // Stats strip (right side of header)
  const statsX = PW - MARGIN - 80;
  doc.setTextColor(200, 200, 195);
  doc.setFontSize(8);
  doc.text(`${tasks.length} tâche${tasks.length > 1 ? 's' : ''}`, statsX, 13);
  doc.text(`${formatDuration(totalMinutes)} planifiées`, statsX, 20);

  const high   = tasks.filter(t => t.priority === 'high').length;
  const medium = tasks.filter(t => t.priority === 'medium').length;
  const low    = tasks.filter(t => t.priority === 'low').length;

  // Mini priority legend
  const drawPriorityDot = (x: number, color: RGB, label: string, count: number) => {
    doc.setFillColor(...color);
    doc.circle(x, 26.5, 1.8, 'F');
    doc.setTextColor(200, 200, 195);
    doc.setFontSize(8);
    doc.text(`${label} (${count})`, x + 3, 27.5);
  };
  drawPriorityDot(statsX, COLORS.high,   'Élevé',  high);
  drawPriorityDot(statsX + 30, COLORS.medium, 'Moyen',  medium);
  drawPriorityDot(statsX + 60, COLORS.low,    'Faible', low);

  // ── Section title ─────────────────────────────
  const tableStartY = 46;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.inkMuted);
  doc.text('PLANNING DU JOUR', MARGIN, tableStartY - 3);

  // ── AutoTable ─────────────────────────────────
  const tableRows = sorted.map(task => {
    const duration = getDurationMinutes(task.startTime, task.endTime);
    return [
      `${task.startTime}\n${task.endTime}`,
      task.title,
      task.description || '—',
      PRIORITY_CONFIG[task.priority].label,
      formatDuration(duration),
    ];
  });

  autoTable(doc, {
    startY: tableStartY,
    head: [['HORAIRE', 'TÂCHE', 'DESCRIPTION', 'PRIORITÉ', 'DURÉE']],
    body: tableRows,
    margin: { left: MARGIN, right: MARGIN },
    tableWidth: CONTENT_W,
    styles: {
      font: 'helvetica',
      fontSize: 9,
      cellPadding: { top: 5, right: 6, bottom: 5, left: 6 },
      lineColor: COLORS.border,
      lineWidth: 0.3,
      textColor: COLORS.inkSoft,
    },
    headStyles: {
      fillColor: COLORS.bgWarm,
      textColor: COLORS.inkMuted,
      fontStyle: 'bold',
      fontSize: 7.5,
    },
    alternateRowStyles: {
      fillColor: [250, 249, 247] as RGB,
    },
    columnStyles: {
      0: { cellWidth: 22, halign: 'center', fontStyle: 'bold', textColor: COLORS.accent },
      1: { cellWidth: 58, fontStyle: 'bold' },
      2: { cellWidth: 'auto' },
      3: { cellWidth: 24, halign: 'center' },
      4: { cellWidth: 20, halign: 'center' },
    },
    // Color the priority cell dynamically
    didDrawCell: (data) => {
      if (data.section === 'body' && data.column.index === 3) {
        const task = sorted[data.row.index];
        if (!task) return;
        const cfg = PRIORITY_COLORS[task.priority];
        // Colored background for priority cell
        doc.setFillColor(...cfg.bg);
        doc.rect(data.cell.x, data.cell.y, data.cell.width, data.cell.height, 'F');
        // Re-draw text
        doc.setFontSize(8);
        doc.setTextColor(...cfg.dot);
        doc.setFont('helvetica', 'bold');
        doc.text(
          cfg.text,
          data.cell.x + data.cell.width / 2,
          data.cell.y + data.cell.height / 2 + 1,
          { align: 'center' }
        );
      }
      // Left accent bar per row based on priority
      if (data.section === 'body' && data.column.index === 0) {
        const task = sorted[data.row.index];
        if (!task) return;
        doc.setFillColor(...PRIORITY_COLORS[task.priority].dot);
        doc.rect(data.cell.x, data.cell.y, 2, data.cell.height, 'F');
      }
    },
  });

  // ── Footer ────────────────────────────────────
  const finalY = (doc as any).lastAutoTable?.finalY ?? tableStartY + 20;
  const footerY = Math.max(finalY + 10, PH - 14);

  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.4);
  doc.line(MARGIN, footerY, PW - MARGIN, footerY);

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...COLORS.inkFaint);
  doc.text('Day Planner — Exporté le ' + new Date().toLocaleDateString('fr-FR'), MARGIN, footerY + 5);
  doc.text(`Page 1 / 1`, PW - MARGIN, footerY + 5, { align: 'right' });

  // ── Save ──────────────────────────────────────
  const filename = `planning-${dateKey}.pdf`;
  doc.save(filename);
}
