'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');

test('首页和学习页可以往返，导入入口、游戏、演示和预览资源可用',()=>{
  const home=read('index.html'),learn=read('learn.html');
  A.match(home,/把听懂的英语，<span>说出来/);
  A.match(home,/href="learn.html">进入学习/);
  A.match(home,/src="learn.html\?preview=1"/);
  A.match(home,/href="learn.html\?import=1"/);
  A.match(learn,/id="homeLink" href="index.html#home"/);
  A.match(learn,/id="import"/);
  for(const page of [home,learn]){
    A.match(page,/data-racing/);
    for(const [,ref] of page.matchAll(/(?:src|href)="([^"]+)"/g)){
      if(ref.startsWith('#')){A(page.includes('id="'+ref.slice(1)+'"'),ref);continue}
      const file=ref.split(/[?#]/,1)[0];
      A(fs.existsSync(path.join(root,file)),file);
    }
  }
  for(const step of ['listen','write','translate','words']){
    for(const suffix of ['','-night'])A(fs.statSync(path.join(root,'site/assets',step+suffix+'.jpg')).size>1000);
  }
});

test('首页体验区用临时存储，不能读取或写入个人课文和学习记录',async()=>{
  const context={window:{TingPreview:{}}};
  vm.runInNewContext(read('library/storage.js'),context);
  const storage=context.window.TingStorage;
  A.equal((await storage.open()).length,0);
  A.equal(storage.get('last','demo-picnic'),'demo-picnic');
  storage.set('last','demo-boat');
  A.equal(storage.get('last'),'demo-boat');
  A.equal(storage.change,undefined);
  vm.runInNewContext(read('library/storage.js'),context);
  A.equal(context.window.TingStorage.get('last','demo-picnic'),'demo-picnic');
});

test('首页演示只接受父页面发来的已知学习操作',()=>{
  const messages=[],actions=[];
  const parent={postMessage:msg=>messages.push(msg.action)};
  let receive;
  const context={window:{},parent,URLSearchParams,location:{protocol:'https:',origin:'https://example.test',search:'?preview=1'},
    document:{documentElement:{hasAttribute:()=>false,dataset:{}}},addEventListener:(type,fn)=>{if(type==='message')receive=fn}};
  vm.runInNewContext(read('site/preview.js'),context);
  context.window.TingPreview.controls(action=>actions.push(action));
  const send=(action,source=parent,origin=context.location.origin)=>receive({source,origin,data:{type:'ty-control',action}});
  send('words',{});send('write',parent,'https://elsewhere.test');send('remove');send('read');send('pause');send('ready?');
  A.deepEqual(actions,['read','pause']);A.deepEqual(messages,['ready','ready']);
});
