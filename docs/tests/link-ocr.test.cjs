'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const L=require('../library/link-import.js'),F=require('../library/formats.js'),O=require('../library/ocr.js'),B=require('../library/pdf-book.js');
const url='https://library.example/lesson.txt';
const request=(data,mime,headers={})=>async()=>new Response(data,{headers:{'content-type':mime,...headers}});
test('链接必须由用户选择可直接读取的 HTTPS 站点',()=>{
  for(const v of ['','/file','ftp://example.org/file','http://example.org','https://name:pw@example.org/test','https://192.168.0.17/a','https://[::1]/','https://localhost/x','https://a.local/x','data:text/plain,Text','file:///tmp/a','https://user name.example/file'])
    A.throws(()=>L.address(v));
  A.equal(L.address(' '+url+'#top ').href,url);
});
test('手动读取不发送凭据，不跟随跳转，不保存检索参数',async()=>{
  let config,href;
  const file=await L.read(url+'?time=001#page=2',{request:async(u,opt)=>{
    config=opt;href=u;return new Response('A blue bird. | 一只蓝鸟。',{headers:{'content-type':'text/plain'}});
  }});
  A.equal(href,url+'?time=001');A.equal(file.name,'lesson.txt');
  A.equal(config.mode,'cors');A.equal(config.credentials,'omit');A.equal(config.referrerPolicy,'no-referrer');
  A.equal(config.method,'GET');A.equal(config.cache,'no-store');A.equal(config.redirect,'error');
  A.deepEqual(F.parse(await F.read(file)),[{en:'A blue bird.',zh:'一只蓝鸟。'}]);
});
test('检测真实 PDF 文件内容及无扩展名的文本',async()=>{
  const p=await L.read('https://library.example/get?id=1',{request:request('%PDF-1.7\n','application/octet-stream')});
  A.equal(p.name,'get.pdf');
  const f=await L.read('https://library.example/%E5%8D%95%E8%AF%8D',{request:request('book,书','text/csv')});
  A.equal(f.name,'单词.csv');
});
test('拒绝分享页、登录页、假 PDF、空文件及意外类型',async()=>{
  for(const [body,type] of [['<html>Login</html>','text/plain'],[' \n<!doctype html>','application/pdf'],['a','text/html'],['','text/plain'],['PK\x03\x04','application/zip'],['{}','application/json'],['a','application/javascript'],['\x00\x01','text/plain']]){
    await A.rejects(L.read(url,{request:request(body,type)}));
  }
  await A.rejects(L.read(url+'.pdf',{request:request('Unavailable','application/octet-stream')}),/格式不符/);
  await A.rejects(L.read(url,{request:async()=>new Response('',{status:403})}),/登录/);
  await A.rejects(L.read(url,{request:async()=>{throw TypeError('Network')}}),/跨站/);
});
test('过大的链接、用户取消均不返回文件',async()=>{
  await A.rejects(L.read(url,{request:request('Hello','text/plain',{'content-length':110*1048576})}),/100 MB/);
  const controller=new AbortController();controller.abort();
  await A.rejects(L.read(url,{signal:controller.signal,request:request('Hello','text/plain')}),{name:'AbortError'});
});
test('仅清理带明确正文边界的示例故事，不更改普通文本',()=>{
  A.equal(L.story('Raw text.'),'Raw text.');
  A.equal(L.story('*** START OF BOOK ***\nPreface\nOnce upon a time\nthere was a bee.\n\n[Illustration]\n\nIt flew away.\nTHE END\n*** END OF BOOK ***'),'Once upon a time there was a bee.\nIt flew away.');
});
const row=(text,top=.053,x=.07,size=20)=>({text,top,x,size,y:(1-top)*1000,score:95});
const page=(n,...rows)=>({n,ocr:true,rows,view:[0,0,1000,1000]});
test('扫描文字保留短句，剔除插图数字，分开相距较远的两栏',()=>{
 const tsv=['1\t1\t0\t0\t0\t0\t0\t0\t1000\t1400\t-1\t',
  '5\t1\t1\t1\t1\t1\t75\t180\t70\t30\t85\tYes?',
  '5\t1\t1\t1\t1\t2\t640\t181\t24\t29\t90\t4',
  '5\t1\t1\t1\t2\t1\t75\t290\t70\t30\t92\tWhat',
  '5\t1\t1\t1\t2\t2\t156\t290\t70\t30\t91\tnow?',
  '5\t1\t1\t1\t2\t3\t760\t290\t90\t30\t93\tNext.'].join('\n');
 A.deepEqual(O.decode(tsv).map(r=>r.text),['Yes?','What now?','Next.']);
 A.deepEqual(O.english([row('Lesson 6'),row('A: Yes?',.21),row('Will you take',.36),row('a picture?',.38)]).map(r=>r.text),['Yes?','Will you take a picture?']);
});
test('相邻页眉可校正课号，目录条目、重复页眉不单独分课',()=>{
 const pages=[page(1,row('Contents'),row('Lesson 1',.11),row('Lesson 2',.13)),page(2,row('Lesson 12')),page(3,row('Lesson 1',.05,.81,11)),
   page(4,row('Lesson 73 More rain')),page(5,row('Lesson 13',.05,.82,11)),page(6,row('Lesson 14')),
   page(7,row('Lesson 14',.05,.8,12)),page(8,row('Lesson? A trip')),page(9,row('Lesson 15',.05,.82,11))];
 A.deepEqual(O.headings(pages).map(v=>[v.n,v.name]),[[2,'Lesson 12'],[4,'Lesson 13'],[6,'Lesson 14'],[8,'Lesson 15']]);
 A.deepEqual(O.headings([page(1,row('Unit 16')),page(2,row('Unit 50'))]).map(m=>m.name),['Unit 16','Unit 50']);
});
test('识别范围内按课分组，完整识别结果可回看，附录可过滤',()=>{
 const pages=[page(5,row('Lesson 12'),row('Open the window.',.2),row('Shall we go?',.23)),
  page(6,row('Lesson 12',.05,.8,12),row('New words and expressions',.1),row('The desk.',.3)),
  page(7,row('Appendix 1'),row('The table.',.3))];
 const book=O.prepare({pages,marks:O.headings(pages),total:299,scope:{from:5,to:7},guessed:true});
 const result=B.build(book,{reading:true});
 A.equal(result.sections.length,1);A.equal(result.lines,2);
 A.equal(result.sections[0].from,5);A.equal(result.sections[0].to,6);
 A(B.build(book).lines>result.lines);
 A.throws(()=>B.build(book,{from:1}),/识别范围/);
 for(const bad of [[0,2],[2,1],[2,4],[1.5,2],[1,NaN]])A.throws(()=>O.check(...bad,3));
});
test('分批追加不能覆盖已保存的页码',()=>{
 const saved=[{from:5,to:6},{from:9,to:10}];
 A.equal(B.overlaps(saved,[{from:7,to:8}]),false);
 A.equal(B.overlaps(saved,[{from:6,to:8}]),true);
 A.equal(B.overlaps(saved,[{from:1,to:15}]),true);
});
