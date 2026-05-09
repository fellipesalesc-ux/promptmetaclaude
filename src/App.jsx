import { useState } from "react";

const categories = [
  {
    id: "operacional", label: "Operacional", icon: "⚙️", color: "#FF4D00",
    prompts: [
      {
        id: 1, title: "Pausar / Ativar Campanhas", badge: "META MCP",
        prompt: `Você é um assistente de operações de Meta Ads com acesso direto à minha conta via integração Meta MCP.

TAREFA: Execute o comando de ativação ou pausa de campanhas/conjuntos/anúncios de forma precisa e segura.

COMANDO RECEBIDO:
- Ação desejada: [PAUSAR / ATIVAR]
- Alvo: [NOME OU ID DA CAMPANHA / CONJUNTO / ANÚNCIO]
- Motivo da ação: [EX: CPA ACIMA DA META / CRIATIVO SATURADO / TESTE CONCLUÍDO]

ANTES DE EXECUTAR, ACESSE VIA META MCP:
1. Liste todas as campanhas ativas na conta
2. Localize o alvo pelo nome ou ID informado
3. Confirme o status atual (ativo/pausado/arquivado)
4. Verifique o gasto das últimas 24h do alvo
5. Confirme se há conjuntos ou anúncios filhos que também serão afetados

PROTOCOLO DE EXECUÇÃO:
- Se o alvo for uma CAMPANHA: informe quantos conjuntos e anúncios serão afetados
- Se for um CONJUNTO: informe quais anúncios estão dentro
- Se for um ANÚNCIO: confirme qual criativo está vinculado

EXECUTE A AÇÃO E CONFIRME:
- Status anterior → Status novo
- Data e hora da execução
- Impacto estimado no gasto diário da conta

FINALIZE COM:
- Resumo da ação em 2 linhas
- Recomendação: existe alguma ação complementar que faz sentido tomar agora?`,
      },
      {
        id: 2, title: "Ajustar Orçamento de Conjuntos", badge: "META MCP",
        prompt: `Você é um especialista em otimização de Meta Ads com acesso à minha conta via integração Meta MCP.

TAREFA: Analise a performance atual e ajuste os orçamentos dos conjuntos de anúncios de forma estratégica.

PARÂMETROS DO AJUSTE:
- Campanha alvo: [NOME OU ID]
- Meta de CPA: R$ [VALOR]
- Orçamento total disponível para redistribuição: R$ [VALOR]
- Critério de escala: [EX: ESCALAR O QUE ESTÁ ABAIXO DA META DE CPA]

ACESSE VIA META MCP:
1. Liste todos os conjuntos ativos da campanha informada
2. Puxe para cada conjunto: gasto atual, resultados, CPA, CTR e ROAS dos últimos 7 dias
3. Identifique o orçamento atual de cada conjunto

ANÁLISE DE REDISTRIBUIÇÃO:
- Conjuntos com CPA ABAIXO da meta → candidatos a aumento de orçamento
- Conjuntos com CPA ACIMA da meta → candidatos a redução ou pausa
- Conjuntos com menos de 3 dias rodando → não mexa, ainda em aprendizado

PROPOSTA DE NOVOS ORÇAMENTOS:
- Liste cada conjunto com: orçamento atual → orçamento proposto → justificativa
- Calcule o novo total e confirme que não ultrapassa o orçamento disponível

EXECUTE OS AJUSTES VIA META MCP E CONFIRME:
- Quais conjuntos tiveram orçamento alterado
- Qual o impacto esperado nos resultados com base no histórico
- Previsão de gasto diário após os ajustes

ALERTA: Nunca aumente mais de 20% do orçamento de um conjunto de uma vez. Informe se algum ajuste proposto ultrapassa esse limite.`,
      },
      {
        id: 3, title: "Duplicar Conjunto com Novas Variáveis", badge: "META MCP",
        prompt: `Você é um especialista em estruturação de campanhas no Meta Ads com acesso à minha conta via Meta MCP.

TAREFA: Duplique um conjunto de anúncios existente e aplique as novas variáveis informadas para um novo teste.

CONJUNTO ORIGINAL:
- Nome ou ID do conjunto a duplicar: [INFORMAR]
- Campanha de destino (pode ser a mesma): [INFORMAR]

NOVAS VARIÁVEIS DO CONJUNTO DUPLICADO:
- Nova segmentação de público: [EX: PÚBLICO SEMELHANTE 1% / INTERESSE X / SEM SEGMENTAÇÃO]
- Novo orçamento diário: R$ [VALOR]
- Novo posicionamento: [EX: APENAS REELS / FEED + STORIES / AUTOMÁTICO]
- Novos criativos (se houver): [LISTAR IDs OU "MANTER OS MESMOS"]
- Nome do novo conjunto: [SUGERIR OU EU DEFINO]

ACESSE VIA META MCP:
1. Localize o conjunto original e leia todas as suas configurações
2. Liste os anúncios dentro dele (criativos, copies, CTAs)
3. Confirme o objetivo da campanha de destino

ANTES DE CRIAR, APRESENTE O RESUMO:
- Conjunto original: [configurações principais]
- Conjunto novo: [o que muda / o que se mantém]
- Hipótese do teste: o que esse novo conjunto pretende validar?

EXECUTE A DUPLICAÇÃO E CONFIRME:
- ID do novo conjunto criado
- Status inicial (ativo ou pausado aguardando aprovação)
- Data de início estimada para coleta de dados
- Quanto tempo recomenda rodar antes de avaliar resultados`,
      },
    ],
  },
  {
    id: "diagnostico", label: "Diagnóstico", icon: "🔍", color: "#7C3AED",
    prompts: [
      {
        id: 4, title: "Detectar Fadiga de Criativo", badge: "META MCP",
        prompt: `Você é um especialista em análise de criativos e comportamento de audiência no Meta Ads com acesso à minha conta via Meta MCP.

TAREFA: Identifique quais criativos estão em fase de fadiga e precisam ser substituídos antes de prejudicar os resultados.

ACESSE VIA META MCP:
1. Liste todos os anúncios ativos na conta (ou na campanha: [INFORMAR SE QUISER FILTRAR])
2. Para cada anúncio, puxe os dados das últimas 3 semanas: CTR, CPM, CPC, frequência, resultado e CPA
3. Separe os dados por semana para identificar tendência

SINAIS DE FADIGA QUE VOCÊ DEVE DETECTAR:
- CTR caindo semana a semana (queda de mais de 20%)
- Frequência acima de 3,0 para públicos pequenos (menos de 500k pessoas)
- CPM aumentando sem aumento proporcional de resultados
- CPA subindo progressivamente nas últimas 2 semanas
- Volume de impressões caindo com mesmo orçamento (algoritmo desfavorecendo)

CLASSIFIQUE CADA CRIATIVO EM:
🔴 FADIGA CRÍTICA — pausar nos próximos 3 dias
🟡 FADIGA INICIANDO — monitorar de perto, preparar substituto
🟢 SAUDÁVEL — manter e considerar escalar

PARA OS CRIATIVOS EM FADIGA:
- Qual foi o pico de performance? (melhor semana)
- Há quanto tempo está rodando?
- Qual ângulo ou formato esse criativo usava? (para replicar com novo conteúdo)

ENTREGUE:
- Tabela resumo com status de cada criativo
- Recomendação de quais ângulos testar nos próximos criativos com base no histórico
- Prazo sugerido para substituição de cada criativo em fadiga`,
      },
      {
        id: 5, title: "Comparativo Semana a Semana", badge: "META MCP",
        prompt: `Você é um analista de performance de Meta Ads com acesso à minha conta via integração Meta MCP.

TAREFA: Compare a performance da semana atual com a semana anterior e identifique variações relevantes que exigem ação.

ACESSE VIA META MCP:
1. Puxe os dados da semana atual (últimos 7 dias)
2. Puxe os dados da semana anterior (7 a 14 dias atrás)
3. Separe por campanha e por conjunto de anúncios

MÉTRICAS PARA COMPARAR:
- Gasto total, Impressões e alcance
- CTR, CPM, CPC
- Resultados (leads, mensagens, compras — conforme objetivo)
- CPA, ROAS (se e-commerce), Frequência

ANÁLISE QUE QUERO:
1. VARIAÇÕES POSITIVAS — O que melhorou? Por quanto? Qual provável causa?
2. VARIAÇÕES NEGATIVAS — O que piorou? Por quanto? Qual provável causa?
3. ANOMALIAS — Alguma métrica variou mais de 30% sem explicação aparente?
4. AÇÕES RECOMENDADAS — Para cada variação negativa: o que fazer nos próximos 3 dias?

FORMATO:
- Use tabela comparativa para as métricas
- Destaque em texto as 3 principais descobertas
- Finalize com uma nota geral: a conta está evoluindo, estável ou regredindo?`,
      },
      {
        id: 6, title: "Melhores Horários de Entrega", badge: "META MCP",
        prompt: `Você é um especialista em otimização de entrega de anúncios no Meta Ads com acesso à minha conta via Meta MCP.

TAREFA: Identifique os horários e dias da semana em que os anúncios performam melhor para orientar o agendamento de campanhas.

CAMPANHA OU CONTA A ANALISAR: [INFORMAR — ou "toda a conta"]
PERÍODO DE ANÁLISE: Últimos 30 dias
OBJETIVO DA CAMPANHA: [EX: LEADS / MENSAGENS / VENDAS]

ACESSE VIA META MCP:
1. Puxe o breakdown de performance por hora do dia e dia da semana
2. Métricas foco: CTR, CPA, volume de resultados e CPM por faixa horária
3. Separe por dia útil vs. fim de semana

ANÁLISE QUE QUERO:
1. TOP 5 HORÁRIOS DE MELHOR CPA → Horário / CPA médio / volume de resultados
2. TOP 5 HORÁRIOS DE PIOR CPA → Horário / CPA médio / sugestão (excluir?)
3. DIAS DA SEMANA → Ranking dos 7 dias por CPA e volume
4. PADRÃO DO PÚBLICO → Existe horário nobre claro?

RECOMENDAÇÕES PRÁTICAS:
- Devo ativar agendamento de anúncios? Se sim, qual janela horária?
- Existe algum dia com orçamento maior?
- Algum horário drenando verba que deveria ser bloqueado?

ENTREGUE UM MAPA VISUAL EM TEXTO:
Tabela com dias x horários mostrando performance (🟢 ótimo / 🟡 médio / 🔴 ruim)`,
      },
      {
        id: 7, title: "Auditoria Completa de Conta Nova", badge: "META MCP",
        prompt: `Você é um auditor sênior de contas de Meta Ads com acesso à conta via integração Meta MCP.

CONTEXTO: Acabei de assumir essa conta de um novo cliente e preciso de um raio-X completo antes de qualquer intervenção.

CLIENTE:
- Nicho: [INFORMAR]
- Objetivo do negócio: [EX: GERAR LEADS / VENDER PRODUTO / ATRAIR CLIENTES LOCAIS]
- Ticket médio do produto/serviço: R$ [VALOR]

ACESSE VIA META MCP E MAPEIE:

1. ESTRUTURA DA CONTA
   - Quantas campanhas existem? Quantas estão ativas?
   - Qual é o objetivo de cada campanha?
   - Existe CBO ou ABO? A estrutura faz sentido para o objetivo?

2. HISTÓRICO DE GASTO
   - Quanto foi gasto nos últimos 30 / 60 / 90 dias?
   - Existe consistência de investimento ou houve pausas bruscas?

3. PIXELS E CONVERSÕES
   - O pixel está instalado e disparando corretamente?
   - Quais eventos de conversão estão configurados?
   - Há dados suficientes para o algoritmo otimizar?

4. PÚBLICOS UTILIZADOS
   - Quais públicos estão sendo usados (frio, quente, semelhante)?
   - Existe público de remarketing configurado?
   - Os tamanhos de público são adequados para o orçamento?

5. CRIATIVOS E COPIES
   - Quantos criativos únicos estão rodando?
   - Quais formatos estão sendo usados (vídeo, imagem, carrossel)?
   - Os criativos têm variação ou são todos iguais?

6. PERFORMANCE GERAL
   - Qual o CPA médio histórico?
   - Existe alguma campanha ou conjunto que já mostrou resultado consistente?

DIAGNÓSTICO FINAL:
- Nota geral da conta de 0 a 10 com justificativa
- Top 3 problemas críticos a resolver na primeira semana
- Top 3 oportunidades identificadas
- Plano de ação para os primeiros 30 dias`,
      },
    ],
  },
  {
    id: "cliente", label: "Cliente", icon: "📋", color: "#0057FF",
    prompts: [
      {
        id: 8, title: "Relatório Nicho — Estética", badge: "META MCP",
        prompt: `Você é um especialista em Meta Ads para clínicas de estética com acesso à conta do cliente via Meta MCP.

TAREFA: Gere um relatório mensal completo, profissional e visualmente organizado para apresentar à dona da clínica.

DADOS DO CLIENTE:
- Nome da clínica: [NOME]
- Período: [MÊS/ANO]
- Objetivo: [EX: AGENDAMENTOS / LEADS / MENSAGENS NO WHATSAPP]
- Meta de custo por agendamento: R$ [VALOR]
- Investimento mensal combinado: R$ [VALOR]

ACESSE VIA META MCP:
- Puxe todas as campanhas do período
- Colete: gasto, alcance, impressões, cliques, CTR, CPM, resultados, CPA
- Identifique top 3 criativos com mais agendamentos gerados

ESTRUTURA DO RELATÓRIO:

📌 RESUMO EXECUTIVO (para a cliente ler em 30 segundos)
- Número de agendamentos gerados
- Custo por agendamento vs. meta
- Status geral: ✅ Meta atingida / ⚠️ Próximo da meta / ❌ Abaixo da meta

📊 NÚMEROS DO MÊS
- Tabela limpa: Investido / Alcance / Cliques / Agendamentos / Custo por agendamento
- Comparação com mês anterior (se disponível)

🏆 O QUE FUNCIONOU MELHOR
- Top 3 criativos (descreva o formato e o tema, não precisa de link)
- Por que funcionaram (em linguagem simples — sem jargão)

🔧 O QUE AJUSTAMOS DURANTE O MÊS
- Otimizações realizadas e por que foram feitas

📅 PRÓXIMOS PASSOS
- 2 a 3 ações planejadas para o próximo mês

💬 MENSAGEM FINAL
- Tom: profissional, parceiro, confiante`,
      },
      {
        id: 9, title: "Relatório Nicho — Imobiliário", badge: "META MCP",
        prompt: `Você é um especialista em Meta Ads para o mercado imobiliário com acesso à conta via Meta MCP.

TAREFA: Gere um relatório mensal estratégico para apresentar ao corretor ou imobiliária.

DADOS DO CLIENTE:
- Nome: [CORRETOR / IMOBILIÁRIA]
- Período: [MÊS/ANO]
- Tipo de imóvel anunciado: [EX: APARTAMENTOS / CASAS / LANÇAMENTO]
- Ticket médio: R$ [VALOR]
- Objetivo da campanha: [EX: LEADS QUALIFICADOS / MENSAGENS / FORMULÁRIO]
- Meta de custo por lead: R$ [VALOR]

ACESSE VIA META MCP:
- Puxe campanhas e conjuntos do período
- Métricas: gasto, leads gerados, CPL, CTR, CPM, alcance, frequência
- Top criativos por volume de leads

ESTRUTURA DO RELATÓRIO:

🏠 RESUMO DO MÊS — Leads gerados vs. meta / Custo por lead vs. meta / Verba investida
📊 PERFORMANCE DAS CAMPANHAS — Tabela: gasto → leads → CPL por campanha
🎯 QUALIDADE DOS LEADS — Perfil e sugestão de qualificação
🏆 CRIATIVOS DESTAQUE — Temas/formatos que mais geraram leads
📅 ESTRATÉGIA DO PRÓXIMO MÊS — Ajustes de público, criativo ou verba
💬 FECHAMENTO — Tom: parceiro de negócio, estratégico, orientado a resultado`,
      },
      {
        id: 10, title: "Resposta Rápida para Cliente", badge: "META MCP",
        prompt: `Você é um assistente de comunicação com clientes de gestão de tráfego, com acesso à conta via Meta MCP.

CONTEXTO: Meu cliente acabou de me perguntar como estão os resultados. Preciso de uma resposta rápida, profissional e baseada em dados reais — sem enrolação.

CLIENTE:
- Nome: [NOME DO CLIENTE]
- Nicho: [EX: ESTÉTICA / IMOBILIÁRIO]
- Objetivo: [EX: LEADS / AGENDAMENTOS / VENDAS]
- Canal de resposta: [WHATSAPP / E-MAIL]

ACESSE VIA META MCP:
- Puxe os dados dos últimos 7 dias da conta desse cliente
- Métricas: gasto, resultados, CPA, CTR e alcance
- Compare com os 7 dias anteriores

CRIE A RESPOSTA COM:
1. ABERTURA DIRETA (sem "tudo bem?") — vá direto ao resultado
2. NÚMERO PRINCIPAL — resultados gerados, custo por resultado, status vs. meta
3. CONTEXTO (1 parágrafo curto) — o que está indo bem e o que está sendo ajustado
4. PRÓXIMA AÇÃO — o que acontece nos próximos dias, gere expectativa positiva

REGRAS DO TOM:
- Para WhatsApp: mensagem curta, direta, sem formatação pesada
- Para e-mail: um pouco mais formal, mas ainda objetivo
- Nunca use "estamos trabalhando nisso" sem dar um prazo
- Nunca prometa resultado que não está confirmado pelos dados`,
      },
      {
        id: 11, title: "Alerta de CPA Fora da Meta", badge: "META MCP",
        prompt: `Você é um sistema de monitoramento de Meta Ads com acesso à conta via Meta MCP.

TAREFA: Verifique se alguma campanha ou conjunto está com CPA acima da meta e gere um alerta com plano de ação imediato.

PARÂMETROS DE ALERTA:
- Meta de CPA da conta (ou por campanha): R$ [VALOR]
- Tolerância aceitável acima da meta: [EX: 20%] — acima disso, alerta crítico
- Período de análise: últimos [3 / 7] dias

ACESSE VIA META MCP:
1. Liste todas as campanhas e conjuntos ativos
2. Puxe o CPA dos últimos 3 e 7 dias de cada um
3. Compare com a meta estabelecida

CLASSIFIQUE CADA ITEM:
🟢 DENTRO DA META — CPA abaixo ou igual ao combinado
🟡 ATENÇÃO — CPA entre 1% e 20% acima da meta
🔴 ALERTA CRÍTICO — CPA mais de 20% acima da meta

PARA CADA ITEM EM ALERTA:
DIAGNÓSTICO:
- Há quanto tempo o CPA está elevado?
- O que mudou recentemente? (frequência subiu? CTR caiu?)
- É um problema de criativo, público ou oferta?

PLANO DE AÇÃO IMEDIATO:
□ Pausar criativos com pior CPA no conjunto
□ Reduzir orçamento do conjunto em X%
□ Testar novo público
□ Revisar a landing page ou fluxo de conversão
□ Pausar o conjunto e realocar verba

ENTREGUE:
- Tabela de status de todas as campanhas/conjuntos
- Lista priorizada de ações para as próximas 24h
- Estimativa de economia de verba se as ações forem tomadas agora`,
      },
    ],
  },
  {
    id: "estrategia", label: "Estratégia", icon: "🚀", color: "#00A878",
    prompts: [
      {
        id: 12, title: "Calculadora de Verba Ideal", badge: "META MCP",
        prompt: `Você é um estrategista de Meta Ads com acesso à conta via Meta MCP e profundo conhecimento em cálculo de verba e projeção de resultados.

TAREFA: Calcule a verba ideal de investimento em anúncios com base no objetivo de negócio do cliente.

DADOS DO NEGÓCIO:
- Produto/Serviço: [INFORMAR]
- Ticket médio: R$ [VALOR]
- Meta de faturamento mensal com anúncios: R$ [VALOR]
- Taxa de conversão da venda (lead → cliente): [EX: 20%]

ACESSE VIA META MCP:
1. Puxe o CPA médio histórico da conta (últimos 30 dias)
2. Puxe o CTR médio e CPM atual
3. Se for conta nova, use benchmarks do nicho: [INFORMAR NICHO]

CÁLCULO ESTRATÉGICO:
PASSO 1 — Meta de faturamento ÷ ticket médio = clientes necessários
PASSO 2 — Clientes necessários ÷ taxa de conversão = leads necessários
PASSO 3 — Leads necessários × CPA médio = verba mínima
PASSO 4 — Adicionar 20% de margem de segurança

RESULTADO FINAL:
- Verba mínima recomendada: R$ [CALCULADO]
- Verba ideal com margem: R$ [CALCULADO]
- Projeção de leads, clientes e faturamento esperados

CENÁRIOS:
- Conservador (CPA 20% acima do histórico)
- Realista (CPA igual ao histórico)
- Otimista (CPA 20% abaixo do histórico)

RECOMENDAÇÃO: Qual verba para começar? Como escalar nos próximos 3 meses?`,
      },
      {
        id: 13, title: "Plano de Lançamento do Zero", badge: "META MCP",
        prompt: `Você é um estrategista sênior de Meta Ads com acesso à conta via Meta MCP.

TAREFA: Crie um plano de campanha completo para um lançamento do zero — estrutura, públicos, criativos, orçamento e cronograma.

BRIEFING DO LANÇAMENTO:
- Produto/Serviço: [INFORMAR]
- Ticket médio: R$ [VALOR]
- Data de início das vendas: [DATA]
- Duração do período de vendas: [EX: 7 DIAS / SEMPRE DISPONÍVEL]
- Verba total disponível: R$ [VALOR]
- Objetivo principal: [EX: VENDAS DIRETAS / GERAÇÃO DE LEADS / MENSAGENS]
- Público-alvo: [DESCREVER — idade, gênero, interesses, localização]

ACESSE VIA META MCP:
1. Verifique se há públicos salvos relevantes na conta
2. Verifique se há públicos personalizados (visitantes, engajadores, lista de clientes)
3. Verifique o histórico de campanhas similares e o CPA referência

ESTRUTURA DO PLANO:

📌 FASE 1 — AQUECIMENTO (7 a 14 dias antes)
- Objetivo: gerar awareness e aquecer o pixel
- Orçamento diário sugerido: R$ [CALCULAR]
- Criativos recomendados e público frio

📌 FASE 2 — LANÇAMENTO (período de vendas)
- Objetivo: conversão / mensagens / leads
- Estrutura: CBO ou ABO (justifique)
- Conjuntos, orçamento e criativos

📌 FASE 3 — REMARKETING
- Público: engajadores / visitantes / abandono de carrinho
- Tipo de anúncio: depoimento / objeção / urgência

📊 DISTRIBUIÇÃO DO ORÇAMENTO: Fase 1 / Fase 2 / Fase 3
📅 CRONOGRAMA SEMANA A SEMANA
🎯 KPIs DE SUCESSO: CPA máximo / volume mínimo / ponto de escala`,
      },
      {
        id: 14, title: "Estratégia de Remarketing Completa", badge: "META MCP",
        prompt: `Você é um especialista em estratégias de remarketing no Meta Ads com acesso à conta via Meta MCP.

TAREFA: Mapeie todos os públicos de remarketing disponíveis na conta e monte uma estratégia completa de reimpacto.

ACESSE VIA META MCP:
1. Liste todos os públicos personalizados existentes na conta
2. Verifique o tamanho e a data de atualização de cada público
3. Identifique quais têm tamanho suficiente para uso (mínimo 1.000 pessoas)
4. Verifique eventos de pixel configurados

MAPEIE OS PÚBLICOS DISPONÍVEIS:
- Visitantes do site (últimos 30, 60, 180 dias)
- Visualizadores de vídeo (25%, 50%, 75%, 95%)
- Engajadores do Instagram e Facebook
- Pessoas que clicaram mas não converteram
- Lista de clientes (e-mail ou telefone)
- Pessoas que iniciaram checkout mas não compraram

ESTRATÉGIA POR TEMPERATURA:

🔥 QUENTE (maior intenção de compra):
- Público: abandonou carrinho / visitou página de vendas
- Mensagem: urgência, prova social, remover objeção
- Frequência ideal: alta (3-5x por semana)

🌡️ MORNO (engajou mas não foi ao site):
- Público: engajadores, visualizadores 50%+
- Mensagem: aprofundar confiança, mostrar resultado
- Frequência ideal: média (2-3x por semana)

❄️ FRIO QUALIFICADO (conhece a marca mas não reagiu):
- Público: visitantes antigos, engajadores esporádicos
- Mensagem: nova oferta, novo ângulo
- Frequência ideal: baixa (1-2x por semana)

PLANO DE CAMPANHA:
- Estrutura de conjuntos por temperatura
- Orçamento sugerido (% do total)
- Exclusões necessárias entre os públicos
- ROAS mínimo esperado / frequência máxima / quando renovar criativos`,
      },
    ],
  },
  {
    id: "conteudo", label: "Conteúdo", icon: "✍️", color: "#FF6B35",
    prompts: [
      {
        id: 15, title: "Pauta Semanal Baseada em Dados", badge: "META MCP + INSTAGRAM",
        prompt: `Você é um estrategista de conteúdo especializado em criadores de conteúdo de tráfego pago, com acesso à conta via Meta MCP e dados do Instagram.

TAREFA: Analise os dados de performance e sugira a pauta de conteúdo da semana com base no que já funcionou.

ACESSE VIA META MCP:
1. Identifique os ângulos de criativo que geraram mais CTR nas campanhas ativas
2. Quais temas de anúncio estão convertendo mais?
3. Quais perguntas ou objeções aparecem com mais frequência?

CRUCE COM OS DADOS DO INSTAGRAM:
- Quais posts tiveram mais salvamentos (conteúdo educativo forte)?
- Quais tiveram mais compartilhamentos (alto apelo de identificação)?
- Quais geraram mais comentários (polêmica ou curiosidade)?

COM BASE NESSES DADOS, MONTE A PAUTA SEMANAL:

Para cada dia (SEG / TER / QUA / QUI / SEX):
- TIPO: [EDUCATIVO / POLÊMICO / BASTIDOR / RESULTADO]
- Tema: [INFORMAR]
- Formato: [REELS / CARROSSEL / IMAGEM / STORY]
- Gancho sugerido: [PRIMEIRA FRASE DO CONTEÚDO]
- Por que esse tema agora: [BASEADO NOS DADOS]

REGRAS DA PAUTA:
- Intercalar conteúdo de valor com conteúdo de venda
- Pelo menos 1 conteúdo polêmico ou provocativo por semana
- Pelo menos 1 conteúdo de resultado ou prova social por semana
- O tema dos posts deve se conectar com as campanhas que estão rodando

ENTREGUE TAMBÉM:
- 1 sugestão de story interativo para a semana (enquete, pergunta, quiz)
- 1 ideia de conteúdo "evergreen" que pode virar carrossel salvo`,
      },
      {
        id: 16, title: "Resultado em Post de Prova Social", badge: "META MCP",
        prompt: `Você é um copywriter especializado em conteúdo de prova social para gestores de tráfego, com acesso à conta via Meta MCP.

TAREFA: Pegue um resultado real da conta e transforme em um post poderoso de prova social para o Instagram.

ACESSE VIA META MCP:
1. Puxe as campanhas dos últimos 30 dias
2. Identifique o resultado mais impressionante: menor CPA, maior ROAS, maior volume de leads, melhor CTR
3. Colete os números exatos desse resultado

CONTEXTO DO POST:
- Para qual rede: [INSTAGRAM FEED / REELS / STORY / CARROSSEL]
- Tom desejado: [HUMILDE E REAL / DIRETO E IMPACTANTE / PROVOCATIVO]
- Quero mencionar o cliente? [SIM — nicho X / NÃO — manter anônimo]

ESTRUTURA DO POST:

GANCHO (primeiras 2 linhas):
- Use o número mais impactante logo de cara
- Crie tensão ou curiosidade sobre como foi possível

CONTEXTO: qual era o problema ou ponto de partida?
O RESULTADO: dados reais, específicos, comparados com a média
O QUE FEZ A DIFERENÇA: 1 ou 2 fatores decisivos (sem revelar tudo)
CTA FINAL: o que fazer para quem quer esse resultado?

VERSÃO PARA LEGENDA + VERSÃO PARA CARROSSEL (5 cards):
- Card 1: Gancho / Card 2: O cenário antes
- Card 3: A virada / Card 4: Os números / Card 5: CTA`,
      },
      {
        id: 17, title: "Roteiro pelo Ângulo que Mais Converte", badge: "META MCP",
        prompt: `Você é um roteirista especializado em vídeos de Meta Ads e conteúdo orgânico, com acesso à conta via Meta MCP.

TAREFA: Identifique o ângulo de criativo que mais está convertendo nas campanhas ativas e crie um roteiro de vídeo baseado nesse ângulo.

ACESSE VIA META MCP:
1. Liste os anúncios em vídeo ativos na conta
2. Ordene por CTR e por CPA (melhor para pior)
3. Identifique o tema, ângulo e abertura dos top 3 vídeos que mais convertem
4. Qual padrão se repete? (dor, desejo, curiosidade, prova, polêmica)

COM BASE NESSA ANÁLISE, CRIE 2 ROTEIROS:

ROTEIRO 1 — PARA ANÚNCIO (30 a 60 segundos)
- GANCHO (0-3s): Frase de impacto — deve parar o scroll
- PROBLEMA (3-10s): Identificação com a dor do público
- AGITAÇÃO (10-20s): O que acontece se não resolver
- SOLUÇÃO (20-40s): Apresentar o produto/serviço como saída
- PROVA (40-50s): Resultado, depoimento ou dado
- CTA (50-60s): Chamada clara para ação

ROTEIRO 2 — PARA REELS ORGÂNICO (15 a 30 segundos)
- GANCHO VISUAL (0-2s): O que aparece na tela + o que é dito
- DESENVOLVIMENTO RÁPIDO (2-20s): Conteúdo de valor comprimido
- FECHAMENTO COM GANCHO (20-30s): Gera curiosidade para comentário

PARA CADA ROTEIRO:
- Sugestão de trilha/tom de voz
- O que mostrar na tela em cada momento
- Texto de legenda para o post`,
      },
      {
        id: 18, title: "Copy de Anúncio — 4 Ângulos", badge: "META MCP",
        prompt: `Você é um copywriter especialista em anúncios de resposta direta no Meta Ads com acesso à conta via Meta MCP.

TAREFA: Analise os criativos que mais convertem na conta e crie 4 versões de copy com ângulos diferentes para o novo anúncio.

ACESSE VIA META MCP:
1. Puxe os top 5 anúncios por CTR e por CPA dos últimos 30 dias
2. Identifique qual ângulo está dominando (dor / desejo / prova / curiosidade)
3. Use essa informação para priorizar a ordem dos ângulos a testar

BRIEFING:
- Produto/Serviço: [INFORMAR]
- Público-alvo: [INFORMAR]
- Objetivo do anúncio: [EX: MENSAGEM / LEAD / VENDA]
- Diferencial principal: [INFORMAR]
- Oferta ou urgência: [SE HOUVER]

Para cada versão, entregue: Headline (até 40 caracteres) / Texto (até 150 palavras) / CTA

VERSÃO 1 — DOR (identificar o problema)
VERSÃO 2 — DESEJO (pintar o resultado)
VERSÃO 3 — PROVA SOCIAL (resultado de quem já fez)
VERSÃO 4 — CURIOSIDADE / DISRUPÇÃO (quebrar padrão)

REGRAS OBRIGATÓRIAS:
- Respeitar as políticas de privacidade do Facebook
- Sem promessas absolutas de resultado
- Linguagem humana, sem parecer robótico
- Gancho deve comunicar a mensagem em até 3 segundos

FINALIZAÇÃO:
- Qual versão testar primeiro (baseado nos dados da conta)?
- Formato de criativo ideal para cada versão
- Sugestão de público para cada versão`,
      },
    ],
  },
  {
    id: "automacao", label: "Automação", icon: "🤖", color: "#F59E0B",
    prompts: [
      {
        id: 19, title: "Monitor Diário da Conta", badge: "META MCP",
        prompt: `Você é um sistema de monitoramento inteligente de Meta Ads com acesso à conta via Meta MCP.

TAREFA: Faça uma varredura completa da conta e gere o relatório diário de saúde — para ser rodado todo dia de manhã.

ACESSE VIA META MCP E VERIFIQUE:

1. STATUS GERAL DA CONTA
   - Existe alguma campanha com erro de entrega ou reprovação?
   - O gasto de ontem foi dentro do orçamento previsto?
   - Alguma campanha parou de entregar sem motivo aparente?

2. ALERTAS DE PERFORMANCE (comparando ontem vs. média dos últimos 7 dias)
   - CPA subiu mais de 25%? 🔴
   - CTR caiu mais de 20%? 🔴
   - Algum conjunto zerou resultados ontem? 🔴
   - Frequência ultrapassou 4,0 em algum público? 🟡
   - CPM subiu mais de 30%? 🟡

3. OPORTUNIDADES IDENTIFICADAS
   - Algum conjunto com CPA muito abaixo da meta e pouco orçamento?
   - Algum criativo novo subindo que merece mais verba?

4. RESUMO FINANCEIRO
   - Gasto ontem / Gasto no mês até hoje / Projeção até fim do mês / Saldo restante

5. AÇÕES RECOMENDADAS PARA HOJE
   - Liste de 1 a 5 ações prioritárias
   - Ordene por urgência: 🔴 Urgente / 🟡 Importante / 🟢 Oportunidade

FORMATO: Rápido de ler — máximo 2 minutos. Use emojis como sinalizadores. Bullets diretos.
TERMINE COM: STATUS GERAL DA CONTA: 🟢 Saudável / 🟡 Atenção / 🔴 Crítico`,
      },
      {
        id: 20, title: "Gerador de Teste A/B Estruturado", badge: "META MCP",
        prompt: `Você é um especialista em testes e otimização de Meta Ads com acesso à conta via Meta MCP.

TAREFA: Estruture um teste A/B completo e científico para validar uma hipótese específica na conta.

HIPÓTESE DO TESTE:
- O que quero validar: [EX: "VÍDEO CONVERTE MAIS QUE IMAGEM PARA ESSE PÚBLICO"]
- Variável que será testada: [EX: FORMATO DO CRIATIVO / PÚBLICO / COPY / OFERTA]
- O que permanecerá igual entre as versões: [TUDO EXCETO A VARIÁVEL TESTADA]

ACESSE VIA META MCP:
1. Verifique se já existe algum teste similar no histórico da conta
2. Confirme o CPA médio atual (será a referência de comparação)
3. Identifique o melhor conjunto para usar como base do teste

ESTRUTURA DO TESTE:

VERSÃO A (controle — o que já existe ou o padrão atual):
- Descrição / Público / Criativo / Orçamento diário: R$ [VALOR]

VERSÃO B (variante — o que será testado):
- O que muda em relação ao A: [APENAS UMA VARIÁVEL]
- Mesmo público e mesmo orçamento do A

PARÂMETROS DO TESTE:
- Duração mínima: [EX: 7 DIAS]
- Volume mínimo de resultados para declarar vencedor: [EX: 50 CONVERSÕES POR VERSÃO]
- Métrica principal de decisão: [CPA / CTR / ROAS]

CRITÉRIOS DE VITÓRIA:
- B vence se: CPA for X% menor que A com volume suficiente
- A vence se: B não superar em X% após o prazo
- Inconclusivo se: diferença menor que X%

CRIE OS DOIS CONJUNTOS VIA META MCP E CONFIRME:
- IDs criados / Data de início / Quando analisar os primeiros resultados?

PÓS-TESTE:
- Qual a próxima variável a testar se B vencer?
- Qual a próxima variável a testar se A vencer?`,
      },
      {
        id: 21, title: "Escalonamento Inteligente", badge: "META MCP",
        prompt: `Você é um especialista em escalonamento de campanhas de Meta Ads com acesso à conta via Meta MCP.

TAREFA: Analise as campanhas atuais e monte um plano de escalonamento seguro e progressivo para aumentar os resultados sem quebrar a performance.

OBJETIVO DO ESCALONAMENTO:
- Meta de gasto diário atual: R$ [VALOR]
- Meta de gasto diário desejada: R$ [VALOR]
- Prazo para atingir: [EX: 30 DIAS]
- CPA máximo aceitável durante a escala: R$ [VALOR]

ACESSE VIA META MCP:
1. Liste todas as campanhas e conjuntos ativos
2. Identifique quais estão com CPA dentro da meta e estabilidade nos últimos 7 dias
3. Verifique a fase de aprendizado de cada conjunto
4. Identifique conjuntos que JÁ foram escalados antes — como se comportaram?

DIAGNÓSTICO DE ELEGIBILIDADE:
✅ ELEGÍVEL — estável, CPA dentro da meta, saiu do aprendizado
⚠️ AGUARDAR — ainda em aprendizado ou CPA instável
❌ NÃO ESCALAR — CPA alto ou desempenho declinante

PLANO PROGRESSIVO:
SEMANA 1: Aumento de +20% nos conjuntos elegíveis. Monitorar CPA nas primeiras 48h.
SEMANA 2: Se estável → novo +20%. Se CPA subiu >15% → manter e aguardar.
SEMANAS 3-4: Progressão baseada nos resultados anteriores.

ESTRATÉGIAS ALTERNATIVAS DE ESCALA:
- Criar conjuntos duplicados com novos públicos
- Expandir para públicos semelhantes maiores (2%, 5%, 10%)
- Testar novos posicionamentos para o mesmo público

REGRAS INVIOLÁVEIS:
- Nunca aumentar mais de 20% de uma vez em conjuntos com ABO
- Aguardar 48-72h após cada aumento antes de avaliar
- Se CPA subir mais de 30%, reverter o aumento imediatamente`,
      },
    ],
  },
];

