#!/usr/bin/env node
// Usage: node moments.js partita.pgn [username]
// Prints game info and every ply that Lichess judged (Inaccuracy/Mistake/Blunder/lost mate),
// with eval swing, clock and the engine's best line. Use it to pick the key moments.
const fs=require('fs'),path=require('path');
const {parsePGN}=require(path.join(__dirname,'pgn.js'));
const {startBoard,play}=require(path.join(__dirname,'chess-core.js'));
const [file,user]=process.argv.slice(2);
if(!file){console.error('Usage: node moments.js partita.pgn [username]');process.exit(1)}
const g=parsePGN(fs.readFileSync(file,'utf8'));
const H=g.headers;
let color=null;
if(user){if((H.White||'').toLowerCase()===user.toLowerCase())color='white';else if((H.Black||'').toLowerCase()===user.toLowerCase())color='black';}
console.log(`${H.White} (${H.WhiteElo}) - ${H.Black} (${H.BlackElo})  ${H.Result}  ${H.TimeControl}  ${H.Opening||''}`);
console.log(`Termination: ${H.Termination||''}  Moves: ${g.plies.length} plies  Player color: ${color||'? (pass username)'}`);
// validate main line
let st={b:startBoard(),turn:'w',ep:null};
try{g.moves.forEach(m=>{st=play(st,m)});console.log('Main line: all moves legal');}catch(e){console.log('MAIN LINE ERROR: '+e.message)}
const hasEval=g.plies.some(p=>p.eval!=null);
if(!hasEval)console.log('\nWARNING: no [%eval] found. Ask the user to request the computer analysis on Lichess and export the annotated PGN.');
console.log('\nJudged moves (ply = index to use in the spec):');
let prevEval='0.2';
for(const p of g.plies){
  if(p.judgment){
    const who=color?(p.color===color?'YOU ':'OPP '):'';
    console.log(`\n[ply ${p.ply}] ${who}${p.label}  eval after: ${p.eval}  clock: ${p.clock}`);
    console.log('   '+p.judgment);
    if(p.best)console.log('   best line: '+p.best.join(' '));
    // next moves actually played (for the "played" line)
    console.log('   game continues: '+g.moves.slice(p.ply,p.ply+6).join(' '));
  }
}
// clock summary
const clocks=g.plies.filter(p=>p.clock);
if(clocks.length){
  const low=c=>{const [h,m,s]=c.split(':').map(Number);return h*3600+m*60+s};
  for(const side of ['white','black']){
    const cs=clocks.filter(p=>p.color===side);
    if(!cs.length)continue;
    const minP=cs.reduce((a,b)=>low(b.clock)<low(a.clock)?b:a);
    console.log(`\nClock ${side}: lowest ${minP.clock} after ${minP.label}`);
  }
}
