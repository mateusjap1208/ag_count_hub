/**
 * Estoque · visão de obra (ZL0190: foto do estoque no último dia de cada competência), só com o estoque próprio:
 *  - Cobertura: estoque próprio ÷ consumo médio mensal (saídas valorizadas da competência e das 2 anteriores carregadas);
 *    com a conferência saldo do mês anterior + entradas − saídas = saldo do mês (confirma que o movimento é do mês);
 *  - Comprado e não aplicado: material com última entrada há mais de 90 dias e nenhum consumo depois dela;
 *  - Material parado: Baixo Giro e Obsoleto (sem movimento há mais de 180 dias), para remanejar ou vender.
 * Sem comparar obras entre si.
 */
const zero = (v) => Math.abs(v || 0) < 0.005;
const round2 = (n) => Math.round(n * 100) / 100;
const LIMITE = 500;
const DIAS_NAO_APLICADO = 90;
const PROPRIO = 'Estoque próprio';
const PARADO = new Set(['Baixo Giro', 'Obsoleto']);

/** Último dia da competência (ms UTC) */
const fimCompetencia = (p) => { const [y, m] = p.split('-').map(Number); return Date.UTC(y, m, 0); };
const diasAte = (iso, ref) => Math.max(0, Math.floor((ref - Date.parse(`${iso}T00:00:00Z`)) / 864e5));
/** Competência anterior (AAAA-MM) */
function mesAnterior(p) {
  const [y, m] = p.split('-').map(Number);
  return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`;
}

const proprio = (rows) => rows.filter((r) => (r.posse || PROPRIO) === PROPRIO);
const somaDe = (rows, k) => round2(rows.reduce((s, r) => s + (r[k] || 0), 0));

/** Totais do estoque próprio de uma competência */
const totais = (rows) => { const p = proprio(rows); return { saldo: somaDe(p, 'valor'), entradas: somaDe(p, 'entradas'), saidas: somaDe(p, 'saidas') }; };

const item = (r) => ({
  material: r.material, descricao: r.descricao || '', centro: r.centro || '', deposito: r.deposito || '',
  unidade: r.unidade || '', quantidade: r.quantidade || 0, valor: round2(r.valor || 0),
});

/**
 * @param {object[]} rows linhas do ZL0190 da competência (já filtradas pelo escopo da tela)
 * @param {{ periodo: string, anteriores?: Record<string, object[]> }} opcoes
 *        anteriores = linhas das competências anteriores (AAAA-MM → linhas), com o mesmo escopo; usadas na média e na conferência
 */
function montar(rows, { periodo, anteriores = {} }) {
  const ref = fimCompetencia(periodo);
  const atual = totais(rows);

  // Consumo médio: competência + as 2 anteriores que tiverem ZL0190 carregado
  const meses = [{ periodo, ...atual }];
  let p = periodo;
  for (let i = 0; i < 2; i++) {
    p = mesAnterior(p);
    if (anteriores[p]?.length) meses.push({ periodo: p, ...totais(anteriores[p]) });
  }
  const consumoMedio = round2(meses.reduce((s, m) => s + m.saidas, 0) / meses.length);
  const cobertura = consumoMedio > 0 ? atual.saldo / consumoMedio : null;

  // Conferência com o mês anterior: saldo anterior + entradas − saídas = saldo do mês
  const ant = anteriores[mesAnterior(periodo)];
  let conferencia = null;
  if (ant?.length) {
    const saldoAnterior = totais(ant).saldo;
    const diferenca = round2(saldoAnterior + atual.entradas - atual.saidas - atual.saldo);
    const tolerancia = Math.max(1, Math.abs(atual.saldo) * 0.01);
    conferencia = { saldoAnterior, diferenca, fecha: Math.abs(diferenca) <= tolerancia };
  }

  const comSaldo = proprio(rows).filter((r) => !zero(r.valor));

  // Comprado e não aplicado: entrou há mais de 90 dias e não teve consumo depois da última entrada
  const naoAplicados = comSaldo
    .filter((r) => r.ultimaEntrada && (!r.ultimoConsumo || r.ultimoConsumo < r.ultimaEntrada) && diasAte(r.ultimaEntrada, ref) > DIAS_NAO_APLICADO)
    .map((r) => ({ ...item(r), ultimaEntrada: r.ultimaEntrada, diasDesdeEntrada: diasAte(r.ultimaEntrada, ref), ultimoConsumo: r.ultimoConsumo || null }))
    .sort((a, b) => b.valor - a.valor);

  // Material parado: Baixo Giro e Obsoleto, do maior valor para o menor
  const parados = comSaldo
    .filter((r) => PARADO.has(r.statusGiro))
    .map((r) => ({ ...item(r), statusGiro: r.statusGiro, diasSemMov: r.diasSemMov, ultimoConsumo: r.ultimoConsumo || null, ultimoMovimento: r.ultimoMovimento || null }))
    .sort((a, b) => b.valor - a.valor);

  const resumo = (lista) => ({ itens: lista.slice(0, LIMITE), total: lista.length, valor: somaDe(lista, 'valor'), materiais: new Set(lista.map((x) => x.material)).size });
  return {
    periodo,
    saldo: atual.saldo,
    entradas: atual.entradas,
    saidas: atual.saidas,
    consumoMedio,
    mesesNaMedia: meses.length,
    cobertura,
    conferencia,
    naoAplicado: { ...resumo(naoAplicados), pct: atual.saldo > 0 ? somaDe(naoAplicados, 'valor') / atual.saldo : null },
    parado: { ...resumo(parados), obsoleto: somaDe(parados.filter((x) => x.statusGiro === 'Obsoleto'), 'valor') },
  };
}

module.exports = { montar, mesAnterior, DIAS_NAO_APLICADO };
