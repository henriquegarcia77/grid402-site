/* =========================================================
   EVENTOS DE ARRANCADA
   inicio / fim : "AAAA-MM-DD"
   insta        : link do Instagram do evento (deixe "" se não tiver)
   ingresso     : link para comprar ingresso (deixe "" se não tiver)
   site         : site oficial (opcional)
   Eventos com data que já passou somem sozinhos da lista "Próximos".
   Coloque data:"" em eventos sem data confirmada (aparecem em "Em breve").
   Fonte das datas: SPID CUP, FuelTech/imprensa, PascoalDragster, Sympla (conferido em 07/12/2026)
   ========================================================= */
const EVENTOS = [
  { nome:"Campeonato SMR de Arrancadas de Motos", prova:"Etapa do campeonato SMR de arrancada de motos, com pilotos de várias regiões em diferentes categorias.", metros:201, pista:'Autódromo Internacional de Santa Cruz do Sul.', tipo:"Campeonato", inicio:"2026-12-12", fim:"2026-12-12",
    local:"Autódromo Internacional de Santa Cruz do Sul", cidade:"Santa Cruz do Sul", uf:"RS",
    desc:"Arrancada de motos no autódromo de Santa Cruz do Sul. Ingresso a partir de R$ 20 na bilheteria.",
    insta:"", ingresso:"", site:"" },
  { nome:"1º Encontro de Carros Antigos da Casa Rural", prova:"Encontro de carros antigos com exposição de veículos, shows, DJ, premiação, sorteios e comidas da região, das 9h às 14h.", metros:0, pista:'Encontro (sem pista).', tipo:"Encontro", inicio:"2026-12-13", fim:"2026-12-13",
    local:"Casa Rural", cidade:"Barra do Ribeiro", uf:"RS",
    desc:"Encontro de carros antigos com entrada gratuita.",
    insta:"", ingresso:"", site:"" },
  { nome:"2º Festival Outlaws Race Valley", prova:"Festival Outlaws fechando o ano: categorias livres, carros muito rápidos e clima de festa com som, exposição e food trucks.", metros:201, pista:'Race Valley: pista de arrancada de 2 raias.', tipo:"Festival", inicio:"2026-12-12", fim:"2026-12-13",
    local:"Race Valley", cidade:"Tremembé", uf:"SP",
    desc:"Festival Outlaws fechando o ano em São Paulo.",
    insta:"https://www.instagram.com/racevalley/", ingresso:"https://www.sympla.com.br/evento/festival-outlaws-a-maior-corrida-fora-da-lei/3656460", site:"" },
  { nome:"Raiz — O Verdadeiro Pega de Rua", prova:"Dia de disputas marcadas entre carros de rua no Race Valley: quem é o mais rápido da sua categoria, com segurança de pista.", metros:201, pista:'Race Valley: pista de arrancada de 2 raias.', tipo:"Campeonato", inicio:"2026-12-19", fim:"2026-12-19",
    local:"Race Valley Motorsport Park", cidade:"Tremembé", uf:"SP",
    desc:"Pega de rua organizado no Race Valley, ingresso a partir de R$ 40.",
    insta:"https://www.instagram.com/racevalley/", ingresso:"https://www.sympla.com.br/evento/raiz-o-verdadeiro-pega-de-rua-race-valley/3653440", site:"" },
  { nome:"Racha Tarumã — Encontro de Opalas e Caravans", prova:"Noite de encontro de Opalas e Caravans no Autódromo de Tarumã, com exposição dos carros e confraternização entre opaleiros do Rio Grande do Sul.", metros:0, pista:'Autódromo Internacional de Tarumã.', tipo:"Encontro", inicio:"2026-12-11", fim:"2026-12-11",
    local:"Autódromo Internacional de Tarumã", cidade:"Viamão", uf:"RS",
    desc:"Encontro noturno de Opalas e Caravans em Tarumã.",
    insta:"", ingresso:"https://www.sympla.com.br/evento/racha-taruma-encontro-de-opalas-e-caravans/3539532", site:"" },
  { nome:"Lista Área 43 — Londrina", prova:"Festa da lista No Prep de Londrina e região: disputas entre o TOP 20 da Lista Área 43, desafios do Shark Tank e carros atração.", metros:201, pista:'Pista No Prep de 2 raias em Londrina.', tipo:"No Prep", inicio:"2026-12-12", fim:"2026-12-12",
    local:"Av. Henrique Mansano, 777 — Jardim dos Alpes I", cidade:"Londrina", uf:"PR",
    desc:"TOP 20 da Lista Área 43 e Shark Tank no mesmo dia.",
    insta:"", ingresso:"https://www.sympla.com.br/evento/lista-area-43-londrina-12-de-dezembro/3652394", site:"https://www.listaarea43.com" },

  /* ---- Próxima edição ainda sem data ---- */
  { nome:"Armageddon", prova:"O maior evento No Prep da América Latina reúne as principais listas do país em um fim de semana de duelos sem preparação de pista. Edição de 10 anos realizada em outubro de 2026.", metros:201, pista:'Velopark: reta de arrancada usada em modo No Prep, 2 raias.', tipo:"No Prep", inicio:"", fim:"",
    local:"Autódromo Velopark", cidade:"Nova Santa Rita", uf:"RS",
    desc:"O maior evento No Prep da América Latina. A 16ª edição foi em 30 e 31/10/2026; próxima data a confirmar.",
    insta:"https://www.instagram.com/listasbrasiloficial/", ingresso:"", site:"" },
  { nome:"Leva Tudo", prova:"Encontro dos carros No Prep mais rápidos, divididos por área (DDD), disputando os 201 metros no mano a mano.", metros:201, pista:'Pistas No Prep de 2 raias (Race Valley e outras).', tipo:"No Prep", inicio:"", fim:"",
    local:"Race Valley e outras pistas", cidade:"Tremembé", uf:"SP",
    desc:"Os carros No Prep mais rápidos se enfrentando nos 201 metros. A edição de São Paulo foi em 22/08/2026; próximas etapas a confirmar.",
    insta:"", ingresso:"", site:"" },
  { nome:"FT Show — aniversário do Autódromo FuelTech Velopark", prova:"Festa de um ano do Autódromo FuelTech Velopark, com exposição de cerca de mil veículos e apresentações de drift, conforme divulgado pela imprensa especializada. Programação completa e ingressos a confirmar pelo autódromo.", metros:0, pista:'Autódromo FuelTech Velopark.', tipo:"Festival", inicio:"2027-01-23", fim:"2027-01-23",
    local:"Autódromo FuelTech Velopark", cidade:"Nova Santa Rita", uf:"RS",
    desc:"Festa de aniversário do autódromo com exposição e drift. Confira a programação no site do autódromo.",
    insta:"", ingresso:"", site:"https://www.autodromofueltech.com.br" }
];
