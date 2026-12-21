import rows from './2026-12-21-data.js';
import images from './2026-12-21-images.js';

const alts = {
  cast: ['Pescador e cachorro em uma canoa no lago entre montanhas.', 'Linha de pesca sobre um rio e caixa de equipamento.'],
  bond: ['Silhueta de agente fictício no átrio circular de um hotel.', 'Pasta de documentos e dispositivos abstratos ao lado de um livreto.'],
  xbox: ['Prateleira de jogos digitais com símbolos de acesso temporário.', 'Ampulhetas ao lado de uma biblioteca digital.'],
  winter: ['Cabana nevada com presentes sob uma árvore.', 'Floresta de doces iluminados com pequenos sprites de neve.'],
  zelda: ['Castelo de fantasia projetado em uma sala de cinema.', 'Rolo de filme se desenrola sobre um mapa de reino fictício.'],
  halo: ['Mundo em forma de anel projetado em uma tela de cinema.', 'Mapa e cidade de fantasia sob iluminação de estúdio.'],
  raft: ['Sino de mergulho descendo de uma jangada ao fundo do mar.', 'Ruínas submersas com mecanismo de quebra-cabeça.'],
  jjk: ['Panda e artista marcial em pixel art diante de espíritos.', 'Arena vista de cima com pequenos competidores e melhorias.'],
  steam: ['Entrada fechada de festival de demonstrações com estandes vazios.', 'Caminho entre quiosques de demos e um pavilhão temático.'],
  pragmata: ['Explorador espacial e pequena androide diante de uma janela lunar.', 'Figura diante de um diagrama geométrico luminoso em uma estação lunar.']
};
const terms = 'https://openai.com/policies/terms-of-use/';
const credit = 'Ilustração conceitual original gerada por IA · OpenAI ImageGen';
const checkedAt = '2026-12-21T07:52:00-03:00';
export const dailyPosts20261221 = rows.map(([key, section, title, tag, score, reason, links, excerpt, body]) => {
  const [timeliness, publicInterest, franchiseReach, sourceReliability, brazilUtility] = score;
  const image = '/images/editorial/2026-12-21/' + key + '-0.png';
  const bodyImage = '/images/editorial/2026-12-21/' + key + '-1.png';
  const sources = links.map(([label, url]) => ({label, url}));
  return {
    id: key + '-editorial-20261221', title, excerpt, body, section: key === 'cast' ? 'REVIEWS' : section, category: 'GAMES',
    tag, author: 'Redação Bits, Please', date: '21 dez 2026', publishedAt: '2026-12-21',
    read: key === 'cast' || key === 'bond' ? '3 min' : '2 min', status: 'published', public: true,
    publicationApproval: {
      mode: 'direct-user-publication', explicitUserAuthorization: true, allowWithoutAffiliate: true,
      authorizationDate: '2026-12-21', authorizationBasis: 'Rotina diária autoriza publicação de matérias que cumpram os requisitos editoriais e visuais.',
      coverImage: image, bodyImage
    },
    image, imageAlt: 'Ilustração conceitual gerada por IA. ' + alts[key][0],
    imageSource: credit, imageSourceUrl: terms, imageLicense: 'Ilustração original gerada por IA · termos OpenAI', imageLicenseUrl: terms,
    inlineImage: {image: bodyImage, alt: 'Ilustração conceitual gerada por IA. ' + alts[key][1], credit, sourceUrl: terms, license: 'Ilustração original gerada por IA · termos OpenAI', licenseUrl: terms},
    imageResearch: {
      checkedAt, query: title + ' imagens oficiais licença comercial',
      status: 'original-generated-pair',
      method: 'Busca visual sem par real com licença comercial confirmada. Duas gerações independentes conferidas lado a lado. Ilustrações conceituais sem caráter de captura ou arte oficial.',
      generator: 'OpenAI ImageGen', prompts: [0, 1].map(index => images.find(item => item.key === key && item.index === index).prompt),
      assets: [image, bodyImage], referenceUrls: sources.map(s => s.url), license: 'Termos OpenAI: ' + terms
    },
    relevanceDate: '2026-12-21', relevanceUpdatedAt: checkedAt,
    relevanceScore: score.reduce((a, b) => a + b, 0),
    relevanceBreakdown: {timeliness, publicInterest, franchiseReach, sourceReliability, brazilUtility},
    relevanceReason: reason,
    relevanceSignals: sources.map((s, i) => ({...s, sameDayVerified: key === 'cast' && i === 2})),
    sources
  };
});
