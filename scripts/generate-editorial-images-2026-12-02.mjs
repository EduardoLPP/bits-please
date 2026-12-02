import { mkdir, writeFile } from 'node:fs/promises';

const out = 'public/images/editorial/2026-12-02';
const scenes = [
  ['0b2935','67c8cf','f3c676','submarine'],['5b2028','edbd76','2b2748','mars'],['243451','fd9370','f4db9c','apple'],
  ['182b42','d67bf1','68d8cb','portal'],['31294c','ffcd5a','63cfba','hex'],['103543','84d8e5','a7f3dc','deep'],
  ['362447','e19c65','f5d693','myth'],['253647','9db8d0','d7dce8','early'],['442c31','f4c269','c18054','gem'],['182c45','bb8cf2','7fd6d0','controls']
];
const palettes=scenes;
function shape(kind,x,variant,a,b){
  const d=x+(variant?150:0);
  if(kind==='submarine') return `<path d="M${d-160} 380Q${d-110} 295 ${d+125} 335l70 75-140 55-155-35Z" fill="${a}"/><circle cx="${d-60}" cy="378" r="18" fill="${b}"/><path d="M${d+95} 342l90-75-18 110" fill="none" stroke="${b}" stroke-width="13"/>`;
  if(kind==='mars') return `<path d="M${d-130} 455V335l130-165 145 165v120Z" fill="${a}"/><circle cx="${d+10}" cy="340" r="48" fill="${b}"/><path d="M${d-250} 470q180-140 460 0" fill="none" stroke="${b}" stroke-width="11"/>`;
  if(kind==='apple') return `<circle cx="${d}" cy="350" r="120" fill="${a}"/><path d="M${d} 235q20-60 80-45" fill="none" stroke="${b}" stroke-width="18"/><path d="M${d-175} 475h350l-35-70h-280Z" fill="${b}"/>`;
  if(kind==='portal') return `<ellipse cx="${d}" cy="350" rx="150" ry="205" fill="none" stroke="${a}" stroke-width="32"/><ellipse cx="${d}" cy="350" rx="92" ry="145" fill="${b}" opacity=".75"/><path d="M${d-230} 485h460" stroke="${b}" stroke-width="10"/>`;
  if(kind==='hex') return `<path d="M${d} 190l145 82v165l-145 82-145-82V272Z" fill="${a}"/><path d="M${d} 265l80 45v90l-80 45-80-45v-90Z" fill="${b}"/><circle cx="${d}" cy="352" r="28" fill="#fff4d8"/>`;
  if(kind==='deep') return `<path d="M${d-175} 455l80-160 80 70 100-175 100 265Z" fill="${a}"/><circle cx="${d+115}" cy="255" r="32" fill="${b}"/><path d="M${d-245} 485q100-80 205 0t205 0 205 0" fill="none" stroke="${b}" stroke-width="10"/>`;
  if(kind==='myth') return `<path d="M${d-135} 465V335q0-145 135-145t135 145v130Z" fill="none" stroke="${a}" stroke-width="28"/><circle cx="${d}" cy="338" r="49" fill="${b}"/><path d="M${d-235} 490l45-64 42 64M${d+155} 490l45-64 42 64" fill="${a}"/>`;
  if(kind==='early') return `<path d="M${d-205} 255h410v245h-410Z" fill="${a}"/><path d="M${d-165} 305h270M${d-165} 360h215M${d-165} 415h245" stroke="${b}" stroke-width="15"/><path d="M${d+115} 370l120 75-120 75Z" fill="${b}"/>`;
  if(kind==='gem') return `<path d="M${d-135} 280l85-85h120l85 85-145 215Z" fill="${a}"/><path d="M${d-135} 280h290M${d-50} 195l-35 85 95 215 95-215-35-85" fill="none" stroke="${b}" stroke-width="12"/>`;
  return `<path d="M${d-170} 285q170-140 340 0v180h-340Z" fill="${a}"/><circle cx="${d-95}" cy="355" r="35" fill="${b}"/><circle cx="${d}" cy="355" r="35" fill="${b}"/><circle cx="${d+95}" cy="355" r="35" fill="${b}"/><path d="M${d-230} 490h460" stroke="${b}" stroke-width="12"/>`;
}
function svg(i,v){const [bg,a,b,k]=palettes[i];const x=v?690:350;const deco=v?`<path d="M0 120h1200M0 535h1200" stroke="${b}" stroke-opacity=".23" stroke-width="3"/><circle cx="220" cy="250" r="80" fill="${b}" opacity=".62"/>`:`<path d="M100 0v675M1100 0v675" stroke="${b}" stroke-opacity=".2" stroke-width="3"/><circle cx="950" cy="190" r="88" fill="${b}" opacity=".55"/>`;return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="#${bg}"/>${deco}<path d="M0 505q170-65 340 0t340 0 340 0 340 0v170H0Z" fill="#081722" opacity=".8"/>${shape(k,x,v,`#${a}`,`#${b}`)}<rect x="45" y="570" width="1110" height="58" rx="8" fill="#071722"/><text x="72" y="607" fill="#${palettes[i][2]}" font-family="Arial,sans-serif" font-size="22" letter-spacing="2">ILUSTRAÇÃO CONCEITUAL • ${String(i+1).padStart(2,'0')}${v?'B':'A'}</text></svg>`;}
await mkdir(out,{recursive:true});
const ids=['barotrauma-home-harbor-lancamento-20261202','blind-descent-early-access-guia-20261202','apple-crumble-lancamento-guia-20261202','zenless-zone-zero-34-lancamento-20261202','tft-set-19-prismatic-tour-guia-20261202','subnautica2-tar-trek-o-que-muda-20261202','review-hades-ii-pesquisa-20261202','guia-steam-early-access-avaliar-compra-20261202','path-of-exile-2-10-dezembro-1-0-guia-20261202','review-barotrauma-pesquisa-20261202'];
for(let i=0;i<ids.length;i++)for(let v=0;v<2;v++)await writeFile(`${out}/${ids[i]}-${v?'inline':'cover'}.svg`,svg(i%palettes.length,v),'utf8');
