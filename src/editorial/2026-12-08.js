const checkedAt = '2026-12-08T07:00:00-03:00';
const tag = 'bitsplease-20';
const root = '/images/editorial/2026-12-08/';
const aiTerms = 'https://openai.com/policies/terms-of-use/';
const credit = 'Bits, Please — ilustração conceitual gerada por IA com OpenAI ImageGen em 8/12/2026; não é captura, fotografia nem arte oficial.';
const affiliate = (query) => `https://www.amazon.com.br/s?k=${encodeURIComponent(query)}&tag=${tag}`;
const commission = 'Como participante do Programa de Associados da Amazon, sou remunerado pelas compras qualificadas efetuadas.';

const drafts = [
  {
    id: 'review-dawn-of-war-iv-pesquisa-20261208', section: 'REVIEWS', category: 'GAMES', tag: 'Warhammer 40,000 · RTS · análise baseada em pesquisa',
    title: 'Review: Dawn of War IV recupera a escala da guerra em tempo real',
    excerpt: 'A campanha dividida entre facções e as batalhas grandes agradam à crítica, mas a interface e a densidade dos confrontos pedem adaptação. Análise baseada em reviews, sem teste próprio.',
    body: `Esta análise é baseada em reviews de veículos que jogaram a versão de PC após o lançamento de 3 de dezembro de 2026. O Bits, Please não testou Dawn of War IV, então não atribui nota própria nem descreve experiência em primeira pessoa. A síntese considera a versão de lançamento para Windows, sem tratar os resultados como uma medição de desempenho em qualquer configuração.

O retorno a Kronus aproxima a sequência de Dawn of War: Dark Crusade. KING Art Games reúne quatro campanhas conectadas, mais de 70 missões e quatro facções jogáveis: Space Marines, Orks, Necrons e Adeptus Mechanicus. A proposta recupera a combinação de construção de base, coleta de recursos e controle de esquadrões que definiu a série, com caminhos próprios para cada facção.

PC Gamer elogia a variedade de modos e a liberdade de personalizar partidas, enquanto Game Informer considera que o jogo preserva o apelo do original e dá contexto suficiente para quem chega sem conhecer os capítulos anteriores. A crítica ao combate é mais prática: em confrontos grandes, ler ícones e separar unidades no meio da ação exige atenção. Essa curva pode ser agradável para veteranos de RTS, mas aumenta o esforço inicial para quem espera apenas apontar tropas e assistir à batalha.

Os pontos fortes e as ressalvas coexistem. Quatro campanhas ajudam a manter o ritmo e dão motivos diferentes para voltar ao mapa; skirmish e multiplayer ampliam as opções depois da história. Já quem joga no PC precisa comparar os requisitos com o próprio hardware e verificar como as atualizações alteraram o jogo após as análises iniciais. Não há versão de console anunciada para esse lançamento.

O veredito editorial é positivo para quem sente falta de um RTS de escala ampla e quer acompanhar mais de uma facção. A recomendação é mais cautelosa para iniciantes que preferem uma interface imediatamente clara ou para quem busca uma campanha curta e linear. Consulte a oferta da edição de PC na Amazon Brasil e confira idioma, ativação regional e vendedor antes da compra. ${commission}`,
    images: ['dow4-cover.png','dow4-body.png'], alts: ['Ilustração conceitual de IA de quatro forças de ficção científica avançando em um campo de batalha, feita para contextualizar as facções de Dawn of War IV.','Ilustração conceitual de IA de um mapa tático com territórios, bases e esquadrões, representando a estratégia em tempo real de Dawn of War IV.'],
    prompts: ['Ilustração editorial conceitual original, horizontal 16:9, formação de quatro grupos de soldados futuristas genéricos em campo de batalha RTS; silhuetas e paletas distintas; arte adulta simples, sem copiar designs, logos ou texto, não é captura.','Ilustração conceitual vertical de mapa tático de ficção científica com quatro territórios, pequenas bases e esquadrões em formação, sugerindo estratégia RTS; sem interface copiada, logo ou texto, não é captura.'],
    product: 'Warhammer 40,000: Dawn of War IV para PC — busca Amazon Brasil', query: 'Warhammer 40000 Dawn of War IV PC',
    score: 82, reason: 'Review de um lançamento recente de franquia conhecida; duas análises independentes sustentam o contexto editorial e as ressalvas.', breakdown: { timeliness: 24, publicInterest: 17, franchiseReach: 18, sourceReliability: 15, brazilUtility: 8 },
    sources: [['KING Art Games — visão geral, facções e campanhas','https://www.youtube.com/watch?v=YVmXDMM48zg'],['PLAION — data oficial de lançamento','https://presse.plaion.com/en-US/DAWN-OF-WAR-IV-NOW-LAUNCHES-ON-DECEMBER-3'],['PC Gamer — review da versão PC','https://www.pcgamer.com/games/rts/warhammer-40-000-dawn-of-war-4-review/'],['Game Informer — review e contexto de Kronus','https://gameinformer.com/review/warhammer-40000-dawn-of-war-iv/strategically-sound'],['Steam — edição para PC','https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/']],
    signals: [['PLAION — lançamento em 3/12 e edições','https://presse.plaion.com/en-US/DAWN-OF-WAR-IV-NOW-LAUNCHES-ON-DECEMBER-3'],['PC Gamer — avaliação após o lançamento','https://www.pcgamer.com/games/rts/warhammer-40-000-dawn-of-war-4-review/']],
  },
  {
    id: 'review-monster-hunter-wilds-switch-2-pesquisa-20261208', section: 'REVIEWS', category: 'GAMES', tag: 'Monster Hunter Wilds · Switch 2 · análise baseada em pesquisa',
    title: 'Review: Monster Hunter Wilds no Switch 2 troca definição por portabilidade',
    excerpt: 'A conversão entrega uma forma portátil de caçar em Wilds, mas reduz detalhes visuais. Esta análise compara avaliações da edição Switch 2, sem teste próprio.',
    body: `Esta análise editorial reúne reviews da versão para Nintendo Switch 2, lançada em 4 de dezembro de 2026. Não fizemos teste próprio nem medimos quadros por segundo; quando falamos de imagem e desempenho, resumimos observações publicadas por veículos que analisaram a conversão.

Monster Hunter Wilds mantém no Switch 2 o ciclo central da série: preparar equipamento, rastrear uma criatura e aprender seus padrões durante a caçada. A edição portátil também conserva o mundo conectado e as regiões que mudam com as condições ambientais. Para jogadores que querem levar a campanha para fora da TV, a portabilidade é o principal diferencial desta versão.

As avaliações consultadas concordam que a Capcom priorizou tornar a experiência jogável no hardware portátil, mas apontam concessões visuais visíveis em comparação com consoles mais potentes. Nintendo Life elogia a fluidez geral em modo conectado à TV e ressalta a perda de definição e de alguns efeitos. GameWatcher também destaca que a conversão exige compromissos para manter a ação utilizável no Switch 2. Essas impressões pertencem aos testes dos veículos; não devem ser lidas como garantia para todo modo, atualização ou cenário.

O que pesa na decisão é a prioridade de cada pessoa. Quem valoriza jogar em sessões curtas e levar a caçada consigo pode aceitar a imagem mais suave. Quem já tem a edição de PC, PlayStation 5 ou Xbox Series e prioriza fidelidade visual deve comparar as versões antes de comprar novamente. A expansão Ascension é anunciada para 2027, mas não faz parte do conteúdo da edição avaliada aqui.

O veredito editorial é que a edição Switch 2 parece uma alternativa funcional para quem privilegia portabilidade e aceita o custo visual. A indicação fica menos atraente para quem quer a melhor apresentação possível ou já possui outra versão. Antes de comprar, verifique se a oferta é a edição Switch 2 e confira preço regional e conteúdo incluído. ${commission}`,
    images: ['mhwilds-cover.png','mhwilds-body.png'], alts: ['Ilustração conceitual de IA de uma caçadora original atravessando uma planície árida diante de uma criatura distante, evocando o ecossistema de Monster Hunter Wilds.','Ilustração conceitual de IA de uma caçadora rastreando pegadas junto a um poço no deserto, representando exploração e rastreamento em Monster Hunter Wilds.'],
    prompts: ['Paisagem horizontal com caçadora e montaria originais numa planície árida sob tempestade de areia; criatura distante como silhueta, vegetação escassa; sem copiar monstros, armaduras ou personagens oficiais, logo ou texto, não é captura.','Cena vertical de uma caçadora original seguindo pegadas e marcas de garras perto de um poço em fronteira árida; montaria aguarda; sem copiar personagens/monstros da franquia, logo ou interface.'],
    product: 'Monster Hunter Wilds para Nintendo Switch 2 — busca Amazon Brasil', query: 'Monster Hunter Wilds Nintendo Switch 2',
    score: 79, reason: 'Port de um lançamento recente para uma plataforma atual no Brasil; veículos independentes testaram a conversão e registraram as concessões visuais.', breakdown: { timeliness: 23, publicInterest: 16, franchiseReach: 19, sourceReliability: 14, brazilUtility: 7 },
    sources: [['Capcom — comunicado sobre a versão Switch 2','https://tdnet-pdf.kabutan.jp/20260910/140120260910533987.pdf'],['Nintendo Life — review da versão Switch 2','https://www.nintendolife.com/reviews/nintendo-switch-2/monster-hunter-wilds'],['GameWatcher — análise técnica da conversão','https://www.gamewatcher.com/monster-hunter-wilds-switch-2-performance-graphics-and-features-analysis'],['Capcom — página de Monster Hunter Wilds','https://www.monsterhunter.com/wilds/']],
    signals: [['Capcom — lançamento Switch 2 em 4/12','https://tdnet-pdf.kabutan.jp/20260910/140120260910533987.pdf'],['Nintendo Life — review do port','https://www.nintendolife.com/reviews/nintendo-switch-2/monster-hunter-wilds']],
  },
  {
    id: 'marathon-symbiosis-guia-atualizacao-20261208', section: 'NOTÍCIAS', category: 'GAMES', tag: 'Marathon · Symbiosis · PvE',
    title: 'Marathon recebe hoje a atualização Symbiosis com seu primeiro PvE permanente',
    excerpt: 'Bungie abre uma experiência cooperativa permanente, expande o mapa Perimeter e reformula a integração de novos jogadores. Veja o que muda em 8 de dezembro.',
    body: `A atualização Symbiosis de Marathon chega em 8 de dezembro de 2026 e introduz a primeira experiência PvE permanente do jogo. A Bungie também prepara uma área Perimeter ampliada, uma nova carcaça de Runner, melhorias de onboarding e um espaço social. Os recursos fazem parte de uma reorganização que reduz a dependência do calendário de temporadas.

O modo Expedition coloca equipes contra ameaças controladas pelo jogo e oferece uma rota para jogadores que preferem cooperação a partidas de extração contra outros esquadrões. Isso não elimina o PvP: a extração continua sendo uma parte central do design, e a Bungie descreveu ajustes para que a cadência de resets da atividade seja independente do calendário de atualizações.

O valor do patch depende de como a equipe equilibra os dois estilos. Um modo PvE permanente pode ajudar a aprender mapas e equipamentos com menos pressão de confrontos imprevisíveis, mas não substitui o risco de perder recursos em partidas de extração. A Bungie diz que o objetivo é ampliar formas de jogar; detalhes de progressão e recompensas podem mudar conforme as notas de lançamento.

Para quem já joga, o passo prático é atualizar o cliente e ler as notas completas antes de planejar uma sessão. Para quem ainda está decidindo, o conteúdo de hoje é um bom momento para avaliar se o jogo oferece a quantidade de cooperação desejada. Não tratamos os recursos anunciados como teste independente de estabilidade ou balanceamento após o lançamento.

Marathon está disponível para PC, PlayStation 5 e Xbox Series X|S. Confira a edição e a plataforma na página de compra antes de concluir o pedido. ${commission}`,
    images: ['marathon-cover.png','marathon-body.png'], alts: ['Ilustração conceitual de IA de um explorador original cruzando uma região alienígena de fungos rumo a um ponto de extração, referência à atualização Symbiosis de Marathon.','Ilustração conceitual de IA de uma equipe original coordenando a extração em uma zona de fungos alienígena, contexto visual para o PvE de Marathon.'],
    prompts: ['Explorador solitário com traje selado genérico cruza paisagem alienígena de grandes fungos luminosos rumo a um sinal de extração distante; arte horizontal contida, sem logotipo, texto ou captura.','Pequena equipe de exploradores originais coordena extração em zona fúngica perigosa enquanto uma silhueta alienígena observa; retrato vertical, formas claras, sem designs de marca.'],
    product: 'Marathon — busca Amazon Brasil', query: 'Marathon jogo PS5 Xbox PC',
    score: 92, reason: 'A atualização principal entra no ar hoje e leva um modo PvE permanente a um jogo de grande alcance; os detalhes vêm da Bungie e de cobertura independente.', breakdown: { timeliness: 30, publicInterest: 23, franchiseReach: 19, sourceReliability: 14, brazilUtility: 6 },
    sources: [['Bungie — cronograma do update Symbiosis','https://www.bungie.net/7/en-us/News/Article/nightfallrefreshandsymbiosis'],['Bungie — prévia de Symbiosis e conteúdo previsto','https://www.bungie.net/7/en/News/Article/marathon_symbiosys_update_preview'],['Bungie — mudanças à extração e resets','https://www.bungie.net/7/en/news/article/future_of_extraction_mode'],['Bungie Press Room — conteúdo do update','https://press.bungie.com/en-AU/Future-of-Marathon-Part-2-takes-players-deeper-into-Tau-Ceti-and-shows'],['GamesRadar — cobertura independente dos modos da atualização','https://www.gamesradar.com/games/fps/bungie-reveals-the-future-of-marathon-and-it-sure-looks-like-destiny-2-that-might-be-a-little-familiar-and-thats-on-purpose/']],
    signals: [['Bungie — atualização marcada para 8/12','https://www.bungie.net/7/en-us/News/Article/nightfallrefreshandsymbiosis'],['Bungie — anúncio do modo PvE permanente','https://www.bungie.net/7/en-us/News/Article/futureofmarathon']],
  },
  {
    id: 'helldivers-2-warbond-helldrivers-20261208', section: 'NOTÍCIAS', category: 'GAMES', tag: 'Helldivers 2 · Helldrivers · Warbond',
    title: 'Helldivers 2 lança o Warbond Helldrivers por 700 Super Credits',
    excerpt: 'O novo passe é menor e mais barato que os Warbonds Premium tradicionais. A Arrowhead o descreve como um teste pontual, sem prometer que o formato continuará.',
    body: `O Warbond Helldrivers chega a Helldivers 2 em 8 de dezembro de 2026 por 700 Super Credits. A Arrowhead apresenta o pacote como uma oferta Essential: duas páginas de itens em vez das três páginas do Warbond Premium de 1.000 créditos. A produtora diz que, por enquanto, é uma experiência única e que quer ouvir a reação da comunidade antes de decidir se haverá outros pacotes desse tipo.

A mudança importa porque altera a quantidade de itens e o custo ao mesmo tempo. Não é correto comparar apenas o preço: o pacote tem menos páginas e a empresa não afirma que todos os itens futuros seguirão o mesmo modelo. A postagem da PlayStation também lembra que o Warbond requer o jogo-base, créditos e progressão; em consoles, jogar online exige a assinatura correspondente.

Para decidir se vale gastar a moeda, confira a lista completa de itens no jogo e compare o que realmente pretende usar. O lançamento por 700 créditos não representa desconto no jogo-base nem uma oferta da loja para o Brasil. A disponibilidade de Super Credits e o preço em dinheiro dependem da loja e da plataforma.

O passe é especialmente relevante para jogadores que preferem desbloquear só uma seleção curta de equipamentos. Para quem busca variedade de cosméticos ou quer acumular itens, a redução para duas páginas pode pesar mais do que o custo menor. A resposta da comunidade também será parte do teste que a Arrowhead mencionou.

Helldivers 2 está disponível em PC e consoles PlayStation 5 e Xbox Series X|S. Confirme a plataforma e a edição do jogo antes de comprar; o CTA abaixo procura o jogo-base, não o Warbond nem créditos virtuais. ${commission}`,
    images: ['helldivers-cover.png','helldivers-body.png'], alts: ['Ilustração conceitual de IA de combatentes futuristas originais e um veículo compacto em um planeta rochoso, representando equipamento de Helldivers 2.','Ilustração conceitual de IA de um veículo de combate fictício e equipamento de campo alinhado para uma missão, sem representar produtos reais ou a arte oficial de Helldivers 2.'],
    prompts: ['Combatentes futuristas originais avançam ao lado de veículo utilitário compacto num planeta rochoso, foco em mobilidade e equipamento, sem armadura copiada, violência explícita, logos ou texto.','Composição vertical em close de veículo compacto fictício, suportes e equipamentos de campo com silhueta de soldado ao fundo; imagem editorial original, não é produto, sem logos ou texto.'],
    product: 'Helldivers 2 — busca Amazon Brasil; CTA para o jogo-base', query: 'Helldivers 2 jogo PS5 Xbox PC',
    score: 90, reason: 'Warbond entra no ar hoje e inaugura um preço Essential menor; o anúncio oficial especifica custo, tamanho e limitações do teste.', breakdown: { timeliness: 30, publicInterest: 23, franchiseReach: 19, sourceReliability: 14, brazilUtility: 4 },
    sources: [['PlayStation Blog / Arrowhead — preço e formato do Warbond','https://blog.playstation.com/2026/12/01/helldivers-2-announces-new-essential-warbond-helldrivers-out-dec-8/'],['GamesRadar — análise independente do formato Essential','https://www.gamesradar.com/games/third-person-shooter/helldivers-2-trials-mini-battle-pass-format-with-new-essential-warbond-arrowhead-says-this-is-planned-to-be-a-one-off-but-its-happy-to-make-more-if-you-like-it/'],['PlayStation — página de Helldivers 2','https://www.playstation.com/en-us/games/helldivers-2/'],['Steam — página do jogo para PC','https://store.steampowered.com/app/553850/HELLDIVERS_2/']],
    signals: [['Arrowhead / PlayStation — lançamento do Warbond em 8/12','https://blog.playstation.com/2026/12/01/helldivers-2-announces-new-essential-warbond-helldrivers-out-dec-8/']],
  },
  {
    id: 'diablo-iv-tyraels-gambit-war-plans-guia-20261208', section: 'GUIAS', category: 'GAMES', tag: 'Diablo IV · Temporada · War Plans',
    title: 'Diablo IV: o que muda na temporada Tyrael’s Gambit',
    excerpt: 'A temporada começou em 1º de dezembro com a árvore War Plans e atividades que combinam combate e progressão. Entenda quais novidades são gratuitas e quais itens dependem de compra.',
    body: `A Season of Tyrael’s Gambit começou em Diablo IV em 1º de dezembro de 2026. O tema acompanha a luta de Tyrael contra o culto da morte Úllo Sar, mas a principal mudança de sistema é War Plans: uma árvore de escolhas que permite organizar atividades e receber bônus ligados ao percurso escolhido.

A Blizzard diz que War Plans inclui cinco árvores temáticas e que as escolhas alteram a forma de avançar pelas atividades. O conteúdo sazonal também apresenta confrontos contra dois Reapers e recupera recursos introduzidos em temporadas anteriores. A proposta favorece jogadores que gostam de montar uma rotina de atividades; quem prefere apenas seguir a campanha pode não aproveitar toda a camada de planejamento.

Há uma distinção importante entre passe e temporada. A Blizzard informa que o Battle Pass Reliquary oferece recompensas gratuitas, enquanto reliquários pagos incluem conjuntos cosméticos e outros itens. Acesso a uma atividade e compra cosmética não são a mesma coisa. Antes de gastar, confira a tela da temporada no jogo e identifique quais itens são incluídos sem pagamento adicional.

Também vale separar afirmações oficiais de avaliação: a árvore permite escolher atividades e recompensas, mas a qualidade do balanceamento e o ritmo de progressão só podem ser medidos após jogar. Este guia resume sistemas e disponibilidade anunciados pela Blizzard, sem atribuir uma nota ou experiência própria.

Para quem volta ao jogo, a melhor primeira etapa é conferir os requisitos de nível e as atividades habilitadas antes de escolher uma rota de War Plans. Para novos jogadores, Diablo IV está disponível em PC e consoles. Verifique edição e plataforma na página da oferta. ${commission}`,
    images: ['diablo-cover.png','diablo-body.png'], alts: ['Ilustração conceitual de IA de uma figura viajante diante de um líder de culto em ruínas, representando o tema de Tyrael’s Gambit em Diablo IV.','Ilustração conceitual de IA de um mapa com caminhos ramificados e marcadores de missões, uma metáfora visual para as árvores War Plans de Diablo IV.'],
    prompts: ['Figura viajante original encara um líder de culto velado entre ruínas, luz dourada rompe fumaça e cinzas, fantasia sombria conceitual, sem personagens ou demônios copiados, texto ou logo.','Mapa de estratégia vertical com rotas ramificadas, marcadores de missão e duas sombras reaper estilizadas, metáfora gráfica de War Plans, sem interface copiada ou texto.'],
    product: 'Diablo IV — busca Amazon Brasil', query: 'Diablo IV jogo PS5 Xbox PC',
    score: 72, reason: 'Uma atualização sazonal recente amplia as atividades de uma franquia conhecida; detalhes oficiais permitem orientar sem exagerar efeitos de balanceamento.', breakdown: { timeliness: 18, publicInterest: 15, franchiseReach: 20, sourceReliability: 14, brazilUtility: 5 },
    sources: [['Blizzard — visão geral de Tyrael’s Gambit','https://news.blizzard.com/en-gb/article/24316979/advance-the-war-against-death-in-season-of-tyraels-gambit'],['Blizzard — notas do patch 3.3.0','https://news.blizzard.com/en-gb/article/24316980/diablo-iv-patch-notes'],['Blizzard — guia da temporada','https://diablo4.blizzard.com/en-gb/season']],
    signals: [['Blizzard — temporada iniciada em 1/12','https://news.blizzard.com/en-gb/article/24316979/advance-the-war-against-death-in-season-of-tyraels-gambit']],
  },
  {
    id: 'subnautica-2-tar-trek-conteudo-acesso-20261208', section: 'GUIAS', category: 'GAMES', tag: 'Subnautica 2 · Early Access · Tar Trek',
    title: 'Subnautica 2 abre Tar Delta: o que vem na atualização Tar Trek',
    excerpt: 'A primeira grande atualização adiciona uma região, capítulo de história, ferramentas e um chassis para o Tadpole. Como ainda é acesso antecipado, parte do conteúdo pode mudar.',
    body: `A atualização Tar Trek de Subnautica 2 foi lançada em 1º de dezembro de 2026 como a primeira grande expansão de conteúdo do Early Access. O mapa ganhou a região Tar Delta, acompanhada de um novo capítulo da história, ferramentas, Biomods e o chassis exploratório FROG para o veículo Tadpole. Polonês e turco também entraram como idiomas de localização.

As notas oficiais descrevem o Tar Delta como uma área nova para explorar e avisam que o conteúdo permanece em desenvolvimento. Isso significa que sistemas, disponibilidade e narrativa podem receber ajustes durante o acesso antecipado. A lista de novidades do patch confirma recursos adicionados, mas não representa uma avaliação independente da estabilidade ou da profundidade de cada atividade.

O chassis FROG é uma das novidades mais visíveis para exploração: a equipe o apresenta como um módulo para avançar em terrenos difíceis. O update também inclui novos equipamentos e Biomods, que ampliam escolhas de adaptação do jogador. Como o jogo está em Early Access, o leitor deve considerar que o progresso e a estrutura ainda podem evoluir.

Quem já acompanha a série deve conferir as notas completas antes de voltar ao save, principalmente se utiliza controles remapeados, que podem exigir revisão após a atualização. Jogadores novos precisam decidir se aceitam uma experiência ainda em desenvolvimento em troca de acompanhar as mudanças desde cedo; a própria loja Steam identifica o produto como acesso antecipado.

Tar Trek já está disponível no cliente Early Access de Subnautica 2 para PC. Consulte preço, idioma e requisitos atuais na loja e leia a descrição do acesso antecipado antes de comprar. ${commission}`,
    images: ['subnautica-cover.png','subnautica-body.png'], alts: ['Ilustração conceitual de IA de um pequeno veículo subaquático entrando na região escura de Tar Delta, cenário da atualização Tar Trek de Subnautica 2.','Ilustração conceitual de IA de um chassis exploratório submarino caminhando sobre um leito de alcatrão, representando o novo veículo FROG de Subnautica 2.'],
    prompts: ['Pequena nave submarina original entra em região escura com plumas viscosas de alcatrão, estruturas distantes e feixes de luz; ambiente original, sem criaturas identificáveis, logo ou interface.','Vista vertical lateral de chassis exploratório submarino original sobre fundo oceânico coberto de alcatrão, bolhas e plantas pequenas indicam escala; não copiar designs oficiais, sem texto ou logo.'],
    product: 'Subnautica 2 — busca Amazon Brasil; confira a edição Early Access', query: 'Subnautica 2 PC Steam',
    score: 70, reason: 'A primeira grande atualização de um jogo em Early Access já está disponível; notas oficiais descrevem conteúdo e limites do estágio de desenvolvimento.', breakdown: { timeliness: 17, publicInterest: 14, franchiseReach: 17, sourceReliability: 15, brazilUtility: 7 },
    sources: [['Subnautica 2 / Steam — notas completas da atualização Tar Trek','https://store.steampowered.com/news/app/1962700/view/670634371777037305'],['Subnautica 2 — calendário e apresentação do update','https://store.steampowered.com/news/app/1962700/view/670634371777037443'],['PC Gamer — calendário de atualizações de dezembro','https://www.pcgamer.com/games/pc-game-release-dates-december-2026/'],['Steam — loja e status de Early Access','https://store.steampowered.com/app/1962700/Subnautica_2/']],
    signals: [['Desenvolvedora — atualização disponível desde 1/12','https://store.steampowered.com/news/app/1962700/view/670634371777037305']],
  },
  {
    id: 'steam-winter-sale-2026-datas-planejamento-brasil', section: 'GUIAS', category: 'PC', tag: 'Steam · Winter Sale 2026 · Steam Awards',
    title: 'Steam Winter Sale 2026 começa em 17 de dezembro: datas e como se planejar',
    excerpt: 'A Valve confirmou o período e o início às 10h do Pacífico. Acompanhe também a votação dos Steam Awards e compare o preço final antes de fechar o carrinho.',
    body: `A Winter Sale 2026 da Steam acontece de 17 de dezembro de 2026 a 4 de janeiro de 2027, com início às 10h do Pacífico. Em 8 de dezembro, isso equivale a 15h no horário de Brasília; como a data de início ocorre já durante o horário de verão americano, confira o contador oficial na própria Steam perto da abertura para confirmar a conversão local.

A página da Valve para desenvolvedores diz que a venda de inverno coincide com a votação dos Steam Awards 2026. Jogos lançados pelo menos 30 dias antes do início podem participar com desconto, mas isso não garante que todo título será incluído nem que haverá um preço específico. A Valve não anuncia antecipadamente a lista completa de ofertas.

Uma lista de desejos ajuda a acompanhar os jogos, mas não substitui comparar preços e versões. Defina um limite de gasto, confira se o pacote inclui DLC que você realmente quer e compare o preço regional exibido na loja. Um jogo pode continuar acima do orçamento mesmo com desconto, e a menor porcentagem não significa automaticamente a melhor compra.

Durante a promoção, verifique a página de cada título e o total no carrinho antes de pagar. Para os Steam Awards, leia as categorias e vote somente em jogos que conhece; o evento de desconto e a votação acontecem ao mesmo tempo, mas são decisões diferentes. A duração informada pela Valve encerra em 4 de janeiro de 2027.

Este guia não antecipa promoções nem atribui desconto a jogos específicos. Consulte a loja brasileira da Steam quando a venda começar e confirme moeda e preço final. ${commission}`,
    images: ['steam-sale-cover.png','steam-sale-body.png'], alts: ['Ilustração conceitual de IA de uma lista visual de jogos priorizados e um orçamento planejado para a Steam Winter Sale.','Ilustração conceitual de IA combinando uma linha do tempo de promoção digital e uma cédula de votação simbólica, representando Steam Winter Sale e Steam Awards.'],
    prompts: ['Composição horizontal de lista de desejos com silhuetas originais de jogos de gêneros variados e mão marcando poucas prioridades ao lado de ficha de orçamento; sem logo Steam, números ou texto.','Composição vertical em duas áreas: linha do tempo sazonal da promoção digital e cédula de votação com símbolos abstratos; sem marca comercial, preço ou texto legível.'],
    product: 'Jogos para PC — busca Amazon Brasil', query: 'jogos para PC',
    score: 75, reason: 'A Valve confirma uma grande venda sazonal com data e relação com os Steam Awards; o guia orienta compra sem especular descontos.', breakdown: { timeliness: 21, publicInterest: 17, franchiseReach: 17, sourceReliability: 15, brazilUtility: 5 },
    sources: [['Steamworks / Valve — calendário oficial de eventos','https://partner.steamgames.com/doc/marketing/upcoming_events?l=english'],['Steamworks / Valve — página oficial da Winter Sale 2026','https://partner.steamgames.com/doc/marketing/upcoming_events/2026_winter_sale'],['PC Gamer — calendário de vendas com conversão e contexto','https://www.pcgamer.com/steam-sale-dates/']],
    signals: [['Valve — período oficial de 17/12 a 4/1','https://partner.steamgames.com/doc/marketing/upcoming_events/2026_winter_sale']],
  },
  {
    id: 'attack-on-titan-3-lancamento-plataformas-20261208', section: 'NOTÍCIAS', category: 'GAMES', tag: 'Attack on Titan 3 · lançamento · Koei Tecmo',
    title: 'Attack on Titan 3 chega em 10 de dezembro e cobre a história até o final',
    excerpt: 'Koei Tecmo confirma lançamento global em PS5, Switch 2, Xbox Series e PC. A abertura animada por MAPPA será adicionada depois, não no primeiro dia.',
    body: `Attack on Titan 3 será lançado em 10 de dezembro de 2026 para PlayStation 5, Nintendo Switch 2, Xbox Series X|S e PC via Steam. A Koei Tecmo apresenta o jogo como a conclusão da série de ação baseada no mangá e diz que a campanha percorre a história desde o começo da Tropa de Exploração até o desfecho.

A adaptação cobre um arco amplo, mas isso não permite presumir como cada capítulo será representado ou quanto conteúdo opcional haverá. A produtora confirmou que MAPPA está trabalhando na animação de abertura. A sequência não estará pronta no lançamento e será adicionada posteriormente por uma atualização; essa distinção evita confundir material anunciado com conteúdo já disponível.

O jogo é continuação dos títulos anteriores da Omega Force, mas a página oficial ainda precisa ser consultada para detalhes sobre modo cooperativo, idioma e recursos de cada plataforma. A presença simultânea em quatro plataformas facilita escolher onde jogar, porém não confirma cross-save, paridade técnica ou preço brasileiro entre lojas.

Para quem acompanha o anime, o principal ponto é que a história anunciada chega ao desfecho e inclui uma abertura posterior produzida pelo estúdio da temporada final. Para novos jogadores, vale verificar se a campanha pressupõe conhecimento dos jogos anteriores; materiais promocionais não substituem uma avaliação após o lançamento.

Antes de comprar, confirme na loja local a plataforma, o idioma e as edições disponíveis. A oferta abaixo é uma busca pelo jogo e pode exibir anúncios de outras edições, então confira o produto exato. ${commission}`,
    images: ['aot-cover.png','aot-body.png'], alts: ['Ilustração conceitual de IA de exploradores originais usando cabos para atravessar telhados diante de uma silhueta gigante, evocando o jogo Attack on Titan 3.','Ilustração conceitual de IA de um soldado original olhando para um gigante ao fundo enquanto cabos descrevem arcos entre telhados, representando mobilidade vertical em Attack on Titan 3.'],
    prompts: ['Exploradores originais com cabos de manobra atravessam telhados diante de uma enorme silhueta humanoide distante; composição horizontal de ação em tinta, sem personagens ou titãs reconhecíveis, logo ou texto.','Cena vertical focada em um soldado original com equipamento de cabos e figura humanoide distante além dos telhados; representar mobilidade vertical, sem likeness oficial ou interface.'],
    product: 'Attack on Titan 3 — busca Amazon Brasil', query: 'Attack on Titan 3 jogo PS5 Switch 2 Xbox',
    score: 78, reason: 'A estreia global da sequência está marcada para daqui a dois dias e a licença de anime tem alcance estabelecido; plataforma e ressalva da abertura foram anunciadas oficialmente.', breakdown: { timeliness: 25, publicInterest: 17, franchiseReach: 17, sourceReliability: 14, brazilUtility: 5 },
    sources: [['Koei Tecmo America — trailer e plataformas','https://www.youtube.com/watch?v=k7UZfOozH5Q'],['Koei Tecmo — calendário corporativo de lançamentos','https://www.kt-auth.koeitecmo.co.jp/ir/docs/ir6_202610262.pdf'],['MeriStation — contexto editorial do lançamento','https://as.com/meristation/noticias/attack-on-titan-3-quiere-ser-el-mejor-juego-basado-en-un-anime-su-fecha-de-lanzamiento-es-oficial-f202608-n/']],
    signals: [['Koei Tecmo — data de 10/12, plataformas e abertura pós-lançamento','https://www.youtube.com/watch?v=k7UZfOozH5Q'],['Koei Tecmo — calendário global de dezembro','https://www.kt-auth.koeitecmo.co.jp/ir/docs/ir6_202610262.pdf']],
  },
  {
    id: 'professor-layton-new-world-steam-lancamento-20261208', section: 'NOTÍCIAS', category: 'GAMES', tag: 'Professor Layton · New World of Steam · LEVEL-5',
    title: 'Professor Layton volta em 9 de dezembro no Brasil: Switch, PS5 e PC',
    excerpt: 'LEVEL-5 lista quatro plataformas e a Nintendo Brasil marca a estreia em 9/12. A diferença para o dia 10 no Japão é de fuso horário, não um adiamento.',
    body: `Professor Layton and the New World of Steam chega em 9 de dezembro de 2026 nas lojas brasileiras da Nintendo e da Steam. A LEVEL-5 lista Switch 2, Switch, PlayStation 5 e PC via Steam, e informa lançamento em 10 de dezembro no horário japonês. A diferença de calendário corresponde ao fuso: a loja da Nintendo Brasil marca 9/12, enquanto a página japonesa marca 10/12. A página Steam informa que a franquia vendeu mais de 20 milhões de cópias, dado histórico, não previsão para este jogo.

A trama leva os dois personagens à cidade de Steam Bison, onde máquinas a vapor aceleraram o desenvolvimento industrial e um incidente misterioso dá início à investigação. A premissa preserva a estrutura de explorar, conversar e resolver enigmas que tornou a série conhecida, mas a quantidade e a dificuldade dos quebra-cabeças só podem ser avaliadas depois de jogar.

As quatro plataformas confirmadas são Nintendo Switch, Switch 2, PlayStation 5 e Steam para PC; não há Xbox entre as opções listadas pela LEVEL-5. A loja brasileira da Nintendo lista a versão Switch com compatibilidade no Switch 2. Confira os idiomas antes de comprar: a lista publicada inclui japonês, inglês, francês, alemão, italiano, espanhol, coreano e chinês simplificado e tradicional.

LEVEL-5 situa a história um ano depois de Professor Layton and the Unwound Future. Para quem volta à série, a nova investigação pode funcionar como porta de entrada sem precisar tratar todos os jogos anteriores como requisito. Para quem nunca jogou Layton, o atrativo anunciado é resolver enigmas integrados à exploração da cidade, além de receber desafios diários por mais de um ano.

Confira a página da plataforma escolhida para confirmar idioma, preço regional e recursos disponíveis. A busca Amazon abaixo procura a edição de Nintendo Switch e pode apresentar importações; confira região, vendedor e idioma. ${commission}`,
    images: ['layton-cover.png','layton-body.png'], alts: ['Ilustração conceitual de IA de silhuetas originais de um detetive de cartola e jovem companheiro diante de uma locomotiva a vapor em uma cidade industrial.','Ilustração conceitual de IA de uma caixa mecânica de seis anéis e engrenagens sobre uma rua de cidade a vapor, representando os enigmas de Professor Layton.'],
    prompts: ['Silhuetas anônimas originais de detetive de cartola e jovem companheiro diante de uma locomotiva de latão cruzando ponte industrial; sem copiar Layton, Luke, logos ou texto.','Detalhe vertical de engrenagens, caixa mecânica de anéis e rua de canais de cidade a vapor; mão enluvada examina uma pista, composição própria sem personagem protegido ou texto.'],
    product: 'Professor Layton and the New World of Steam — busca Amazon Brasil', query: 'Professor Layton New World of Steam Nintendo Switch',
    score: 79, reason: 'Retorno de uma franquia reconhecida; as páginas brasileiras e japonesas confirmam plataformas e mostram a diferença de um dia causada por fuso horário.', breakdown: { timeliness: 25, publicInterest: 17, franchiseReach: 18, sourceReliability: 14, brazilUtility: 5 },
    sources: [['LEVEL-5 — página oficial, plataformas, enredo e data JST','https://www.layton.jp/jouki/en-us/'],['Nintendo Brasil — edição Switch e data regional','https://www.nintendo.com/pt-br/store/products/professor-layton-and-the-new-world-of-steam-switch/'],['Steam / LEVEL-5 — lançamento, história, idioma e dados da série','https://store.steampowered.com/app/3384600/Professor_Layton_and_the_New_World_of_Steam/'],['GamesRadar — contexto de retorno e cenário','https://www.gamesradar.com/upcoming-nintendo-switch-games/']],
    signals: [['LEVEL-5 — plataformas e data de 10/12 no Japão','https://www.layton.jp/jouki/en-us/'],['Nintendo Brasil — lançamento regional em 9/12','https://www.nintendo.com/pt-br/store/products/professor-layton-and-the-new-world-of-steam-switch/']],
  },
  {
    id: 'stage-tour-lancamento-ritmo-20261208', section: 'NOTÍCIAS', category: 'GAMES', tag: 'Stage Tour · RedOctane · ritmo',
    title: 'Stage Tour leva mais de 90 músicas licenciadas ao PC e consoles em 10 de dezembro',
    excerpt: 'O jogo de ritmo da RedOctane combina catálogo musical amplo, modos de banda e uma turnê roguelite. A versão para PC também pode ser jogada sem periféricos plásticos especiais.',
    body: `Stage Tour será lançado em 10 de dezembro de 2026 para PC, PlayStation 5, Xbox Series X|S e Nintendo Switch 2. A RedOctane apresenta mais de 90 músicas licenciadas, quatro modos centrais e uma turnê com elementos roguelite. A página oficial anuncia mais de 180 instrumentos Gibson, Epiphone e Kramer para desbloquear no jogo; isso não significa que a edição digital inclua um instrumento físico.

O projeto chama atenção pela ligação com a história dos jogos musicais: a RedOctane está por trás do novo título, e parte da identidade visual e dos periféricos evoca a era Guitar Hero. Ainda assim, Stage Tour é um jogo novo, não uma continuação licenciada de Guitar Hero. A biblioteca musical deve ser conferida no catálogo oficial, pois direitos podem variar por edição e território.

A página oficial lista Quickplay, Judgements, Karaoke e Tour, além do Practice Mode. O modo Karaoke não elimina o jogador por errar notas e avalia timing, não afinação. A compatibilidade de instrumentos físicos varia conforme dispositivo e plataforma; confirme na tabela de suporte antes de comprar um acessório.

O catálogo amplo pode ser o principal atrativo para quem procura uma festa musical, enquanto o modo Tour mira quem quer progressão em sessões solo. Como ainda não há análise do Bits, Please, a matéria descreve recursos anunciados e não emite veredito sobre reconhecimento de notas ou qualidade do repertório.

Stage Tour chega às quatro plataformas citadas em 10 de dezembro. A busca abaixo procura o jogo em uma loja brasileira; confirme plataforma, edição, idiomas e se o pacote inclui algum periférico antes de fechar a compra. ${commission}`,
    images: ['stage-tour-cover.png','stage-tour-body.png'], alts: ['Ilustração conceitual de IA de uma banda original no palco com notas coloridas de ritmo e silhueta genérica de guitarra plástica ao lado, para contextualizar Stage Tour.','Ilustração conceitual de IA de faixas de notas musicais, guitarra e bateria em torno de uma banda fictícia, representando os modos de Stage Tour sem reproduzir sua interface.'],
    prompts: ['Banda fictícia de músicos originais em palco com notas estilizadas movendo-se em faixas para o público; guitarra plástica genérica discretamente ao lado, sem artistas reais, marcas ou texto, não é captura.','Composição vertical com setlist abstrato de faixas coloridas, símbolos de guitarra e bateria e silhuetas de banda; evocar repertório sem nome de música ou UI copiada.'],
    product: 'Stage Tour — busca Amazon Brasil', query: 'Stage Tour jogo ritmo videogame',
    score: 74, reason: 'Novo jogo de ritmo chega em dois dias com catálogo e plataformas divulgados; a relação com a tradição do gênero amplia a utilidade da pauta.', breakdown: { timeliness: 23, publicInterest: 14, franchiseReach: 16, sourceReliability: 14, brazilUtility: 7 },
    sources: [['RedOctane — página oficial com músicas, modos e data','https://stagetour.com/'],['Steam / RedOctane — recursos e lançamento para PC','https://store.steampowered.com/app/4452700/STAGE_TOUR/'],['MusicRadar — contexto e lista de músicas anunciadas','https://www.musicradar.com/guitars/extreme-the-rolling-stones-the-cure-paramore-weezer-slipknot-and-radiohead-are-all-heading-to-stage-tour-the-new-guitar-hero-style-game-thats-now-available-for-pre-order']],
    signals: [['RedOctane — lançamento global em 10/12','https://stagetour.com/'],['Steam — modos e catálogo de faixas','https://store.steampowered.com/app/4452700/STAGE_TOUR/']],
  },
];

