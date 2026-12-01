import React, { useEffect, useMemo, useState } from 'react';

const number = value => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(Number(value) || 0);
const percent = value => `${((Number(value) || 0) * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`;
const shortDate = value => value?.length === 8 ? `${value.slice(6, 8)}/${value.slice(4, 6)}` : value;
const connectionLabel = (status, loading) => loading ? 'CONSULTANDO' : status === 'connected' ? 'CONECTADO' : status === 'error' ? 'REVISAR ACESSO' : status === 'setup' ? 'CONFIGURAÇÃO PENDENTE' : 'AGUARDANDO';
const setupLabels = { GOOGLE_SERVICE_ACCOUNT_JSON: 'Conta técnica do Google com permissão somente de leitura' };
const tabs = [
  { id: 'overview', label: 'Visão geral' },
  { id: 'audience', label: 'Audiência' },
  { id: 'search', label: 'Busca' },
  { id: 'editorial', label: 'Editorial' }
];

function Stat({ label, value, note, accent = '' }) {
  return <article className={`metric-card ${accent}`}><span>{label}</span><strong>{value}</strong>{note && <small>{note}</small>}</article>;
}

function ConnectionPill({ status, loading }) {
  return <span className={`connection-pill ${status === 'connected' ? 'is-connected' : status === 'error' ? 'has-error' : ''}`}>{connectionLabel(status, loading)}</span>;
}

function TrafficChart({ rows, mode = 'sessions', label = 'Gráfico diário de acessos' }) {
  if (!rows?.length) return <div className="analytics-empty">Ainda não há dados nesse período.</div>;
  const values = rows.map(row => Number(row[mode]) || 0);
  const max = Math.max(...values, 1);
  const width = 720, height = 180, left = 8, right = 8, top = 12, bottom = 26;
  const points = values.map((value, index) => {
    const x = left + (values.length < 2 ? 0 : index * (width - left - right) / (values.length - 1));
    const y = top + (height - top - bottom) * (1 - value / max);
    return `${x},${y}`;
  }).join(' ');
  const total = values.reduce((sum, value) => sum + value, 0);
  return <div className="traffic-chart"><svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}><defs><linearGradient id="dashboard-traffic-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#ff4fd8" stopOpacity=".27"/><stop offset="100%" stopColor="#ff4fd8" stopOpacity="0"/></linearGradient></defs><polygon points={`${left},${height - bottom} ${points} ${width - right},${height - bottom}`} fill="url(#dashboard-traffic-fill)"/><polyline points={points} fill="none" stroke="#ff61dc" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>{values.map((value, index) => { const x = left + (values.length < 2 ? 0 : index * (width - left - right) / (values.length - 1)); const y = top + (height - top - bottom) * (1 - value / max); return <circle key={rows[index].date} cx={x} cy={y} r="3" fill="#53e3ff"/> })}</svg><div className="chart-caption"><span>{shortDate(rows[0].date)}</span><b>{number(total)} no período</b><span>{shortDate(rows.at(-1).date)}</span></div></div>;
}

function DataRows({ rows, kind = 'articles' }) {
  if (!rows?.length) return <div className="analytics-empty">Sem resultados para este período.</div>;
  return <div className={`data-rows data-rows-${kind}`}>{rows.map((row, index) => {
    const isSearch = kind === 'queries' || kind === 'pages';
    const main = kind === 'queries' ? row.query : row.title || row.path;
    const value = isSearch ? row.clicks : row.views;
    const valueLabel = isSearch ? 'cliques' : 'visualizações';
    return <div className="data-row" key={`${row.path || row.query}-${index}`}><strong className="data-rank">{String(index + 1).padStart(2, '0')}</strong><div className="data-main"><b title={main}>{main}</b>{row.path && row.title && <small title={row.path}>{row.path}</small>}{isSearch && <small>{percent(row.ctr)} CTR · posição {Number(row.position || 0).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}</small>}</div><div className="data-value"><b>{number(value)}</b><small>{valueLabel}</small></div>{isSearch ? <div className="data-value data-secondary"><b>{number(row.impressions)}</b><small>impressões</small></div> : <div className="data-value data-secondary"><b>{number(row.users)}</b><small>leitores</small></div>}</div>;
  })}</div>;
}

