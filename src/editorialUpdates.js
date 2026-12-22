import { dailyPosts20261222 } from './editorial/2026-12-22.js';
import { dailyPosts20261221 } from './editorial/2026-12-21.js';
import { dailyPosts20261218 } from './editorial/2026-12-18.js';
import { dailyPosts20261217 } from './editorial/2026-12-17.js';
import { dailyPosts20261112 } from './editorial/2026-11-12.js';
import { dailyPosts20261113 } from './editorial/2026-11-13.js';
import { dailyPosts20261115 } from './editorial/2026-11-15.js';
import { dailyPosts20261116 } from './editorial/2026-11-16.js';
import { dailyPosts20261117 } from './editorial/2026-11-17.js';
import { dailyPosts20261118 } from './editorial/2026-11-18.js';
import { dailyPosts20261119 } from './editorial/2026-11-19.js';
import { dailyPosts20261121 } from './editorial/2026-11-21.js';
import { dailyPosts20261124WithMedia as dailyPosts20261124 } from './editorial/2026-11-24.js';
import { dailyPosts20261125 } from './editorial/2026-11-25.js';
import { dailyPosts20261126 } from './editorial/2026-11-26.js';
import { dailyPosts20261127 } from './editorial/2026-11-27.js';
import { dailyPosts20261127Additional } from './editorial/2026-11-27-additional.js';
import { dailyPosts20261129 } from './editorial/2026-11-29.js';
import { dailyPosts20261130 } from './editorial/2026-11-30.js';
import { dailyPosts20261123 } from './editorial/2026-11-23.js';
import { dailyPosts20261201 } from './editorial/2026-12-01.js';
import { dailyPosts20261202 } from './editorial/2026-12-02.js';
import { dailyPosts20261203 } from './editorial/2026-12-03.js';
import { dailyPosts20261204 } from './editorial/2026-12-04.js';
import { dailyPosts20261207 } from './editorial/2026-12-07.js';
import { dailyPosts20261207Additional } from './editorial/2026-12-07-additional.js';
import { dailyPosts20261208 } from './editorial/2026-12-08.js';
import { dailyPosts20261209 } from './editorial/2026-12-09.js';
import { dailyPosts20261210 } from './editorial/2026-12-10.js';
import { dailyPosts20261211 } from './editorial/2026-12-11.js';
import { dailyPosts20261213 } from './editorial/2026-12-13.js';
import { dailyPosts20261214 } from './editorial/2026-12-14.js';
import { dailyPosts20261215 } from './editorial/2026-12-15.js';
import { dailyPosts20261216 } from './editorial/2026-12-16.js';