export const dailyPosts20261208 = drafts.map(post => ({
  id: post.id, section: post.section, category: post.category, tag: post.tag,
  title: post.title, excerpt: post.excerpt, body: post.body,
  date: '8 dez 2026', publishedAt: '2026-12-08', read: '6 min', status: 'published', public: true,
  image: `${root}${post.images[0]}`, imageAlt: post.alts[0], imageSource: credit, imageSourceUrl: aiTerms,
  imageLicense: 'Imagem original gerada por IA; termos da OpenAI', imageLicenseUrl: aiTerms,
  inlineImage: { image: `${root}${post.images[1]}`, alt: post.alts[1], credit, sourceUrl: aiTerms, license: 'Imagem original gerada por IA; termos da OpenAI', licenseUrl: aiTerms },
  imageResearch: { checkedAt, query: post.title, status: 'searched-no-pair-with-confirmed-commercial-license-generated-original-pair', generator: 'OpenAI ImageGen', notes: 'Busca visual feita para a pauta; nenhuma dupla de imagens reais com licença comercial confirmada foi aprovada. As duas ilustrações originais abaixo têm cenas diferentes e não representam captura, fotografia, produto, pessoa, hardware, evento ou arte oficial.', prompts: post.prompts, assets: post.images.map(name => `${root}${name}`) },
  relevanceDate: '2026-12-08', relevanceUpdatedAt: checkedAt, relevanceScore: post.score,
  relevanceBreakdown: post.breakdown, relevanceReason: post.reason,
  relevanceSignals: post.signals.map(([label, url]) => ({ label, url, checkedOn: '2026-12-08' })),
  sources: post.sources.map(([label, url]) => ({ label, url })),
  affiliate: affiliate(post.query), affiliateLinkType: 'search', productName: post.product,
  productPitch: `Busca Amazon Brasil por ${post.product}; confirme produto, plataforma, edição, região e vendedor na loja. ${commission}`,
  affiliateResearch: { status: 'user-authorized-unverified', externalValidationBlocked: true, tag, checkedAt, notes: 'Busca Amazon Brasil com tag do portal; destino e resultados não foram validados porque a loja não abriu nesta execução. Não afirmar preço, vendedor ou disponibilidade.' },
  publicationApproval: { mode: 'direct-user-publication', explicitUserAuthorization: true, authorizationDate: '2026-12-08', authorizationBasis: 'O usuário solicitou explicitamente a publicação do lote em 8/12/2026 após ser informado de que os links da Amazon Brasil não puderam ser validados; não afirmar oferta, preço, vendedor ou estoque.', coverImage: `${root}${post.images[0]}`, bodyImage: `${root}${post.images[1]}`, affiliateOfferUnverified: true },
}));