function BarList({ rows, labelKey, valueKey, valueLabel = 'sessões', detail }) {
  if (!rows?.length) return <div className="analytics-empty">Sem resultados para este período.</div>;
  const max = Math.max(...rows.map(row => Number(row[valueKey]) || 0), 1);
  return <div className="dashboard-bars">{rows.map((row, index) => <div className="dashboard-bar-row" key={row[labelKey] || index}><div className="dashboard-bar-label"><b>{row[labelKey] || 'Não definido'}</b><span>{number(row[valueKey])} {valueLabel}{detail ? ` · ${detail(row)}` : ''}</span></div><div className="dashboard-bar-track"><span style={{ width: `${Math.max(2, Number(row[valueKey]) / max * 100)}%` }}/></div></div>)}</div>;
}

function SectionMix({ rows }) {
  return <BarList rows={rows} labelKey="label" valueKey="count" valueLabel="matérias"/>;
}

function ConnectionCard({ title, description, status, loading, setupText }) {
  return <article className="connection-card"><div className="connection-card-top"><b>{title}</b><ConnectionPill status={status} loading={loading}/></div><p>{description}</p>{setupText && <small>{setupText}</small>}</article>;
}

function publishedDay(post) {
  const raw = post.publishedAt || post.date || '';
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const match = raw.match(/(\d{1,2})\s+([a-záéíóúç]+)\s+(\d{4})/i);
  if (!match) return null;
  const months = { jan: '01', fev: '02', mar: '03', abr: '04', mai: '05', jun: '06', jul: '07', ago: '08', set: '09', out: '10', nov: '11', dez: '12' };
  const month = months[match[2].slice(0, 3).toLowerCase()];
  return month ? `${match[3]}-${month}-${match[1].padStart(2, '0')}` : null;
}

function dateWindowStart(days) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const part = type => Number(parts.find(item => item.type === type)?.value);
  const end = new Date(Date.UTC(part('year'), part('month') - 1, part('day') - 1));
  end.setUTCDate(end.getUTCDate() - days + 1);
  return end.toISOString().slice(0, 10);
}

