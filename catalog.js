// Source: ICORE Conference Portal, ICORE2026, pages 1–2 sorted by rank.
// ACMMM and USENIX-Security correspond to the display names ACM MM and USENIX Security.
const aStarNames = new Set(["ACL","IJCAI","SIGMOD","ICML","LICS","SIGIR","KDD","USENIX Security","VLDB","COLT","SIGCOMM","ICALP","ASE","ICCV","UIST","PODS","SIGGRAPH","PODC","EC","KR","ICSE","NeurIPS","CVPR","ICLR","AAAI","EMNLP","ACM MM","ICRA","CHI","ICDM","ECCV"]);
const rankUrl="https://portal.core.edu.au/conf-ranks/?search=&by=all&source=ICORE2026&sort=arank&page=1";
const tiles = {ACL:0,IJCAI:1,ICDCS:2,ISSTA:3,SIGMOD:4,ICML:5,LICS:6,SIGIR:7,KDD:7,"USENIX Security":8,VLDB:9,COLT:10,SIGCOMM:11,SAIS:12,ICALP:13,MICCAI:14,UAI:15,IROS:16,ASE:17,ICCV:18,UIST:19,PODS:4,SIGGRAPH:21,EC:22,PODC:23,ICSE:24,KR:25};
const nameOf = c => c.id+" "+(c.year||c.start.slice(0,4));
const rankBadge = c => c.star?'<span class="rank" title="ICORE 2026 · A*">A*</span>':"";
function stamp(c){
  const tile=c.tile===undefined?tiles[c.id]:c.tile;
  const n=tile>=20?tile-20:tile||0;
  const cols=tile>=20?4:5,rows=cols-1;
  const x=((n%cols+.02)/(cols-1+.04)*100), y=((Math.floor(n/cols)+.02)/(rows-1+.04)*100);
  return '<span aria-hidden="true" class="stamp'+(tile>=20?' extra':'')+'" style="--x:'+x+'%;--y:'+y+'%"></span>';
}
function watchState(c){
  if(c.status==="tentative")return "Tentative · Jun 6 AoE";
  if(c.status==="closed")return "Papers closed";
  return "Paper deadline TBA";
}
for(let index=0; index<conferences.length;index++){
  const c=conferences[index];
  c.index=index;c.key=c.id+"-"+(c.year||c.start.slice(0,4));
  c.star=aStarNames.has(c.id);
  c.events=[];
  c.rounds.forEach((round,r)=>round.forEach((e,i)=>{
    e.bare=e.date.length===10;
    e.ms=Date.parse(e.date+(e.bare?"T23:59:59-12:00":""));
    e.round=r;e.conf=index;e.key=c.key+"-"+r+"-"+i;
    c.events.push(e);
  }));
}
function selectRound(c,now){
  if(c.status){
    c.next=c.events.find(e=>e.ms>now);
    c.closed=!c.next;
    return;
  }
  const last=a=>a[a.length-1];
  // Prefer rounds that still accept new registrations.
  const round=c.rounds.find(r=>r[0].ms>now)||c.rounds.find(r=>last(r).ms>now)||last(c.rounds);
  c.next=round.find(e=>e.ms>now)||last(round);
  c.paper=last(round);
  c.late=round[0].ms<=now&&c.paper.ms>now;
  c.closed=last(c.events).ms<=now;
}
