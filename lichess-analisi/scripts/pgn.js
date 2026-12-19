// Parse a Lichess PGN (annotated or not) into headers + main-line plies.
// Each ply: {ply, label, color, san, eval, clock, judgment, best}
//   ply      = half-moves played BEFORE this move (0 = White's first move)
//   eval     = engine eval AFTER the move, from White's side ("0.91", "#-15") or null
//   judgment = Lichess comment such as "(0.26 → 0.91) Inaccuracy. Nbd7 was best." or null
//   best     = engine variation (SAN list) starting from the position BEFORE this move, or null
function parsePGN(text){
  const headers={};
  text=text.replace(/^\s*\[(\w+)\s+"(.*)"\]\s*$/gm,(_,k,v)=>{headers[k]=v;return ''});
  const plies=[];let i=0,depth=0,varBuf=[],cur=null;
  const n=text.length;
  while(i<n){
    const c=text[i];
    if(c==='{'){const j=text.indexOf('}',i);const body=text.slice(i+1,j<0?n:j).trim();i=j<0?n:j+1;
      if(depth===0&&cur){
        const ev=body.match(/\[%eval\s+([^\]\s]+)/);if(ev)cur.eval=ev[1];
        const ck=body.match(/\[%clk\s+([^\]\s]+)/);if(ck)cur.clock=ck[1];
        const rest=body.replace(/\[%[^\]]*\]/g,'').trim();
        if(rest&&/Inaccuracy|Mistake|Blunder|Checkmate|forced|best/i.test(rest))cur.judgment=rest;
        else if(rest&&!cur.note)cur.note=rest;
      }
      continue;}
    if(c==='('){depth++;if(depth===1)varBuf=[];i++;continue;}
    if(c===')'){depth--;if(depth===0&&cur&&!cur.best)cur.best=varBuf.slice();i++;continue;}
    if(/\s/.test(c)){i++;continue;}
    let j=i;while(j<n&&!/[\s{}()]/.test(text[j]))j++;
    const tok=text.slice(i,j);i=j;
    if(/^\d+\.+$/.test(tok)||/^\$\d+$/.test(tok))continue;
    if(/^(1-0|0-1|1\/2-1\/2|\*)$/.test(tok))continue;
    const m=tok.replace(/^\d+\.+/,'');if(!m)continue;
    const san=m.replace(/[!?]+$/,'');
    if(depth===0){
      const ply=plies.length;
      cur={ply,label:(Math.floor(ply/2)+1)+(ply%2?'...':'.')+san,color:ply%2?'black':'white',san,eval:null,clock:null,judgment:null,best:null};
      plies.push(cur);
    }else if(depth===1)varBuf.push(san);
  }
  return {headers,plies,moves:plies.map(p=>p.san)};
}
module.exports={parsePGN};
