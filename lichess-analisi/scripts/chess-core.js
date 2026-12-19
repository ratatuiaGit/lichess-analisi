// Minimal SAN replayer: board is array[64], index = rank*8+file (rank 0 = rank 1)
function startBoard(){
  const b=Array(64).fill(null),back='RNBQKBNR';
  for(let f=0;f<8;f++){b[f]='w'+back[f];b[8+f]='wP';b[48+f]='bP';b[56+f]='b'+back[f];}
  return b;
}
const sq=s=>(s.charCodeAt(1)-49)*8+(s.charCodeAt(0)-97);
function attacks(b,from,to){
  const p=b[from],t=p[1],fr=from>>3,ff=from&7,tr=to>>3,tf=to&7,dr=tr-fr,df=tf-ff;
  if(t==='N')return (Math.abs(dr)*Math.abs(df))===2;
  if(t==='K')return Math.max(Math.abs(dr),Math.abs(df))===1;
  if(t==='P'){const d=p[0]==='w'?1:-1;return dr===d&&Math.abs(df)===1;}
  const straight=dr===0||df===0,diag=Math.abs(dr)===Math.abs(df);
  if(!(dr||df))return false;
  if(t==='R'&&!straight)return false;
  if(t==='B'&&!diag)return false;
  if(t==='Q'&&!straight&&!diag)return false;
  const sr=Math.sign(dr),sf=Math.sign(df);let r=fr+sr,f=ff+sf;
  while(r!==tr||f!==tf){if(b[r*8+f])return false;r+=sr;f+=sf;}
  return true;
}
function inCheck(b,c){
  const k=b.indexOf(c+'K');
  for(let i=0;i<64;i++)if(b[i]&&b[i][0]!==c&&attacks(b,i,k))return true;
  return false;
}
// state: {b, turn, ep}
function play(st,san){
  const b=st.b.slice(),c=st.turn,o=c==='w'?'b':'w';
  let s=san.replace(/[+#!?]/g,''),from,to,ep=null,last;
  if(s==='O-O'||s==='O-O-O'){
    const r=c==='w'?0:7,k=r*8+4,long=s==='O-O-O';
    const kt=r*8+(long?2:6),rf=r*8+(long?0:7),rt=r*8+(long?3:5);
    b[kt]=b[k];b[k]=null;b[rt]=b[rf];b[rf]=null;
    return {b,turn:o,ep:null,from:k,to:kt};
  }
  let promo=null;const pm=s.match(/=([QRBN])$/);if(pm){promo=pm[1];s=s.slice(0,-2);}
  to=sq(s.slice(-2));s=s.slice(0,-2).replace('x','');
  let type='P';if(/^[KQRBN]/.test(s)){type=s[0];s=s.slice(1);}
  const cands=[];
  for(let i=0;i<64;i++){
    if(b[i]!==c+type)continue;
    if(s){let ok=true;for(const ch of s){if(/[a-h]/.test(ch)&&(i&7)!==ch.charCodeAt(0)-97)ok=false;if(/[1-8]/.test(ch)&&(i>>3)!==ch.charCodeAt(0)-49)ok=false;}
      if(!ok)continue;}
    if(type==='P'){
      const d=c==='w'?8:-8,capture=(i&7)!==(to&7);
      if(capture){if(i+d+((to&7)-(i&7))!==to)continue;if(!b[to]&&to!==st.ep)continue;}
      else{const two=c==='w'?(i>>3)===1:(i>>3)===6;
        if(!(i+d===to&&!b[to])&&!(two&&i+2*d===to&&!b[i+d]&&!b[to]))continue;}
    }else{ if(!attacks(b,i,to))continue; if(b[to]&&b[to][0]===c)continue; }
    const t=b.slice();t[to]=t[i];t[i]=null;
    if(type==='P'&&to===st.ep&&!b[to])t[to+(c==='w'?-8:8)]=null;
    if(inCheck(t,c))continue;
    cands.push(i);
  }
  if(cands.length!==1)throw new Error('bad move '+san+' cands '+cands.length);
  from=cands[0];
  if(type==='P'&&to===st.ep&&!b[to])b[to+(c==='w'?-8:8)]=null;
  b[to]=promo?c+promo:b[from];b[from]=null;
  if(type==='P'&&Math.abs(to-from)===16)ep=(to+from)/2;
  return {b,turn:o,ep,from,to};
}
if(typeof module!=='undefined')module.exports={startBoard,play,inCheck};