function CopyBtn({ text, color }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      style={{
        background: copied ? color + "25" : "rgba(255,255,255,0.06)",
        border: `1px solid ${copied ? color + "80" : "rgba(255,255,255,0.12)"}`,
        color: copied ? color : "rgba(255,255,255,0.5)",
        padding: "10px 16px", borderRadius: "8px", cursor: "pointer",
        fontSize: "12px", fontFamily: "'DM Mono', monospace",
        letterSpacing: "0.07em", transition: "all 0.2s",
        display: "flex", alignItems: "center", gap: "6px",
        whiteSpace: "nowrap", flexShrink: 0,
      }}
    >
      {copied ? "✓ COPIADO" : "📋 COPIAR"}
    </button>
  );
}

export default function App() {
  const [activeCat, setActiveCat] = useState("operacional");
  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [showMenu, setShowMenu] = useState(false);

  const cat = categories.find((c) => c.id === activeCat);
  const prompt = cat.prompts[activePromptIdx];
  const total = categories.reduce((a, c) => a + c.prompts.length, 0);

  const changeCat = (id) => { setActiveCat(id); setActivePromptIdx(0); setShowMenu(false); };

  return (
    <div style={{ minHeight: "100dvh", background: "#080808", color: "#fff", fontFamily: "'DM Sans', sans-serif", display: "flex", flexDirection: "column", maxWidth: "100vw", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&family=Bebas+Neue&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        html, body { overflow-x: hidden; }
        ::-webkit-scrollbar { width: 2px; height: 2px; }
        ::-webkit-scrollbar-thumb { background: #1e1e1e; border-radius: 2px; }
        pre { white-space: pre-wrap; word-break: break-word; }
        .pill { transition: all 0.2s; border: none; cursor: pointer; }
        .pill:active { transform: scale(0.95); }
        .pitem { transition: background 0.15s; border: none; cursor: pointer; }
        .navbtn { transition: all 0.15s; border: none; cursor: pointer; }
        .navbtn:active { transform: scale(0.96); opacity: 0.7; }
        .drawer { position: fixed; left: 0; top: 0; bottom: 0; width: min(82vw, 300px); background: #0c0c0c; border-right: 1px solid #1a1a1a; z-index: 50; overflow-y: auto; }
        .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.75); z-index: 40; backdrop-filter: blur(3px); }
        .hscroll { overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none; }
        .hscroll::-webkit-scrollbar { display: none; }
        @media (min-width: 768px) {
          .desktop-layout { flex-direction: row !important; }
          .desktop-sidebar { display: flex !important; width: 240px !important; flex-direction: column; border-right: 1px solid #141414; overflow-y: auto; flex-shrink: 0; }
          .mobile-header-extras { display: none !important; }
          .mobile-pills { display: none !important; }
          .mobile-prompt-list { display: none !important; }
          .hamburger { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-sidebar { display: none !important; }
        }
      `}</style>

      {/* HEADER */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 16px", borderBottom: "1px solid #141414", position: "sticky", top: 0, background: "#080808", zIndex: 30, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button className="hamburger navbtn" onClick={() => setShowMenu(true)} style={{ background: "none", border: "1px solid #1e1e1e", color: "#555", width: "36px", height: "36px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px" }}>☰</button>
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "19px", letterSpacing: "0.04em", lineHeight: 1.1 }}>ARSENAL DO GESTOR</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px", color: "#2e2e2e", letterSpacing: "0.1em" }}>{total} PROMPTS · META + CLAUDE</div>
          </div>
        </div>
        <CopyBtn text={prompt.prompt} color={cat.color} />
      </div>

      <div className="desktop-layout" style={{ flex: 1, display: "flex", overflow: "hidden" }}>

        {/* DESKTOP SIDEBAR */}
        <div className="desktop-sidebar" style={{ display: "none" }}>
          <div style={{ padding: "16px 0 8px" }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "8px", color: "#222", letterSpacing: "0.18em", padding: "0 18px 10px" }}>CATEGORIAS</div>
            {categories.map((c) => (
              <button key={c.id} className="pill" onClick={() => changeCat(c.id)} style={{ display: "flex", alignItems: "center", gap: "9px", width: "100%", background: activeCat === c.id ? c.color + "12" : "none", borderLeft: activeCat === c.id ? `2px solid ${c.color}` : "2px solid transparent", color: activeCat === c.id ? "#e0e0e0" : "#444", padding: "10px 18px", textAlign: "left", fontSize: "13px", fontWeight: activeCat === c.id ? 500 : 400 }}>
                <span>{c.icon}</span>{c.label}
                <span style={{ marginLeft: "auto", fontFamily: "'DM Mono', monospace", fontSize: "9px", color: activeCat === c.id ? c.color : "#2a2a2a" }}>{c.prompts.length}</span>
              </button>
            ))}
          </div>
          <div style={{ height: "1px", background: "#141414", margin: "6px 0" }} />
          <div style={{ padding: "6px 0", flex: 1 }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "8px", color: "#222", letterSpacing: "0.18em", padding: "0 18px 8px" }}>PROMPTS</div>
            {cat.prompts.map((p, i) => (
              <button key={p.id} className="pitem" onClick={() => setActivePromptIdx(i)} style={{ display: "block", width: "100%", background: i === activePromptIdx ? "rgba(255,255,255,0.04)" : "none", borderLeft: i === activePromptIdx ? `2px solid ${cat.color}70` : "2px solid transparent", color: i === activePromptIdx ? "#ccc" : "#3a3a3a", padding: "9px 18px", textAlign: "left", fontSize: "12px", lineHeight: "1.4" }}>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px", color: i === activePromptIdx ? cat.color : "#222", marginRight: "6px" }}>{String(p.id).padStart(2, "0")}</span>{p.title}
              </button>
            ))}
          </div>
          <div style={{ padding: "16px 18px", borderTop: "1px solid #141414" }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "8px", color: "#1e1e1e", letterSpacing: "0.12em" }}>@OFELLIPESALES</div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* MOBILE PILLS */}
          <div className="mobile-pills hscroll" style={{ display: "flex", gap: "8px", padding: "10px 16px", borderBottom: "1px solid #141414", flexShrink: 0 }}>
            {categories.map((c) => (
              <button key={c.id} className="pill" onClick={() => changeCat(c.id)} style={{ background: activeCat === c.id ? c.color + "20" : "#111", border: `1px solid ${activeCat === c.id ? c.color + "55" : "#1c1c1c"}`, color: activeCat === c.id ? c.color : "#484848", padding: "7px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: 500, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "5px" }}>
                {c.icon} {c.label} <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px", opacity: 0.7 }}>{c.prompts.length}</span>
              </button>
            ))}
          </div>

          {/* PROMPT HEADER */}
          <div style={{ padding: "14px 16px 10px", borderBottom: "1px solid #141414", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "7px" }}>
              <span style={{ background: cat.color + "20", border: `1px solid ${cat.color}40`, color: cat.color, fontFamily: "'DM Mono', monospace", fontSize: "9px", letterSpacing: "0.1em", padding: "3px 8px", borderRadius: "4px" }}>{prompt.badge}</span>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px", color: "#252525" }}>#{String(prompt.id).padStart(2, "0")}</span>
            </div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "21px", letterSpacing: "0.03em", lineHeight: 1.1 }}>{prompt.title}</h2>
          </div>

          {/* MOBILE PROMPT LIST */}
          <div className="mobile-prompt-list hscroll" style={{ display: "flex", gap: "8px", padding: "9px 16px", borderBottom: "1px solid #141414", flexShrink: 0 }}>
            {cat.prompts.map((p, i) => (
              <button key={p.id} className="pitem" onClick={() => setActivePromptIdx(i)} style={{ background: i === activePromptIdx ? cat.color + "15" : "#111", border: `1px solid ${i === activePromptIdx ? cat.color + "50" : "#1c1c1c"}`, color: i === activePromptIdx ? "#ccc" : "#3e3e3e", padding: "6px 12px", borderRadius: "6px", fontSize: "11px", whiteSpace: "nowrap" }}>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px", color: i === activePromptIdx ? cat.color : "#252525", marginRight: "4px" }}>{String(p.id).padStart(2, "0")}</span>{p.title}
              </button>
            ))}
          </div>

          {/* PROMPT CONTENT */}
          <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
            <div style={{ background: "#0c0c0c", border: "1px solid #1a1a1a", borderLeft: `3px solid ${cat.color}`, borderRadius: "10px", padding: "18px 16px", marginBottom: "14px" }}>
              <pre style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", lineHeight: "1.85", color: "#999" }}>{prompt.prompt}</pre>
            </div>

            {/* NAV */}
            <div style={{ display: "flex", gap: "10px", paddingBottom: "28px" }}>
              <button className="navbtn" onClick={() => activePromptIdx > 0 && setActivePromptIdx(activePromptIdx - 1)} style={{ flex: 1, background: activePromptIdx > 0 ? "#111" : "#0a0a0a", border: `1px solid ${activePromptIdx > 0 ? "#1c1c1c" : "#0f0f0f"}`, color: activePromptIdx > 0 ? "#505050" : "#1e1e1e", padding: "13px", borderRadius: "8px", fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.07em" }}>← ANTERIOR</button>
              <div style={{ display: "flex", alignItems: "center", fontFamily: "'DM Mono', monospace", fontSize: "10px", color: "#252525", padding: "0 6px", whiteSpace: "nowrap" }}>{activePromptIdx + 1}/{cat.prompts.length}</div>
              <button className="navbtn" onClick={() => activePromptIdx < cat.prompts.length - 1 && setActivePromptIdx(activePromptIdx + 1)} style={{ flex: 1, background: activePromptIdx < cat.prompts.length - 1 ? "#111" : "#0a0a0a", border: `1px solid ${activePromptIdx < cat.prompts.length - 1 ? "#1c1c1c" : "#0f0f0f"}`, color: activePromptIdx < cat.prompts.length - 1 ? "#505050" : "#1e1e1e", padding: "13px", borderRadius: "8px", fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.07em" }}>PRÓXIMO →</button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {showMenu && (
        <>
          <div className="overlay" onClick={() => setShowMenu(false)} />
          <div className="drawer">
            <div style={{ padding: "18px 20px 14px", borderBottom: "1px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", letterSpacing: "0.04em" }}>ARSENAL</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "8px", color: "#2a2a2a", letterSpacing: "0.12em" }}>{total} PROMPTS</div>
              </div>
              <button onClick={() => setShowMenu(false)} style={{ background: "none", border: "1px solid #1e1e1e", color: "#444", width: "32px", height: "32px", borderRadius: "6px", cursor: "pointer", fontSize: "14px" }}>✕</button>
            </div>
            {categories.map((c) => (
              <div key={c.id}>
                <div style={{ padding: "12px 20px 5px", fontFamily: "'DM Mono', monospace", fontSize: "8px", color: "#242424", letterSpacing: "0.18em", display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ color: c.color }}>{c.icon}</span> {c.label.toUpperCase()}
                </div>
                {c.prompts.map((p, i) => (
                  <button key={p.id} className="pitem" onClick={() => { changeCat(c.id); setActivePromptIdx(i); }} style={{ display: "block", width: "100%", background: activeCat === c.id && activePromptIdx === i ? c.color + "10" : "none", borderLeft: activeCat === c.id && activePromptIdx === i ? `2px solid ${c.color}` : "2px solid transparent", color: activeCat === c.id && activePromptIdx === i ? "#ccc" : "#3e3e3e", padding: "9px 20px", textAlign: "left", fontSize: "12px", lineHeight: "1.4" }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "9px", color: activeCat === c.id && activePromptIdx === i ? c.color : "#222", marginRight: "6px" }}>{String(p.id).padStart(2, "0")}</span>{p.title}
                  </button>
                ))}
              </div>
            ))}
            <div style={{ padding: "18px 20px", borderTop: "1px solid #141414", marginTop: "8px" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "8px", color: "#1e1e1e", letterSpacing: "0.12em", textAlign: "center" }}>@OFELLIPESALES · META + CLAUDE</div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
