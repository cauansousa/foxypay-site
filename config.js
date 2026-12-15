/*
 * FoxyPay · configuração do site. Único lugar com preço, tarifa, prazo e rota.
 * Simulador, tabela de tarifas e comparação com o banco leem tudo daqui; o HTML não tem valor de preço fixo.
 * Percentuais em fração (0.008 = 0,8%); valores fixos em dólar (fixed_usd) ou em reais (fee_brl).
 */
window.FOXYPAY = {
  // API pública: PTAX do dia e lista do beta. Sem resposta, o simulador usa o câmbio de mercado e, por último, ref_rate.
  api: ["https://api.foxypay.com.br/api/v1", "https://3-138-82-54.sslip.io/api/v1"],
  fx: "https://economia.awesomeapi.com.br/last/USD-BRL",
  ptaxPath: "/public/ptax", // PTAX de venda do dia, buscada no nosso servidor (cache de 15 min)

  pricing: {
    fee_table: 0.008,  // Taxa FoxyPay sobre o principal, já com conversão e rede do parceiro
    fee_beta: 0.004,   // beta
    beta_days: 90,
    ref_rate: 5.42     // câmbio de referência, só se PTAX e mercado não responderem
  },

  // Rotas de liquidação: tarifa = principal × pct + fixed_usd × câmbio. Carteira não tem tarifa.
  // provisional: true mostra "estimativa, sujeita a confirmação" ao lado da tarifa.
  routes: {
    wallet:  { name: "Carteira", kind: "Stablecoin na carteira do fornecedor", pct: 0,      fixed_usd: 0,    eta: "minutos" },
    ach:     { name: "ACH",      kind: "Conta em dólar",                       pct: 0.0015, fixed_usd: 0.75, eta: "1 a 2 dias úteis" },
    fedwire: { name: "Fedwire",  kind: "Conta em dólar",                       pct: 0.0015, fixed_usd: 17,   eta: "mesmo dia útil" },
    swift:   { name: "SWIFT",    kind: "Conta em dólar",                       pct: 0.0015, fixed_usd: 32,   eta: "1 a 3 dias úteis", provisional: true }
  },
  route_order: ["wallet", "ach", "fedwire", "swift"],

  // Rota indicada por destino. A primeira de `routes` é a padrão; `asset` é a stablecoin da rota carteira.
  destinations: {
    cn: { name: "China continental", routes: ["swift"] },
    hk: { name: "Hong Kong",         routes: ["wallet", "swift"],          asset: "USDT" },
    us: { name: "Estados Unidos",    routes: ["wallet", "ach", "fedwire"], asset: "USDC" }
  },
  destination_order: ["cn", "hk", "us"],

  // Banco = principal × (1 + spread) + tarifa. Sem IOF nos dois lados. A economia aparece como faixa (spread_min a spread_max).
  bank: { spread: 0.03, spread_min: 0.02, spread_max: 0.04, fee_brl: 200 },

  // Aviso de retenção para pagamentos grandes (Banco Central)
  hold: { above_usd: 10000, text: "A partir de 1º de janeiro de 2027, pagamentos acima de US$ 10 mil podem ter retenção de até 24 horas, por regra do Banco Central." },

  // Exemplo da comparação na seção de preço: principal em reais (rota carteira) e custo estimado de comprar
  // stablecoin por conta própria nesse valor (spread de exchange e saque), sem CNPJ nem comprovante
  example: { principal_brl: 100000, diy_cost_brl: 370 },

  // Conteúdo que depende de parecer: guiaContabilUrl quando o guia existir
  content: { guiaContabilUrl: null }
};
