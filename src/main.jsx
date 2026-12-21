import React,{useEffect,useState}from'react';
import{createRoot}from'react-dom/client';
import'./style.css';
import'./editorial-quality.css';
import { GA4_MEASUREMENT_ID } from './analyticsConfig.js';

import { initialPosts, mockPostIds } from './articles.js';
import { editorialUpdates } from './editorialUpdates.js';
import { applyPublicationMedia } from './editorial/publicationMedia.js';
import { applyAffiliateCatalog } from './editorial/affiliateCatalog.js';
import { retiredEditorialPostIds } from './editorial/curation.js';
import { labelResearchReview } from './editorial/reviewMethod.js';
import { applyReviewedPublicationApprovals, noProductPublicationIds, reviewedPublicationIds } from './editorial/publicationApprovals.js';
import { preparePublicationStatus as resolvePublicationStatus, publicationIssues } from './editorial/publicationStatus.js';
import AdminDashboard from './AdminDashboard.jsx';
import AmazonOffer from './AmazonOffer.jsx';
import { completeGeneratedMedia20261117 } from './editorial/generatedMedia20261117.js';
const allEditorialPosts=applyReviewedPublicationApprovals(applyAffiliateCatalog(applyPublicationMedia([...editorialUpdates,...initialPosts])).filter(post=>!retiredEditorialPostIds.has(post.id))).map(labelResearchReview);
const legacyPostIds=new Set(initialPosts.map(post=>post.id));
function preparePublicationStatus(post){return resolvePublicationStatus(post,legacyPostIds)}
const editorialTimeZone='America/Sao_Paulo';
function saoPauloDate(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:editorialTimeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const get=type=>parts.find(part=>part.type===type)?.value;return `${get('year')}-${get('month')}-${get('day')}`}
function publishedDay(post){const raw=post.publishedAt||post.date||'';if(/^\d{4}-\d{2}-\d{2}/.test(raw))return raw.slice(0,10);const match=raw.match(/(\d{1,2})\s+([a-záéíóúç]+)\s+(\d{4})/i);if(!match)return null;const months={jan:'01',fev:'02',mar:'03',abr:'04',mai:'05',jun:'06',jul:'07',ago:'08',set:'09',out:'10',nov:'11',dez:'12'};const month=months[match[2].slice(0,3).toLowerCase()];return month?`${match[3]}-${month}-${match[1].padStart(2,'0')}`:null}
function storyRelevance(post,today){if(post.status==='draft'||post.public===false)return -Infinity;const day=publishedDay(post),age=day?Math.max(0,Math.floor((Date.parse(`${today}T12:00:00-03:00`)-Date.parse(`${day}T12:00:00-03:00`))/86400000)):null;const freshness=age===null?0:Math.max(0,18-age*2);if(post.relevanceDate===today&&Number.isFinite(Number(post.relevanceScore)))return Math.max(0,Math.min(100,Number(post.relevanceScore)))+freshness/100;return freshness}
function rankedStoriesForDay(posts,today=saoPauloDate()){return posts.filter(post=>post.status!=='draft'&&post.public!==false).map((post,index)=>({post,index,score:storyRelevance(post,today),day:publishedDay(post)||''})).sort((a,b)=>b.score-a.score||b.day.localeCompare(a.day)||a.index-b.index).map(item=>item.post)}
function topStoriesForDay(posts,today=saoPauloDate()){return rankedStoriesForDay(posts,today).slice(0,3)}
function otherHighlightsForDay(posts,carouselStories,today=saoPauloDate()){const carouselIds=new Set(carouselStories.map(post=>post.id));return rankedStoriesForDay(posts,today).filter(post=>!carouselIds.has(post.id)).slice(0,5)}
const featuredSelectionStorageKey='bitsplease_featured_selection_v1';
function readFeaturedSelection(){try{return JSON.parse(localStorage.getItem(featuredSelectionStorageKey))||null}catch{return null}}
function dailyRandomFeaturedIds(posts,today){
 const candidates=posts.filter(post=>post.status!=='draft'&&post.public!==false).map(post=>post.id).sort();
 let state=2166136261;
 for(const character of `${today}|${candidates.join('|')}`){state^=character.charCodeAt(0);state=Math.imul(state,16777619)}
 const random=()=>{state=(state+0x6D2B79F5)|0;let value=state;value=Math.imul(value^(value>>>15),value|1);value^=value+Math.imul(value^(value>>>7),value|61);return((value^(value>>>14))>>>0)/4294967296};
 for(let index=candidates.length-1;index>0;index--){const swap=Math.floor(random()*(index+1));[candidates[index],candidates[swap]]=[candidates[swap],candidates[index]]}
 return candidates.slice(0,3);
}
function featuredIdsForDay(posts,selection,today=saoPauloDate()){
 const publishedIds=new Set(posts.filter(post=>post.status!=='draft'&&post.public!==false).map(post=>post.id));
 const ids=Array.isArray(selection?.ids)?[...new Set(selection.ids.filter(id=>publishedIds.has(id)))].slice(0,3):[];
 if(selection?.mode==='manual'&&ids.length)return ids;
 if(selection?.mode==='daily-random')return selection.date===today&&ids.length?ids:dailyRandomFeaturedIds(posts,today);
 return topStoriesForDay(posts,today).map(post=>post.id);
}
function readPosts(){
 try{
  const saved=JSON.parse(localStorage.getItem('orbita_posts'));
  if(!Array.isArray(saved)){
   localStorage.setItem('bitsplease_affiliate_migration_v1','1');
   localStorage.setItem('bitsplease_topic_images_migration_v1','1');
   localStorage.setItem('bitsplease_gta_vi_console_article_migration_v1','1');
   return allEditorialPosts.map(preparePublicationStatus);
  }
  let clean=saved.filter(p=>!mockPostIds.has(p.id)&&!retiredEditorialPostIds.has(p.id));
  let needsSave=false;
  if(clean.some(p=>p.id==='review-supertuxkart-1-5')){clean=clean.filter(p=>p.id!=='review-supertuxkart-1-5');needsSave=true}
  const seeds=new Map(allEditorialPosts.map(p=>[p.id,p]));
  if(!localStorage.getItem('bitsplease_media_affiliate_20261124_v1')){
   const fields=['image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','imageResearch','affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','draftNotes'];
   clean=clean.map(post=>{
    const seed=seeds.get(post.id);
    if(!seed?.imageResearch?.assets?.length||post.status==='published')return post;
    const sources=[...(post.sources||[]).filter(source=>!(seed.sources||[]).some(item=>item.url===source.url)),...(seed.sources||[])];
    needsSave=true;
    return {...post,...Object.fromEntries(fields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]])),sources,status:post.status||'draft'};
   });
   localStorage.setItem('bitsplease_media_affiliate_20261124_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261124_v1')){
   const publishFields=['title','category','section','tag','excerpt','body','status','date','publishedAt','seoTitle','seoDescription','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','editorialPendingNotes','sources','relevanceDate','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals','relevanceUpdatedAt'];
   const publishSeeds=allEditorialPosts.filter(post=>post.publishedAt==='2026-11-24'&&post.id.endsWith('-20261124')&&post.imageResearch?.assets?.length===2&&post.affiliate);
   for(const seed of publishSeeds){
    const existingIndex=clean.findIndex(post=>post.id===seed.id),existing=existingIndex>=0?clean[existingIndex]:{};
    const merged={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    const issues=publicationIssues(merged);
    const next=issues.length?{...merged,status:'draft',draftNotes:`Não publicado: ${issues.join('; ')}.`}:{...merged,status:'published'};
    if(!issues.length)delete next.draftNotes;
    if(existingIndex>=0)clean[existingIndex]=next;else clean.push(next);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_daily_20261124_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_nioh_game_amazon_20261125_v1')){
   const seed=seeds.get('nioh-3-review-research-20261125'),existingIndex=clean.findIndex(post=>post.id===seed?.id);
   if(seed&&existingIndex>=0){
    const existing=clean[existingIndex],fields=['affiliate','affiliateLinkType','affiliateResearch','productName','productPitch'];
    const sources=[...(existing.sources||[]).filter(source=>!source.label?.startsWith('Amazon Brasil —')),...(seed.sources||[]).filter(source=>source.label?.startsWith('Amazon Brasil —'))];
    const merged={...existing,...Object.fromEntries(fields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]])),sources,status:seed.status};
    const issues=publicationIssues(merged);
    const next=issues.length?{...merged,status:'draft',draftNotes:`Não publicado: ${issues.join('; ')}.`}:{...merged,status:'published'};
    if(!issues.length)delete next.draftNotes;
    clean[existingIndex]=next;needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_nioh_game_amazon_20261125_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_editorial_images_20261123_v1')){
   const fields=['image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','draftNotes'];
   clean=clean.map(p=>{
    const seed=seeds.get(p.id);
    if(seed?.relevanceDate!=='2026-11-23'||!seed.imageResearch?.assets?.length)return p;
    needsSave=true;
    return {...p,...Object.fromEntries(fields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
   });
   localStorage.setItem('bitsplease_editorial_images_20261123_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261123_v1')){
   const publishFields=['title','category','section','tag','excerpt','body','status','date','publishedAt','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','affiliateResearch','editorialPendingNotes','sources','relevanceDate','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals','relevanceUpdatedAt'];
   const publishSeeds=allEditorialPosts.filter(post=>post.relevanceDate==='2026-11-23'&&post.publicationApproval?.allowWithoutAffiliate===true);
   for(const seed of publishSeeds){
    const existingIndex=clean.findIndex(post=>post.id===seed.id),existing=existingIndex>=0?clean[existingIndex]:{};
    const published={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    delete published.draftNotes;
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_daily_20261123_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_affiliate_links_20261123_v1')){
   const offerIds=new Set([
    'darkest-dungeon-2-butcher-asylum-dlc-2027',
    'sea-of-thieves-update-392-arquivos-menores',
    'review-goat-simulator-3-ticket-dizzyworld-pesquisa',
    'review-007-first-light-pesquisa-2026',
   ]);
   clean=clean.map(post=>{
    if(!offerIds.has(post.id))return post;
    const seed=seeds.get(post.id);
    if(!seed?.affiliate)return post;
    const source=seed.sources?.find(item=>item.label==='Amazon Brasil — produto recomendado');
    const sources=[...(post.sources||[]).filter(item=>item.label!=='Amazon Brasil — produto recomendado'),...(source?[source]:[])];
    const publishFields=['title','category','section','tag','excerpt','body','date','publishedAt','seoTitle','seoDescription','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','relevanceDate','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals','relevanceUpdatedAt','affiliate','productName','productPitch','affiliateLinkType','affiliateResearch','publicationApproval','editorialPendingNotes'];
    const updated={...post,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]])),sources,status:'published'};
    delete updated.draftNotes;
    needsSave=true;
    return updated;
   });
   localStorage.setItem('bitsplease_affiliate_links_20261123_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_affiliate_migration_v1')){
   clean=clean.map(p=>{const seed=seeds.get(p.id);return seed&&!p.affiliate&&seed.affiliate?{...p,affiliate:seed.affiliate,productName:seed.productName}:p});
   localStorage.setItem('bitsplease_affiliate_migration_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_topic_images_migration_v1')){
   const oldImageIds=['photo-1533929736458-ca588d08c8be','photo-1606144042614-b2417e99c4e3','photo-1511512578047-dfb367046420','photo-1535223289827-42f1e9919769'];
   clean=clean.map(p=>{const seed=seeds.get(p.id);return seed&&oldImageIds.some(id=>p.image?.includes(id))?{...p,image:seed.image,imageAlt:seed.imageAlt,imageSource:seed.imageSource,imageSourceUrl:seed.imageSourceUrl}:p});
   localStorage.setItem('bitsplease_topic_images_migration_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_researched_affiliate_links_v1')){
   clean=clean.map(p=>{const seed=seeds.get(p.id);if(!seed?.affiliate||p.affiliate)return p;needsSave=true;return {...p,affiliate:seed.affiliate,productName:seed.productName,productPitch:seed.productPitch,sources:[...(p.sources||[]),...(seed.sources||[]).filter(src=>!(p.sources||[]).some(old=>old.url===src.url))]}});
   localStorage.setItem('bitsplease_researched_affiliate_links_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_gta_vi_console_article_migration_v1')){
   const previousId='gta-v-ps5-pre-vendas',correctedPost=initialPosts.find(p=>p.id==='gta-vi-ps5-pre-vendas'),previousIndex=clean.findIndex(p=>p.id===previousId);
   if(previousIndex>=0&&correctedPost){clean=clean.filter(p=>p.id!==previousId&&p.id!==correctedPost.id);clean.splice(Math.min(previousIndex,clean.length),0,correctedPost);needsSave=true}
   localStorage.setItem('bitsplease_gta_vi_console_article_migration_v1','1');
  }
  if(!localStorage.getItem('bitsplease_gta_vi_ps5_image_migration_v1')){
   const correctedPost=initialPosts.find(p=>p.id==='gta-vi-ps5-pre-vendas');
   if(correctedPost){clean=clean.map(p=>p.id===correctedPost.id&&p.image==='/images/gta-vi-jason-lucia.jpg'?{...p,image:correctedPost.image,imageAlt:correctedPost.imageAlt,imageSource:correctedPost.imageSource,imageSourceUrl:correctedPost.imageSourceUrl}:p);needsSave=true}
   localStorage.setItem('bitsplease_gta_vi_ps5_image_migration_v1','1');
  }
  if(!localStorage.getItem('bitsplease_switch_affiliate_product_image_v1')){
   const switchSeed=initialPosts.find(p=>p.id==='switch-2-microsd-express-guia');
   if(switchSeed){clean=clean.map(p=>p.id===switchSeed.id?{...p,affiliate:p.affiliate||switchSeed.affiliate,productName:p.productName||switchSeed.productName,productPitch:p.productPitch||switchSeed.productPitch,productImage:p.productImage||switchSeed.productImage,sources:[...(p.sources||[]),...switchSeed.sources.filter(s=>!(p.sources||[]).some(old=>old.url===s.url))]}:p);needsSave=true}
   localStorage.setItem('bitsplease_switch_affiliate_product_image_v1','1');
  }
  if(!localStorage.getItem('bitsplease_requiem_xbox_offer_v1')){
   const requiemSeed=editorialUpdates.find(p=>p.id==='review-resident-evil-requiem-2026');
   if(requiemSeed){
    clean=clean.map(p=>p.id!==requiemSeed.id?p:{...p,affiliate:requiemSeed.affiliate,productName:requiemSeed.productName,productPitch:requiemSeed.productPitch,productImage:undefined,body:(p.body||'').replace('A oferta indicada é a edição de PS5;','A oferta indicada é a edição de Xbox Series X;'),draftNotes:requiemSeed.draftNotes,sources:[...(p.sources||[]).filter(s=>!s.url.includes('B0G1MGRFYT')),...requiemSeed.sources.filter(s=>s.url.includes('B0G1MGRFYT'))]});
    needsSave=true;
   }
   localStorage.setItem('bitsplease_requiem_xbox_offer_v1','1');
  }
  if(!localStorage.getItem('bitsplease_amazon_button_without_image_v1')){
   const requiemId='review-resident-evil-requiem-2026';
   clean=clean.map(p=>{
    if(p.id!==requiemId)return p;
    const updated={...p,status:'published'};
    delete updated.draftNotes;
    const issues=publicationIssues(updated);
    return issues.length?{...updated,status:'draft',draftNotes:`Falta: ${issues.join('; ')}.`}:updated;
   });
   needsSave=true;
   localStorage.setItem('bitsplease_amazon_button_without_image_v1','1');
  }
  if(!localStorage.getItem('bitsplease_rdr2_user_images_v1')){
   const rdr2Seed=editorialUpdates.find(p=>p.id==='review-red-dead-redemption-2-2026');
   if(rdr2Seed){clean=clean.map(p=>p.id!==rdr2Seed.id?p:{...p,image:rdr2Seed.image,imageAlt:rdr2Seed.imageAlt,imageSource:rdr2Seed.imageSource,imageSourceUrl:rdr2Seed.imageSourceUrl,imageLicense:'',imageLicenseUrl:'',inlineImage:rdr2Seed.inlineImage,additionalImages:rdr2Seed.additionalImages,draftNotes:rdr2Seed.draftNotes});needsSave=true}
   localStorage.setItem('bitsplease_rdr2_user_images_v1','1');
  }
  for(const id of ['warhammer-survivors-primeiros-passos-gitz','football-manager-27-patch-lancamento-proximas-correcoes','thronefall-craaghelm-expansao-jogo-base','xbox-cloud-gaming-limites-brasil-assinantes','escape-academy-2-coop-sem-cronometro','skyrim-15-anos-creation-bundle-edicoes']){
   const key=`bitsplease_supplied_images_${id}_v1`,seed=seeds.get(id);
   if(seed&&!localStorage.getItem(key)){
    const fields=['image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','pendingInlineImage','imageResearch','draftNotes'];
    const update=Object.fromEntries(fields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]));
    clean=clean.map(p=>p.id===id?{...p,...update}:p);needsSave=true;
    localStorage.setItem(key,'1');
   }
  }
  if(!localStorage.getItem('bitsplease_sonic_pico_park_supplied_images_v1')){
   const sonicSeed=seeds.get('sonic-pico-park-cooperativo-plataformas');
   if(sonicSeed){clean=clean.map(p=>p.id!==sonicSeed.id?p:{...p,image:sonicSeed.image,imageAlt:sonicSeed.imageAlt,imageSource:sonicSeed.imageSource,imageSourceUrl:sonicSeed.imageSourceUrl,imageLicense:sonicSeed.imageLicense,imageLicenseUrl:sonicSeed.imageLicenseUrl,inlineImage:sonicSeed.inlineImage,imageResearch:sonicSeed.imageResearch,draftNotes:sonicSeed.draftNotes});needsSave=true}
   localStorage.setItem('bitsplease_sonic_pico_park_supplied_images_v1','1');
  }
  if(!localStorage.getItem('bitsplease_metaphor_supplied_images_v1')){
   const metaphorSeed=seeds.get('review-metaphor-refantazio-pesquisa-2026');
   if(metaphorSeed){clean=clean.map(p=>p.id!==metaphorSeed.id?p:{...p,image:metaphorSeed.image,imageAlt:metaphorSeed.imageAlt,imageSource:metaphorSeed.imageSource,imageSourceUrl:metaphorSeed.imageSourceUrl,imageLicense:metaphorSeed.imageLicense,imageLicenseUrl:metaphorSeed.imageLicenseUrl,inlineImage:metaphorSeed.inlineImage,imageResearch:metaphorSeed.imageResearch,draftNotes:metaphorSeed.draftNotes});needsSave=true}
   localStorage.setItem('bitsplease_metaphor_supplied_images_v1','1');
  }
  clean=clean.map(p=>{const seed=seeds.get(p.id);if(!seed?.relevanceDate)return p;const newerDay=!p.relevanceDate||seed.relevanceDate>p.relevanceDate;const newerAssessment=seed.relevanceDate===p.relevanceDate&&seed.relevanceUpdatedAt&&(!p.relevanceUpdatedAt||seed.relevanceUpdatedAt>p.relevanceUpdatedAt);if(!newerDay&&!newerAssessment)return p;needsSave=true;return {...p,relevanceDate:seed.relevanceDate,relevanceScore:seed.relevanceScore,relevanceReason:seed.relevanceReason,relevanceSignals:seed.relevanceSignals,relevanceUpdatedAt:seed.relevanceUpdatedAt}});
   if(!localStorage.getItem('bitsplease_editorial_20261119_v1')){
    const launchReview=seeds.get('review-binding-of-isaac-repentance-plus-20261119');
    if(launchReview&&!clean.some(post=>post.id===launchReview.id)){clean.push(preparePublicationStatus(launchReview));needsSave=true}
    localStorage.setItem('bitsplease_editorial_20261119_v1','1');
    needsSave=true;
   }
  if(!localStorage.getItem('bitsplease_editorial_20261121_v1')){
   for(const seed of allEditorialPosts.filter(post=>post.relevanceDate==='2026-11-21'&&post.publishedAt==='2026-11-21')){
    if(clean.some(post=>post.id===seed.id))continue;
    clean.push(preparePublicationStatus(seed));needsSave=true;
   }
   localStorage.setItem('bitsplease_editorial_20261121_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_all_drafts_20261119_v1')){
   const publishIds=new Set([
    'review-binding-of-isaac-repentance-plus-20261119',
    'review-enshrouded-10-construcao-pesquisa',
    'game-pass-novembro-wave-2-planos-saidas',
    'mega-man-dual-override-cleanser-man-concurso',
    'rivals-aether-ii-burnette-gratuita-dezembro',
    'dragon-ball-fighterz-balanceamento-anunciado-sem-data',
    'netcode-warriors-ps5-pc-2027-rollback',
    'machine-party-consoles-26-novembro',
    'grammy-2027-cinco-trilhas-jogos-indicadas',
    'tarkov-nova-ia-primeiro-semestre-2027',
    'monster-hunter-stories-3-xbox-pc-play-anywhere',
    'black-forest-games-independente-third-signal-2026',
   ]);
   const fields=['title','category','section','tag','excerpt','body','status','date','publishedAt','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','affiliate','productName','productPitch','affiliateLinkType','affiliateResearch','relatedOffers','sources'];
   for(const id of publishIds){
    const seed=seeds.get(id);
    if(!seed)continue;
    const existingIndex=clean.findIndex(post=>post.id===id);
    const existing=existingIndex>=0?clean[existingIndex]:{};
    const updated={...existing,...Object.fromEntries(fields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]])),status:'published',date:seed.date||'19 nov 2026',publishedAt:seed.publishedAt||'2026-11-19'};
    delete updated.draftNotes;
    const issues=publicationIssues(updated);
    if(issues.length){updated.status='draft';updated.draftNotes=`Falta: ${issues.join('; ')}.`}
    if(existingIndex>=0)clean[existingIndex]=updated;else clean.push(updated);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_all_drafts_20261119_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261112_v1')){
   clean=clean.map(p=>{
    const seed=seeds.get(p.id),approval=seed?.publicationApproval;
    if(!approval||p.image!==approval.coverImage||p.inlineImage?.image!==approval.bodyImage)return p;
    const {draftNotes,...published}=p;
    needsSave=true;
    return {...published,status:'published',publishedAt:seed.publishedAt,publicationApproval:approval,editorialPendingNotes:seed.editorialPendingNotes};
   });
   localStorage.setItem('bitsplease_publish_daily_20261112_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_wolfenstein_3_user_images_v1')){
   const wolfSeed=seeds.get('wolfenstein-3-producao-machinegames-confirmada');
   if(wolfSeed){
    clean=clean.map(p=>p.id!==wolfSeed.id?p:{...p,image:wolfSeed.image,imageAlt:wolfSeed.imageAlt,imageSource:wolfSeed.imageSource,imageSourceUrl:wolfSeed.imageSourceUrl,imageLicense:wolfSeed.imageLicense,imageLicenseUrl:wolfSeed.imageLicenseUrl,inlineImage:wolfSeed.inlineImage,imageResearch:wolfSeed.imageResearch,draftNotes:wolfSeed.draftNotes});
    needsSave=true;
   }
   localStorage.setItem('bitsplease_wolfenstein_3_user_images_v1','1');
  }
  if(!localStorage.getItem('bitsplease_publish_reviewed_drafts_20261113_v1')){
   clean=clean.map(p=>{
    const seed=seeds.get(p.id);
    if(!seed?.publicationApproval||p.status!=='draft')return p;
    needsSave=true;
    return {...p,...seed,status:'published',date:'13 nov 2026',publishedAt:'2026-11-13'};
   });
   localStorage.setItem('bitsplease_publish_reviewed_drafts_20261113_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261115_v1')){
   const approvedIds=new Set(['review-modern-warfare-4-pesquisa-2026','game-pass-essential-oito-classicos-novembro-15','fable-deepwood-gameplay-limites-previa','path-of-exile-3300b-hotfix-recoup','marathon-symbiosis-expedition-semana-gratuita','game-awards-2026-indicados-calendario','worlds-2026-blg-gen-g-titulo','dragon-quest-rpg-mobile-beta-2027','valhalla-new-game-plus-ps5-pro-2026','arc-raiders-frozen-trail-17-milhoes-contexto']);
   clean=clean.map(p=>{
    const seed=seeds.get(p.id);
    if(!approvedIds.has(p.id)||!seed?.publicationApproval)return p;
    const published={...p,status:'published',date:seed.date,publishedAt:seed.publishedAt,image:seed.image,imageAlt:seed.imageAlt,imageSource:seed.imageSource,imageSourceUrl:seed.imageSourceUrl,imageLicense:seed.imageLicense,imageLicenseUrl:seed.imageLicenseUrl,inlineImage:seed.inlineImage,imageResearch:seed.imageResearch,affiliateResearch:seed.affiliateResearch,publicationApproval:seed.publicationApproval,editorialPendingNotes:seed.editorialPendingNotes};
    delete published.draftNotes;
    needsSave=true;
    return published;
   });
   localStorage.setItem('bitsplease_publish_daily_20261115_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261116_v1')){
   const todaysSeeds=allEditorialPosts.filter(p=>p.relevanceDate==='2026-11-16');
   const existingIds=new Set(clean.map(p=>p.id));
   for(const seed of todaysSeeds){
    if(existingIds.has(seed.id))continue;
    clean.push(seed);
    existingIds.add(seed.id);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_daily_20261116_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_affiliate_catalog_cta_20261116_v1')){
   const publishedWithoutProductPhoto=new Set(['ps5-ssd-m2-escolha-instalacao','monitor-gamer-hz-vrr-guia','pc-gamer-equilibrar-cpu-gpu','retrocompatibilidade-preservacao-games','review-red-dead-redemption-2-2026']);
   clean=clean.map(post=>{
    const seed=seeds.get(post.id);
    if(!seed)return post;
    const hasOffer=Boolean(seed.affiliate&&seed.productName);
    const productSource=(seed.sources||[]).filter(source=>source.label==='Amazon Brasil — produto recomendado');
    const mergedSources=[...(post.sources||[]).filter(source=>source.label!=='Amazon Brasil — produto recomendado'),...productSource];
    const updated=hasOffer?{
     ...post,
     affiliate:seed.affiliate,
     productName:seed.productName,
     productPitch:seed.productPitch,
     affiliateLinkType:seed.affiliateLinkType,
     affiliateResearch:seed.affiliateResearch,
     productImage:seed.productImage,
     sources:mergedSources,
    }:post;
    if(post.id==='review-red-dead-redemption-2-2026'){
     Object.assign(updated,{image:seed.image,imageAlt:seed.imageAlt,imageSource:seed.imageSource,imageSourceUrl:seed.imageSourceUrl,imageLicense:seed.imageLicense,imageLicenseUrl:seed.imageLicenseUrl,inlineImage:seed.inlineImage,additionalImages:seed.additionalImages,publicationApproval:seed.publicationApproval,status:'published'});
     delete updated.draftNotes;
     needsSave=true;
    }else if(publishedWithoutProductPhoto.has(post.id)){
     updated.status='published';
     delete updated.draftNotes;
     needsSave=true;
    }
    if(hasOffer)needsSave=true;
    return updated;
   });
   localStorage.setItem('bitsplease_affiliate_catalog_cta_20261116_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_affiliate_daily_20261117_v2')){
   const dailyAffiliateIds=new Set([
    'xbox-black-friday-2026-calendario-regiao',
    'ffxiv-road-evercold-30-dias-condicoes',
    'aphelion-game-pass-premium-17-novembro',
    'nintendo-eshop-presentes-grupo-familiar-regiao',
    'guild-saga-ps5-maio-2027-combate',
    'rangers-path-xbox-17-novembro-parque',
    'nba-2k27-vice-city-season-3-gta-beneficios',
    'review-star-wars-galactic-racer-pesquisa-2026',
    'outer-worlds-2-side-effects-respec-dlc',
   ]);
   clean=clean.map(post=>{
    if(!dailyAffiliateIds.has(post.id))return post;
    const seed=seeds.get(post.id);
    if(!seed?.affiliate||post.affiliate&&post.affiliate!==seed.affiliate)return post;
    const productSource=(seed.sources||[]).filter(source=>source.label==='Amazon Brasil — produto recomendado');
    const mergedSources=[...(post.sources||[]).filter(source=>source.label!=='Amazon Brasil — produto recomendado'),...productSource];
    const draftNotes=(post.draftNotes||'').replace(
     'Falta confirmar oferta Amazon pertinente e destino com a tag do portal.',
     seed.affiliateLinkType==='search'
      ? 'Busca Amazon pertinente adicionada com a tag do portal; conferir edição, preço e disponibilidade.'
      : 'Oferta Amazon pertinente adicionada com link direto e a tag do portal.'
    );
    if(post.affiliate===seed.affiliate&&post.draftNotes===draftNotes&&post.productName===seed.productName&&post.affiliateResearch?.checkedAt==='2026-11-17')return post;
    needsSave=true;
    return {...post,affiliate:post.affiliate||seed.affiliate,productName:seed.productName,productPitch:seed.productPitch,affiliateLinkType:seed.affiliateLinkType,affiliateResearch:seed.affiliateResearch,productImage:seed.productImage,sources:mergedSources,draftNotes};
   });
   localStorage.setItem('bitsplease_affiliate_daily_20261117_v2','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_affiliate_daily_20261118_v1')){
   const dailyAffiliateIds=new Set([
    'game-pass-novembro-wave-2-planos-saidas',
    'mega-man-dual-override-cleanser-man-concurso',
    'rivals-aether-ii-burnette-gratuita-dezembro',
    'dragon-ball-fighterz-balanceamento-anunciado-sem-data',
    'netcode-warriors-ps5-pc-2027-rollback',
    'grammy-2027-cinco-trilhas-jogos-indicadas',
    'monster-hunter-stories-3-xbox-pc-play-anywhere',
   ]);
   clean=clean.map(post=>{
    if(!dailyAffiliateIds.has(post.id))return post;
    const seed=seeds.get(post.id);
    if(!seed?.affiliate)return post;
    const productSource=(seed.sources||[]).filter(source=>source.label==='Amazon Brasil — produto recomendado');
    const mergedSources=[...(post.sources||[]).filter(source=>source.label!=='Amazon Brasil — produto recomendado'),...productSource];
    const draftNotes=post.status==='published'?'':(post.draftNotes||seed.draftNotes||'').replace(
     'Falta oferta Amazon pertinente com destino verificado.',
     'Busca Amazon pertinente adicionada com tag do portal; conferir edição e disponibilidade.'
    );
    if(post.affiliate===seed.affiliate&&post.draftNotes===(draftNotes||undefined)&&post.productName===seed.productName&&post.affiliateResearch?.checkedAt===seed.affiliateResearch?.checkedAt&&!post.productImage)return post;
    needsSave=true;
    const updated={...post,affiliate:seed.affiliate,productName:seed.productName,productPitch:seed.productPitch,affiliateLinkType:seed.affiliateLinkType,affiliateResearch:seed.affiliateResearch,sources:mergedSources,draftNotes};
    if(!draftNotes)delete updated.draftNotes;
    delete updated.productImage;
    return updated;
   });
   localStorage.setItem('bitsplease_affiliate_daily_20261118_v1','1');
   needsSave=true;
  }
  clean=clean.map(post=>{const updated=completeGeneratedMedia20261117(post);if(updated!==post)needsSave=true;return updated});
  if(!localStorage.getItem('bitsplease_publish_daily_seo_20261117_v1')){
   const publishSeeds=allEditorialPosts.filter(post=>post.relevanceDate==='2026-11-17'&&post.status==='published'&&post.publicationApproval?.explicitUserAuthorization===true);
   const existingIds=new Set(clean.map(post=>post.id));
   for(const seed of publishSeeds){if(existingIds.has(seed.id))continue;clean.push(seed);existingIds.add(seed.id);needsSave=true}
   const publishIds=new Set(publishSeeds.map(post=>post.id));
   clean=clean.map(post=>{
    if(!publishIds.has(post.id))return post;
    const seed=seeds.get(post.id);
    if(!seed?.publicationApproval)return post;
    const fields=['status','date','publishedAt','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','imageResearch','affiliate','productName','productPitch','affiliateLinkType','affiliateResearch','productImage','sources'];
    const merged={...post,...Object.fromEntries(fields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    delete merged.draftNotes;
    needsSave=true;
    return merged;
   });
   localStorage.setItem('bitsplease_publish_daily_seo_20261117_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_candy_crush_20261117_v1')){
   const candyId='candy-crush-xbox-25-game-on-musica',seed=seeds.get(candyId);
   if(seed?.publicationApproval){
    const existingIndex=clean.findIndex(post=>post.id===candyId);
    const existing=existingIndex>=0?clean[existingIndex]:seed;
    const fields=['status','date','publishedAt','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','imageResearch','affiliateResearch','sources'];
    const published={...existing,...Object.fromEntries(fields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    for(const field of ['affiliate','productName','productPitch','affiliateLinkType','productImage','draftNotes'])delete published[field];
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_candy_crush_20261117_v1','1');
  }
  if(!localStorage.getItem('bitsplease_publish_gta_vi_20261118_v1')){
   const gtaIds=['gta-vi-review-reviews-terceiros-20261118','gta-vi-metacritic-99-132-reviews-20261118'];
   for(const id of gtaIds){
    const seed=seeds.get(id);
    if(!seed?.publicationApproval)continue;
    const existingIndex=clean.findIndex(post=>post.id===id);
    const existing=existingIndex>=0?clean[existingIndex]:{};
    const published={...existing,...seed,status:'published'};
    delete published.draftNotes;
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_gta_vi_20261118_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_editorial_seo_20261118_v1')){
   const dailySeoIds=new Set([
    'review-enshrouded-10-construcao-pesquisa',
    'game-pass-novembro-wave-2-planos-saidas',
    'mega-man-dual-override-cleanser-man-concurso',
    'rivals-aether-ii-burnette-gratuita-dezembro',
    'dragon-ball-fighterz-balanceamento-anunciado-sem-data',
    'netcode-warriors-ps5-pc-2027-rollback',
    'machine-party-consoles-26-novembro',
    'grammy-2027-cinco-trilhas-jogos-indicadas',
    'tarkov-nova-ia-primeiro-semestre-2027',
    'monster-hunter-stories-3-xbox-pc-play-anywhere',
    'gta-vi-review-reviews-terceiros-20261118',
    'gta-vi-metacritic-99-132-reviews-20261118',
   ]);
   clean=clean.map(post=>{
    if(!dailySeoIds.has(post.id))return post;
    const seed=seeds.get(post.id);
    if(!seed?.seoTitle||!seed?.seoDescription)return post;
    if(post.seoTitle===seed.seoTitle&&post.seoDescription===seed.seoDescription)return post;
    needsSave=true;
    return {...post,seoTitle:seed.seoTitle,seoDescription:seed.seoDescription};
   });
   localStorage.setItem('bitsplease_editorial_seo_20261118_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_official_links_20261125_v1')){
   const idsToPublish=['cs2-pgl-major-singapore-day2-guide-20261125','darktide-sisters-novitiate-december-20261125','professor-layton-daily-puzzles-20261125','roblox-existing-games-conversion-program-20261125','surviving-mars-machine-utopia-date-20261125','exoprimal-end-service-date-guide-20261125'];
   for(const id of idsToPublish){
    const seed=seeds.get(id);
    if(!seed?.publicationApproval||!seed.officialLink)continue;
    const existingIndex=clean.findIndex(post=>post.id===id),existing=existingIndex>=0?clean[existingIndex]:{};
    const published={...existing,...seed,status:'published'};
    for(const field of ['affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','productImage','draftNotes'])delete published[field];
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_official_links_20261125_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261201_v2')){
   const publishFields=['title','category','section','tag','excerpt','body','status','date','publishedAt','read','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','sources','relevanceDate','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals','relevanceUpdatedAt'];
   const publishSeeds=allEditorialPosts.filter(post=>post.relevanceDate==='2026-12-01'&&post.publishedAt==='2026-12-01'&&post.imageResearch?.assets?.length===2);
   for(const seed of publishSeeds){
    const existingIndex=clean.findIndex(post=>post.id===seed.id),existing=existingIndex>=0?clean[existingIndex]:{};
    const merged={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    if(!seed.affiliate)for(const field of ['affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','productImage'])delete merged[field];
    const issues=publicationIssues(merged);
    const next=issues.length?{...merged,status:'draft',draftNotes:`Não publicado: ${issues.join('; ')}.`}:{...merged,status:'published'};
    if(!issues.length)delete next.draftNotes;
    if(existingIndex>=0)clean[existingIndex]=next;else clean.push(next);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_daily_20261201_v2','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261202_v1')){
   const publishFields=['title','category','section','tag','excerpt','body','status','public','date','publishedAt','updatedAt','read','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','sources','relevanceDate','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals','relevanceUpdatedAt'];
   const publishSeeds=allEditorialPosts.filter(post=>post.relevanceDate==='2026-12-02'&&post.publishedAt==='2026-12-02'&&post.publicationApproval?.explicitUserAuthorization===true);
   for(const seed of publishSeeds){
    const existingIndex=clean.findIndex(post=>post.id===seed.id),existing=existingIndex>=0?clean[existingIndex]:{};
    const merged={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    const next=preparePublicationStatus(merged);
    if(existingIndex>=0)clean[existingIndex]=next;else clean.push(next);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_daily_20261202_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_editorial_images_20261203_v1')){
   clean=clean.map(post=>{
    const seed=seeds.get(post.id);
    if(seed?.relevanceDate!=='2026-12-03'||seed.imageResearch?.assets?.length!==2||post.status==='published'||post.imageResearch?.assets?.length===2)return post;
    needsSave=true;
    return {...post,image:seed.image,imageAlt:seed.imageAlt,imageSource:seed.imageSource,imageSourceUrl:seed.imageSourceUrl,imageLicense:seed.imageLicense,imageLicenseUrl:seed.imageLicenseUrl,inlineImage:seed.inlineImage,imageResearch:seed.imageResearch,draftNotes:seed.draftNotes,status:'draft',public:false};
   });
   localStorage.setItem('bitsplease_editorial_images_20261203_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261203_v1')){
   const publishFields=['title','category','section','tag','excerpt','body','status','public','date','publishedAt','updatedAt','read','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','sources','relevanceDate','relevanceUpdatedAt','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals'];
   const publishSeeds=allEditorialPosts.filter(post=>post.relevanceDate==='2026-12-03'&&post.publicationApproval?.explicitUserAuthorization===true);
   for(const seed of publishSeeds){
    const existingIndex=clean.findIndex(post=>post.id===seed.id),existing=existingIndex>=0?clean[existingIndex]:{};
    const merged={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    delete merged.draftNotes;
    const published=preparePublicationStatus(merged);
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_daily_20261203_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_editorial_images_20261204_v1')){
   clean=clean.map(post=>{
    const seed=seeds.get(post.id);
    if(seed?.relevanceDate!=='2026-12-04'||seed.imageResearch?.assets?.length!==2||post.status==='published'||post.imageResearch?.assets?.length===2)return post;
    needsSave=true;
    return {...post,image:seed.image,imageAlt:seed.imageAlt,imageSource:seed.imageSource,imageSourceUrl:seed.imageSourceUrl,imageLicense:seed.imageLicense,imageLicenseUrl:seed.imageLicenseUrl,inlineImage:seed.inlineImage,imageResearch:seed.imageResearch,draftNotes:seed.draftNotes,status:'draft',public:false};
   });
   localStorage.setItem('bitsplease_editorial_images_20261204_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261204_v1')){
   const publishFields=['title','category','section','tag','excerpt','body','status','public','date','publishedAt','updatedAt','read','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','sources','relevanceDate','relevanceUpdatedAt','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals'];
   const publishSeeds=allEditorialPosts.filter(post=>post.relevanceDate==='2026-12-04'&&post.publicationApproval?.explicitUserAuthorization===true);
   for(const seed of publishSeeds){
    const existingIndex=clean.findIndex(post=>post.id===seed.id),existing=existingIndex>=0?clean[existingIndex]:{};
    const merged={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    delete merged.draftNotes;
    const published=preparePublicationStatus(merged);
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_daily_20261204_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261207_v1')){
   const publishFields=['title','category','section','tag','excerpt','body','status','public','date','publishedAt','updatedAt','read','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','sources','relevanceDate','relevanceUpdatedAt','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals'];
   const publishSeeds=allEditorialPosts.filter(post=>post.relevanceDate==='2026-12-07'&&post.publishedAt==='2026-12-07'&&post.publicationApproval?.explicitUserAuthorization===true);
   for(const seed of publishSeeds){
    const existingIndex=clean.findIndex(post=>post.id===seed.id),existing=existingIndex>=0?clean[existingIndex]:{};
    const merged={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    delete merged.draftNotes;
    const published=preparePublicationStatus(merged);
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_daily_20261207_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_reviewed_news_20261201_v1')){
   const publishFields=['title','category','section','tag','excerpt','body','status','public','date','publishedAt','updatedAt','read','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','sources','relevanceDate','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals','relevanceUpdatedAt'];
   for(const id of reviewedPublicationIds){
    const seed=seeds.get(id);
    if(!seed)continue;
    const existingIndex=clean.findIndex(post=>post.id===id),existing=existingIndex>=0?clean[existingIndex]:{};
    const updated={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    for(const field of ['affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','productImage','relatedOffers'])delete updated[field];
    delete updated.draftNotes;
    const published=preparePublicationStatus(updated);
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_reviewed_news_20261201_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_no_product_news_20261201_v1')){
   const publishFields=['title','category','section','tag','excerpt','body','status','public','date','publishedAt','updatedAt','read','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','sources','relevanceDate','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals','relevanceUpdatedAt'];
   for(const id of noProductPublicationIds){
    const seed=seeds.get(id);
    if(!seed||seed.productName||seed.affiliate)continue;
    const existingIndex=clean.findIndex(post=>post.id===id),existing=existingIndex>=0?clean[existingIndex]:{};
    const updated={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    for(const field of ['affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','productImage','relatedOffers'])delete updated[field];
    delete updated.draftNotes;
    const published=preparePublicationStatus(updated);
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_no_product_news_20261201_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261211_v1')){
   const publishFields=['title','category','section','tag','excerpt','body','status','public','date','publishedAt','updatedAt','read','seoTitle','seoDescription','publicationApproval','image','imageAlt','imageSource','imageSourceUrl','imageLicense','imageLicenseUrl','inlineImage','additionalImages','imageResearch','affiliate','affiliateLinkType','affiliateResearch','productName','productPitch','sources','relevanceDate','relevanceUpdatedAt','relevanceScore','relevanceBreakdown','relevanceReason','relevanceSignals'];
   const publishSeeds=allEditorialPosts.filter(post=>post.relevanceDate==='2026-12-11'&&post.publicationApproval?.explicitUserAuthorization===true);
   for(const seed of publishSeeds){
    const existingIndex=clean.findIndex(post=>post.id===seed.id),existing=existingIndex>=0?clean[existingIndex]:{};
    if(existingIndex>=0&&existing.status!=='draft'&&existing.public!==false)continue;
    const updated={...existing,...Object.fromEntries(publishFields.filter(field=>seed[field]!==undefined).map(field=>[field,seed[field]]))};
    delete updated.draftNotes;
    const published=preparePublicationStatus(updated);
    if(existingIndex>=0)clean[existingIndex]=published;else clean.push(published);
    needsSave=true;
   }
   localStorage.setItem('bitsplease_publish_daily_20261211_v1','1');
   needsSave=true;
  }
  if(!localStorage.getItem('bitsplease_publish_daily_20261221_v1')){
   for(const seed of allEditorialPosts.filter(post=>post.relevanceDate==='2026-12-21'&&post.publicationApproval?.explicitUserAuthorization===true)){
    const index=clean.findIndex(post=>post.id===seed.id);
    if(index>=0&&(clean[index].status==='draft'||clean[index].public===false)){
     clean[index]=preparePublicationStatus({...clean[index],...seed});
     delete clean[index].draftNotes;
     needsSave=true;
    }
   }
   localStorage.setItem('bitsplease_publish_daily_20261221_v1','1');
  }
  const ids=new Set(clean.map(p=>p.id));
  const posts=[...allEditorialPosts.filter(p=>!ids.has(p.id)),...clean].map(post=>labelResearchReview(preparePublicationStatus(post)));
  if(needsSave)localStorage.setItem('orbita_posts',JSON.stringify(posts));
  return posts;
 }catch{return allEditorialPosts.map(preparePublicationStatus)}
}
function WhatsAppShare({article,compact=false}){
 const storyUrl=`${window.location.origin}/artigo/${encodeURIComponent(article.id)}`;
 const shareText=`${article.title}\n${storyUrl}`;
 const shareHref=`https://wa.me/?text=${encodeURIComponent(shareText)}`;
 return <a className={`whatsapp-share${compact?' compact':''}`} href={shareHref} target="_blank" rel="noreferrer noopener" aria-label={`Compartilhar “${article.title}” pelo WhatsApp`} title="Compartilhar pelo WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4"/></svg></a>;
}
function App(){
 const[posts,setPosts]=useState(readPosts),[hash,setHash]=useState(location.hash),[route,setRoute]=useState(location.pathname),[search,setSearch]=useState(''),[category,setCategory]=useState('Tudo'),[visibleCount,setVisibleCount]=useState(15),[editing,setEditing]=useState(null),[menu,setMenu]=useState(false),[today,setToday]=useState(saoPauloDate),[featuredSelection,setFeaturedSelection]=useState(readFeaturedSelection);const publicPosts=posts.filter(p=>p.status!=='draft'&&p.public!==false),publicPostIds=publicPosts.map(post=>post.id).join('|'),featuredIds=featuredIdsForDay(publicPosts,featuredSelection,today);
 const storeFeaturedSelection=(mode,ids)=>{const selection={mode,date:today,ids:ids.slice(0,3)};localStorage.setItem(featuredSelectionStorageKey,JSON.stringify(selection));setFeaturedSelection(selection)};
 const toggleFeaturedStory=id=>{const next=featuredIds.includes(id)?featuredIds.filter(item=>item!==id):featuredIds.length<3?[...featuredIds,id]:featuredIds;if(next.length===0)storeFeaturedSelection('automatic',[]);else storeFeaturedSelection('manual',next)};
 const chooseDailyFeaturedStories=()=>storeFeaturedSelection('daily-random',dailyRandomFeaturedIds(publicPosts,today));
 const useAutomaticFeaturedRanking=()=>storeFeaturedSelection('automatic',[]);
 useEffect(()=>{const timer=window.setInterval(()=>setToday(saoPauloDate()),60000);return()=>window.clearInterval(timer)},[]);
 useEffect(()=>{if(featuredSelection?.mode!=='daily-random'||featuredSelection.date===today)return;storeFeaturedSelection('daily-random',dailyRandomFeaturedIds(publicPosts,today))},[today,featuredSelection?.mode,featuredSelection?.date,publicPostIds]);
 useEffect(()=>{const f=()=>{setHash(location.hash);setRoute(location.pathname)};window.addEventListener('hashchange',f);window.addEventListener('popstate',f);return()=>{window.removeEventListener('hashchange',f);window.removeEventListener('popstate',f)}},[]);
 const go=path=>{history.pushState({},'',path);setRoute(path);setHash('');setMenu(false);window.scrollTo(0,0)};
 const save=list=>{setPosts(list);localStorage.setItem('orbita_posts',JSON.stringify(list))};
 const savePost=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));const inlineImage={image:d.inlineImageImage,alt:d.inlineImageAlt,credit:d.inlineImageCredit,sourceUrl:d.inlineImageSourceUrl,license:d.inlineImageLicense,licenseUrl:d.inlineImageLicenseUrl};const productImage={image:d.productImageImage,alt:d.productImageAlt,credit:d.productImageCredit,sourceUrl:d.productImageSourceUrl,license:d.productImageLicense,licenseUrl:d.productImageLicenseUrl};delete d.inlineImageImage;delete d.inlineImageAlt;delete d.inlineImageCredit;delete d.inlineImageSourceUrl;delete d.inlineImageLicense;delete d.inlineImageLicenseUrl;delete d.productImageImage;delete d.productImageAlt;delete d.productImageCredit;delete d.productImageSourceUrl;delete d.productImageLicense;delete d.productImageLicenseUrl;const p={...editing,...d,inlineImage:inlineImage.image?inlineImage:undefined,productImage:productImage.image?productImage:undefined,id:editing.id||Date.now().toString(),date:editing.date||'rascunho',read:editing.read||'5 min',status:d.status||'draft'};const issues=publicationIssues(p);if(p.status==='published'&&issues.length&&(!editing.id||editing.status==='draft')){alert('Ainda não dá para publicar. Complete: '+issues.join('; ')+'.');return}if(p.status==='published')delete p.draftNotes;else if(issues.length)p.draftNotes='Falta: '+issues.join('; ')+'.';save(editing.id?posts.map(x=>x.id===editing.id?p:x):[p,...posts]);setEditing(null)};
 const remove=id=>{if(confirm('Excluir esta matéria?'))save(posts.filter(p=>p.id!==id))};
 const pathArticleId=route.startsWith('/artigo/')?decodeURIComponent(route.slice('/artigo/'.length)):null,hashArticleId=hash.startsWith('#artigo/')?decodeURIComponent(hash.slice('#artigo/'.length)):null,articleId=pathArticleId||hashArticleId,normalizedArticleId=articleId==='gta-v-ps5-pre-vendas'?'gta-vi-ps5-pre-vendas':articleId,article=publicPosts.find(p=>p.id===normalizedArticleId);
 const visible=publicPosts.filter(p=>(category==='Tudo'||p.section===category||p.category===category)&&(p.title+' '+p.excerpt+' '+p.tag).toLowerCase().includes(search.toLowerCase()));
 useEffect(()=>setVisibleCount(15),[search,category]);
  const topStories=featuredIds.map(id=>publicPosts.find(post=>post.id===id)).filter(Boolean),otherHighlights=otherHighlightsForDay(publicPosts,topStories,today),[carouselIndex,setCarouselIndex]=useState(0),[carouselPaused,setCarouselPaused]=useState(false),[carouselHovered,setCarouselHovered]=useState(false),topStoryIds=topStories.map(p=>p.id).join('|');useEffect(()=>{if(carouselPaused||carouselHovered||topStories.length<2||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=window.setInterval(()=>setCarouselIndex(i=>(i+1)%topStories.length),7000);return()=>window.clearInterval(timer)},[carouselPaused,carouselHovered,topStoryIds,topStories.length]);const activeCarouselIndex=Math.min(carouselIndex,Math.max(topStories.length-1,0)),featured=topStories[activeCarouselIndex]||publicPosts[0],sections=['NOTÍCIAS','REVIEWS','GAMES','ESPORTS','CULTURA POP','PC GAMER'];
 const sectionForSlug={noticias:'NOTÍCIAS',reviews:'REVIEWS',games:'GAMES',esports:'ESPORTS','cultura-pop':'CULTURA POP','pc-gamer':'PC GAMER'},slugForSection={'NOTÍCIAS':'noticias','REVIEWS':'reviews','GAMES':'games','ESPORTS':'esports','CULTURA POP':'cultura-pop','PC GAMER':'pc-gamer'};
 const categorySlug=route.startsWith('/categoria/')?decodeURIComponent(route.slice(11)):null,categoryName=categorySlug?sectionForSlug[categorySlug]:null;
 const categoryPosts=categoryName?publicPosts.filter(p=>p.section===categoryName):[];
useEffect(()=>{const measurementId=GA4_MEASUREMENT_ID;if(!measurementId||route==='/admin'||route==='/login')return;window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};if(!window.__bitsGaLoaded){const script=document.createElement('script');script.async=true;script.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;document.head.appendChild(script);window.gtag('js',new Date());window.gtag('config',measurementId,{send_page_view:false});window.__bitsGaLoaded=true}const pageTitle=article?.title||categoryName||'Bits, Please';window.gtag('event','page_view',{page_title:pageTitle,page_location:window.location.href,page_path:window.location.pathname+window.location.search,send_to:measurementId})},[route,articleId,categorySlug,hash]);
 useEffect(()=>{
  const siteOrigin=(import.meta.env.VITE_SITE_URL||'https://bits-please.vercel.app').replace(/\/$/,'');
  const setMeta=(kind,key,value)=>{let element=document.head.querySelector(`meta[${kind}="${key}"]`);if(!element){element=document.createElement('meta');element.setAttribute(kind,key);document.head.appendChild(element)}element.content=value};
  const setCanonical=url=>{let element=document.head.querySelector('link[rel="canonical"]');if(!element){element=document.createElement('link');element.rel='canonical';document.head.appendChild(element)}element.href=url};
  const validHome=route==='/',validArticle=Boolean(article),validCategory=Boolean(categoryName),isAdmin=route==='/admin'||route==='/login',known=validHome||validArticle||validCategory||isAdmin;
  const canonicalPath=validArticle?`/artigo/${encodeURIComponent(article.id)}`:validCategory?`/categoria/${categorySlug}`:validHome?'/':route;
  const canonicalUrl=`${siteOrigin}${canonicalPath}`;
  const title=validArticle?`${article.title} | Bits, Please`:validCategory?`${categoryName} — Notícias e matérias | Bits, Please`:validHome?'Bits, Please — Notícias de games, consoles e PC gamer':isAdmin?'Editor · Bits, Please':'Página não encontrada | Bits, Please';
  const categoryDescriptions={NOTÍCIAS:'Notícias de games, consoles e PC gamer: lançamentos, atualizações e bastidores.',REVIEWS:'Reviews e sínteses de avaliações independentes, com a metodologia indicada em cada matéria.',GAMES:'Lançamentos, atualizações e histórias dos jogos que movimentam a comunidade.',ESPORTS:'Notícias e contexto sobre competições, equipes e a cena competitiva.','CULTURA POP':'Games, adaptações e cultura pop em diálogo.','PC GAMER':'Hardware, desempenho e guias para jogar no PC.'};
  const description=validArticle?(article.excerpt||article.title):validCategory?categoryDescriptions[categoryName]:'Notícias, reviews e guias de games, consoles e PC gamer, com contexto e fontes para quem vive jogando.';
  const shareImage=validArticle?article.image:validCategory?categoryPosts.find(post=>post.image)?.image:validHome?featured?.image:null;
  const image=shareImage?new URL(shareImage,`${siteOrigin}/`).href:`${siteOrigin}/favicon.svg`;
  const robots=known&&!isAdmin&&(!validCategory||categoryPosts.length>0)?'index,follow':'noindex,nofollow';
  document.title=title;
  setMeta('name','description',description);setMeta('name','robots',robots);
  setMeta('property','og:site_name','Bits, Please');setMeta('property','og:type',validArticle?'article':'website');setMeta('property','og:title',title);setMeta('property','og:description',description);setMeta('property','og:url',canonicalUrl);setMeta('property','og:image',image);setMeta('property','og:image:alt',validArticle?(article.imageAlt||article.title):title);
  setMeta('name','twitter:card','summary_large_image');setMeta('name','twitter:title',title);setMeta('name','twitter:description',description);setMeta('name','twitter:image',image);
  setCanonical(canonicalUrl);
  let structuredData;
  if(validArticle){const day=publishedDay(article);structuredData={'@context':'https://schema.org','@type':'BlogPosting',headline:article.title,description:article.excerpt||article.title,image:[image],...(day?{datePublished:day,dateModified:day}:{}),author:{'@type':'Organization',name:'Redação Bits, Please',url:siteOrigin+'/sobre'},publisher:{'@type':'Organization',name:'Bits, Please'},articleSection:article.section||article.category,inLanguage:'pt-BR',mainEntityOfPage:{'@type':'WebPage','@id':canonicalUrl}}}
  else if(validCategory)structuredData={'@context':'https://schema.org','@type':'CollectionPage',name:title,description,url:canonicalUrl};
  else if(validHome)structuredData={'@context':'https://schema.org','@type':'WebSite',name:'Bits, Please',url:`${siteOrigin}/`,inLanguage:'pt-BR'};
  let script=document.getElementById('seo-structured-data');if(structuredData){if(!script){script=document.createElement('script');script.id='seo-structured-data';script.type='application/ld+json';document.head.appendChild(script)}script.textContent=JSON.stringify(structuredData)}else script?.remove();
 },[article,categoryName,categorySlug,route]);
 const storyLink=p=>`/artigo/${encodeURIComponent(p.id)}`;
 const card=(p,compact=false)=><div className={`story-item${compact?' compact':''}`} key={p.id}><a className={compact?'story compact':'story'} href={storyLink(p)}><span className="story-img"><img src={p.image} alt={p.imageAlt||p.title}/></span><span className="story-copy"><small>{p.section||p.category} <i>·</i> {p.date}</small><b>{p.title}</b>{!compact&&<em>{p.excerpt}</em>}</span></a><WhatsAppShare article={p} compact={compact}/></div>;
 return <><header className="header"><a className="brand bits-logo" href="/"><span className="bits-pink">&lt;bits,</span><span className="bits-blue">please/&gt;</span></a><div className="header-note">SEU PORTAL DE CULTURA GAMER</div><button className="hamb" onClick={()=>setMenu(!menu)}>☰</button><nav className={menu?'nav show':'nav'}>{sections.map(s=><a key={s} href={`/categoria/${slugForSection[s]}`} onClick={e=>{e.preventDefault();history.pushState({},'',`/categoria/${slugForSection[s]}`);setRoute(`/categoria/${slugForSection[s]}`);setMenu(false);window.scrollTo(0,0)}}>{s}</a>)}</nav><div className="ticker"><span>AGORA NO RADAR</span> <b>GAMES · HARDWARE · CULTURA POP</b><span className="ticker-live">● AO VIVO</span></div></header>
 {route==='/admin'?<AdminDashboard posts={posts} featuredIds={featuredIds} featuredMode={featuredSelection?.mode||'automatic'} featuredDate={today} onToggleFeatured={toggleFeaturedStory} onPickDailyRandom={chooseDailyFeaturedStories} onUseAutomatic={useAutomaticFeaturedRanking} onNew={()=>setEditing({title:'',category:'GAMES',section:'NOTÍCIAS',tag:'',excerpt:'',image:'',imageAlt:'',imageSource:'',imageSourceUrl:'',body:'',affiliate:'',status:'draft'})} onEdit={post=>setEditing({...post})} onRemove={remove}/>:categorySlug?<main className="category-page"><div className="category-hero"><span className="kicker">BITS, PLEASE　/　EDITORIA</span><h1>{categoryName||'Categoria'}</h1><p>{categoryName==='GAMES'?'Lançamentos, bastidores e histórias dos jogos que movimentam a comunidade.':categoryName==='REVIEWS'?'Reviews e sínteses críticas de avaliações independentes, com método indicado em cada texto.':categoryName==='ESPORTS'?'Competições, equipes e a cena competitiva dos games.':categoryName==='PC GAMER'?'Hardware, setups e guias para jogar no computador.':categoryName==='CULTURA POP'?'Games, filmes, séries, anime e cultura pop.':'As principais novidades do universo dos games.'}</p></div><div className="category-content"><div className="category-feed">{categoryPosts.map(p=>card(p))}{!categoryPosts.length&&<p>Em breve, novas matérias nesta editoria.</p>}</div><aside className="popular"><div className="block-heading"><span>DO PORTAL</span><b>MAIS LIDAS <i>↗</i></b></div>{publicPosts.slice(0,5).map((p,i)=><a href={storyLink(p)} className="rank" key={p.id}><strong>0{i+1}</strong><span><small>{p.section||p.category}</small><b>{p.title}</b></span></a>)}</aside></div><Footer/></main>:categorySlug?<main className="category-page"><div className="category-hero"><span className="kicker">BITS, PLEASE　/　EDITORIA</span><h1>{categoryName||'Categoria'}</h1><p>{categoryName==='GAMES'?'Lançamentos, bastidores e histórias dos jogos que movimentam a comunidade.':categoryName==='REVIEWS'?'Reviews e sínteses críticas de avaliações independentes, com método indicado em cada texto.':categoryName==='ESPORTS'?'Competições, equipes e a cena competitiva dos games.':categoryName==='PC GAMER'?'Hardware, setups e guias para jogar no computador.':categoryName==='CULTURA POP'?'Games, filmes, séries, anime e cultura pop.':'As principais novidades do universo dos games.'}</p></div><div className="category-content"><div className="category-feed">{categoryPosts.map(p=>card(p))}{!categoryPosts.length&&<p>Em breve, novas matérias nesta editoria.</p>}</div><aside className="popular"><div className="block-heading"><span>DO PORTAL</span><b>MAIS LIDAS <i>↗</i></b></div>{publicPosts.slice(0,5).map((p,i)=><a href={storyLink(p)} className="rank" key={p.id}><strong>0{i+1}</strong><span><small>{p.section||p.category}</small><b>{p.title}</b></span></a>)}</aside></div><Footer/></main>:categorySlug?<main className="category-page"><div className="category-hero"><span className="kicker">BITS, PLEASE　/　EDITORIA</span><h1>{categoryName||'Categoria'}</h1><p>{categoryName==='GAMES'?'Lançamentos, bastidores e histórias dos jogos que movimentam a comunidade.':categoryName==='REVIEWS'?'Reviews e sínteses críticas de avaliações independentes, com método indicado em cada texto.':categoryName==='ESPORTS'?'Competições, equipes e a cena competitiva dos games.':categoryName==='PC GAMER'?'Hardware, setups e guias para jogar no computador.':categoryName==='CULTURA POP'?'Games, filmes, séries, anime e cultura pop.':'As principais novidades do universo dos games.'}</p></div><div className="category-content"><div className="category-feed">{categoryPosts.map(p=>card(p))}{!categoryPosts.length&&<p>Em breve, novas matérias nesta editoria.</p>}</div><aside className="popular"><div className="block-heading"><span>DO PORTAL</span><b>MAIS LIDAS <i>↗</i></b></div>{publicPosts.slice(0,5).map((p,i)=><a href={storyLink(p)} className="rank" key={p.id}><strong>0{i+1}</strong><span><small>{p.section||p.category}</small><b>{p.title}</b></span></a>)}</aside></div><Footer/></main>:article?<main className="article-page"><a className="back" href="/">← Voltar ao portal</a><div className="article-head"><span className="kicker">{article.section||article.category}　·　{article.date}　·　{article.read}</span><h1>{article.title}</h1><p>{article.excerpt}</p><div className="article-byline">Por <a href="/sobre">Redação Bits, Please</a> · <a href="/sobre#como-fazemos">como apuramos</a></div></div><img className="article-cover" src={article.image} alt={article.imageAlt||article.title}/>{article.imageSource&&<p className="image-credit">Imagem: {article.imageSourceUrl?<a href={article.imageSourceUrl} target="_blank" rel="noreferrer">{article.imageSource} ↗</a>:article.imageSource}{article.imageLicense&&<> · <a href={article.imageLicenseUrl} target="_blank" rel="noreferrer">{article.imageLicense}</a></>}</p>}<div className="article-content">{article.body.split('\n').filter(Boolean).map((t,i)=><React.Fragment key={i}><p>{t}</p>{i===1&&article.inlineImage&&<figure className="article-inline-image"><img src={article.inlineImage.image} alt={article.inlineImage.alt}/><figcaption>Imagem: {article.inlineImage.sourceUrl?<a href={article.inlineImage.sourceUrl} target="_blank" rel="noreferrer">{article.inlineImage.credit} ↗</a>:article.inlineImage.credit}{article.inlineImage.license&&<> · {article.inlineImage.licenseUrl?<a href={article.inlineImage.licenseUrl} target="_blank" rel="noreferrer">{article.inlineImage.license}</a>:article.inlineImage.license}</>}</figcaption></figure>}</React.Fragment>)}{article.additionalImages?.map((im,index)=><figure className="article-inline-image" key={`additional-${index}`}><img src={im.image} alt={im.alt}/><figcaption>Imagem: <a href={im.sourceUrl} target="_blank" rel="noreferrer">{im.credit} ↗</a>{im.license&&<> · <a href={im.licenseUrl} target="_blank" rel="noreferrer">{im.license}</a></>}</figcaption></figure>)}{article.preorderSplit&&<section className="platform-split" aria-label="Estimativa de pré-vendas digitais por plataforma"><header><small>PRÉ-VENDAS ESTIMADAS DE GTA VI</small><b>{article.preorderSplit.date}</b></header>{article.preorderSplit.items.map(item=><div className="split-row" key={item.label}><div className="split-label"><span>{item.label}</span><strong>{item.value}%</strong></div><div className="split-track"><span className={item.color} style={{width:item.value+'%'}}/></div></div>)}<p>{article.preorderSplit.note}</p></section>}<AmazonOffer article={article}/>{article.sources?.length>0&&<section className="source-list"><h2>Fontes e referências</h2><ul>{article.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ul></section>}<section className="article-share"><h2>Gostou da matéria?</h2><p>Compartilhe o link com alguém pelo WhatsApp.</p><WhatsAppShare article={article}/></section></div><Footer/></main>:<><main id="inicio"><section className="lead" aria-label="Destaques do dia"><div className="lead-feature" onMouseEnter={()=>setCarouselHovered(true)} onMouseLeave={()=>setCarouselHovered(false)}><a href={storyLink(featured)} className="lead-image"><img src={featured.image} alt={featured.imageAlt||featured.title}/><span className="lead-label">{featured.section||featured.category} <i>◆ DESTAQUE</i></span><div className="lead-title"><small>DESTAQUE DO DIA　·　{String(activeCarouselIndex+1).padStart(2,'0')} / {String(topStories.length).padStart(2,'0')}　·　{featured.date}</small><h1>{featured.title}</h1><p>{featured.excerpt}</p><b>LER MATÉRIA <span>↗</span></b></div></a><div className="lead-controls" aria-label="Controles dos destaques"><button type="button" aria-label="Matéria anterior" disabled={topStories.length<2} onClick={()=>setCarouselIndex(i=>(i-1+topStories.length)%topStories.length)}>←</button><div className="lead-dots">{topStories.map((p,i)=><button type="button" key={p.id} className={i===activeCarouselIndex?'active':''} aria-label={`Mostrar destaque ${i+1}: ${p.title}`} aria-current={i===activeCarouselIndex?'true':undefined} onClick={()=>setCarouselIndex(i)}/>)}</div><button type="button" aria-label="Próxima matéria" disabled={topStories.length<2} onClick={()=>setCarouselIndex(i=>(i+1)%topStories.length)}>→</button><button type="button" className="carousel-pause" onClick={()=>setCarouselPaused(v=>!v)} aria-label={carouselPaused?'Retomar rotação automática':'Pausar rotação automática'}>{carouselPaused?'▶':'Ⅱ'}</button></div></div><aside className="lead-side"><div className="block-heading"><span>OUTRAS MATÉRIAS</span><b>{otherHighlights.length} EM DESTAQUE <i>●</i></b></div>{otherHighlights.map(p=>card(p,true))}<a className="all-link" href="#guias">VER TODAS AS MATÉRIAS ↗</a></aside></section><UsefulTools/><section className="latest" id="guias"><div className="section-heading"><div><span className="kicker">ATUALIZAÇÃO CONSTANTE</span><h2>Últimas notícias do universo gamer<span className="green">.</span></h2></div><label className="search">⌕ <input placeholder="Buscar notícias" value={search} onChange={e=>{setSearch(e.target.value);setVisibleCount(15)}}/></label></div><div className="topic-tabs">{['Tudo',...sections].map(s=><button key={s} className={category===s?'selected':''} onClick={()=>{setCategory(s);setVisibleCount(15)}}>{s}</button>)}</div><div className="latest-grid"><div className="latest-list">{visible.slice(0,visibleCount).map(p=>card(p))}{!visible.length&&<p>Nenhuma matéria encontrada.</p>}{visible.length>visibleCount&&<button className="load-more" type="button" onClick={()=>setVisibleCount(count=>count+15)}>CARREGAR MAIS MATÉRIAS <span>+15</span></button>}</div><aside className="popular"><div className="block-heading"><span>COMUNIDADE</span><b>MAIS LIDAS <i>↗</i></b></div>{publicPosts.slice(0,5).map((p,i)=><a href={storyLink(p)} className="rank" key={p.id}><strong>0{i+1}</strong><span><small>{p.section||p.category}</small><b>{p.title}</b></span></a>)}</aside></div></section><section className="category-strip"><div><span className="kicker">EM QUAL UNIVERSO VOCÊ ESTÁ?</span><h2>Escolha sua editoria.</h2></div>{['GAMES','REVIEWS','ESPORTS','PC GAMER','CULTURA POP'].map(s=><button key={s} onClick={()=>{const path='/categoria/'+slugForSection[s];history.pushState({},'',path);setRoute(path);window.scrollTo(0,0)}}>{s}<span>↗</span></button>)}</section><section className="about" id="sobre"><span className="kicker">GAMES · HARDWARE · CULTURA</span><h2>O jogo muda.<br/><em>O hype continua.</em></h2><p>Bits, Please é um portal independente para quem acompanha games, consoles, PC gamer e tudo que acontece ao redor deles.</p></section></main><Footer/></>}
 {editing&&<div className="overlay" onClick={e=>e.target===e.currentTarget&&setEditing(null)}><form className="editor" onSubmit={savePost}><div className="editor-title"><h2>{editing.id?'Editar matéria':'Nova matéria'}</h2><button type="button" onClick={()=>setEditing(null)}>✕</button></div><label>Título<input name="title" required defaultValue={editing.title}/></label><label>Status<select name="status" defaultValue={editing.status||'draft'}><option value="draft">Rascunho</option><option value="published">Publicar</option></select></label><div className="fields"><label>Categoria<input name="category" defaultValue={editing.category}/></label><label>Seção<input name="section" defaultValue={editing.section}/></label></div><label>URL da imagem (sobre o assunto da matéria)<input name="image" type="url" defaultValue={editing.image}/></label><label>Texto alternativo<input name="imageAlt" defaultValue={editing.imageAlt}/></label><label>Crédito da imagem<input name="imageSource" placeholder="Ex.: Rockstar Games — galeria oficial" defaultValue={editing.imageSource}/></label><label>URL da fonte da imagem<input name="imageSourceUrl" type="url" defaultValue={editing.imageSourceUrl}/></label><label>Licença da capa<input name="imageLicense" placeholder="Ex.: CC BY 4.0" defaultValue={editing.imageLicense}/></label><label>URL da licença da capa<input name="imageLicenseUrl" type="url" defaultValue={editing.imageLicenseUrl}/></label><h3>Segunda imagem no corpo da matéria</h3><label>URL da imagem<input name="inlineImageImage" type="url" defaultValue={editing.inlineImage?.image}/></label><label>Texto alternativo<input name="inlineImageAlt" defaultValue={editing.inlineImage?.alt}/></label><label>Crédito<input name="inlineImageCredit" placeholder="Nome do autor e acervo" defaultValue={editing.inlineImage?.credit}/></label><label>URL da fonte<input name="inlineImageSourceUrl" type="url" defaultValue={editing.inlineImage?.sourceUrl}/></label><label>Licença<input name="inlineImageLicense" placeholder="Ex.: CC BY-SA 4.0" defaultValue={editing.inlineImage?.license}/></label><label>URL da licença<input name="inlineImageLicenseUrl" type="url" defaultValue={editing.inlineImage?.licenseUrl}/></label><label>Resumo<input name="excerpt" defaultValue={editing.excerpt}/></label><label>Texto da matéria<textarea name="body" rows="8" defaultValue={editing.body}/></label><h3>Produto recomendado e link</h3><label>Nome do produto<input name="productName" defaultValue={editing.productName}/></label><label>Link Amazon com sua tag de associado<input name="affiliate" type="url" placeholder="Cole o link gerado pela sua conta de associados" defaultValue={editing.affiliate}/></label><label>Foto do produto (opcional)<input name="productImageImage" type="url" defaultValue={editing.productImage?.image}/></label><label>Texto alternativo da foto<input name="productImageAlt" defaultValue={editing.productImage?.alt}/></label><label>Crédito da foto<input name="productImageCredit" defaultValue={editing.productImage?.credit}/></label><label>Fonte da foto<input name="productImageSourceUrl" type="url" defaultValue={editing.productImage?.sourceUrl}/></label><label>Licença da foto<input name="productImageLicense" defaultValue={editing.productImage?.license}/></label><label>URL da licença<input name="productImageLicenseUrl" type="url" defaultValue={editing.productImage?.licenseUrl}/></label><label>Contexto da recomendação<textarea name="productPitch" rows="3" defaultValue={editing.productPitch}/></label><button className="button dark submit">Salvar matéria</button></form></div>}</>;
}
function UsefulTools(){return <section className="value-tools" aria-labelledby="value-tools-title"><div className="value-tools-intro"><span className="kicker">FERRAMENTAS GRATUITAS</span><h2 id="value-tools-title">Respostas práticas para quem joga.</h2><p>Use verificadores próprios para conferir compatibilidade antes de comprar ou transferir dados.</p></div><div className="value-tools-grid"><a href="/ferramentas/compatibilidade-microsd-switch-2/"><small>COMPATIBILIDADE · SWITCH 2</small><strong>O microSD serve para jogos ou só para importar capturas?</strong><span>Conferir meu cartão ↗</span></a><a href="/ferramentas/verificador-ssd-m2-ps5/"><small>CHECKLIST · PS5</small><strong>Este SSD M.2 atende aos requisitos do console?</strong><span>Verificar meu SSD ↗</span></a></div></section>}
function Footer(){return <footer><a className="brand bits-logo" href="/"><span className="bits-pink">&lt;bits,</span><span className="bits-blue">please/&gt;</span></a><p>Games, consoles e PC gamer para quem vive jogando.</p><div className="footer-links"><a href="/sobre">Sobre</a><a href="/ferramentas/compatibilidade-microsd-switch-2/">Verificador microSD</a><a href="/ferramentas/verificador-ssd-m2-ps5/">Verificador SSD PS5</a><a href="/privacidade">Privacidade</a><a href="/contato">Contato</a></div><small>© 2026 Bits, Please.</small></footer>}
createRoot(document.getElementById('root')).render(<App/>);







