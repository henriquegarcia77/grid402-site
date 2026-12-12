/* Grid 402 — "Meu carro": os carros/motores mais preparados no Brasil e a regra que liga cada peça ao carro
   pelo título do anúncio. Peça sem carro no título = "universal" (serve em qualquer projeto: FuelTech, bicos, wideband...).
   Usado na loja (filtro), nas páginas de produto ("Serve em") e na home (atalhos). */
window.CARROS=[
 {id:'ap',nome:'VW motor AP',sub:'Gol, Voyage, Saveiro, Parati, Santana',re:/\bap\b|gol\b|voyage|saveiro|parati|santana|quantum|logus|pointer/i},
 {id:'opala',nome:'Opala / Caravan',sub:'4cc e 6cc',re:/opala|caravan|diplomata|comodoro/i},
 {id:'chevette',nome:'Chevette / Marajó',sub:'e Chevy 500',re:/chevette|maraj[oó]|chevy/i},
 {id:'fusca',nome:'Fusca / Kombi',sub:'Brasília, Variant, motor a ar',re:/fusca|kombi|bras[ií]lia|variant|\bsp2\b|\btl\b|motor a ar/i},
 {id:'v8',nome:'Ford V8',sub:'Maverick, Galaxie, Landau',re:/maverick|galaxie|landau|v8 302|\b302\b/i},
 {id:'gm',nome:'GM família II',sub:'Kadett, Monza, Omega 2.0, Vectra',re:/kadett|monza|vectra|omega|calibra/i},
 {id:'fiat',nome:'Fiat',sub:'Uno, Palio, Tempra, Marea',re:/\buno\b|palio|tempra|marea|elba|premio/i},
 {id:'tsi',nome:'VW TSI / Audi',sub:'Golf, Jetta, Polo, A3',re:/\btsi\b|tfsi|jetta|golf|\ba3\b/i},
 {id:'c10',nome:'C10 / Veraneio / Jeep',sub:'motor 261, Rural, F-75',re:/c10|c14|c60|veraneio|\b261\b|rural|willys|jeep|f-?75/i}
];
window.carrosDe=function(p){var t=(p.nome||'')+' '+(p.modelo||'');var r=CARROS.filter(function(c){return c.re.test(t)}).map(function(c){return c.id});
 /* rodas pela furação */
 if(/4x100/i.test(t))['ap','chevette','gm'].forEach(function(x){if(r.indexOf(x)<0)r.push(x)});
 if(/5x114/i.test(t))['opala','v8'].forEach(function(x){if(r.indexOf(x)<0)r.push(x)});
 return r};
window.carroNome=function(id){var c=CARROS.find(function(c){return c.id===id});return c?c.nome:''};
