import { jsPDF } from 'jspdf';

export interface TerritoryMetricBar {
  label: string;
  value: number;
  max: number;
  displayValue: string;
}

export interface TerritoryRankRow {
  rank: number;
  hub: string;
  uf: string;
  region: string;
  classification: string;
  score: number;
  isAttackPriority: boolean;
}

export interface TerritoryPdfPayload {
  generatedAt: string;
  mode: string;
  modeLabel: string;
  filtersSummary: string;
  selected: {
    hub: string;
    territory: string;
    uf: string;
    region: string;
    classification: string;
    score: number;
    scoreLabel: string;
    confidence: string;
    icp: string;
    note: string;
    lat: number | null;
    lng: number | null;
    isAttackPriority: boolean;
    metrics: TerritoryMetricBar[];
    extraBadges: string[];
  };
  roi: {
    radiusKm: number;
    sellerCostMonthly: number;
    avgTicketMrr: number;
    contributionMarginPct: number;
    somPenetrationPct: number;
    winRatePct: number;
    hasIcpBase: boolean;
    municipalitiesInRadius: number;
    icpAccountsInRadius: number;
    sam: number;
    som: number;
    potentialMrr: number;
    potentialArr: number;
    monthlyContribution: number;
    netMonthlyResult: number;
    roiPct: number | null;
    breakEvenContracts: number;
    breakEvenMrr: number;
    minPipelineRequired: number;
    rntrcInRadius: number;
    opportunityScore: number | null;
    verdictStatus: 'sustainable' | 'below_breakeven' | 'awaiting_icp';
    verdictTitle: string;
    verdictBody: string;
  };
  summaryStats: Array<{ label: string; value: string; subtitle: string }>;
  topTerritories: TerritoryRankRow[];
}

type RGB = [number, number, number];

const C = {
  slate: [38, 70, 83] as RGB,
  slateDeep: [26, 51, 61] as RGB,
  teal: [42, 157, 143] as RGB,
  gold: [233, 196, 106] as RGB,
  amber: [244, 162, 97] as RGB,
  coral: [231, 111, 81] as RGB,
  paper: [247, 248, 247] as RGB,
  card: [255, 255, 255] as RGB,
  line: [219, 226, 228] as RGB,
  inkBody: [55, 76, 84] as RGB,
  inkMuted: [102, 122, 130] as RGB,
  softCoral: [253, 241, 237] as RGB,
  softTeal: [236, 248, 246] as RGB,
  softGold: [253, 248, 234] as RGB,
};

function fmtInt(value: number): string {
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(Number(value) || 0);
}

