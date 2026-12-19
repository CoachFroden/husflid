const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const mem=new Map();
function boot(){
 const elements=new Map();
 const build=()=>({value:'',textContent:'',disabled:false,hidden:false,children:[],handlers:{},classList:{add(){},remove(){}},get valueAsNumber(){return Number(this.value)},addEventListener(name,fn){this.handlers[name]=fn},append(el){this.children.push(el)},replaceChildren(el){this.children=el.children||[]}});
 const document={getElementById(id){if(!elements.has(id))elements.set(id,build());return elements.get(id)},createElement:build,createDocumentFragment:build};
 const ctx=vm.createContext({document,window:{addEventListener(){}},navigator:{},location:{protocol:'file:',reload(){throw Error('unexpected reload')}},confirm:()=>true,crypto:require('crypto').webcrypto,localStorage:{getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)},console});
 vm.runInContext(script,ctx);return {els:elements,ctx};
}
let {els,ctx}=boot();
assert.equal(els.get('draw').disabled,true);
els.get('tickets').value='3';els.get('tickets').handlers.input();
els.get('books').value='2';els.get('books').handlers.input();
assert.equal(els.get('draw').disabled,false);
const seen=new Set();
for(let i=0;i<6;i++){
 els.get('draw').handlers.click();
 const book=+els.get('winner-book').textContent,ticket=+els.get('winner-ticket').textContent;
 assert(book>=1&&book<=2);assert(ticket>=1&&ticket<=3);
 assert(!seen.has(book+':'+ticket));seen.add(book+':'+ticket);
}
assert.equal(els.get('draw').disabled,true);
assert.equal(els.get('tickets').disabled,true);
assert.equal(els.get('history-body').children.length,6);
({els,ctx}=boot());
assert.equal(els.get('history-body').children.length,6);
assert.equal(els.get('draw').disabled,true);
els.get('reset').handlers.click();
assert.equal(els.get('history-body').children.length,0);
assert.equal(els.get('draw').disabled,false);
assert.equal(els.get('tickets').disabled,false);
els.get('tickets').value='1.5';els.get('tickets').handlers.input();
assert.equal(els.get('draw').disabled,true);
els.get('tickets').value='1000000';els.get('tickets').handlers.input();
assert.equal(els.get('draw').disabled,true);
for(let pool=1;pool<=10;pool++){
 for(let mask=0;mask<2**pool;mask++){
   const used=[],remaining=[];
   for(let i=0;i<pool;i++)(mask&(1<<i)?used:remaining).push(i);
   remaining.forEach((expected,ordinal)=>assert.equal(vm.runInContext('remainingTicket('+ordinal+','+JSON.stringify(used)+')',ctx),expected));
 }
}
console.log('PASS: all ticket combinations, exhaustion, input validation, storage restoration, reset and history. Unique winners:',[...seen]);
