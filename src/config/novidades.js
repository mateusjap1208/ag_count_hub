/**
 * Novidades de cada versão publicada (mais recente primeiro).
 * build = número do build em version.json (soma +1 a cada commit).
 * Ao publicar, inclua aqui uma entrada com o build que o commit vai gerar (build atual + 1).
 * Se uma versão sair sem entrada, os usuários recebem o aviso genérico "O sistema foi atualizado".
 */
module.exports = [
  {
    build: 127,
    data: "2026-11-28",
    titulo: "Seguros sem o gráfico por seguradora",
    itens: [
      "Saiu o gráfico \"Saldo a apropriar por seguradora\". A seguradora de cada apólice continua nas tabelas Apólices da obra e Fluxo de apropriação por contrato."
    ]
  },
  {
    build: 126,
    data: "2026-11-28",
    titulo: "Seguros e Garantias com visão de obra",
    itens: [
      "Novo quadro \"Fluxo de apropriação por contrato\": uma linha por contrato e uma coluna por mês (de janeiro até 12 meses após a competência), alternando entre Mensal e Acumulado, com totais por mês e download em CSV.",
      "O \"Fluxo mensal de apropriação\" passa a mostrar também o acumulado desde janeiro em cada mês.",
      "Nova tabela \"Apólices da obra\": vigência, dias para vencer, situação, prêmio, apropriado e a apropriar, do vencimento mais próximo para o mais distante.",
      "Novo \"Calendário de vigência\": uma barra por apólice na régua de tempo, com a competência marcada e a cor pela situação.",
      "Novo card \"Próximo vencimento\" no lugar de \"A apropriar em 12 meses\" e \"Apólices vigentes\"; \"Vencem em 90 dias\" mostra o prêmio dessas apólices.",
      "Saiu o gráfico \"Apropriado no ano por centro de lucro\"."
    ]
  },
  {
    build: 125,
    data: "2026-11-28",
    titulo: "Gráficos do Estoque mais enxutos",
    itens: [
      "Saíram os gráficos Valor por tipo de material e Maiores centros (plantas).",
      "Valor por status de giro e Maiores classes de avaliação passam a mostrar só o estoque próprio; o estoque de terceiros continua na rosca Estoque próprio × estoque de terceiros."
    ]
  },
  {
    build: 124,
    data: "2026-11-28",
    titulo: "Estoque com visão de obra",
    itens: [
      "Novo card \"Cobertura do estoque (meses)\": estoque próprio dividido pelo consumo médio dos últimos 3 meses, com as entradas e saídas do mês na dica e a conferência saldo anterior + entradas − saídas = saldo do mês.",
      "Novo card e tabela \"Comprado e não aplicado\": material com última entrada há mais de 90 dias e nenhum consumo depois dela.",
      "Nova tabela \"Material parado\": Baixo Giro e Obsoleto, do maior valor para o menor, para remanejar ou vender.",
      "Saíram os cards Entradas no período, Saídas no período e Materiais."
    ]
  },
  {
    build: 123,
    data: "2026-11-26",
    titulo: "Adiantamentos com visão de obra",
    itens: [
      "Novo card \"Adiantamentos em aberto\": cada adiantamento a fornecedor ou subempreiteiro ainda não amortizado, com fornecedor, pedido, data de lançamento, dias em aberto e situação, do mais antigo para o mais novo (FAGLL03 de fornecedores).",
      "O gráfico de saldo por tipo deu lugar ao aging dos adiantamentos a fornecedores (0-30, 31-90, 91-180, 181-365 e mais de 365 dias).",
      "O card \"Contas contábeis\" deu lugar a \"Adiantamentos com mais de 90 dias\", com o % sobre o total adiantado a fornecedores."
    ]
  },
  {
    build: 122,
    data: "2026-11-26",
    titulo: "Valores corretos nas dicas dos gráficos",
    itens: [
      "Gráficos de barras horizontais (maiores saldos, centros de lucro, classificações…): a dica ao passar o mouse mostrava R$ 0,00, R$ 1,00… e agora mostra o valor da barra.",
      "Gráficos de rosca: a dica mostra o valor com o sinal real (negativo quando for o caso)."
    ]
  },
  {
    build: 121,
    data: "2026-11-26",
    titulo: "Indicadores Contábeis",
    itens: [
      "O menu Indicadores passa a se chamar Indicadores Contábeis e fica logo depois de Arrendamento (antes de Relatórios)."
    ]
  },
  {
    build: 120,
    data: "2026-11-22",
    titulo: "Clientes com visão de obra",
    itens: [
      "Cards em linguagem de obra, separando medição (a receita da obra) de faturamento (as faturas emitidas): Faturado e não recebido, Medido e não faturado (SAR), Faturado antecipado (SAD) e Adiantamento do cliente a amortizar. O nome contábil continua na dica de cada card.",
      "Saiu o gráfico \"A receber por centro de lucro\". No lugar, o saldo das contas de clientes por classificação.",
      "Quando o filtro cai numa obra só, o card \"Cliente da obra\" substitui o ranking de clientes, com o faturado e não recebido, o vencido, os títulos em aberto e o maior atraso (e o cliente do contrato no ZS0003, se carregado).",
      "Novo card \"Faturas em aberto\": cada título faturado e não recebido, com vencimento, situação, dias em atraso e texto, do maior atraso para o menor.",
      "Retenções contratuais (conta 1214000000) à parte: saem das faturas em aberto, do aging e do faturado e não recebido, e ganham card próprio com o saldo retido, a idade das retenções e a lista por documento. Numa obra só, com o ZS0003 carregado, mostra o % retido sobre o faturamento acumulado e a liberação esperada pelo término do contrato (contrato terminado com saldo retido aparece como retenção a cobrar)."
    ]
  },
  {
    build: 116,
    data: "2026-11-21",
    titulo: "Sem os alertas contábeis",
    itens: [
      "Saíram os alertas contábeis (contas sem cadastro, custos sem área funcional e sinal fora do padrão no mês): o card da Demonstração do Resultado, o story \"Pontos de atenção\", os posts do feed e as pendências do checklist da Visão Geral.",
      "O checklist do fechamento passa a mostrar só os relatórios da competência carregados e os que faltam."
    ]
  },
  {
    build: 115,
    data: "2026-11-21",
    titulo: "Nova Visão Geral: destaques, busca, feed e checklist",
    itens: [
      "Destaques: os números principais numa faixa que desliza para o lado, com a variação contra o mês anterior e uma linhazinha de tendência. O \"?\" de cada card continua.",
      "Busca rápida: digite um tema (estoque, folha, liquidação…) ou uma conta (número ou descrição) e vá direto para a tela. A conta abre já detalhada na DRE.",
      "O que mudou: um feed com o que aconteceu no mês, como variação da receita, alertas contábeis, posição de liquidação, movimentos de clientes, fornecedores, estoque e caixa, a última carga do FGI0 e a novidade mais recente do painel.",
      "Checklist do fechamento: quantos relatórios da competência já foram carregados, o que falta e as pendências contábeis. Saíram os gráficos de receita × lucro, balanço por grupo, aging e o status da carga."
    ]
  },
  {
    build: 114,
    data: "2026-11-21",
    titulo: "Resumo do mês em stories na Visão Geral",
    itens: [
      "A Visão Geral abre com o resumo do mês no formato de stories: resultado, para onde foi o custo, caixa, posição de liquidação e pontos de atenção, um número grande e uma frase por vez.",
      "Os stories avançam sozinhos. Toque à direita para avançar e à esquerda para voltar, deslize no celular ou use as setas do teclado. Dá para pausar e ocultar; para ver de novo, use \"Ver o resumo\".",
      "O último story leva a cada tema do painel. Tudo respeita os filtros do topo e as telas liberadas para o seu usuário."
    ]
  },
  {
    build: 113,
    data: "2026-11-21",
    titulo: "Cards na ordem em que foram criados",
    itens: [
      "Para quem já tinha reorganizado os cards de uma tela, os cards lançados depois apareciam no fim da página. Agora eles entram na posição padrão (por exemplo, os novos cards do Capital Empregado antes da demonstração), e a ordem que você escolheu para os demais continua a mesma.",
      "Os cards mais novos passam a ficar depois dos que já existiam: no Capital Empregado, Posição de liquidação e Obrigações da obra vêm depois de capital de giro, composição, ponte, evolução e prazos; na DRE, ponte, Pareto, busca e simulador vêm depois dos Alertas contábeis."
    ]
  },
  {
    build: 111,
    data: "2026-11-21",
    titulo: "Capital Empregado: posição de liquidação da obra",
    itens: [
      "O card \"Quanto custa encerrar a obra hoje\" passa a se chamar \"Posição de liquidação da obra\": obrigações exigíveis × recursos realizáveis, com premissas de realização ajustáveis e o resultado como superávit ou déficit de liquidação.",
      "\"O que a obra deve\" passa a se chamar \"Obrigações da obra\"."
    ]
  },
  {
    build: 110,
    data: "2026-11-20",
    titulo: "Balanço com visão contábil e Capital Empregado com visão de obra",
    itens: [
      "Balanço Patrimonial: notas explicativas de Folha de pagamento e encargos, Tributos e Fornecedores, com subtemas (férias, 13º, rescisão; retidos, a recuperar, parcelamentos; recepção e conferência, retenções…), contas, comparativo, variação e análise vertical, no padrão contábil (negativos entre parênteses).",
      "Balanço Patrimonial: índices de liquidez (corrente, seca, imediata e geral) e de endividamento, com a competência anterior e se melhorou ou piorou.",
      "Capital Empregado: \"Quanto custa encerrar a obra hoje\": o que a obra precisa pagar × com quanto conta, com ajuste de quanto de cada recurso vira dinheiro (estoque, a faturar, imobilizado…) e simulação de rescisão adicional em meses de folha.",
      "Capital Empregado: \"O que a obra deve\": pessoal, fornecedores e impostos em linguagem de obra, com destaques como meses de folha, material recebido sem nota ou medição e impostos retidos a repassar."
    ]
  },
  {
    build: 109,
    data: "2026-11-20",
    titulo: "Capital Empregado sem os gráficos antigos",
    itens: [
      "Saíram da tela do Capital Empregado os gráficos \"Capital empregado por grupo\" e \"Principais linhas\". A composição, a variação e as contas de cada linha ficam nos cards de capital de giro, composição e ponte."
    ]
  },
  {
    build: 108,
    data: "2026-11-20",
    titulo: "Balanço sem o gráfico de saldo por grupo",
    itens: [
      "Saiu da tela do Balanço Patrimonial o gráfico \"Saldo por grupo\". Os cards de capital de giro e a composição dos ativos mostram esses saldos com mais detalhe. Na Visão Geral, o gráfico \"Balanço por grupo\" continua."
    ]
  },
  {
    build: 107,
    data: "2026-11-20",
    titulo: "Cards interativos no Balanço e no Capital Empregado",
    itens: [
      "Capital de giro: cards de caixa, contas a receber, estoque, adiantamentos, fornecedores e adiantamentos de clientes, com a variação contra a competência anterior e se ela consumiu ou liberou caixa (ou capital). Clique num card para ver só as linhas dele.",
      "Composição dos ativos (e do passivo): cada linha com o saldo, o peso e a variação. Ordene pelo maior saldo ou pela maior variação e clique numa linha para ver as contas, com o valor do mês anterior.",
      "Ponte entre duas competências: no Balanço, de onde veio e para onde foi o caixa; no Capital Empregado, o que fez o capital subir ou cair. Clique num degrau para ver a composição.",
      "Evolução dos saldos mês a mês e prazos médios em dias (recebimento, pagamento, estoque e ciclo financeiro), calculados com a DRE do mês."
    ]
  },
  {
    build: 106,
    data: "2026-11-20",
    titulo: "DRE mais enxuta",
    itens: [
      "Saíram da Demonstração do Resultado os gráficos \"Principais subgrupos (N3)\" e \"Resultado por centro de lucro (maiores)\". A composição por natureza e as contas ficam no painel do resultado."
    ]
  },
  {
    build: 105,
    data: "2026-11-20",
    titulo: "Explicação dos cards da Visão Geral",
    itens: [
      "Cada card da Visão Geral ganhou um \"?\" no canto. Clique nele para ver, em poucas linhas, o que o número representa e como ele é montado.",
      "A linha de baixo dos cards ficou só com o valor completo. Clicar no restante do card continua abrindo a tela do tema."
    ]
  },
  {
    build: 104,
    data: "2026-11-20",
    titulo: "Mais cards interativos na DRE",
    itens: [
      "Ponte do lucro: escolha dois períodos e veja, degrau por degrau, o que fez o lucro subir ou cair (receita, salários, materiais, serviços…). Clique num degrau para abrir a composição.",
      "Pareto dos custos e despesas: as contas da maior para a menor, com o percentual acumulado. Ajuste o corte (80%, 90%…) e veja quantas contas concentram o valor. Clique numa barra para ver a conta.",
      "Buscar conta: digite o número ou a descrição e veja o valor no ano, no mês, o peso no grupo e a evolução mês a mês.",
      "Simulador \"e se\": mexa em receita, salários, materiais, serviços, demais custos e despesas e veja na hora o efeito no lucro e na margem. Nada é gravado."
    ]
  },
  {
    build: 101,
    data: "2026-11-20",
    titulo: "Painel do resultado na DRE",
    itens: [
      "Novo painel na Demonstração do Resultado: Receita líquida, Custos, Lucro bruto, Despesas e outros e Lucro líquido, com a margem e a variação contra o mês anterior. Escolha entre o valor do mês e o acumulado no ano.",
      "Clique em Receita, Custos ou Despesas para ver a composição por natureza (salários, materiais, serviços de terceiros…) e clique numa linha para abrir as contas contábeis.",
      "Evolução mensal no ano: receita líquida, custos e lucro líquido mês a mês. Clique num mês para ver o resultado dele. O valor de cada mês sai da diferença entre dois FGI0 seguidos.",
      "Alertas contábeis: contas sem cadastro no Plano de Contas, custos e despesas sem área funcional e contas com sinal fora do padrão no mês.",
      "Tudo respeita os filtros do topo: com uma obra selecionada, o painel mostra só aquela obra."
    ]
  },
  {
    build: 100,
    data: "2026-11-20",
    titulo: "Balanço na ordem da estrutura BPC",
    itens: [
      "O Balanço Patrimonial agora segue a ordem oficial da estrutura BPC (BP BPC - Class NE): no ativo, Caixa e equivalentes, aplicações financeiras, contas a receber de clientes, partes relacionadas, estoques e assim por diante; no passivo e no PL, a mesma lógica.",
      "As contas dentro de cada linha também aparecem na ordem da estrutura, e não mais pelo valor. Linhas e contas fora da estrutura ficam no fim do seu grupo.",
      "Totais, comparativo de competências e o detalhe das contas continuam iguais. Não é preciso reimportar o FGI0."
    ]
  },
  {
    build: 99,
    data: "2026-11-20",
    titulo: "Nova tela Relatórios",
    itens: [
      "Novo item Relatórios no menu, logo depois de Arrendamento: um só lugar para extrair os detalhamentos (relatórios analíticos) de cada tema, em CSV ou Excel.",
      "A extração respeita os filtros do topo (competência, empresa, obra e moeda) e mostra só os temas liberados ao seu usuário. No Estoque, dá para escolher Propriedade e Status Giro antes de baixar.",
      "As telas de cada tema ficaram mais limpas: a tabela de Detalhamento e os botões de exportação saíram de lá e agora ficam só em Relatórios."
    ]
  },
  {
    build: 97,
    data: "2026-11-20",
    titulo: "Cards de Estoque e Arrendamento",
    itens: [
      "Na Visão Geral, o card Valor em estoque passa a mostrar só o estoque próprio (sem o estoque de terceiros).",
      "O card Passivo de arrendamento agora usa o saldo contábil das contas 2159000020 (Arrendamento Mercantil Curto Prazo) + 2959000020 (Longo Prazo)."
    ]
  },
  {
    build: 96,
    data: "2026-11-18",
    titulo: "Legenda do gráfico Receita x Lucro",
    itens: [
      "Na Visão Geral, a legenda do gráfico Receita líquida x Lucro líquido agora segue a ordem do título: primeiro Receita líquida, depois Lucro líquido."
    ]
  },
  {
    build: 95,
    data: "2026-11-17",
    titulo: "Avatar ampliado",
    itens: [
      "Clique no avatar comemorativo para vê-lo grande, no centro da tela. Para voltar, use o X, a tecla Esc ou clique fora da imagem."
    ]
  },
  {
    build: 94,
    data: "2026-11-17",
    titulo: "Avatar a partir de código SVG",
    itens: [
      "No cadastro do avatar comemorativo, agora dá para colar o código SVG gerado pelo ChatGPT ou pelo Claude, além de enviar o arquivo. Uma prévia mostra como ele vai ficar antes de cadastrar."
    ]
  },
  {
    build: 93,
    data: "2026-11-17",
    titulo: "Avatar comemorativo",
    itens: [
      "Datas especiais ganham um avatar animado flutuando no canto da tela (por exemplo, uma árvore de Natal com pisca-pisca). Para tirá-lo da tela, é só clicar no X.",
      "Administradores cadastram o avatar na tela Personalizar: nome, imagem vetorial (.svg) e período de exibição."
    ]
  },
  {
    build: 92,
    data: "2026-11-17",
    titulo: "Logo acompanha a cor do menu",
    itens: [
      "O fundo da logo Andrade Gutierrez no menu lateral agora acompanha a cor do menu.",
      "A troca entre tema claro e escuro e a escolha de uma paleta em Personalizar agora acontecem com uma transição suave das cores."
    ]
  },
  {
    build: 91,
    data: "2026-11-17",
    titulo: "Menu na cor da paleta",
    itens: [
      "Ao escolher uma paleta ou uma cor principal na tela Personalizar, o menu lateral passa a usar essa cor, num tom um pouco mais forte para destacar do fundo da tela. Na cor padrão, o menu continua azul-escuro."
    ]
  },
  {
    build: 90,
    data: "2026-11-17",
    titulo: "Paletas das empresas do grupo",
    itens: [
      "Na tela Personalizar, as paletas prontas agora seguem a identidade visual de cada empresa: CONSAG, AGSA, AGCS, MOVAG e VERTIN."
    ]
  },
  {
    build: 89,
    data: "2026-11-16",
    titulo: "Auditoria de login e telas por usuário",
    itens: [
      "Datas e horários agora aparecem no horário de Brasília (antes o último acesso aparecia 3 horas adiantado).",
      "Nova tela Auditoria de login, em Administração (só administradores): cada tentativa de login fica registrada com data, hora, IP e navegador, com filtros por usuário, período e resultado.",
      "No cadastro de usuários, novo quadro Telas liberadas: o usuário de consulta vê no menu e na Visão Geral só as telas permitidas; as demais ficam bloqueadas."
    ]
  },
  {
    build: 88,
    data: "2026-11-16",
    titulo: "Velocímetros na Receita POC",
    itens: [
      "Novo quadro Execução orçamentária na aba POC da Receita, com três velocímetros: avanço da receita, avanço do custo direto e avanço do custo indireto.",
      "O ponteiro mostra quanto do orçado já foi realizado; acima de 100% a faixa fica vermelha (acima do orçado)."
    ]
  },
  {
    build: 87,
    data: "2026-11-16",
    titulo: "Seção Administração",
    itens: [
      "Administração virou uma seção do menu, igual a Relatórios e Dados, com Usuários e Mensagens."
    ]
  },
  {
    build: 86,
    data: "2026-11-16",
    titulo: "Upload no topo e menu de Administração",
    itens: [
      "Novo botão Upload ao lado de Filtros, que abre a tela de upload de relatórios.",
      "Usuários e Mensagens ficam na seção Administração do menu."
    ]
  },
  {
    build: 85,
    data: "2026-11-16",
    titulo: "Menu mais limpo",
    itens: [
      "A tela aberta no menu fica marcada só por uma linha azul, sem o fundo preenchido."
    ]
  },
  {
    build: 84,
    data: "2026-11-16",
    titulo: "Aviso de pendências animado",
    itens: [
      "O ícone de pendências alterna entre preenchido e vazado para chamar a atenção."
    ]
  },
  {
    build: 83,
    data: "2026-11-16",
    titulo: "Notificações no menu do avatar",
    itens: [
      "O sino saiu da barra superior: as notificações ficam no menu do avatar, abaixo de Sobre.",
      "Quando há notificações novas, o avatar mostra um contador."
    ]
  },
  {
    build: 82,
    data: "2026-11-16",
    titulo: "Alfinete alinhado",
    itens: [
      "O alfinete do menu fica alinhado ao centro da logo Andrade Gutierrez."
    ]
  },
  {
    build: 81,
    data: "2026-11-16",
    titulo: "Arrastar cards ficou mais fácil",
    itens: [
      "Ao arrastar um card pela alça, uma barra azul mostra onde ele vai entrar; ao soltar, ele fica nesse lugar, mesmo entre cards de tamanhos diferentes ou num espaço vazio."
    ]
  },
  {
    build: 80,
    data: "2026-11-16",
    titulo: "Visão Geral centralizada",
    itens: [
      "Na Visão Geral, os cards de números da última linha ficam centralizados."
    ]
  },
  {
    build: 79,
    data: "2026-11-16",
    titulo: "Ajustes visuais no topo e no menu",
    itens: [
      "O botão de pendências segue o visual do sino de notificações; só o ícone e o contador ficam em amarelo.",
      "Com o menu fixado, o alfinete fica branco."
    ]
  },
  {
    build: 78,
    data: "2026-11-16",
    titulo: "Maiores fornecedores e tela inteira",
    itens: [
      "Adiantamentos: novo card com os maiores adiantamentos por fornecedor (código, nome, valor e % do total).",
      "Fornecedores: novo card com os maiores fornecedores a pagar (código, nome, valor e % do total).",
      "As telas passam a usar a largura toda do monitor; em telas grandes, os gráficos ficam em 3 colunas.",
      "Estoque: corrigido o cache dos filtros Propriedade e Status Giro, que podiam mostrar o resultado de outro filtro."
    ]
  },
  {
    build: 77,
    data: "2026-11-15",
    titulo: "Login no azul da logo",
    itens: [
      "Na tela de login, o botão Entrar e o texto \"em um só lugar.\" usam o mesmo azul da logo AG."
    ]
  },
  {
    build: 76,
    data: "2026-11-15",
    titulo: "Logo AG no menu recolhido",
    itens: [
      "Com o menu recolhido, o ícone do topo passa a ser o AG da logo.",
      "A logo do menu ficou sem o contorno."
    ]
  },
  {
    build: 75,
    data: "2026-11-15",
    titulo: "Sistema no menu do avatar",
    itens: [
      "Personalizar cores, Novidades e Sobre saíram do menu lateral e agora ficam no menu do avatar, no topo."
    ]
  },
  {
    build: 74,
    data: "2026-11-15",
    titulo: "Menu azul-escuro",
    itens: [
      "O menu lateral fica sempre azul-escuro, no tema claro e no escuro.",
      "A logo Andrade Gutierrez no topo do menu ficou maior."
    ]
  },
  {
    build: 73,
    data: "2026-11-15",
    titulo: "Logo AG mais redonda",
    itens: [
      "O G da logo AG ficou mais redondo (login, ícone da aba e logo do menu)."
    ]
  },
  {
    build: 72,
    data: "2026-11-15",
    titulo: "Login errado no próprio botão",
    itens: [
      "Com e-mail ou senha errados, a mensagem aparece no próprio botão vermelho, sem o aviso em cima. Ao digitar de novo, o botão volta para Entrar."
    ]
  },
  {
    build: 71,
    data: "2026-11-15",
    titulo: "Logo Andrade Gutierrez",
    itens: [
      "O menu, a página Sobre e as telas de erro usam a logo Andrade Gutierrez no lugar da logo CONSAG.",
      "O nome do sistema passa a ser AG ContHub."
    ]
  },
  {
    build: 70,
    data: "2026-11-15",
    titulo: "Personalize as cores",
    itens: [
      "Nova tela Personalizar (no menu, em Sistema, e no menu do avatar): escolha a cor principal, os títulos, o fundo e as cores de valores positivos e negativos.",
      "Há paletas prontas para começar, prévia ao vivo e aviso quando a cor principal deixa o texto dos botões difícil de ler.",
      "As cores ficam salvas no seu usuário e valem em qualquer computador."
    ]
  },
  {
    build: 69,
    data: "2026-11-15",
    titulo: "Logo AG redesenhada",
    itens: [
      "A logo AG do login e do ícone da aba foi redesenhada em vetor, mais fiel ao original."
    ]
  },
  {
    build: 68,
    data: "2026-11-15",
    titulo: "Logo AG azul no login",
    itens: [
      "Na tela de login, a logo AG aparece só com as letras, em azul, sem o quadrado.",
      "O vídeo de fundo se esconde quando é pausado, sem mostrar os controles do YouTube."
    ]
  },
  {
    build: 67,
    data: "2026-11-15",
    titulo: "Fixar o menu",
    itens: [
      "No topo do menu, o alfinete fixa o menu aberto: ele para de abrir e fechar com o mouse e o conteúdo se ajusta ao lado. Clique de novo para soltar. A escolha fica salva neste navegador."
    ]
  },
  {
    build: 66,
    data: "2026-11-15",
    titulo: "Painel Contábil",
    itens: [
      "O subtítulo do sistema passou de Dashboard Contábil para Painel Contábil."
    ]
  },
  {
    build: 65,
    data: "2026-11-15",
    titulo: "Login errado mais claro",
    itens: [
      "Quando o e-mail ou a senha estão errados, o botão Entrar fica vermelho e balança como quem diz \"não\". Ele volta ao normal assim que você digita de novo."
    ]
  },
  {
    build: 64,
    data: "2026-11-15",
    titulo: "Logo AG em vetor",
    itens: [
      "A tela de login e o ícone da aba usam a logo AG desenhada em vetor, nítida em qualquer tamanho."
    ]
  },
  {
    build: 63,
    data: "2026-11-15",
    titulo: "Login sem erro 403 e botões com indicador",
    itens: [
      "Corrigido: ao entrar com a página de login aberta há muito tempo (ou restaurada pelo navegador), o sistema mostrava a tela de erro 403. Agora o login aparece de novo, com o e-mail preenchido.",
      "Os botões de envio mostram um indicador circular enquanto processam.",
      "Tela de login: vídeo sem botão de play e sem legenda, e o nome ContHub.",
      "Novo ícone da aba do navegador com a logo AG."
    ]
  },
  {
    build: 62,
    data: "2026-11-15",
    titulo: "Parâmetro Empresas",
    itens: [
      "O parâmetro Empresas (T001) agora pede só o código da empresa e a moeda."
    ]
  },
  {
    build: 61,
    data: "2026-11-15",
    titulo: "Menu com seções separadas",
    itens: [
      "Uma linha separa as seções do menu (Relatórios, Dados e Sistema), inclusive com o menu recolhido."
    ]
  },
  {
    build: 60,
    data: "2026-11-15",
    titulo: "Menu reorganizado",
    itens: [
      "Depois de Capital Empregado, o menu segue a ordem: Clientes, Adiantamentos, Estoque, Seguros e Garantias, Imobilizado, Fornecedores, Receita e Arrendamento."
    ]
  },
  {
    build: 59,
    data: "2026-11-15",
    titulo: "Tema no menu do usuário",
    itens: [
      "O botão de tema claro/escuro agora fica dentro do menu do avatar, no topo.",
      "No menu, a DRE aparece como Demonstração do Resultado."
    ]
  },
  {
    build: 58,
    data: "2026-11-15",
    titulo: "Usuário no topo",
    itens: [
      "O avatar do usuário logado fica no topo, ao lado do botão Filtros. Clique nele para ver seu nome, perfil e sair do sistema.",
      "O menu aberto mostra Demonstração de Resultado por inteiro."
    ]
  },
  {
    build: 57,
    data: "2026-11-15",
    titulo: "Menu",
    itens: [
      "No menu, a DRE aparece como Demonstração de Resultado.",
      "O menu aberto ficou mais largo para mostrar os nomes inteiros."
    ]
  },
  {
    build: 56,
    data: "2026-11-15",
    titulo: "Parâmetros: importar nunca apaga",
    itens: [
      "Subir um arquivo de parâmetro só incrementa a tabela: inclui os registros novos e atualiza os campos preenchidos dos que já existem. Nada é apagado.",
      "Para corrigir ou excluir um registro, use Parâmetros › Consultar."
    ]
  },
  {
    build: 55,
    data: "2026-11-15",
    titulo: "Parâmetros: arquivo completa a tabela",
    itens: [
      "Ao subir um arquivo de parâmetro (como o Plano de Contas), ele agora completa a tabela: inclui o que falta e atualiza o que já existe, sem apagar o resto. Para trocar a tabela inteira, marque \"Substituir a tabela inteira\".",
      "Em Pendências e no popup de vínculo, contas que já estão classificadas no cadastro aparecem como \"Já cadastrada · reimportar FGI0\"."
    ]
  },
  {
    build: 54,
    data: "2026-11-15",
    titulo: "Contas de resultado com mais de uma classificação",
    itens: [
      "Ao vincular uma conta de resultado (começa com 4 ou 5), você pode escolher uma classificação para cada categoria da DRE, como Custos e Despesas Gerais e Administrativas. Na importação do FGI0, a área funcional decide qual vale: Z001 e Z002 viram Despesa; Z003, Z004, Z005 ou vazia viram Custo.",
      "Contas de balanço agora são vinculadas pelo Mapeamento de Contas, que define a linha do BP e do Capital Empregado.",
      "Na DRE, a linha de detalhe de contas com mais de uma classificação passa a seguir a classificação escolhida pela área funcional (vale a partir da próxima importação do FGI0)."
    ]
  },
  {
    build: 53,
    data: '2026-11-15',
    titulo: 'Vincular contas a classificar',
    itens: ['Na lista de contas do olho (linhas "a classificar" do BP e da DRE) e na tela de Pendências, o administrador clica na conta e a vincula a uma conta parecida já classificada no Plano de Contas e no Mapeamento de Contas.'],
  },
  {
    build: 52,
    data: '2026-11-15',
    titulo: 'Filtros organizados',
    itens: ['O painel de filtros abre só ao clicar no botão, e cada lista de seleção abre uma de cada vez.'],
  },
  {
    build: 51,
    data: '2026-11-15',
    titulo: 'Confirmações com a cara do sistema',
    itens: ['As confirmações (como excluir um registro) e os avisos agora aparecem num popup do próprio sistema, e não na janela padrão do navegador.'],
  },
  {
    build: 50,
    data: '2026-11-15',
    titulo: 'Menu',
    itens: ['No menu, a DRE aparece como Demo do Resultado.'],
  },
  {
    build: 49,
    data: '2026-11-15',
    titulo: 'Edição dos parâmetros',
    itens: ['Em Parâmetros › Consultar, os registros podem ser editados, excluídos e incluídos direto na tela.'],
  },
  {
    build: 48,
    data: '2026-11-15',
    titulo: 'Caminhão novo na obra',
    itens: ['Na animação da página de erro, o caminhão cheio vai embora e chega outro vazio.'],
  },
  {
    build: 46,
    data: '2026-11-15',
    titulo: 'Página de erro com obra',
    itens: ['Quando o servidor tiver um problema, a página de erro mostra uma retroescavadeira enchendo a caçamba de um caminhãozinho.'],
  },
  {
    build: 45,
    data: '2026-11-15',
    titulo: 'Menu com nomes completos',
    itens: ['BP e DRE aparecem no menu como Balanço Patrimonial e Demonstração do Resultado.'],
  },
  {
    build: 44,
    data: '2026-11-15',
    titulo: 'Indicadores em velocímetro',
    itens: ['Cada indicador agora aparece num velocímetro: do vermelho (crítico) ao verde-escuro (saudável), com o ponteiro no valor.'],
  },
  {
    build: 43,
    data: '2026-11-15',
    titulo: 'Filtros múltiplos, Indicadores e Pendências',
    itens: [
      'Filtros: escolha várias estruturas, siglas, empresas e centros de lucro ao mesmo tempo.',
      'Visão Geral: novos cards de passivo de arrendamento, adiantamentos, seguros a apropriar e imobilizado.',
      'Novo menu Indicadores (após a DRE): liquidez, rentabilidade e estrutura de capital.',
      'Administradores: alerta de pendências (contas a classificar, parâmetros e obras sem cadastro).',
    ],
  },
  {
    build: 42,
    data: '2026-11-14',
    titulo: 'Cards da Medição',
    itens: ['Receita › Medição: cards na ordem receita do mês, medição acumulada, faturamento do período e acumulado, medido não faturado (SAR) e saldo a medir.'],
  },
  {
    build: 41,
    data: '2026-11-14',
    titulo: 'Imobilizado pelo Mapeamento de Contas',
    itens: ['Novo quadro no Imobilizado: bens classificados pelo grupo do Capital Empregado e pela Descrição Conta Contábil do mapeamento.', 'Abas da Receita renomeadas para POC e Medição.'],
  },
  {
    build: 39,
    data: '2026-11-14',
    titulo: 'Alça em todos os cards',
    itens: ['Na Visão Geral, gráficos e o Status da carga também podem ser reorganizados, num grupo só.'],
  },
  {
    build: 38,
    data: '2026-11-14',
    titulo: 'Fluxo de apropriação em linha do tempo',
    itens: [
      'Seguros e Garantias: o fluxo mensal de apropriação virou uma linha do tempo horizontal, com o realizado, a competência e o que falta apropriar.',
      'As alças para reorganizar os quadros ficam sempre visíveis.',
    ],
  },
  {
    build: 37,
    data: '2026-11-14',
    titulo: 'Todos os quadros reorganizáveis',
    itens: ['Além de cards e gráficos, os quadros (conta 2115100020, demonstrações, linha do tempo, detalhamento) também podem mudar de lugar pela alça no topo de cada um.'],
  },
  {
    build: 36,
    data: '2026-11-14',
    titulo: 'Organize as suas telas',
    itens: ['Arraste os cards de indicadores e os gráficos pela alça (⋮⋮) para deixá-los na ordem que preferir. A ordem fica salva no seu usuário.'],
  },
  {
    build: 35,
    data: '2026-11-14',
    titulo: 'Detalhamento paginado e correção',
    itens: [
      'Tabela de detalhamento com páginas numeradas, primeira/última e escolha de linhas por página; carrega só quando aparece na tela.',
      'Corrigido: BP, Capital Empregado e demais quadros voltaram a expandir os grupos.',
    ],
  },
  {
    build: 34,
    data: '2026-11-14',
    titulo: 'Carregamento mais claro',
    itens: ['Ao trocar de tela ou de filtro, aparece o desenho da página com um brilho em movimento enquanto os dados carregam.'],
  },
  {
    build: 33,
    data: '2026-11-14',
    titulo: 'Ajustes visuais',
    itens: ['Login com a marca "AG" em destaque; versão centralizada no rodapé do menu.'],
  },
  {
    build: 32,
    data: '2026-11-14',
    titulo: 'Tela Sobre',
    itens: ['Desenvolvedores com foto, GitHub e e-mail na tela Sobre.'],
  },
  {
    build: 31,
    data: '2026-11-14',
    titulo: 'Uploads mais leves',
    itens: ['Os relatórios enviados passam a ser gravados só com o necessário, deixando o banco mais leve e as consultas mais rápidas.'],
  },
  {
    build: 30,
    data: '2026-11-14',
    titulo: 'Banco de dados mais leve',
    itens: ['Estoque guardado de forma mais enxuta no banco, sem mudar nenhum valor das telas.'],
  },
  {
    build: 29,
    data: '2026-11-14',
    titulo: 'Pedidos de compra e atribuições',
    itens: [
      'Fornecedores: conta 2115100000 por pedido de compra, com o fornecedor do lançamento ou do EKKO, data do lançamento e montante.',
      'Arrendamento: conta 2115100020 por Atribuição, só com as atribuições que não zeram.',
      'Dados de fornecedores guardados de forma mais enxuta no banco.',
    ],
  },
  {
    build: 27,
    data: '2026-11-14',
    titulo: 'Demonstrações recolhidas',
    itens: ['BP, Capital Empregado e Adiantamentos abrem recolhidos; o botão mostra "Expandir tudo" ou "Recolher tudo" conforme o que está aberto.'],
  },
  {
    build: 26,
    data: '2026-11-14',
    titulo: 'Rodapé do menu',
    itens: ['Com o menu aberto, o botão Sair fica ao lado do seu nome e a versão do sistema aparece logo abaixo.'],
  },
  {
    build: 25,
    data: '2026-11-14',
    titulo: 'Menu mais enxuto',
    itens: ['O Fluxo de Caixa saiu do menu.'],
  },
  {
    build: 24,
    data: '2026-11-14',
    titulo: 'Olho à direita do valor',
    itens: ['No BP, na DRE, no Capital Empregado e em Adiantamentos, o olho das contas fica à direita do número, com os valores alinhados.'],
  },
  {
    build: 23,
    data: '2026-11-14',
    titulo: 'Tema no topo da tela',
    itens: ['O botão de tema claro/escuro foi para o topo, ao lado do sino: sol no tema claro e lua no tema escuro, com animação na troca.'],
  },
  {
    build: 22,
    data: '2026-11-14',
    titulo: 'Faixa de avisos repaginada',
    itens: ['A faixa de avisos do rodapé virou um card com cantos arredondados, alinhado com o menu.'],
  },
  {
    build: 21,
    data: '2026-11-14',
    titulo: 'Adiantamentos, estoque próprio e gráficos novos',
    itens: [
      'Adiantamentos agora vêm do FGI0: adiantamentos e antecipações a fornecedores e subempreiteiros, e adiantamentos a funcionários.',
      'Estoque separado em estoque próprio e estoque de terceiros (classe "Materiais de Terceiros"), com filtro e cards.',
      'Seguros e Garantias: linha do tempo de cada contrato, mês a mês, com o quanto já foi apropriado.',
      'Gráficos com degradê, animações, rosca com total no centro e áreas para evolução no tempo.',
      'Som de aviso quando chega uma nova versão e tela de login com o título "AG Cont Hub" acima do texto.',
    ],
  },
  {
    build: 20,
    data: '2026-11-14',
    titulo: 'Cards de Clientes',
    itens: ['Saiu o card "Vencido"; ativo e passivo de contrato (CPC 47) passaram a se chamar SAR e SAD.'],
  },
  {
    build: 19,
    data: '2026-11-14',
    titulo: 'Avisos no rodapé e conta 2115100020 no Arrendamento',
    itens: [
      'Faixa de avisos passando no rodapé de todas as telas (ex.: fechamento em andamento), cadastrada pelos administradores em "Mensagens".',
      'Arrendamento: quadro da conta 2115100020 (medições × parcelas pagas) por Atribuição, só com as atribuições que não zeram.',
    ],
  },
  {
    build: 18,
    data: '2026-11-14',
    titulo: 'Olho que mostra as contas',
    itens: [
      'No BP, na DRE e no Capital Empregado, passe o mouse no olho ao lado do valor para ver as contas contábeis que o formam.',
      'Os cards de indicadores ficaram sem a faixa colorida e "levantam" ao passar o mouse.',
    ],
  },
  {
    build: 17,
    data: '2026-11-14',
    titulo: 'Nova tela de login',
    itens: ['A apresentação do sistema passou para o lado do formulário de entrada, e o vídeo de fundo ficou sem legendas.'],
  },
  {
    build: 16,
    data: '2026-11-14',
    titulo: 'Avisos de atualização',
    itens: [
      'Sempre que uma nova versão for publicada, você recebe um aviso com as novidades.',
      'Sininho no topo das telas e página "Novidades" no menu, com o histórico das versões.',
    ],
  },
  {
    build: 15,
    data: '2026-11-14',
    titulo: 'Vídeo na tela de login',
    itens: ['Vídeo institucional como fundo do lado esquerdo da tela de login.'],
  },
  {
    build: 14,
    data: '2026-11-14',
    titulo: 'BP e DRE comparativos',
    itens: [
      'Cada linha do BP e da DRE abre as contas contábeis que a compõem.',
      'Botão "Comparar" para ver até 3 competências lado a lado, com variação e %.',
    ],
  },
  {
    build: 13,
    data: '2026-11-14',
    titulo: 'Ajustes na tela de login',
    itens: ['Ícones das redes sociais em linha e telas sempre com o visual mais recente após cada atualização.'],
  },
  {
    build: 12,
    data: '2026-11-14',
    titulo: 'Nova ordem dos indicadores',
    itens: ['Visão Geral: Ativo, Passivo + PL, Receita líquida, Lucro líquido, Capital empregado e Valor em estoque.'],
  },
  {
    build: 11,
    data: '2026-11-14',
    titulo: 'Filtros recolhidos',
    itens: ['Os filtros ficam no botão de funil à direita do título e se abrem ao passar o mouse.'],
  },
  {
    build: 10,
    data: '2026-11-14',
    titulo: 'Redes sociais no login',
    itens: ['Botões de LinkedIn, Instagram, Facebook, YouTube e TikTok na tela de login.'],
  },
  {
    build: 9,
    data: '2026-11-14',
    titulo: 'Tela Sobre',
    itens: ['Nova tela "Sobre" no menu, com a versão do sistema e os desenvolvedores.'],
  },
  {
    build: 8,
    data: '2026-11-14',
    titulo: 'Clientes, Fornecedores e Seguros',
    itens: [
      'Clientes e Fornecedores a partir do FAGLL03, com aging e composição do saldo.',
      'Seguros e Garantias com o fluxo mensal de apropriação dos prêmios.',
      'Versão do sistema no login e no menu.',
    ],
  },
];