function fmtMoney(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function fmtPct(value: number, decimals = 1): string {
  return `${new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(value) || 0)}%`;
}

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function sanitizePdfText(text: string): string {
  return String(text ?? '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2013/g, '-')
    .replace(/\u2014/g, ' - ')
    .replace(/\u2022/g, '·')
    .replace(/\u00A0/g, ' ')
    .trim();
}

export function exportTerritoryRoiPdf(payload: TerritoryPdfPayload): string {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentW = pageW - margin * 2;
  let y = 0;

  const setFill = (rgb: RGB) => doc.setFillColor(rgb[0], rgb[1], rgb[2]);
  const setDraw = (rgb: RGB) => doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
  const setText = (rgb: RGB) => doc.setTextColor(rgb[0], rgb[1], rgb[2]);

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageH - 18) {
      doc.addPage();
      setFill(C.paper);
      doc.rect(0, 0, pageW, pageH, 'F');
      // Subtle top continuation accent rule
      setFill(C.slate);
      doc.rect(0, 0, pageW, 10, 'F');
      setFill(C.teal);
      doc.rect(0, 10, pageW * 0.62, 1.2, 'F');
      setFill(C.gold);
      doc.rect(pageW * 0.62, 10, pageW * 0.2, 1.2, 'F');
      setFill(C.coral);
      doc.rect(pageW * 0.82, 10, pageW * 0.18, 1.2, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      setText(C.gold);
      doc.text('BIRTH HUB 360° · MARKET INTELLIGENCE & ROI', margin, 6.5);
      doc.setFont('helvetica', 'normal');
      setText(C.amber);
      doc.text(sanitizePdfText(payload.selected.hub), pageW - margin, 6.5, { align: 'right' });
      y = 18;
    }
  };

  const drawSectionHeader = (kicker: string, title: string, accent: RGB = C.teal) => {
    ensureSpace(16);
    setFill(accent);
    doc.roundedRect(margin, y, 3, 10.5, 1, 1, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    setText(accent);
    doc.text(sanitizePdfText(kicker.toUpperCase()), margin + 5.5, y + 3.4);
    doc.setFontSize(12.5);
    setText(C.slate);
    doc.text(sanitizePdfText(title), margin + 5.5, y + 9.4);
    y += 14;
  };

  // Page 1 backdrop
  setFill(C.paper);
  doc.rect(0, 0, pageW, pageH, 'F');

  // ─── HEADER BANNER ────────────────────────────────────────────────────────
  const bannerH = 38;
  setFill(C.slate);
  doc.rect(0, 0, pageW, bannerH, 'F');

  // Geometric corner highlight
  setFill(C.slateDeep);
  doc.triangle(pageW - 64, 0, pageW, 0, pageW, bannerH, 'F');

  // Palette ribbon below banner
  setFill(C.teal);
  doc.rect(0, bannerH, pageW * 0.56, 1.8, 'F');
  setFill(C.gold);
  doc.rect(pageW * 0.56, bannerH, pageW * 0.18, 1.8, 'F');
  setFill(C.amber);
  doc.rect(pageW * 0.74, bannerH, pageW * 0.12, 1.8, 'F');
  setFill(C.coral);
  doc.rect(pageW * 0.86, bannerH, pageW * 0.14, 1.8, 'F');

  // Folded architectural emblem mark (drawn cleanly with vector shapes)
  const bx = margin;
  const by = 8;
  setFill(C.slateDeep);
  setDraw(C.teal);
  doc.setLineWidth(0.5);
  doc.roundedRect(bx, by, 14, 14, 3, 3, 'FD');
  setFill(C.teal);
  doc.triangle(bx + 2.6, by + 10.8, bx + 7, by + 3.2, bx + 7, by + 10.8, 'F');
  setFill(C.gold);
  doc.triangle(bx + 7, by + 3.2, bx + 11.4, by + 10.8, bx + 7, by + 10.8, 'F');
  setFill(C.coral);
  doc.circle(bx + 10.2, by + 4.4, 1.25, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  setText(C.amber);
  doc.text('BIRTH HUB 360° · INTELIGÊNCIA TERRITORIAL', bx + 18, 12.5);

  doc.setFontSize(17.5);
  setText(C.gold);
  doc.text('Análise de Território & Relatório de ROI', bx + 18, 20.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  setText(C.teal);
  doc.text(
    sanitizePdfText(`Camada: ${payload.modeLabel}  ·  Emitido em ${payload.generatedAt}`),
    bx + 18,
    27,
  );
  if (payload.filtersSummary) {
    doc.setFontSize(7.5);
    setText(C.amber);
    doc.text(sanitizePdfText(`Recorte ativo: ${payload.filtersSummary}`), bx + 18, 32.5);
  }

  // Right score callout badge on banner
  const scoreBoxW = 34;
  const scoreBoxX = pageW - margin - scoreBoxW;
  setFill(payload.selected.isAttackPriority ? C.coral : C.teal);
  doc.roundedRect(scoreBoxX, 8, scoreBoxW, 22, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  setText(C.softGold);
  doc.text(sanitizePdfText(payload.selected.scoreLabel.toUpperCase()), scoreBoxX + scoreBoxW / 2, 13, {
    align: 'center',
  });
  doc.setFontSize(18);
  setText(C.card);
  doc.text(`${payload.selected.score}`, scoreBoxX + scoreBoxW / 2, 22.8, { align: 'center' });
  doc.setFontSize(6.5);
  setText(C.softGold);
  doc.text('DE 100 PONTOS', scoreBoxX + scoreBoxW / 2, 27.6, { align: 'center' });

  y = bannerH + 9;

  // ─── 1. PERFIL DO TERRITÓRIO SELECIONADO ─────────────────────────────────
  drawSectionHeader('01 · Praça em Análise', payload.selected.hub, payload.selected.isAttackPriority ? C.coral : C.teal);

  const profileStartY = y;
  const noteLines = doc.splitTextToSize(sanitizePdfText(payload.selected.note || 'Sem observação qualitativa registrada.'), contentW - 10);
  const icpLines = payload.selected.icp
    ? doc.splitTextToSize(sanitizePdfText(`ICP dominante: ${payload.selected.icp}`), contentW - 10)
    : [];
  const metricsRows = Math.ceil(payload.selected.metrics.length / 2);
  const profileCardH =
    22 +
    (metricsRows > 0 ? metricsRows * 10 + 4 : 0) +
    (icpLines.length > 0 ? icpLines.length * 4.2 + 4 : 0) +
    noteLines.length * 4.2 +
    8;

  ensureSpace(profileCardH + 4);
  setFill(C.card);
  setDraw(C.line);
  doc.setLineWidth(0.35);
  doc.roundedRect(margin, y, contentW, profileCardH, 3.5, 3.5, 'FD');

  // Classification tag + metadata line
  const flagBg = payload.selected.isAttackPriority ? C.softCoral : C.softTeal;
  const flagFg = payload.selected.isAttackPriority ? C.coral : C.teal;
  const flagLabel = sanitizePdfText(
    payload.selected.isAttackPriority
      ? `ALTA PRIORIDADE · ${payload.selected.classification}`
      : payload.selected.classification,
  );
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  const flagW = Math.min(contentW - 12, doc.getTextWidth(flagLabel) + 8);
  setFill(flagBg);
  doc.roundedRect(margin + 5, y + 5, flagW, 6.2, 1.8, 1.8, 'F');
  setText(flagFg);
  doc.text(flagLabel, margin + 9, y + 9.2);

  // Coords & territory metadata
  const coordsStr =
    payload.selected.lat != null && payload.selected.lng != null
      ? `Lat ${payload.selected.lat.toFixed(3)} · Lng ${payload.selected.lng.toFixed(3)}`
      : '';
  const metaText = [
    payload.selected.territory,
    payload.selected.uf,
    payload.selected.region,
    payload.selected.confidence ? `Confiança: ${payload.selected.confidence}` : '',
    coordsStr,
  ]
    .filter(Boolean)
    .join(' · ');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  setText(C.inkMuted);
  doc.text(sanitizePdfText(metaText), margin + 5, y + 16.5);

  let innerY = y + 22;

  // Score breakdown bars (2 columns)
  if (payload.selected.metrics.length > 0) {
    const colW = (contentW - 16) / 2;
    payload.selected.metrics.forEach((m, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const mx = margin + 5 + col * (colW + 6);
      const my = innerY + row * 10;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      setText(C.slate);
      doc.text(sanitizePdfText(m.label), mx, my + 2.8);

      doc.setFont('helvetica', 'bold');
      setText(C.teal);
      doc.text(sanitizePdfText(m.displayValue), mx + colW, my + 2.8, { align: 'right' });

      setFill(C.paper);
      doc.roundedRect(mx, my + 4.5, colW, 2.6, 1.2, 1.2, 'F');
      const pct = Math.max(0, Math.min(1, m.max > 0 ? m.value / m.max : 0));
      setFill(pct >= 0.8 ? C.coral : pct >= 0.6 ? C.teal : C.amber);
      if (pct > 0) {
        doc.roundedRect(mx, my + 4.5, Math.max(2, colW * pct), 2.6, 1.2, 1.2, 'F');
      }
    });
    innerY += metricsRows * 10 + 4;
  }

  if (icpLines.length > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    setText(C.teal);
    doc.text(icpLines, margin + 5, innerY);
    innerY += icpLines.length * 4.2 + 3;
  }

  // Hairline divider
  setDraw(C.line);
  doc.setLineWidth(0.25);
  doc.line(margin + 5, innerY - 1, pageW - margin - 5, innerY - 1);
  innerY += 3;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  setText(C.inkBody);
  doc.text(noteLines, margin + 5, innerY);

  y = profileStartY + profileCardH + 7;

  // ─── 2. SIMULAÇÃO DE TERRITÓRIO & RELATÓRIO DE ROI ───────────────────────
  drawSectionHeader('02 · Modelagem Financeira & Viabilidade', 'Simulação Comercial & Relatório de ROI', C.amber);

  // Premissas strip (6 compact cells in 3x2 grid)
  ensureSpace(34);
  const premW = (contentW - 8) / 3;
  const premissas = [
    { label: 'Raio Comercial', val: `${fmtInt(payload.roi.radiusKm)} km` },
    { label: 'Custo Vendedor / Mês', val: fmtMoney(payload.roi.sellerCostMonthly) },
    { label: 'Ticket MRR Médio', val: fmtMoney(payload.roi.avgTicketMrr) },
    { label: 'Margem de Contribuição', val: fmtPct(payload.roi.contributionMarginPct, 0) },
    { label: 'Penetração SOM Alvo', val: fmtPct(payload.roi.somPenetrationPct, 1) },
    { label: 'Win Rate Estimado', val: fmtPct(payload.roi.winRatePct, 0) },
  ];

  premissas.forEach((p, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const px = margin + col * (premW + 4);
    const py = y + row * 14.5;
    setFill(C.card);
    setDraw(C.line);
    doc.setLineWidth(0.3);
    doc.roundedRect(px, py, premW, 12.2, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    setText(C.inkMuted);
    doc.text(sanitizePdfText(p.label.toUpperCase()), px + 3.5, py + 4.3);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    setText(C.slate);
    doc.text(sanitizePdfText(p.val), px + 3.5, py + 9.8);
  });
  y += 32;

  // ROI KPI Cards (4x2 matrix)
  ensureSpace(46);
  const kpiW = (contentW - 9) / 4;
  const roiLabel =
    payload.roi.roiPct != null
      ? `${payload.roi.roiPct >= 0 ? '+' : ''}${fmtPct(payload.roi.roiPct, 0)}`
      : 'Aguardando ICP';

  const kpis = [
    {
      label: 'MRR Potencial',
      val: payload.roi.hasIcpBase ? fmtMoney(payload.roi.potentialMrr) : 'Base ICP pendente',
      sub: payload.roi.hasIcpBase ? `ARR ${fmtMoney(payload.roi.potentialArr)}` : 'Importe Camada 2',
      accent: C.teal,
    },
    {
      label: 'Contribuição / Mês',
      val: payload.roi.hasIcpBase ? fmtMoney(payload.roi.monthlyContribution) : fmtMoney(payload.roi.avgTicketMrr * (payload.roi.contributionMarginPct / 100)) + '/cli',
      sub: payload.roi.hasIcpBase ? `Saldo ${fmtMoney(payload.roi.netMonthlyResult)}` : 'Margem unitária',
      accent: C.amber,
    },
    {
      label: 'ROI Mensal Estimado',
      val: roiLabel,
      sub: `Meta MRR ${fmtMoney(payload.roi.breakEvenMrr)}`,
      accent: payload.roi.roiPct != null && payload.roi.roiPct >= 0 ? C.teal : C.coral,
    },
    {
      label: 'Break-even Contratos',
      val: `${fmtInt(payload.roi.breakEvenContracts)} clientes`,
      sub: `Pipeline mín.: ${fmtInt(payload.roi.minPipelineRequired)} opps`,
      accent: C.coral,
    },
    {
      label: 'Municípios no Raio',
      val: payload.roi.hasIcpBase ? fmtInt(payload.roi.municipalitiesInRadius) : '—',
      sub: `Raio de ${fmtInt(payload.roi.radiusKm)} km`,
      accent: C.slate,
    },
    {
      label: 'Contas ICP / SAM',
      val: payload.roi.hasIcpBase ? `${fmtInt(payload.roi.icpAccountsInRadius)} / ${fmtInt(payload.roi.sam)}` : '—',
      sub: 'Universo endereçável',
      accent: C.slate,
    },
    {
      label: 'SOM Projetado',
      val: payload.roi.hasIcpBase ? `${fmtInt(payload.roi.som)} contas` : '—',
      sub: `Penetração ${fmtPct(payload.roi.somPenetrationPct, 1)}`,
      accent: C.teal,
    },
    {
      label: 'Frota RNTRC no Raio',
      val: payload.roi.rntrcInRadius > 0 ? fmtInt(payload.roi.rntrcInRadius) : '—',
      sub: payload.roi.opportunityScore != null ? `Opp. Score ${payload.roi.opportunityScore}/100` : 'Transportadores ativos',
      accent: C.amber,
    },
  ];

  kpis.forEach((k, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const kx = margin + col * (kpiW + 3);
    const ky = y + row * 19;

    setFill(C.card);
    setDraw(C.line);
    doc.setLineWidth(0.3);
    doc.roundedRect(kx, ky, kpiW, 16.8, 2.5, 2.5, 'FD');

    // Subtle top accent bar
    setFill(k.accent);
    doc.roundedRect(kx, ky, kpiW, 1.5, 0.8, 0.8, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.4);
    setText(C.inkMuted);
    doc.text(sanitizePdfText(k.label.toUpperCase()), kx + 2.8, ky + 5.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(k.val.length > 14 ? 8.2 : 9.8);
    setText(C.slate);
    doc.text(sanitizePdfText(k.val), kx + 2.8, ky + 10.6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    setText(C.inkMuted);
    doc.text(sanitizePdfText(k.sub), kx + 2.8, ky + 14.8);
  });
  y += 40;

  // Executive ROI Verdict Callout
  const verdictLines = doc.splitTextToSize(sanitizePdfText(payload.roi.verdictBody), contentW - 14);
  const verdictH = 12 + verdictLines.length * 4.2;
  ensureSpace(verdictH + 6);

  const verdictBg =
    payload.roi.verdictStatus === 'sustainable'
      ? C.softTeal
      : payload.roi.verdictStatus === 'below_breakeven'
        ? C.softCoral
        : C.softGold;
  const verdictAccent =
    payload.roi.verdictStatus === 'sustainable'
      ? C.teal
      : payload.roi.verdictStatus === 'below_breakeven'
        ? C.coral
        : C.amber;

  setFill(verdictBg);
  setDraw(verdictAccent);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, contentW, verdictH, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  setText(verdictAccent);
  doc.text(sanitizePdfText(`PARECER DE ROI · ${payload.roi.verdictTitle}`), margin + 5, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  setText(C.slate);
  doc.text(verdictLines, margin + 5, y + 11);

  y += verdictH + 8;

  // ─── 3. RANKING COMPARATIVO & TERRITÓRIOS DE ATAQUE ──────────────────────
  if (payload.topTerritories.length > 0) {
    const rowsToRender = payload.topTerritories.slice(0, 10);
    const tableHeaderH = 8;
    const rowH = 7.4;
    ensureSpace(18 + tableHeaderH + Math.min(rowsToRender.length, 5) * rowH);

    drawSectionHeader(
      '03 · Priorização Nacional',
      'Territórios de Ataque e Ranking Comparativo',
      C.coral,
    );

    const colX = {
      rank: margin + 3,
      hub: margin + 14,
      uf: margin + 88,
      region: margin + 100,
      classif: margin + 128,
      score: pageW - margin - 4,
    };

    const drawTableHeader = () => {
      setFill(C.slate);
      doc.roundedRect(margin, y, contentW, tableHeaderH, 2, 2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      setText(C.gold);
      doc.text('#', colX.rank, y + 5.2);
      doc.text('TERRITÓRIO / HUB', colX.hub, y + 5.2);
      doc.text('UF', colX.uf, y + 5.2);
      doc.text('REGIÃO', colX.region, y + 5.2);
      doc.text('CLASSIFICAÇÃO', colX.classif, y + 5.2);
      doc.text('SCORE', colX.score, y + 5.2, { align: 'right' });
      y += tableHeaderH + 1;
    };

    drawTableHeader();

    rowsToRender.forEach((row, idx) => {
      if (y + rowH > pageH - 18) {
        ensureSpace(rowH + tableHeaderH + 4);
        drawTableHeader();
      }

      const isSelectedRow = row.hub === payload.selected.hub;
      setFill(isSelectedRow ? C.softGold : row.isAttackPriority ? C.softCoral : idx % 2 === 0 ? C.card : C.paper);
      setDraw(C.line);
      doc.setLineWidth(0.2);
      doc.roundedRect(margin, y, contentW, rowH, 1.5, 1.5, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      setText(row.isAttackPriority ? C.coral : C.slate);
      doc.text(String(row.rank).padStart(2, '0'), colX.rank, y + 4.9);

      const hubClipped = sanitizePdfText(row.hub).slice(0, 38);
      doc.setFont('helvetica', isSelectedRow || row.isAttackPriority ? 'bold' : 'normal');
      setText(C.slate);
      doc.text(hubClipped, colX.hub, y + 4.9);

      doc.setFont('helvetica', 'bold');
      setText(C.inkMuted);
      doc.text(sanitizePdfText(row.uf || '—'), colX.uf, y + 4.9);

      doc.setFont('helvetica', 'normal');
      doc.text(sanitizePdfText(row.region || '—').slice(0, 14), colX.region, y + 4.9);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      setText(row.isAttackPriority ? C.coral : C.teal);
      doc.text(sanitizePdfText(row.classification).slice(0, 22), colX.classif, y + 4.9);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      setText(row.isAttackPriority ? C.coral : C.slate);
      doc.text(`${row.score}`, colX.score, y + 4.9, { align: 'right' });

      y += rowH + 1.1;
    });

    y += 5;
  }

  // ─── 4. METODOLOGIA & GOVERNANÇA ─────────────────────────────────────────
  ensureSpace(34);
  drawSectionHeader('04 · Governança Analítica', 'Arquitetura do Score & Premissas', C.slate);

  setFill(C.card);
  setDraw(C.line);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, y, contentW, 24, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  setText(C.teal);
  doc.text('OPORTUNIDADE = ICP (25%) + RNTRC (20%) + WHITE SPACE (20%) + MDF-e (15%) + NEED/RISCO (15%) + EFICIÊNCIA (5%)', margin + 4.5, y + 6.5);

  const govNote = doc.splitTextToSize(
    'Nota de governança: Premissas financeiras (custo do vendedor, ticket médio, margem, penetração e win rate) são hipóteses operacionais editáveis. Territórios marcados como ATACAR / PRIORIDADE 1 combinam demanda logística elevada com indícios de espaço competitivo, exigindo diligência presencial antes da alocação definitiva de headcount.',
    contentW - 9,
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  setText(C.inkMuted);
  doc.text(govNote, margin + 4.5, y + 12.2);

  // ─── PAGINATION FOOTERS ──────────────────────────────────────────────────
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    setDraw(C.line);
    doc.setLineWidth(0.25);
    doc.line(margin, pageH - 12, pageW - margin, pageH - 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    setText(C.inkMuted);
    doc.text('Birth Hub 360° · Market Intelligence · Relatório Confidencial de Território & ROI', margin, pageH - 7.5);
    doc.setFont('helvetica', 'bold');
    setText(C.slate);
    doc.text(`Página ${i} de ${pageCount}`, pageW - margin, pageH - 7.5, { align: 'right' });
  }

  const dateTag = new Date().toISOString().slice(0, 10);
  const hubSlug = slugify(payload.selected.hub || 'territorio');
  const filename = `relatorio-territorio-roi-${hubSlug}-${dateTag}.pdf`;
  doc.save(filename);
  return filename;
}
