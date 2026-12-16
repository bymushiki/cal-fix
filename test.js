const { parseTime } = require('./timeparse.js');
const cases = {'830':'08:30','2030':'20:30','9':'09:00','0830':'08:30','1230':'12:30','15':'15:00','130':'01:30','2460':null,'':null,'12345':null,'8:30':'08:30','abc':null,'0':'00:00','2359':'23:59','60':'60'==='x'?null:null};
let ng=0;
for(const [i,e] of Object.entries(cases)){const r=parseTime(i);if(r!==e){ng++;console.log('NG',i,r,e);}}
console.log(ng?'FAIL':'ALL OK');process.exit(ng?1:0);
