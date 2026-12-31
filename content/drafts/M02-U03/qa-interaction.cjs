const fs=require('fs'),vm=require('vm'),assert=require('assert');
class E {constructor(value=''){this.value=value;this.checked=false;this.hidden=false;this.disabled=false;this.handlers={};this.children=[];this.style={};this.textContent='';this.className='';this.title=new (class{constructor(){this.textContent=''}})();}
addEventListener(kind,fn){this.handlers[kind]=fn}
fire(kind){assert(this.handlers[kind],kind);this.handlers[kind]();}
cloneNode(){return new E()}
querySelector(q){assert.equal(q,'.title');return this.title}
appendChild(x){this.children.push(x);x.remove=()=>{this.children=this.children.filter(c=>c!==x)}}
get lastElementChild(){return this.children.at(-1)}}
function test(path){const html=fs.readFileSync(path,'utf8'),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let q={};for(const [,id] of html.matchAll(/id="([^"]+)"/g))q[id]=new E();
q['nested-list'].children=[new E(),new E()];q['size-width'].value='360';q['constraint-width'].value='320';q['constraint-side'].value='right';q['resp-state'].value='A';q['resp-edit'].value='סדנת צילום';q['nested-extra'].hidden=true;
vm.runInNewContext(script,{document:{getElementById:id=>{assert(q[id],id);return q[id]}}});
let n=0;function ck(actual,expected){assert.equal(actual,expected);n++}
ck(q['nested-list'].children.length,2);ck(q['remove-card'].disabled,true);
q['add-info'].checked=true;q['add-info'].fire('change');ck(q['nested-extra'].hidden,false);
q['add-info'].checked=false;q['add-info'].fire('change');ck(q['nested-extra'].hidden,true);
for(let i=0;i<4;i++)q['add-card'].fire('click');ck(q['nested-list'].children.length,5);ck(q['add-card'].disabled,true);
for(let i=0;i<4;i++)q['remove-card'].fire('click');ck(q['nested-list'].children.length,2);ck(q['remove-card'].disabled,true);
q['size-width'].value='280';q['size-width'].fire('input');ck(q['size-frame'].style.width,'280px');ck(q['size-out'].textContent,'280px');
q['badge-edit'].value='נותרו שני מקומות';q['badge-edit'].fire('input');ck(q['badge-preview'].textContent,'נותרו שני מקומות');
q['constraint-width'].value='400';q['constraint-width'].fire('input');ck(q['constraint-frame'].style.width,'400px');ck(q['constraint-out'].textContent,'400px');
q['constraint-side'].value='left';q['constraint-side'].fire('change');ck(q['constraint-dot'].className,'constraint-dot constraint-left');
q['constraint-side'].value='right';q['constraint-side'].fire('change');ck(q['constraint-dot'].className,'constraint-dot constraint-right');
q['resp-state'].value='B';q['resp-state'].fire('change');ck(q['resp-frame'].style.width,'360px');ck(q['resp-title'].textContent,'סדנת צילום');
q['resp-state'].value='C';q['resp-state'].fire('change');ck(q['resp-frame'].style.width,'360px');ck(q['resp-title'].textContent,'סדנת צילום דיגיטלית למתחילים ולמשפחות');
q['resp-edit'].value='תוכן ארוך חדש';q['resp-edit'].fire('input');ck(q['resp-title'].textContent,'תוכן ארוך חדש');
q['resp-bad'].checked=true;q['resp-bad'].fire('change');ck(q['resp-title'].className,'badfixed');
q['resp-bad'].checked=false;q['resp-bad'].fire('change');ck(q['resp-title'].className,'');
q['resp-state'].value='A';q['resp-state'].fire('change');ck(q['resp-frame'].style.width,'640px');ck(q['resp-title'].textContent,'סדנת צילום');
console.log(path,n,'event/state checks PASS (mock DOM; not browser layout)');
}
process.argv.slice(2).forEach(test)
