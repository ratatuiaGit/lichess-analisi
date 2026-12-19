#!/usr/bin/env node
// Usage: node build_page.js spec.json game.pgn out.html
// Validates every move of every line against the game, then fills assets/template.html
// with the labels of spec.lang (default "en"; see i18n.js).
const fs=require('fs'),path=require('path');
const {parsePGN}=require(path.join(__dirname,'pgn.js'));
const {startBoard,play}=require(path.join(__dirname,'chess-core.js'));
const I18N=require(path.join(__dirname,'i18n.js'));
const [specFile,pgnFile,out]=process.argv.slice(2);
if(!out){console.error('Usage: node build_page.js spec.json game.pgn out.html');process.exit(1)}
const spec=JSON.parse(fs.readFileSync(specFile,'utf8'));
const g=parsePGN(fs.readFileSync(pgnFile,'utf8'));
const errors=[];
const lang=spec.lang||'en';
const T=I18N[lang];
if(!T)errors.push(`lang "${lang}" not found in i18n.js (available: ${Object.keys(I18N).join(', ')})`);
// Line type: explicit "t" ("played" | "best" | "alt"), otherwise guessed from the label
// in any known language ("Played…", "Giocato…", "Better…", "Meglio…").
const P=Object.values(I18N).map(x=>x.played.toLowerCase()),B=Object.values(I18N).map(x=>x.best.toLowerCase());
const typeOf=L=>{if(['played','best','alt'].includes(L.t))return L.t;const k=String(L.k||'').toLowerCase();
  if(P.some(p=>k.startsWith(p)))return 'played';if(B.some(b=>k.startsWith(b)))return 'best';return 'alt'};
let st={b:startBoard(),turn:'w',ep:null};const hist=[st];
g.moves.forEach((m,i)=>{try{st=play(st,m);hist.push(st)}catch(e){errors.push('main line ply '+i+': '+e.message)}});
(spec.moments||[]).forEach((M,k)=>{
  if(!(M.ply>=0&&M.ply<hist.length))return errors.push(`moment ${k+1}: ply ${M.ply} out of range`);
  M.lines.forEach(L=>{L.t=typeOf(L);if(!L.k&&T)L.k=L.t==='played'?T.played:L.t==='best'?T.best:''});
  const played=M.lines.find(L=>L.t==='played');
  if(played&&played.m[0]!==g.moves[M.ply])errors.push(`moment ${k+1}: played line starts with ${played.m[0]} but game move at ply ${M.ply} is ${g.moves[M.ply]}`);
  M.lines.forEach(L=>{let s=hist[M.ply];for(const x of L.m){try{s=play(s,x)}catch(e){errors.push(`moment ${k+1} line "${L.k}": ${e.message}`);break}}});
});
if(errors.length){console.error('ERRORS:\n'+errors.join('\n'));process.exit(2)}
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const H=g.headers;
const ui={pieces:T.pieces,board:T.board,prev:T.prev,next:T.next,start:T.start,flip:T.flip,flipAria:T.flipAria,before:T.before,arrows:T.arrows,after:T.after,clock:T.clock,rules:T.rules};
const data={color:spec.color,game:g.moves,moments:spec.moments,time:spec.time||'',rules:spec.rules||[],ui};
const side=spec.color==='white'?T.sideW:T.sideB;
let html=fs.readFileSync(path.join(__dirname,'..','assets','template.html'),'utf8');
const fill={LANG:lang,TITLE:spec.title||`${T.title} ${H.White} - ${H.Black}`,SEARCH:T.search,H1:spec.h1,
  SUB:spec.sub||`${H.White} (${H.WhiteElo}) – ${H.Black} (${H.BlackElo}), ${H.Opening||''}`,RES:spec.res||H.Result,
  FOOTER:T.footer.replace('{SIDE}',side)};
html=html.replace('/*SPEC*/null',()=>JSON.stringify(data).replace(/</g,'\\u003c'));
for(const [k,v] of Object.entries(fill))html=html.split('{{'+k+'}}').join(esc(v));
fs.writeFileSync(out,html);
console.log(`OK: ${out} (${spec.moments.length} moments, lang ${lang}, all moves legal)`);