const launchDay = '2026-11-19';
const launchDayCheckedAt = '2026-11-19T08:02:00-03:00';
const launchDaySignals = [
  { label: 'Rockstar Games — data e plataformas oficiais de GTA VI', url: 'https://www.rockstargames.com/VI' },
  { label: 'ABC News — cobertura publicada no dia do lançamento', url: 'https://www.abc.net.au/news/2026-11-19/gta-vi-smashes-expectations-after-overnight-launch/107401924' },
];
const todayCheckedAt = '2026-12-08T07:00:00-03:00';
const dec10CheckedAt = '2026-12-10T08:42:00-03:00';
const refreshTodayHighlights = post => {
  if (post.id === 'the-game-awards-2026-horario-brasil-como-assistir') {
    const signals = [
      { label: 'The Game Awards — página oficial confirma a transmissão gratuita e 21h30 no Brasil hoje', url: 'https://thegameawards.com/watch', sameDayVerified: false },
      { label: 'MeriStation — horário regional atualizado em 10/12', url: 'https://as.com/meristation/noticias/a-que-hora-son-los-goty-2026-horario-como-y-donde-ver-the-game-awards-en-espana-y-latinoamerica-f202612-n/', sameDayVerified: true },
    ];
    return {
      ...post,
      title: 'The Game Awards 2026 acontece hoje às 21h30 no Brasil; veja onde assistir',
      excerpt: 'A transmissão oficial é gratuita e começa às 21h30 no horário de Brasília. YouTube e Twitch estão entre os canais listados pela organização.',
      date: '10 dez 2026',
      body: post.body.replace('A votação dos fãs termina em 9 de dezembro às 18h do Pacífico, isto é, 23h em Brasília.', 'A votação dos fãs terminou em 9 de dezembro às 18h do Pacífico, isto é, 23h em Brasília.'),
      relevanceDate: '2026-12-10', relevanceUpdatedAt: dec10CheckedAt,
      relevanceScore: 95,
      relevanceBreakdown: { timeliness: 30, publicInterest: 25, franchiseReach: 18, sourceReliability: 14, brazilUtility: 8 },
      relevanceReason: 'A cerimônia e as estreias mundiais acontecem hoje à noite; a organização confirma horário brasileiro e transmissão gratuita, com cobertura especializada atualizada no mesmo dia.',
      relevanceSignals: signals,
      sources: [...post.sources, ...signals.map(({ label, url }) => ({ label, url }))],
    };
  }
  if (post.id !== 'minecraft-deep-freeze-conteudo-20261207') return post;
  const signals = [
    { label: 'Mojang — Deep Freeze marcado para 8/12', url: 'https://www.minecraft.net/en-us/article/deep-freeze-official-release-date', sameDayVerified: true },
    { label: 'Mojang — Release Candidate 2 de Java 26.4, publicada em 7/12, antecede o lançamento de hoje', url: 'https://www.minecraft.net/nl-nl/article/minecraft-26-4-release-candidate-2', sameDayVerified: false },
  ];
  return {
    ...post,
    title: 'Minecraft Deep Freeze chega hoje: versões Java 26.4 e Bedrock 26.70',
    excerpt: 'A Mojang marca a estreia do drop para 8 de dezembro. Veja o que muda nas cavernas de gelo e como conferir a atualização no launcher ou console.',
    date: '8 dez 2026',
    relevanceDate: '2026-12-08', relevanceUpdatedAt: todayCheckedAt,
    relevanceScore: 90,
    relevanceBreakdown: { timeliness: 29, publicInterest: 22, franchiseReach: 20, sourceReliability: 14, brazilUtility: 5 },
    relevanceReason: 'Atualização gratuita de uma das maiores franquias do setor chega hoje; Mojang confirma a data e as notas de pré-lançamento registram a versão Java 26.4.',
    relevanceSignals: signals,
    sources: [...post.sources, { label: 'Mojang — Release Candidate 2 de Java 26.4', url: 'https://www.minecraft.net/nl-nl/article/minecraft-26-4-release-candidate-2' }],
  };
};
const refreshLaunchDayHighlight = post => {
  if (post.id === 'gta-vi-review-reviews-terceiros-20261118') {
    return {
      ...post,
      sources: [...post.sources, ...launchDaySignals.filter(signal => !post.sources.some(source => source.url === signal.url))],
      relevanceDate: launchDay,
      relevanceUpdatedAt: launchDayCheckedAt,
      relevanceScore: 98,
      relevanceBreakdown: { timeliness: 30, publicInterest: 25, reach: 20, sourceReliability: 13, brazilUtility: 10 },
      relevanceReason: 'GTA VI iniciou o lançamento global em 19/11, sinal de interesse público confirmado pela Rockstar e por cobertura independente do mesmo dia. A síntese de reviews permanece identificada como pesquisa, sem teste próprio.',
      relevanceSignals: [...post.relevanceSignals, ...launchDaySignals.map(signal => ({ ...signal, sameDayVerified: true }))],
    };
  }
  if (post.id === 'gta-vi-metacritic-99-132-reviews-20261118') {
    return {
      ...post,
      sources: [...post.sources, ...launchDaySignals.filter(signal => !post.sources.some(source => source.url === signal.url))],
      relevanceDate: launchDay,
      relevanceUpdatedAt: launchDayCheckedAt,
      relevanceScore: 82,
      relevanceBreakdown: { timeliness: 24, publicInterest: 21, reach: 19, sourceReliability: 11, brazilUtility: 7 },
      relevanceReason: 'Registro histórico da consulta de 18/11 ao Metacritic, recontextualizado no lançamento de GTA VI em 19/11. A pontuação e a amostra permanecem explicitamente datadas; a relevância do dia é sustentada pela Rockstar e por cobertura independente publicada no lançamento.',
      relevanceSignals: [...post.relevanceSignals.filter(signal => !signal.sameDayVerified), ...launchDaySignals.map(signal => ({ ...signal, sameDayVerified: true }))],
    };
  }
  return post;
};

