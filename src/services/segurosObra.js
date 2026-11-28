/**
 * Seguros e Garantias · visão de obra (linhas do relatório de apólices, já filtradas pelo escopo da tela):
 *  - Apólices da obra: uma por contrato, com vigência, dias para vencer, situação, prêmio, apropriado e a apropriar;
 *  - Próximo vencimento (card);
 *  - Fluxo de apropriação por contrato: mês a mês (mensal e acumulado desde o início do contrato), de janeiro do ano
 *    da competência até 12 meses depois dela — a mesma janela do "Fluxo mensal de apropriação";
 *  - Calendário de vigência: início e fim de cada apólice numa régua de tempo, com a competência marcada.
 * Apropriação linear por dia entre "linha válida de" e "linha válida até" (mesmo critério de config/seguros.js).
 * Sem comparar obras entre si.
 */
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const LIMITE = 300;

const dia = (iso) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / 864e5);
const diaUTC = (y, m, d) => Math.floor(Date.UTC(y, m - 1, d) / 864e5); // aceita mês fora de 1..12
const iso = (d) => new Date(d * 864e5).toISOString().slice(0, 10);
const chaveMes = (y, m) => { const d = new Date(Date.UTC(y, m - 1, 1)); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`; };
const r2 = (n) => Math.round(n * 100) / 100;
const zero = (v) => Math.abs(v || 0) < 0.005;

/** Situação da apólice para o acompanhamento de renovação (dias = fim da vigência − fim da competência) */
function situacao(c, iniMes, fimMes) {
  if (c.fim < iniMes) return { situacao: 'Encerrada', tom: 'neutro' };
  if (c.inicio > fimMes) return { situacao: 'A iniciar', tom: 'neutro' };
  if (c.dias <= 30) return { situacao: c.dias <= 0 ? 'Vence neste mês' : 'Vence em até 30 dias', tom: 'critico' };
  if (c.dias <= 90) return { situacao: 'Vence em até 90 dias', tom: 'atencao' };
  return { situacao: 'Vigente', tom: 'ok' };
}

/**
 * @param {object[]} rows linhas de Seguros e Garantias (com os campos derivados: apropriadoMes, apropriadoAcumulado, aApropriar…)
 * @param {{ periodo: string }} opcoes competência (AAAA-MM)
 */
function montar(rows, { periodo }) {
  const [y, m] = periodo.split('-').map(Number);
  const iniMes = diaUTC(y, m, 1);
  const fimMes = diaUTC(y, m + 1, 0);
  const janela = [];
  for (let i = 1; i <= m + 12; i++) janela.push({ i, a: diaUTC(y, i, 1), b: diaUTC(y, i + 1, 0), chave: chaveMes(y, i) });
  const meses = janela.map(({ chave, i }) => {
    const [yy, mm] = chave.split('-');
    return { chave, rotulo: `${MESES[+mm - 1]}/${yy.slice(2)}`, fase: i < m ? 'realizado' : i === m ? 'atual' : 'futuro' };
  });

  // Um por empresa + contrato
  const por = new Map();
  for (const r of rows) {
    if (!r.validoDe) continue;
    const k = `${r.empresa}|${r.contrato}`;
    const de = dia(r.validoDe);
    const ate = Math.max(de, r.validoAte ? dia(r.validoAte) : de);
    const c = por.get(k) || por.set(k, {
      empresa: r.empresa, contrato: r.contrato, denominacao: r.denominacao || '', seguradora: r.seguradora || '',
      centroLucro: r.centroLucro || '', inicio: Infinity, fim: -Infinity, premio: 0, apropriadoMes: 0, apropriadoAcumulado: 0,
      aApropriar: 0, partes: [],
    }).get(k);
    c.inicio = Math.min(c.inicio, r.inicioVigencia ? dia(r.inicioVigencia) : de);
    c.fim = Math.max(c.fim, r.fimVigencia ? dia(r.fimVigencia) : ate);
    c.premio += r.valor || 0;
    c.apropriadoMes += r.apropriadoMes || 0;
    c.apropriadoAcumulado += r.apropriadoAcumulado || 0;
    c.aApropriar += r.aApropriar || 0;
    c.partes.push({ de, ate, diario: (r.valor || 0) / (ate - de + 1) });
  }

  const contratos = [...por.values()].map((c) => {
    const dias = c.fim - fimMes;
    // Fluxo: apropriado em cada mês da janela; acumulado desde o início do contrato (bate com o apropriado acumulado)
    const antes = c.partes.reduce((s, p) => s + Math.max(0, Math.min(p.ate, janela[0].a - 1) - p.de + 1) * p.diario, 0);
    let acc = antes;
    const mensal = [];
    const acumulado = [];
    for (const { a, b } of janela) {
      const v = c.partes.reduce((s, p) => s + Math.max(0, Math.min(p.ate, b) - Math.max(p.de, a) + 1) * p.diario, 0);
      acc += v;
      mensal.push(r2(v));
      acumulado.push(r2(acc));
    }
    const base = {
      empresa: c.empresa, contrato: c.contrato, denominacao: c.denominacao, seguradora: c.seguradora, centroLucro: c.centroLucro,
      inicio: iso(c.inicio), fim: iso(c.fim), dias, premio: r2(c.premio), apropriadoMes: r2(c.apropriadoMes),
      apropriadoAcumulado: r2(c.apropriadoAcumulado), aApropriar: r2(c.aApropriar),
      pct: c.premio ? Math.round((c.apropriadoAcumulado / c.premio) * 1000) / 10 : 0,
      mensal, acumulado, _ini: c.inicio, _fim: c.fim,
    };
    return { ...base, ...situacao({ inicio: c.inicio, fim: c.fim, dias }, iniMes, fimMes) };
  });

  // Apólices que interessam à obra: com saldo a apropriar, apropriação na janela ou ainda não encerradas
  const ativos = contratos.filter((c) => !zero(c.aApropriar) || c.mensal.some((v) => !zero(v)) || c.situacao !== 'Encerrada');

  // Apólices da obra: do vencimento mais próximo para o mais distante (encerradas por último)
  const apolices = [...ativos].sort((a, b) => (a.situacao === 'Encerrada') - (b.situacao === 'Encerrada') || a._fim - b._fim);

  // Próximo vencimento: a apólice vigente que vence primeiro
  const vigentes = ativos.filter((c) => !['Encerrada', 'A iniciar'].includes(c.situacao)).sort((a, b) => a._fim - b._fim);
  const proximo = vigentes[0] || null;

  // Fluxo por contrato: do maior saldo a apropriar para o menor; totais por mês
  const fluxo = [...ativos].sort((a, b) => Math.abs(b.aApropriar) - Math.abs(a.aApropriar) || b.premio - a.premio);
  const somaCol = (k) => meses.map((_, i) => r2(fluxo.reduce((s, c) => s + c[k][i], 0)));

  // Calendário de vigência: régua do menor início ao maior fim (contendo a competência)
  const cal = [...ativos].sort((a, b) => a._ini - b._ini || a._fim - b._fim);
  let calendario = null;
  if (cal.length) {
    const de = Math.min(iniMes, ...cal.map((c) => c._ini));
    const ate = Math.max(fimMes, ...cal.map((c) => c._fim));
    const total = Math.max(1, ate - de + 1);
    const pos = (d) => Math.round(((d - de) / total) * 1000) / 10;
    // Marcas de ano na régua
    const anos = [];
    for (let a = new Date(de * 864e5).getUTCFullYear() + 1; diaUTC(a, 1, 1) <= ate; a++) anos.push({ ano: a, pos: pos(diaUTC(a, 1, 1)) });
    calendario = {
      de: iso(de), ate: iso(ate), anos, competencia: pos(fimMes),
      itens: cal.slice(0, LIMITE).map((c) => ({
        contrato: c.contrato, denominacao: c.denominacao, seguradora: c.seguradora, inicio: c.inicio, fim: c.fim,
        situacao: c.situacao, tom: c.tom, esq: pos(c._ini), larg: Math.max(0.6, pos(c._fim + 1) - pos(c._ini)),
      })),
      total: cal.length,
    };
  }

  const limpa = ({ _ini, _fim, ...c }) => c;
  return {
    vazio: !ativos.length,
    obra: new Set(ativos.map((c) => c.centroLucro).filter(Boolean)).size === 1 ? ativos.find((c) => c.centroLucro).centroLucro : null,
    competencia: periodo,
    meses,
    apolices: apolices.slice(0, LIMITE).map(limpa),
    totalApolices: apolices.length,
    vence90: { quantidade: vigentes.filter((c) => c.dias <= 90).length, premio: r2(vigentes.filter((c) => c.dias <= 90).reduce((s, c) => s + c.premio, 0)) },
    proximo: proximo ? limpa(proximo) : null,
    fluxo: {
      contratos: fluxo.slice(0, LIMITE).map(({ _ini, _fim, ...c }) => c),
      total: fluxo.length,
      totalMensal: somaCol('mensal'),
      totalAcumulado: somaCol('acumulado'),
      premio: r2(fluxo.reduce((s, c) => s + c.premio, 0)),
      aApropriar: r2(fluxo.reduce((s, c) => s + c.aApropriar, 0)),
    },
    calendario,
  };
}

module.exports = { montar };
