import rows from './2026-12-18-data.js';
import images from './2026-12-18-images.js';

const alts = {
  fate: ['Peça facetada em uma arena lunar de órbitas geométricas.', 'Páginas geométricas conduzem a um portal vermelho sobre terreno lunar.'],
  marathon: ['Exploradores diante de estruturas geométricas em uma colônia lunar.', 'Pessoas reunidas em uma sala social futurista.'],
  ssd: ['Vista explodida conceitual de um módulo M.2 e seu dissipador.', 'Camadas de módulos de armazenamento empilhados.'],
  cloud: ['Arquivos de progresso em um computador e na nuvem, ligados por setas.', 'Duas linhas de progresso divergem entre cartões de save.'],
  cards: ['Cartão virtual de jogo entre dois consoles portáteis estilizados.', 'Cartão de jogo desliza para fora de uma estante de cartões digitais.'],
  access: ['Linhas de texto se transformam em ondas de voz.', 'Lupa amplia elementos geométricos de uma interface.'],
  deck: ['Console portátil com três símbolos de compatibilidade.', 'Mãos seguram um portátil com teclado virtual na tela.'],
  xcloud: ['Quadros de jogo passam por uma rede até uma tela.', 'Medidor de conexão entre uma nuvem e um controle.'],
  family: ['Pessoas reunidas ao redor de uma biblioteca digital.', 'Biblioteca de jogos com um portão de controle parental.'],
  share: ['Dois portáteis exibem mãos de cartas diferentes.', 'Dois consoles portáteis próximos ligados por sinais sem fio.'],
};
const terms = 'https://openai.com/policies/terms-of-use/';
const credit = 'Ilustração conceitual original gerada por IA · OpenAI ImageGen';
const checkedAt = '2026-12-18T07:15:00-03:00';
export const dailyPosts20261218 = rows.map(([key, section, title, tag, score, reason, links, excerpt, body]) => {
  const [timeliness, publicInterest, franchiseReach, sourceReliability, brazilUtility] = score;
  const image = '/images/editorial/2026-12-18/' + key + '-0.png';
  const bodyImage = '/images/editorial/2026-12-18/' + key + '-1.png';
  const sources = links.map(([label, url]) => ({label, url}));
  const prompts = [0, 1].map(index => images.find(item => item.key === key && item.index === index).prompt);
  return {
    id: key + '-editorial-20261218', title, excerpt, body, section, category: 'GAMES',
    tag, author: 'Redação Bits, Please', date: '18 dez 2026', publishedAt: '2026-12-18',
    read: key === 'marathon' ? '3 min' : '2 min', status: 'published', public: true,
    image, imageAlt: 'Ilustração conceitual gerada por IA. ' + alts[key][0],
    imageSource: credit, imageSourceUrl: terms, imageLicense: 'Ilustração original gerada por IA · termos OpenAI', imageLicenseUrl: terms,
    inlineImage: {image: bodyImage, alt: 'Ilustração conceitual gerada por IA. ' + alts[key][1], credit, sourceUrl: terms, license: 'Ilustração original gerada por IA · termos OpenAI', licenseUrl: terms},
    imageResearch: {
      checkedAt, query: title + ' imagens oficiais licença comercial',
      status: 'original-generated-pair',
      method: 'Busca visual do lote sem par comercial autorizado confirmado. Duas gerações independentes conferidas lado a lado. Ilustrações conceituais, sem caráter de captura ou arte oficial.',
      generator: 'OpenAI ImageGen', prompts, assets: [image, bodyImage], referenceUrls: sources.map(s => s.url), license: 'Termos OpenAI: ' + terms
    },
    relevanceDate: '2026-12-18', relevanceUpdatedAt: checkedAt,
    relevanceScore: score.reduce((a, b) => a + b, 0),
    relevanceBreakdown: {timeliness, publicInterest, franchiseReach, sourceReliability, brazilUtility},
    relevanceReason: reason,
    relevanceSignals: sources.map((s, i) => ({...s, sameDayVerified: key === 'fate' && i === 0})),
    sources,
    publicationApproval: {mode: 'scheduled-user-instruction', explicitUserAuthorization: true, authorizationDate: '2026-12-18', authorizationBasis: 'Rotina diária autoriza publicação após revisão editorial e visual.', coverImage: image, bodyImage}
  };
});