export const editorialUpdates = [
  ...dailyPosts20261222,
  ...dailyPosts20261221,
  ...dailyPosts20261218,
  ...dailyPosts20261217,
  ...dailyPosts20261216,
  ...dailyPosts20261215,
  ...dailyPosts20261214,
  ...dailyPosts20261213,
  ...dailyPosts20261211,
  ...dailyPosts20261210,
  ...dailyPosts20261209,
  ...dailyPosts20261208,
  ...dailyPosts20261207Additional.map(refreshTodayHighlights),
  ...dailyPosts20261207,
  ...dailyPosts20261127,
  ...dailyPosts20261127Additional,
  ...dailyPosts20261129,
  ...dailyPosts20261130,
  ...dailyPosts20261201,
  ...dailyPosts20261202,
  ...dailyPosts20261203,
  ...dailyPosts20261204,
  ...dailyPosts20261126,
  ...dailyPosts20261125,
  ...dailyPosts20261124,
  ...dailyPosts20261123,
  ...dailyPosts20261121,
  ...dailyPosts20261119,
  ...dailyPosts20261118.map(refreshLaunchDayHighlight),
  ...dailyPosts20261117,
  ...dailyPosts20261116,
  ...dailyPosts20261115,
  ...dailyPosts20261113,
  ...dailyPosts20261112,
  {
    id: "review-red-dead-redemption-2-2026",
    category: "GAMES",
    section: "REVIEWS",
    tag: "Red Dead Redemption 2 · análise editorial",
    title: "Review: Red Dead Redemption 2 transforma o caminho em parte da história",
    excerpt: "A jornada de Arthur Morgan ganha força nos detalhes do mundo e na vida da gangue. O ritmo lento e as missões rígidas podem afastar quem prefere ação constante. Análise baseada em pesquisa, sem teste próprio.",
    date: "11 nov 2026",
    publishedAt: "2026-11-11",
    read: "7 min",
    image: "/images/rdr2-cover-art.webp",
    imageAlt: "Arte promocional de Red Dead Redemption 2: Arthur Morgan em primeiro plano, o título do jogo e cavaleiros em silhueta sobre um fundo vermelho e amarelo.",
    imageSource: "Arte enviada pelo usuário · Red Dead Redemption 2",
    imageSourceUrl: "",
    imageLicense: "",
    imageLicenseUrl: "",
    inlineImage: {
      image: "/images/rdr2-gang-silhouette.png",
      alt: "Silhuetas dos integrantes da gangue Van der Linde diante de um grande sol alaranjado em arte de Red Dead Redemption 2.",
      credit: "Imagem enviada pelo usuário · Red Dead Redemption 2",
      sourceUrl: "",
      license: "",
      licenseUrl: ""
    },
    additionalImages: [
      {
        image: "/images/rdr2-arthur-portrait.png",
        alt: "Arte de Red Dead Redemption 2 em formato vertical, com Arthur Morgan e o título do jogo.",
        credit: "Imagem enviada pelo usuário · Red Dead Redemption 2",
        sourceUrl: "",
        license: "",
        licenseUrl: ""
      }
    ],
    body: `Esta é uma análise editorial baseada em pesquisa, não um relato de uma sessão de jogo feita pelo Bits, Please. Consultamos a descrição da Rockstar e reviews de veículos especializados; não atribuímos nota nem fingimos uma experiência própria.

Em 1899, a gangue Van der Linde tenta sobreviver enquanto o mundo que conhece desaparece. Arthur Morgan está no centro de uma história sobre lealdade, violência e a dificuldade de continuar pertencendo a um grupo quando suas escolhas já não levam a lugar nenhum. O jogo encontra sua voz quando deixa os personagens conversarem durante uma cavalgada ou quando uma tarefa pequena revela como a comunidade funciona.

O mundo aberto não depende apenas de distância ou de uma lista de pontos no mapa. A imprensa especializada destaca como clima, animais, roupas sujas e a reação dos moradores ajudam a dar consequência às ações do jogador. Esse cuidado faz o Oeste parecer habitado. Às vezes, porém, o passeio é tão lento quanto a rotina que o jogo retrata: viajar e cuidar do acampamento ocupam tempo, e nem toda atividade paralela tem o mesmo peso narrativo.

O atrito mais claro está nas missões. Muitas cenas de ação são elaboradas, mas a estrutura costuma exigir que o jogador siga o plano previsto. A crítica do PC Gamer elogia a escala e a atenção ao mundo, ao mesmo tempo que aponta missões rígidas e um ritmo deliberadamente vagaroso. Quem espera liberdade para resolver cada objetivo de maneiras bem diferentes pode sentir a mão do roteiro com frequência.

Essa cadência também explica por que Red Dead Redemption 2 divide opiniões de forma previsível. Para quem gosta de observar personagens e de passar tempo em um mundo que reage a pequenos detalhes, a lentidão é parte da proposta. Para quem prefere missões curtas, combate frequente e progresso rápido, as longas transições podem virar trabalho antes de virar atmosfera.

Veredito editorial: Red Dead Redemption 2 continua sendo uma recomendação forte para quem procura uma aventura narrativa paciente, com personagens centrais e um mundo construído com cuidado. A história e o ambiente sustentam uma jornada extensa; as missões lineares e o ritmo pausado são concessões reais, não defeitos que desaparecem quando o jogador se acostuma. A edição à venda nesta página é de PS4; a Rockstar lista o jogo entre os títulos de PS4 compatíveis com PS5, mas não é uma versão nativa de PS5.`,
    affiliate: "https://www.amazon.com.br/dp/B07GT6FMDK?tag=bitsplease-20",
    productName: "Red Dead Redemption 2 — edição para PlayStation 4",
    productPitch: "A oferta vinculada é da edição de PS4. A Rockstar inclui o jogo na lista de títulos compatíveis com PS5 por retrocompatibilidade; confira o vendedor, a condição e a edição que a Amazon está oferecendo no momento.",
    status: "draft",
    draftNotes: "As três artes de Red Dead Redemption 2 enviadas pelo usuário foram adicionadas à matéria. Ainda faltam confirmação dos direitos de uso comercial e uma imagem autorizada da edição PS4 exata para o botão da Amazon.",
    sources: [
      { label: "Rockstar Games — Red Dead Redemption 2", url: "https://www.rockstargames.com/games/reddeadredemption2" },
      { label: "Rockstar Support — compatibilidade de jogos de PS4 no PS5", url: "https://www.rockstargames.com/newswire/article/1748koo9oo52k5/backward-compatibility-on-playstation-5-and-xbox-series-x-s" },
      { label: "PC Gamer — review e críticas ao ritmo e à estrutura de missões", url: "https://www.pcgamer.com/red-dead-redemption-2-review/" },
      { label: "Amazon Brasil — edição de PS4, ASIN B07GT6FMDK", url: "https://www.amazon.com.br/dp/B07GT6FMDK" }
    ]
  },
  {
    id: "review-phantom-blade-zero-2026",
    category: "GAMES",
    section: "REVIEWS",
    tag: "Phantom Blade Zero · lançamento · análise editorial",
    title: "Review: Phantom Blade Zero aposta no combate veloz e no espetáculo wuxia",
    excerpt: "A estreia de S-Game combina artes marciais, fantasia industrial e chefes cinematográficos. O combate é o grande argumento; a história e a disponibilidade física pedem expectativas mais cuidadosas. Análise baseada em pesquisa, sem teste próprio.",
    date: "11 nov 2026",
    publishedAt: "2026-11-11",
    read: "7 min",
    image: "",
    imageAlt: "",
    imageSource: "",
    imageSourceUrl: "",
    imageLicense: "",
    imageLicenseUrl: "",
    body: `Esta é uma análise editorial baseada em pesquisa e em reviews pós-lançamento; o Bits, Please não testou o jogo. Phantom Blade Zero chegou ao PS5 e ao PC no fim de outubro de 2026. A proposta mistura wuxia, fantasia sombria e um toque industrial que o estúdio chama de Kungfupunk.

O combate é o motivo mais convincente para prestar atenção. Reviews de PC Gamer e GamesRadar destacam a variedade de armas, os confrontos coreografados e chefes que mudam o ritmo das lutas. A ideia não é reproduzir o modelo de um soulslike: a ação favorece combinações, esquivas e experimentação, com desafios que pedem leitura dos movimentos sem transformar cada chefe em uma longa parede de tentativas.

Esse espetáculo depende de sistemas que se conectam. A página oficial do jogo descreve um arsenal amplo e uma jornada centrada em Soul, um espadachim que tem 66 dias para recuperar o coração e limpar seu nome. O cenário de artes marciais chinesas dá ao jogo uma identidade que se percebe tanto nas animações quanto na forma como os confrontos são apresentados.

A narrativa é menos uniforme que o combate. O gancho da conspiração funciona, mas o volume de nomes, facções e revelações pode tornar a trama difícil de acompanhar. É o tipo de concessão que importa: quem chega pela coreografia pode aceitar uma história que às vezes explica demais; quem espera que cada luta sirva a um drama claro talvez sinta distância entre a apresentação grandiosa e o desenvolvimento dos personagens.

Há também uma diferença entre as versões e as condições de teste. As análises publicadas depois do lançamento apontam que o desempenho no PC depende da configuração, enquanto a versão de PS5 é a única opção de console no momento. Não tratamos as observações de outros veículos como benchmark nosso nem afirmamos uma vantagem de desempenho sem teste lado a lado.

Veredito editorial: Phantom Blade Zero tem um argumento claro para fãs de ação técnica e wuxia: um repertório de combate variado e encontros que procuram ser memoráveis. A trama não parece tão segura quanto as lutas, e a escolha de plataforma merece atenção. A versão física de PS5 foi anunciada para 2027 e ainda não está à venda. Isso não altera a disponibilidade das versões digitais de PS5 e PC. A busca ao final da matéria é pela edição de PS5 e pode não ter uma oferta brasileira ativa; confira o formato e a disponibilidade antes de comprar.`,
    status: "draft",
    draftNotes: "Conforme combinado, fica em rascunho. Não foi localizada uma oferta de compra verificável na Amazon Brasil; a edição física foi anunciada para 2027. Também faltam duas imagens de jogo com licença comercial confirmada.",
    sources: [
      { label: "S-GAME — página oficial e informações do lançamento", url: "https://pbz.s-game.com/en-US/" },
      { label: "PlayStation Brasil — lançamento, história e recursos do jogo", url: "https://www.playstation.com/pt-br/games/phantom-blade-zero/" },
      { label: "PC Gamer — review pós-lançamento", url: "https://www.pcgamer.com/games/action/phantom-blade-zero-review/" },
      { label: "GamesRadar+ — review e leitura do combate e da história", url: "https://www.gamesradar.com/games/action-rpg/phantom-blade-zero-review/" },
      { label: "Push Square — edição física de PS5 prevista para 2027", url: "https://www.pushsquare.com/news/2026/10/phantom-blade-zero-physical-version-set-for-2027-3-ps5-editions-revealed" }
    ]
  },
  {
    id: "review-resident-evil-requiem-2026",
    category: "GAMES",
    section: "REVIEWS",
    tag: "Resident Evil Requiem · survival horror · análise editorial",
    title: "Review: Resident Evil Requiem encontra tensão e ação em Grace e Leon",
    excerpt: "A alternância entre a vulnerabilidade de Grace e a ação de Leon dá variedade ao terror, embora o segundo ato incline a experiência para o espetáculo. Análise baseada em pesquisa, sem teste próprio.",
    date: "11 nov 2026",
    publishedAt: "2026-11-11",
    read: "7 min",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Resident_Evil_Requiem_graphics.jpg?width=1400",
    imageAlt: "Cena de Resident Evil Requiem usada pela Capcom France para mostrar a fidelidade visual do jogo.",
    imageSource: "Capcom France · Wikimedia Commons",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Resident_Evil_Requiem_graphics.jpg",
    imageLicense: "CC BY 4.0",
    imageLicenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    inlineImage: {
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Resident_Evil_Requiem_gameplay.jpg?width=1400",
      alt: "Captura de gameplay de Resident Evil Requiem extraída de trailer oficial da Capcom France.",
      credit: "Capcom France · Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Resident_Evil_Requiem_gameplay.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
    },
    body: `Esta é uma análise editorial baseada em pesquisa e em reviews de veículos especializados; não fizemos um teste próprio do jogo. Resident Evil Requiem chegou em 27 de fevereiro de 2026 e coloca Grace Ashcroft e Leon S. Kennedy em uma campanha que alterna survival horror e ação.

A divisão de papéis é a escolha que dá forma à experiência. Grace passa mais tempo evitando ameaças, administrando recursos e resolvendo problemas sob pressão. Leon, por outro lado, chega com a familiaridade de um personagem preparado para confrontos diretos. A troca não é apenas uma diferença de protagonista: muda a tensão, a leitura dos espaços e a sensação de controle.

As reviews de PC Gamer e VGC concordam que esse contraste sustenta boa parte do jogo. Para Grace, a exploração cuidadosa e os encontros que podem sair do controle recuperam a ansiedade do survival horror. Com Leon, a série volta ao prazer de enfrentar inimigos com mais ferramentas. A mudança dá variedade à campanha, embora também faça o tom oscilar entre medo e espetáculo.

O ritmo concentrado ajuda. A crítica do PC Gamer descreve uma campanha curta, em torno de dez horas, que evita alongar tarefas sem propósito. Essa duração favorece uma aventura com cenas bem encadeadas, mas deixa menos espaço para desenvolver algumas ideias e para quem esperava uma campanha particularmente longa. A leitura de VGC é mais cautelosa: a alternância funciona, mas o lado de ação pode ficar deliberadamente exagerado.

A conclusão editorial é que Requiem vale a atenção de quem gosta dos dois lados de Resident Evil: salas que pedem cuidado e sequências em que o jogador finalmente vira a ameaça. A campanha não esconde que está equilibrando estilos muito diferentes. Quando a tensão de Grace e a confiança de Leon se alternam no momento certo, o jogo encontra seu melhor ritmo; quando o tom se desloca para a ação grandiosa, parte do terror perde espaço.

Esta análise não compara desempenho entre PS5, Xbox, Switch 2 e PC. A oferta indicada é a edição de Xbox Series X; confira a plataforma e as condições da Amazon antes da compra.`,
    affiliate: "https://www.amazon.com.br/dp/B0G1MGRFYT?tag=bitsplease-20",
    productName: "Resident Evil Requiem — edição para Xbox Series X",
    productPitch: "A oferta verificada é da edição de Xbox Series X. Confira a plataforma, o vendedor e a condição antes de comprar.",
    status: "published",
    sources: [
      { label: "Capcom — anúncio oficial e data de lançamento", url: "https://www.capcom.co.jp/ir/english/news/pdf/e250609.pdf" },
      { label: "PC Gamer — review de Resident Evil Requiem", url: "https://www.pcgamer.com/games/resident-evil/resident-evil-requiem-review/" },
      { label: "VGC — review e contraste entre Grace e Leon", url: "https://www.videogameschronicle.com/review/resident-evil-requiem-review/" },
      { label: "Amazon Brasil — edição Xbox Series X, ASIN B0G1MGRFYT", url: "https://www.amazon.com.br/Capcom-Resident-Evil-Requiem/dp/B0G1MGRFYT" },
      { label: "Imagem de capa — arquivo e licença CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Resident_Evil_Requiem_graphics.jpg" },
      { label: "Segunda imagem — arquivo e licença CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Resident_Evil_Requiem_gameplay.jpg" }
    ]
  }
];