export default function AdminDashboard({ posts, onNew, onEdit, onRemove, featuredIds = [], featuredMode = 'automatic', featuredDate = '', onToggleFeatured = () => {}, onPickDailyRandom = () => {}, onUseAutomatic = () => {} }) {
  const [days, setDays] = useState(28);
  const [articleDay, setArticleDay] = useState('');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [articleFilter, setArticleFilter] = useState('all');
  const [articleSearch, setArticleSearch] = useState('');

  const published = useMemo(() => posts.filter(post => post.status !== 'draft' && post.public !== false), [posts]);
  const drafts = posts.length - published.length;
  const publishedInPeriod = useMemo(() => {
    const start = dateWindowStart(days);
    const end = new Date();
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(end);
    const today = `${parts.find(item => item.type === 'year').value}-${parts.find(item => item.type === 'month').value}-${parts.find(item => item.type === 'day').value}`;
    const yesterday = new Date(`${today}T00:00:00Z`);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const lastDay = yesterday.toISOString().slice(0, 10);
    return published.filter(post => { const day = publishedDay(post); return day && day >= start && day <= lastDay; }).length;
  }, [published, days]);
  const withProducts = published.filter(post => post.affiliate).length;
  const sectionCounts = useMemo(() => {
    const counts = new Map();
    published.forEach(post => { const label = post.section || post.category || 'Sem editoria'; counts.set(label, (counts.get(label) || 0) + 1); });
    return [...counts.entries()].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
  }, [published]);
  const selectedFeaturedPosts = featuredIds.map(id => posts.find(post => post.id === id)).filter(Boolean);
  const featuredModeLabel = featuredMode === 'manual' ? 'Seleção manual' : featuredMode === 'daily-random' ? 'Sorteio do dia' : 'Ranking automático';
  const displayedFeaturedDate = featuredDate ? featuredDate.split('-').reverse().join('/') : 'hoje';

  useEffect(() => {
    let current = true;
    setLoading(true);
    setLoadError('');
    const params = new URLSearchParams({ days: String(days) });
    if (articleDay) params.set('date', articleDay);
    fetch(`/api/analytics?${params.toString()}`, { credentials: 'same-origin', cache: 'no-store' })
      .then(async response => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || 'Não foi possível carregar os relatórios.');
        return body;
      })
      .then(data => { if (current) setReport(data); })
      .catch(error => { if (current) setLoadError(error.message || 'Relatórios indisponíveis neste ambiente.'); })
      .finally(() => { if (current) setLoading(false); });
    return () => { current = false; };
  }, [days, articleDay, refreshKey]);

  const ga = report?.services?.ga4;
  const gsc = report?.services?.searchConsole;
  const opportunities = gsc?.opportunities || [];
  const titleForPath = path => {
    try {
      const id = decodeURIComponent(new URL(path, 'https://bits-please.vercel.app').pathname.split('/').at(-1));
      return posts.find(post => post.id === id)?.title || path;
    } catch { return path; }
  };
  const editorialRows = useMemo(() => posts.filter(post => {
    const isPublished = post.status !== 'draft' && post.public !== false;
    if (articleFilter === 'published' && !isPublished) return false;
    if (articleFilter === 'draft' && isPublished) return false;
    const query = articleSearch.trim().toLocaleLowerCase('pt-BR');
    return !query || `${post.title} ${post.section || ''} ${post.category || ''}`.toLocaleLowerCase('pt-BR').includes(query);
  }), [posts, articleFilter, articleSearch]);

  const articleManager = <section className="manage-section"><div className="manage-heading"><div><span className="kicker">CONTEÚDO</span><h2>Gerenciar matérias</h2><p>Encontre uma matéria para editar, destacar ou remover.</p></div><span>{number(editorialRows.length)} DE {number(posts.length)}</span></div><div className="article-manager-filters"><label className="article-search"><span>Buscar matéria</span><input type="search" value={articleSearch} onChange={event => setArticleSearch(event.target.value)} placeholder="Título ou editoria"/></label><label className="article-status-filter"><span>Status</span><select value={articleFilter} onChange={event => setArticleFilter(event.target.value)}><option value="all">Todas</option><option value="published">Publicadas</option><option value="draft">Rascunhos</option></select></label></div><div className="manage-list">{editorialRows.map(post => {const isFeatured = featuredIds.includes(post.id), canFeature = post.status !== 'draft' && post.public !== false;return <div className="manage-row" key={post.id}><img src={post.image} alt={post.imageAlt || post.title}/><div className="manage-info"><small>{post.section || post.category}</small><small className={post.status === 'draft' ? 'status-badge draft' : 'status-badge'}>{post.status === 'draft' ? 'RASCUNHO' : 'PUBLICADA'}</small><b>{post.title}</b><span>{post.date}</span>{post.draftNotes && <span className="draft-note">{post.draftNotes}</span>}</div><button type="button" className={`button pale featured-toggle ${isFeatured ? 'is-featured' : ''}`} disabled={!canFeature || (!isFeatured && featuredIds.length >= 3)} onClick={() => onToggleFeatured(post.id)}>{isFeatured ? 'Remover destaque' : 'Destacar na home'}</button><button className="button pale" onClick={() => onEdit(post)}>Editar</button><button className="button pale red" onClick={() => onRemove(post.id)}>Excluir</button></div>})}{!editorialRows.length && <div className="analytics-empty">Nenhuma matéria corresponde a esse filtro.</div>}</div></section>;

  return <main className="admin-page admin-dashboard">
    <div className="admin-top"><div><span className="kicker">BITS, PLEASE · CENTRAL EDITORIAL</span><h1>Dashboard</h1><p>Entenda o que traz leitores, o que eles leem e onde melhorar seu conteúdo.</p></div><div className="admin-actions"><label className="period-picker"><span>Período</span><select aria-label="Período dos relatórios" value={days} onChange={event => { setDays(Number(event.target.value)); setArticleDay(''); }}><option value="7">7 dias</option><option value="28">28 dias</option><option value="90">90 dias</option></select></label><button className="button pale" onClick={() => setRefreshKey(value => value + 1)} disabled={loading}>{loading ? 'Atualizando…' : 'Atualizar dados'}</button><button className="button dark" onClick={onNew}>＋ Nova matéria</button></div></div>

    <nav className="dashboard-tabs" aria-label="Seções do dashboard">{tabs.map(tab => <button key={tab.id} type="button" aria-current={activeTab === tab.id ? 'page' : undefined} aria-pressed={activeTab === tab.id} className={activeTab === tab.id ? 'is-active' : ''} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>)}</nav>

    {activeTab === 'overview' && <section className="dashboard-panel">
      <div className="dashboard-section-heading"><div><span className="kicker">RESUMO DO PERÍODO</span><h2>O que está acontecendo no portal</h2><p>Publicações recentes e sinais de alcance em um só lugar.</p></div></div>
      <div className="editorial-snapshot dashboard-stats"><Stat label="Matérias publicadas" value={number(published.length)} note="visíveis no portal" accent="metric-pink"/><Stat label="Novas no período" value={number(publishedInPeriod)} note={`últimos ${days} dias`}/><Stat label="Rascunhos" value={number(drafts)} note="aguardando revisão" accent="metric-cyan"/><Stat label="Cliques da Busca Google" value={gsc?.status === 'connected' ? number(gsc.summary.clicks) : '—'} note={gsc?.status === 'connected' ? `últimos ${days} dias` : 'conecte o Search Console'}/></div>
      <div className="analytics-columns overview-columns"><article className="analytics-panel"><div className="panel-title"><div><h3>Leitores por dia</h3><small>SESSÕES ORGÂNICAS · GA4</small></div><ConnectionPill status={ga?.status} loading={loading}/></div>{ga?.status === 'connected' ? <TrafficChart rows={ga.daily} mode="sessions" label="Sessões orgânicas por dia"/> : <div className="analytics-empty">{ga?.message || 'Conecte o Google Analytics para acompanhar as visitas.'}</div>}</article><article className="analytics-panel"><div className="panel-title"><div><h3>Matérias que mais recebem cliques</h3><small>BUSCA DO GOOGLE · SEARCH CONSOLE</small></div><ConnectionPill status={gsc?.status} loading={loading}/></div>{gsc?.status === 'connected' ? <DataRows rows={(gsc.topPages || []).slice(0, 5).map(item => ({ ...item, title: titleForPath(item.path) }))} kind="pages"/> : <div className="analytics-empty">{gsc?.message || 'Conecte o Search Console para ver as páginas que aparecem no Google.'}</div>}</article></div>
      <div className="overview-bottom"><article className="analytics-panel"><div className="panel-title"><div><h3>Conexões de dados</h3><small>RELATÓRIOS REAIS, SEM DADOS DE EXEMPLO</small></div></div><div className="connection-cards"><ConnectionCard title="Google Analytics 4" description="Sessões, leitores, engajamento e páginas mais vistas." status={ga?.status} loading={loading} setupText={ga?.message}/><ConnectionCard title="Google Search Console" description="Cliques, impressões, consultas e posição na Busca." status={gsc?.status} loading={loading} setupText={gsc?.message}/></div>{report?.trackingConfigured === false && <p className="tracking-warning">A medição do GA4 ainda não está ativa no site. As visitas futuras só aparecem depois de habilitar a tag.</p>}</article><article className="analytics-panel"><div className="panel-title"><div><h3>Editorias do portal</h3><small>{number(published.length)} MATÉRIAS PUBLICADAS</small></div></div><SectionMix rows={sectionCounts.slice(0, 6)}/></article></div>
    </section>}

    {activeTab === 'audience' && <section className="dashboard-panel">
      <div className="dashboard-section-heading"><div><span className="kicker">GOOGLE ANALYTICS 4</span><h2>Audiência e leitura</h2><p>Compare canais, acompanhe o engajamento e identifique as matérias lidas.</p></div><ConnectionPill status={ga?.status} loading={loading}/></div>
      {ga?.status === 'connected' ? <>{!report?.trackingConfigured && <p className="tracking-warning">A tag do GA4 ainda não foi ativada; publique novamente o site para começar a registrar as próximas visitas.</p>}<div className="metrics-grid metrics-grid-audience"><Stat label="Leitores" value={number(ga.summary.users)} note="usuários de todos os canais" accent="metric-cyan"/><Stat label="Sessões" value={number(ga.summary.sessions)} note="visitas no site"/><Stat label="Busca orgânica" value={number(ga.organic?.sessions)} note="sessões vindas da Busca" accent="metric-pink"/><Stat label="Visualizações" value={number(ga.summary.views)} note="páginas vistas"/><Stat label="Taxa de engajamento" value={percent(ga.summary.engagementRate)} note={`${number(ga.summary.engagedSessions)} sessões engajadas`}/></div><div className="analytics-columns"><article className="analytics-panel"><div className="panel-title"><div><h3>Sessões orgânicas ao longo do tempo</h3><small>VISITAS VINDAS DA BUSCA</small></div></div><TrafficChart rows={ga.daily} mode="sessions" label="Sessões orgânicas por dia"/></article><article className="analytics-panel"><div className="panel-title"><div><h3>De onde vêm os leitores</h3><small>CANAIS DE AQUISIÇÃO · SESSÕES</small></div></div><BarList rows={ga.channels || []} labelKey="channel" valueKey="sessions" valueLabel="sessões" detail={row => `${percent(row.engagementRate)} engajamento`}/></article></div><article className="analytics-panel audience-articles"><div className="panel-title article-panel-title"><div className="article-panel-heading"><h3>Matérias mais lidas</h3><small>{articleDay ? `Dados de ${articleDay.slice(8, 10)}/${articleDay.slice(5, 7)}/${articleDay.slice(0, 4)}` : `Todos os dias · últimos ${days} dias`}</small></div><div className="article-panel-filter"><label className="article-day-filter" htmlFor="analytics-article-day"><span>Filtrar por dia</span><input id="analytics-article-day" type="date" value={articleDay} min={report?.window?.startDate || undefined} max={report?.window?.endDate || undefined} onChange={event => setArticleDay(event.target.value)}/></label>{articleDay && <button type="button" className="article-day-clear" onClick={() => setArticleDay('')}>Limpar dia</button>}</div></div><DataRows rows={ga.topArticles} kind="articles"/></article></> : <div className="analytics-connect"><div className="connect-icon">↗</div><div><h3>{ga?.status === 'error' ? 'O Google Analytics precisa de atenção' : 'Conecte o GA4 para acompanhar as leituras'}</h3><p>{ga?.message || 'O painel mostrará sessões, canais de aquisição, engajamento e as matérias que recebem mais visualizações.'}</p><small>Configure a conta técnica do Google no ambiente do site para liberar os relatórios.</small></div></div>}
    </section>}

    {activeTab === 'search' && <section className="dashboard-panel">
      <div className="dashboard-section-heading"><div><span className="kicker">GOOGLE SEARCH CONSOLE</span><h2>Busca e oportunidades</h2><p>Veja quais páginas aparecem no Google e onde um ajuste pode trazer mais cliques.</p></div><ConnectionPill status={gsc?.status} loading={loading}/></div>
      {gsc?.status === 'connected' ? <><div className="metrics-grid"><Stat label="Cliques" value={number(gsc.summary.clicks)} note="visitas vindas da Busca" accent="metric-pink"/><Stat label="Impressões" value={number(gsc.summary.impressions)} note="exibições nos resultados"/><Stat label="CTR médio" value={percent(gsc.summary.ctr)} note="cliques ÷ impressões" accent="metric-cyan"/><Stat label="Posição média" value={Number(gsc.summary.position || 0).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} note="resultados da Busca"/></div><div className="analytics-columns"><article className="analytics-panel"><div className="panel-title"><div><h3>Cliques por dia</h3><small>TRÁFEGO DA BUSCA</small></div></div><TrafficChart rows={gsc.daily} mode="clicks" label="Cliques da Busca Google por dia"/></article><article className="analytics-panel"><div className="panel-title"><div><h3>Páginas com potencial de CTR</h3><small>10+ IMPRESSÕES · POSIÇÃO ATÉ 20 · CTR ABAIXO DE 4%</small></div></div>{opportunities.length ? <DataRows rows={opportunities.map(item => ({ ...item, title: titleForPath(item.path) }))} kind="pages"/> : <div className="analytics-empty">Nenhuma página corresponde a estes critérios no período.</div>}</article></div><div className="analytics-columns"><article className="analytics-panel"><div className="panel-title"><div><h3>Matérias com mais cliques</h3><small>PÁGINAS ORGÂNICAS</small></div></div><DataRows rows={(gsc.topPages || []).map(item => ({ ...item, title: titleForPath(item.path) }))} kind="pages"/></article><article className="analytics-panel"><div className="panel-title"><div><h3>Consultas que trazem leitores</h3><small>TERMOS DIGITADOS NO GOOGLE</small></div></div><DataRows rows={gsc.topQueries} kind="queries"/></article></div><article className="analytics-panel search-query-opportunities"><div className="panel-title"><div><h3>Consultas para trabalhar em novas matérias</h3><small>10+ IMPRESSÕES · POSIÇÃO ATÉ 20 · CTR ABAIXO DE 4%</small></div></div>{gsc.queryOpportunities?.length ? <DataRows rows={gsc.queryOpportunities} kind="queries"/> : <div className="analytics-empty">Ainda não há consultas suficientes com estes sinais neste período.</div>}</article><p className="analytics-footnote">O Search Console pode levar alguns dias para consolidar os dados. A oportunidade indica consultas ou páginas vistas, em média, nas posições 1 a 20 e com CTR menor que 4%.</p></> : <div className="analytics-connect"><div className="connect-icon">⌕</div><div><h3>{gsc?.status === 'error' ? 'O Search Console precisa de atenção' : 'Conecte o Search Console para ver os dados'}</h3><p>{gsc?.message || 'O relatório reúne cliques, impressões, consultas e páginas com potencial de melhorar título ou descrição.'}</p><small>Configure o acesso de leitura da conta técnica no ambiente do site.</small></div></div>}
    </section>}

    {activeTab === 'editorial' && <section className="dashboard-panel">
      <div className="dashboard-section-heading"><div><span className="kicker">PRODUÇÃO E ORGANIZAÇÃO</span><h2>Editorial</h2><p>Acompanhe o ritmo de publicação, o equilíbrio das editorias e organize a página inicial.</p></div></div>
      <div className="editorial-snapshot dashboard-stats"><Stat label="Matérias publicadas" value={number(published.length)} note="visíveis no portal" accent="metric-pink"/><Stat label="Publicadas no período" value={number(publishedInPeriod)} note={`últimos ${days} dias`}/><Stat label="Rascunhos" value={number(drafts)} note="aguardando revisão" accent="metric-cyan"/><Stat label="Com recomendação" value={`${number(withProducts)} / ${number(published.length)}`} note="matérias com produto"/></div>
      <div className="analytics-columns editorial-overview"><article className="analytics-panel"><div className="panel-title"><div><h3>Matérias por editoria</h3><small>COMPOSIÇÃO DO CONTEÚDO PUBLICADO</small></div></div><SectionMix rows={sectionCounts}/></article><article className="analytics-panel"><div className="panel-title"><div><h3>Ritmo de publicação</h3><small>MATÉRIAS PUBLICADAS NO RECORTE</small></div></div><div className="publication-highlight"><strong>{number(publishedInPeriod)}</strong><span>matérias nos últimos {days} dias</span><small>Considera a data de publicação registrada em cada matéria.</small></div></article></div>
      <section className="featured-manager" aria-labelledby="featured-manager-title"><div className="featured-manager-header"><div><span className="kicker">HOME DO PORTAL</span><h2 id="featured-manager-title">Matérias em destaque</h2><p>Escolha até três matérias ou use o sorteio diário.</p></div><div className="featured-manager-actions"><span className="featured-manager-state">{featuredModeLabel} · {displayedFeaturedDate}</span><button type="button" className="button pale" onClick={onUseAutomatic} disabled={featuredMode === 'automatic'}>Usar ranking automático</button><button type="button" className="button dark" onClick={onPickDailyRandom}>Sortear para hoje</button></div></div><div className="featured-manager-current" aria-live="polite">{selectedFeaturedPosts.length ? selectedFeaturedPosts.map((post, index) => <div className="featured-manager-item" key={post.id}><strong>0{index + 1}</strong><span>{post.title}</span></div>) : <p>Nenhuma matéria selecionada.</p>}</div><small className="featured-manager-note">O sorteio usa a data de hoje no fuso de São Paulo e permanece igual durante o dia. A seleção fica salva neste navegador.</small></section>
      {articleManager}
    </section>}

    {report?.missing?.length > 0 && activeTab === 'overview' && <section className="analytics-setup-guide"><div className="connect-icon">＋</div><div><span className="kicker">CONFIGURAÇÃO NECESSÁRIA</span><h2>Falta liberar o acesso aos dados do Google</h2><p>O painel está preparado para buscar dados reais. Para ativar a conexão, falta:</p><ul>{report.missing.map(name => <li key={name}>{setupLabels[name] || name}</li>)}</ul><div className="setup-links"><a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer">Google Cloud ↗</a><a href="https://analytics.google.com/" target="_blank" rel="noreferrer">Google Analytics ↗</a><a href="https://search.google.com/search-console/" target="_blank" rel="noreferrer">Search Console ↗</a></div><small>A chave da conta técnica deve ficar guardada como variável secreta no ambiente do site. Não cole a chave neste painel nem no chat.</small></div></section>}
    {(loading || loadError || (!report?.configured && !loading)) && <p className="analytics-footnote">{loading ? 'Atualizando relatórios…' : loadError ? `${loadError} Verifique se os relatórios estão disponíveis no ambiente publicado.` : 'A conexão ainda não está completa. Nenhum dado de exemplo é exibido.'}</p>}
    <form method="post" action="/api/logout"><button className="button pale">Sair</button></form><a className="back" href="/">← Voltar ao portal</a>
  </main>;
}
