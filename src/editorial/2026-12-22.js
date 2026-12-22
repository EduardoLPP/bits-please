import rows from './2026-12-22-data.js';
import prompts from './2026-12-22-images.js';

const alts = {
  marvel: ['Duas silhuetas de heróis alternam posições num terraço sob uma fenda cósmica.', 'Mapa conceitual conecta uma cidade à dimensão cósmica.'],
  catalog: ['Prateleira ilustrada com blocos, portal de quadrinhos e jardim de vila.', 'Minijogos, heróis e jardim aparecem numa composição de catálogo.'],
  storage: ['Blocos representam jogos no armazenamento de um console.', 'Uma peça de dados é retirada de uma prateleira digital.'],
  ssd: ['Placa M.2 ilustrada sobre uma baia de expansão.', 'Camadas de dissipação de calor sobre uma placa de armazenamento.'],
  cloud: ['Arquivo de progresso sai de um console em direção à nuvem.', 'Duas pilhas de dados salvos aparecem ao lado de uma nuvem.'],
  refund: ['Recibo de jogo, calendário e marcador de tempo.', 'Formulário de suporte e saldo digital ligados por uma seta.'],
  family: ['Bibliotecas familiares conectadas por perfis de jogadores.', 'Duas pessoas escolhem entre cópias digitais de um jogo.'],
  wallet: ['Carteira digital com moedas e envelope de presente.', 'Cartão de presente é convertido em saldo numa tela.'],
  replay: ['Gráfico circular anual com símbolos de conquistas.', 'Escudo de privacidade ao lado de uma lista de jogos e gráfico.'],
  virtual: ['Dois consoles portáteis trocam um cartão virtual.', 'Cartão digital circula entre dois grupos familiares.']
};

const terms = 'https://openai.com/policies/terms-of-use/';
const checkedAt = '2026-12-22T07:18:23-03:00';
const credit = 'Ilustração conceitual original gerada por IA · OpenAI ImageGen';

export const dailyPosts20261222 = rows.map(([key, section, title, tag, score, reason, excerpt, body, links]) => {
  const [timeliness, publicInterest, franchiseReach, sourceReliability, brazilUtility] = score;
  const image = '/images/editorial/2026-12-22/' + key + '-0.png';
  const bodyImage = '/images/editorial/2026-12-22/' + key + '-1.png';
  const sources = links.map(([label, url]) => ({label, url}));
  return {
    id: key + '-editorial-20261222', title, excerpt, body, section, category: 'GAMES',
    tag, author: 'Redação Bits, Please', date: '22 dez 2026', publishedAt: '2026-12-22',
    read: key === 'marvel' ? '3 min' : '2 min', status: 'draft', public: false,
    draftNotes: 'Aguardando conferência humana de fatos, links e imagens antes da publicação.',
    image, imageAlt: 'Ilustração conceitual gerada por IA. ' + alts[key][0],
    imageSource: credit, imageSourceUrl: terms, imageLicense: 'Ilustração original gerada por IA · termos OpenAI', imageLicenseUrl: terms,
    inlineImage: {image: bodyImage, alt: 'Ilustração conceitual gerada por IA. ' + alts[key][1], credit, sourceUrl: terms, license: 'Ilustração original gerada por IA · termos OpenAI', licenseUrl: terms},
    imageResearch: {
      checkedAt, query: title + ' imagens oficiais licença comercial', status: 'original-generated-pair',
      method: 'Busca visual sem par com licença comercial confirmada. Duas gerações independentes conferidas em conjunto. As ilustrações não são capturas ou arte oficial.',
      generator: 'OpenAI ImageGen', prompts: [0, 1].map(index => prompts.find(item => item.key === key && item.index === index).prompt),
      assets: [image, bodyImage], referenceUrls: sources.map(s => s.url), license: 'Termos OpenAI: ' + terms
    },
    relevanceDate: '2026-12-22', relevanceUpdatedAt: checkedAt,
    relevanceScore: score.reduce((a, b) => a + b, 0),
    relevanceBreakdown: {timeliness, publicInterest, franchiseReach, sourceReliability, brazilUtility},
    relevanceReason: reason,
    relevanceSignals: sources.map(s => ({...s, sameDayVerified: false})), sources
  };
});
