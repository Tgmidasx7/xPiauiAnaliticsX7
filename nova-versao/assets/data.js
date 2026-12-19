/* Piauí Analytics X7 — base local com fonte, período e status por indicador.
   Valores herdados da ontologia do painel canônico (APP-PIAUI-THE) e da
   regionalização do x2PiauiAnalitcsX7. Status "a verificar" = citado no
   painel, conferir na fonte primária antes de publicar. */
window.X7_DATA = {
  build: 'nova-versao · 19/12/2026',
  indicators: [
    {id:'area',domain:'Geográfica',label:'Área territorial do Piauí',value:'251.755 km²',period:'2022',status:'official',source:'IBGE Cidades',url:'https://www.ibge.gov.br/cidades-e-estados/pi.html',note:'11º maior estado do Brasil; 224 municípios e 66 km de litoral.'},
    {id:'pop-pi',domain:'Demográfica',label:'População do Piauí (Censo)',value:'3.271.199 hab.',period:'2022',status:'official',source:'IBGE Censo 2022',url:'https://censo2022.ibge.gov.br/',note:'Taxa intercensitária 2010–2022 de +0,26% ao ano.'},
    {id:'pop-pi-est',domain:'Demográfica',label:'População estimada do Piauí',value:'3.384.547 hab.',period:'2025',status:'estimate',source:'IBGE Estimativas',url:'https://www.ibge.gov.br/cidades-e-estados/pi.html',note:'Estimativa não é censo: variação implícita de +3,47% desde 2022.'},
    {id:'pop-ter',domain:'Demográfica',label:'População de Teresina (estimativa)',value:'905.692 hab.',period:'2025',status:'estimate',source:'IBGE Cidades — Teresina',url:'https://www.ibge.gov.br/cidades-e-estados/pi/teresina.html',note:'Censo 2022: 866.300 hab., 26,48% do estado.'},
    {id:'pib',domain:'Econômica',label:'PIB estadual',value:'R$ 80,9 bi',period:'2023',status:'verify',source:'IBGE Contas Regionais',url:'https://www.ibge.gov.br/explica/pib.php',note:'Crescimento real citado de +4,2%; conferir a série vigente.'},
    {id:'pib-pc',domain:'Econômica',label:'PIB per capita do Piauí',value:'R$ 24.736',period:'2023',status:'verify',source:'IBGE Contas Regionais',url:'https://www.ibge.gov.br/explica/pib.php',note:'Teresina: R$ 33.994, cerca de 37% acima da média estadual.'},
    {id:'dcl',domain:'Fiscal',label:'Dívida consolidada líquida / RCL',value:'56,1%',period:'2025',status:'verify',source:'SEFAZ-PI / SICONFI',url:'https://www.gov.br/tesouronacional/pt-br',note:'DCL de R$ 10,93 bi sobre RCL de R$ 19,5 bi; teto da LRF é 200%. O 61% citado antes usava a RCL anterior.'},
    {id:'pessoal',domain:'Fiscal',label:'Despesa com pessoal / RCL',value:'38,77%',period:'2025',status:'verify',source:'SEFAZ-PI / RGF',url:'https://www.sefaz.pi.gov.br/',note:'Limite do Executivo na LRF: 49% (alerta em 44,10%).'},
    {id:'ideb',domain:'Educacional',label:'IDEB Ensino Médio',value:'4,5',period:'2023',status:'official',source:'INEP / MEC',url:'https://www.gov.br/inep/pt-br/areas-de-atuacao/pesquisas-estatisticas-e-indicadores/ideb',note:'4º lugar nacional e 1º do Nordeste no ciclo divulgado.'},
    {id:'matriculas',domain:'Educacional',label:'Matrículas na educação básica',value:'829.549',period:'2024',status:'verify',source:'INEP Censo Escolar',url:'https://www.gov.br/inep/pt-br',note:'698.725 na rede pública estadual/municipal segundo o painel.'},
    {id:'idh',domain:'Desenvolvimento humano',label:'IDH estadual',value:'0,690',period:'2021',status:'verify',source:'PNUD / AtlasDH',url:'https://www.undp.org/pt/brazil',note:'Não comparar direto com o IDHM de Teresina (0,751 em 2010) sem ajuste de série.'},
    {id:'gini',domain:'Desenvolvimento humano',label:'Índice de Gini da renda',value:'0,552',period:'2023',status:'verify',source:'IBGE PNAD Contínua',url:'https://www.ibge.gov.br/',note:'Desigualdade elevada; acompanhar a série anual.'},
    {id:'energia',domain:'Energia',label:'Capacidade renovável em operação',value:'4,96 GW',period:'2025',status:'verify',source:'ANEEL',url:'https://www.gov.br/aneel/pt-br',note:'3,5 GW eólicos + 1,46 GW solares citados no painel; 3º lugar nacional.'},
    {id:'emprego',domain:'Trabalho',label:'Saldo de emprego formal',value:'+21.022 vagas',period:'2025',status:'verify',source:'Novo Caged / MTE',url:'https://www.gov.br/trabalho-e-emprego/pt-br',note:'+5,81% no estoque; Teresina com +9.646 postos.'},
    {id:'seguranca',domain:'Segurança pública',label:'Variação de CVLI em Teresina',value:'−52,17%',period:'2022–2026',status:'verify',source:'SSP-PI / DataSSP',url:'https://www.ssp.pi.gov.br/',note:'Série citada no painel canônico; conferir recorte e período exatos na fonte.'},
    {id:'urbanizacao',domain:'Demográfica',label:'Urbanização estadual',value:'69,44%',period:'2022',status:'official',source:'IBGE Censo 2022',url:'https://censo2022.ibge.gov.br/',note:'2,27 milhões em área urbana; concentração em poucos polos.'}
  ],
  poles: [
    {ibge:'2211001',name:'Teresina',lat:-5.0892,lon:-42.8016,pop2022:866300,territory:'Entre Rios',role:'Capital · serviços, saúde e educação'},
    {ibge:'2207702',name:'Parnaíba',lat:-2.9055,lon:-41.7754,pop2022:162159,territory:'Planície Litorânea',role:'Litoral · ZPE, Delta e comércio'},
    {ibge:'2208007',name:'Picos',lat:-7.0769,lon:-41.4669,pop2022:83090,territory:'Vale do Rio Guaribas',role:'Entroncamento centro-sul · comércio e apicultura'},
    {ibge:'2208403',name:'Piripiri',lat:-4.2733,lon:-41.7769,pop2022:65538,territory:'Cocais',role:'Norte · Sete Cidades e serviços'},
    {ibge:'2203909',name:'Floriano',lat:-6.7669,lon:-43.0225,pop2022:62036,territory:'Rios Piauí e Itaueiras',role:'Centro-sul · comércio, saúde e divisa com o MA'},
    {ibge:'2201507',name:'Barras',lat:-4.2444,lon:-42.2944,pop2022:47938,territory:'Cocais',role:'Norte · bacia do Longá e agropecuária'},
    {ibge:'2200400',name:'Altos',lat:-5.0397,lon:-42.4606,pop2022:47453,territory:'Entre Rios',role:'Eixo BR-343 · integração metropolitana'},
    {ibge:'2211100',name:'União',lat:-4.5858,lon:-42.8642,pop2022:46119,territory:'Entre Rios',role:'Grande Teresina · agroindústria'},
    {ibge:'2202208',name:'Campo Maior',lat:-4.8278,lon:-42.1686,pop2022:45793,territory:'Carnaubais',role:'Carnaubais · pecuária e extrativismo'},
    {ibge:'2210607',name:'São Raimundo Nonato',lat:-9.0153,lon:-42.6994,pop2022:38934,territory:'Serra da Capivara',role:'Turismo científico · Parque Nacional Serra da Capivara'},
    {ibge:'2207009',name:'Oeiras',lat:-7.0253,lon:-42.1311,pop2022:38161,territory:'Vale do Canindé',role:'Primeira capital · patrimônio histórico'},
    {ibge:'2207900',name:'Pedro II',lat:-4.4247,lon:-41.4586,pop2022:37894,territory:'Cocais',role:'Serra · opala e ecoturismo'},
    {ibge:'2205706',name:'Luís Correia',lat:-2.8789,lon:-41.6669,pop2022:30641,territory:'Planície Litorânea',role:'Litoral · porto e ZPE'},
    {ibge:'2201903',name:'Bom Jesus',lat:-9.0744,lon:-44.3586,pop2022:28796,territory:'Chapada das Mangabeiras',role:'MATOPIBA · grãos e soja'},
    {ibge:'2211209',name:'Uruçuí',lat:-7.2294,lon:-44.5561,pop2022:25203,territory:'Tabuleiros do Alto Parnaíba',role:'MATOPIBA · fronteira agrícola e logística'}
  ],
  /* Malha de ligações entre polos para o Dijkstra (estimativa rodoviária). */
  edges: [
    ['Teresina','Altos'],['Teresina','União'],['Teresina','Campo Maior'],['Teresina','Floriano'],
    ['Altos','Campo Maior'],['União','Barras'],['Campo Maior','Barras'],['Campo Maior','Piripiri'],
    ['Barras','Piripiri'],['Piripiri','Parnaíba'],['Piripiri','Pedro II'],['Parnaíba','Luís Correia'],
    ['Floriano','Oeiras'],['Floriano','Uruçuí'],['Oeiras','Picos'],['Oeiras','São Raimundo Nonato'],
    ['Picos','São Raimundo Nonato'],['Uruçuí','Bom Jesus'],['Bom Jesus','São Raimundo Nonato'],
    ['Teresina','Picos'],['Campo Maior','Pedro II']
  ],
  territories: [
    {code:'TD 01',name:'Planície Litorânea',polo:'Parnaíba',count:11,vocation:'Delta do Parnaíba, ZPE, Porto Piauí, carcinicultura e eólica costeira.',logistics:'BR-343, BR-402 e aeroporto de Parnaíba.',challenge:'Saneamento costeiro e preservação do Delta.'},
    {code:'TD 02',name:'Cocais',polo:'Piripiri',count:22,vocation:'Carnaúba e babaçu, opala de Pedro II, confecções e ecoturismo.',logistics:'BR-343, BR-222 e PI-110.',challenge:'Agregar valor ao extrativismo.'},
    {code:'TD 03',name:'Carnaubais',polo:'Campo Maior',count:16,vocation:'Cera de carnaúba, caprinovinocultura, cerâmica e turismo histórico.',logistics:'BR-343 e PI-115.',challenge:'Sazonalidade hídrica e modernização rural.'},
    {code:'TD 04',name:'Entre Rios',polo:'Teresina',count:30,vocation:'Serviços avançados, polo médico, ensino superior e tecnologia.',logistics:'BR-343/BR-316/BR-226, ferrovia e aeroporto da capital.',challenge:'Mobilidade metropolitana e desconcentração.'},
    {code:'TD 05',name:'Vale do Sambito',polo:'Valença do Piauí',count:15,vocation:'Caju, manga, pecuária e comércio da BR-316.',logistics:'Eixo federal BR-316.',challenge:'Emprego formal e retenção de jovens.'},
    {code:'TD 06',name:'Vale do Rio Guaribas',polo:'Picos',count:23,vocation:'Comércio atacadista, mel de exportação, caju e confecções.',logistics:'Entroncamento BR-316/BR-230/BR-407.',challenge:'Diversificação industrial e água.'},
    {code:'TD 07',name:'Vale do Canindé',polo:'Oeiras',count:17,vocation:'Patrimônio histórico, caprinovinocultura e apicultura.',logistics:'BR-230 e PI-143.',challenge:'Segurança hídrica no semiárido.'},
    {code:'TD 08',name:'Serra da Capivara',polo:'São Raimundo Nonato',count:18,vocation:'Arqueologia UNESCO, ecoturismo, pesquisa e energia solar/eólica.',logistics:'BR-020, BR-324 e aeroporto regional.',challenge:'Converter turismo científico em renda local.'},
    {code:'TD 09',name:'Rios Piauí e Itaueiras',polo:'Floriano',count:28,vocation:'Comércio e saúde do Médio Parnaíba, ensino e pecuária.',logistics:'BR-230, BR-343 e ponte com o Maranhão.',challenge:'Integração vales × chapadões produtivos.'},
    {code:'TD 10',name:'Tabuleiros do Alto Parnaíba',polo:'Uruçuí',count:8,vocation:'Soja, milho e algodão do MATOPIBA, esmagamento e biodiesel.',logistics:'Transcerrados e BR-135.',challenge:'Vicinais, Cerrado e capacitação local.'},
    {code:'TD 11',name:'Chapada das Mangabeiras',polo:'Bom Jesus',count:20,vocation:'Grãos em larga escala, pecuária e serviços do extremo sul.',logistics:'BR-135 e corredores do MATOPIBA.',challenge:'Infraestrutura e agregação de valor local.'},
    {code:'TD 12',name:'Chapada Vale do Itaim',polo:'Paulistana',count:16,vocation:'Megacomplexos eólicos, mineração e corredor ferroviário.',logistics:'BR-407 e Transnordestina em implantação.',challenge:'Royalties virando desenvolvimento permanente.'}
  ],
  scenarios: [
    {name:'H₂ verde + ZPE Parnaíba',scores:{impacto:9,emprego:7,energia:10,interior:6,viabilidade:5},cost:9},
    {name:'Transcerrados + logística MATOPIBA',scores:{impacto:8,emprego:7,energia:4,interior:9,viabilidade:7},cost:8},
    {name:'Tempo integral + IA nas escolas',scores:{impacto:9,emprego:6,energia:3,interior:8,viabilidade:8},cost:6},
    {name:'Saneamento metropolitano',scores:{impacto:8,emprego:6,energia:3,interior:4,viabilidade:7},cost:7},
    {name:'Irrigação e fruticultura',scores:{impacto:7,emprego:9,energia:4,interior:9,viabilidade:6},cost:6},
    {name:'Turismo Delta + Capivara',scores:{impacto:6,emprego:7,energia:5,interior:8,viabilidade:8},cost:4},
    {name:'Data centers com energia limpa',scores:{impacto:8,emprego:5,energia:9,interior:5,viabilidade:6},cost:8},
    {name:'Saúde regionalizada no interior',scores:{impacto:9,emprego:7,energia:2,interior:10,viabilidade:6},cost:7}
  ],
  social: [
    {title:'Educação que puxa o estado',value:'IDEB 4,5',text:'Ensino médio com o melhor resultado do Nordeste no ciclo 2023 e agenda de tempo integral e IA escolar citada no painel.',source:'INEP / SEDUC-PI'},
    {title:'Segurança em série histórica',value:'−52,17% CVLI',text:'Queda citada para Teresina na série DataSSP 2022–2026, com CellGuard e Pacto pela Ordem no radar. Recorte exato na fonte.',source:'SSP-PI / DataSSP'},
    {title:'Desenvolvimento humano',value:'IDH 0,690',text:'Avanço desde 0,480 em 2000, mas Gini de 0,552 lembra que crescimento sem distribuição não fecha a conta.',source:'PNUD / IBGE'}
  ],
  ecosystem: [
    {label:'APP Piauí THE — versão original',url:'https://tgmidasx7.github.io/APP-PIAUI-THE/'},
    {label:'APP Piauí THE — nova versão (este sublink)',url:'https://tgmidasx7.github.io/APP-PIAUI-THE/nova-versao/'},
    {label:'x Piauí Analitics X7 — página original',url:'https://tgmidasx7.github.io/xPiauiAnaliticsX7/'},
    {label:'x Piauí Analitics X7 — nova versão',url:'https://tgmidasx7.github.io/xPiauiAnaliticsX7/nova-versao/'},
    {label:'Repositório APP-PIAUI-THE',url:'https://github.com/Tgmidasx7/APP-PIAUI-THE'},
    {label:'Repositório x2PiauiAnalitcsX7 (geração Ultron)',url:'https://github.com/Tgmidasx7/x2PiauiAnalitcsX7'}
  ]
};
