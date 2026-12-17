/* LOGIBRIDGE site search — replaces Sixshop /productSearch with full-site index (news, contents, newsletters, companies, experts, courses) */
(function(){"use strict";
if(window.__lbsearch)return;window.__lbsearch=1;
var d=document;
var IDX=['https://cdn.jsdelivr.net/gh/logibridgekorea-wq/logibridge-web@main/search/index.json','https://raw.githubusercontent.com/logibridgekorea-wq/logibridge-web/main/search/index.json'];
var IMG='https://contents.sixshop.com/uploadedFiles/92231/';
var F='"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
var SF='"Noto Serif KR","Nanum Myeongjo",serif';
var T={n:'뉴스',a:'콘텐츠',l:'뉴스레터',c:'물류기업',e:'전문가',k:'교육',g:'English'};
var ORDER=['all','img','n','a','l','c','e','k','g'];
var CHIPS=['CJ대한통운','쿠팡','풀필먼트','콜드체인','포워딩','해운','항공화물','물류센터','택배','관세','안전운임','AI'];
var css=''+
'#displayCanvas>*:not(#lbsr){display:none!important}'+
'#lbsr{font-family:'+F+';color:#0f1a1c;background:#fff;-webkit-font-smoothing:antialiased}'+
'#lbsr *{box-sizing:border-box}'+
'#lbsr .hd{background:#0b2a2e;color:#fff;padding:56px 0 30px}'+
'#lbsr .w{max-width:1080px;margin:0 auto;padding:0 24px}'+
'#lbsr .ey{font-size:12px;letter-spacing:.18em;color:#ffcd00;font-weight:700;margin:0 0 12px}'+
'#lbsr h1{font-family:'+SF+';font-size:clamp(26px,3.4vw,38px);font-weight:700;line-height:1.25;margin:0 0 22px;color:#fff;letter-spacing:-.01em}'+
'#lbsr form{display:flex;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.18)}'+
'#lbsr input{flex:1;min-width:0;border:0;outline:0;padding:17px 20px;font:500 17px/1.3 '+F+';color:#0f1a1c;background:#fff}'+
'#lbsr form button{border:0;background:#ffcd00;color:#0b2a2e;font:800 15px '+F+';padding:0 26px;cursor:pointer}'+
'#lbsr .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}'+
'#lbsr .chips a{font-size:13.5px;color:#c3d3d1;border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:6px 13px;text-decoration:none;cursor:pointer}'+
'#lbsr .chips a:hover{color:#0b2a2e;background:#ffcd00;border-color:#ffcd00}'+
'#lbsr .tabs{display:flex;gap:4px;overflow-x:auto;border-bottom:1px solid #dbe3e2;margin:26px 0 6px;scrollbar-width:none}'+
'#lbsr .tabs::-webkit-scrollbar{display:none}'+
'#lbsr .tabs button{flex:none;border:0;background:none;font:600 15px '+F+';color:#5b6b6e;padding:12px 12px;border-bottom:3px solid transparent;cursor:pointer;white-space:nowrap}'+
'#lbsr .tabs button.on{color:#0b2a2e;border-bottom-color:#ffcd00}'+
'#lbsr .tabs small{font-size:12px;color:#8a9a9c;margin-left:4px;font-weight:500}'+
'#lbsr .meta{font-size:14px;color:#5b6b6e;margin:14px 0 4px}'+
'#lbsr .meta b{color:#0b2a2e}'+
'#lbsr ol{list-style:none;margin:0;padding:0}'+
'#lbsr li{border-bottom:1px solid #e9eeed}'+
'#lbsr li a{display:flex;gap:18px;align-items:flex-start;padding:20px 0;text-decoration:none;color:inherit}'+
'#lbsr li a:hover h3{text-decoration:underline;text-decoration-color:#ffcd00;text-decoration-thickness:2px;text-underline-offset:4px}'+
'#lbsr .tx{flex:1;min-width:0}'+
'#lbsr .tg{display:inline-block;font-size:11.5px;font-weight:700;letter-spacing:.06em;color:#0e6f63;margin-bottom:6px}'+
'#lbsr h3{font-family:'+SF+';font-size:18.5px;font-weight:700;line-height:1.45;margin:0 0 6px;color:#0f1a1c;word-break:keep-all}'+
'#lbsr p{font-size:14.5px;line-height:1.65;color:#5b6b6e;margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
'#lbsr mark{background:rgba(255,205,0,.38);color:inherit;padding:0 1px}'+
'#lbsr .th{flex:none;width:132px;height:88px;border-radius:8px;background:#f3f6f5 center/cover no-repeat;border:1px solid #e9eeed}'+
'#lbsr .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:18px;margin:18px 0 8px}#lbsr .gr a{text-decoration:none;color:inherit;display:block}#lbsr .gr .gi{aspect-ratio:4/3;border-radius:8px;background:#f3f6f5 center/cover no-repeat;border:1px solid #e9eeed;transition:transform .2s}#lbsr .gr a:hover .gi{transform:translateY(-2px)}#lbsr .gr b{display:block;font:600 13.5px/1.45 '+F+';margin-top:8px;color:#0f1a1c;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#lbsr .gr small{font-size:11.5px;color:#0e6f63;font-weight:700}@media(max-width:640px){#lbsr .gr{grid-template-columns:repeat(2,1fr);gap:12px}}'+'#lbsr .more{display:block;margin:28px auto 70px;border:1px solid #0b2a2e;background:#fff;color:#0b2a2e;font:700 15px '+F+';padding:14px 34px;border-radius:999px;cursor:pointer}'+
'#lbsr .more:hover{background:#0b2a2e;color:#fff}'+
'#lbsr .empty{padding:60px 0 90px;text-align:center;color:#5b6b6e;font-size:15.5px;line-height:1.8}'+
'#lbsr .empty b{color:#0b2a2e}'+
'#lbsr .empty a{color:#0e6f63;font-weight:700}'+
'#lbsr .sk{height:88px;margin:20px 0;border-radius:8px;background:linear-gradient(90deg,#f3f6f5,#e9eeed,#f3f6f5);background-size:200% 100%;animation:lbsk 1.2s infinite}'+
'@keyframes lbsk{to{background-position:-200% 0}}'+
'@media(max-width:640px){#lbsr .hd{padding:40px 0 24px}#lbsr .w{padding:0 18px}#lbsr input{font-size:16px;padding:15px 16px}#lbsr form button{padding:0 18px}'+
'#lbsr .th{width:92px;height:66px}#lbsr li a{gap:14px;padding:17px 0}#lbsr h3{font-size:16.5px}#lbsr p{font-size:13.5px}#lbsr .tabs button{font-size:14px;padding:11px 9px}}';

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function norm(s){return String(s||'').toLowerCase().replace(/\s+/g,'')}
function url(r){return (r[0].charAt(0)==='b'?'/blogPost/':'/product/')+r[0].slice(2)}
function num(r){var m=r[0].match(/(\d+)$/);return m?+m[1]:0}

var rows=null,state={q:'',tab:'all',shown:20},res=[],root;

function hl(text,toks){var t=esc(text);toks.forEach(function(k){if(!k)return;var re=new RegExp('('+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');t=t.replace(re,'<mark>$1</mark>')});return t}

function search(q){
  var toks=q.trim().split(/\s+/).filter(Boolean).map(function(x){return x.toLowerCase()});
  var nq=norm(q);if(!nq)return [];
  var out=[];
  for(var i=0;i<rows.length;i++){var r=rows[i],nt=r._t,nd=r._d,s=0,ok=true;
    for(var j=0;j<toks.length;j++){var k=norm(toks[j]);var inT=nt.indexOf(k)>-1,inD=nd.indexOf(k)>-1;if(!inT&&!inD){ok=false;break}s+=inT?20:5}
    if(!ok){if(toks.length>1&&nt.indexOf(nq)>-1)s=20;else continue}
    if(nt===nq)s+=100;else if(nt.indexOf(nq)===0)s+=40;else if(nt.indexOf(nq)>-1)s+=15;
    if(r[3]==='c'||r[3]==='e')s+=6;
    out.push({r:r,s:s,n:num(r)});
  }
  out.sort(function(a,b){return b.s-a.s||(a.r[3]==='n'&&b.r[3]==='n'?b.n-a.n:0)});
  return out.map(function(o){return o.r});
}

function render(){
  var q=state.q.trim(),toks=q.split(/\s+/).filter(Boolean);
  var box=root.querySelector('.res');
  if(!rows){box.innerHTML='<div class="sk"></div><div class="sk"></div><div class="sk"></div>';return}
  if(!q){
    var recent=rows.filter(function(r){return r[3]==='n'}).sort(function(a,b){return num(b)-num(a)}).slice(0,10);
    box.innerHTML='<div class="meta">검색어를 입력하세요. 뉴스·콘텐츠·뉴스레터·물류기업·전문가·교육 <b>'+rows.length.toLocaleString()+'건</b>을 한 번에 찾습니다.</div><div class="meta" style="margin-top:22px"><b>최신 뉴스</b></div><ol>'+recent.map(function(r){return item(r,[])}).join('')+'</ol>';
    root.querySelector('.tabs').innerHTML='';return;
  }
  var cnt={all:res.length,img:0};res.forEach(function(r){cnt[r[3]]=(cnt[r[3]]||0)+1;if(r[4])cnt.img++});if(state.tab!=='all'&&!cnt[state.tab])state.tab='all';
  root.querySelector('.tabs').innerHTML=ORDER.filter(function(k){return k==='all'||cnt[k]}).map(function(k){return '<button data-t="'+k+'" class="'+(state.tab===k?'on':'')+'">'+(k==='all'?'전체':k==='img'?'이미지':T[k])+'<small>'+(cnt[k]||0)+'</small></button>'}).join('');
  var list=state.tab==='all'?res:state.tab==='img'?res.filter(function(r){return r[4]}):res.filter(function(r){return r[3]===state.tab});
  if(!list.length){box.innerHTML='<div class="empty"><b>“'+esc(q)+'”</b>에 대한 결과가 없습니다.<br>띄어쓰기를 바꾸거나 더 짧은 단어로 검색해 보세요.<br><br>찾는 물류기업이 없다면 <a href="/guide">우리 회사 무료 등록하기 →</a></div>';return}
  box.innerHTML='<div class="meta"><b>“'+esc(q)+'”</b> 검색 결과 '+list.length.toLocaleString()+'건</div>'+(state.tab==='img'?'<div class="gr">'+list.slice(0,state.shown).map(gitem).join('')+'</div>':'<ol>'+list.slice(0,state.shown).map(function(r){return item(r,toks)}).join('')+'</ol>')+(list.length>state.shown?'<button class="more">결과 더 보기 ('+(list.length-state.shown).toLocaleString()+'건 남음)</button>':'');
}
function gitem(r){var img=/^https?:/.test(r[4])?r[4]:IMG+r[4];return '<a href="'+url(r)+'"><div class="gi" style="background-image:url(\''+esc(img)+'\')"></div><small>'+T[r[3]]+'</small><b>'+esc(r[1])+'</b></a>'}
function item(r,toks){
  var img=r[4]?(/^https?:/.test(r[4])?r[4]:IMG+r[4]):'';
  return '<li><a href="'+url(r)+'"><div class="tx"><span class="tg">'+T[r[3]]+'</span><h3>'+hl(r[1],toks)+'</h3>'+(r[2]?'<p>'+hl(r[2],toks)+'</p>':'')+'</div>'+(img?'<div class="th" style="background-image:url(\''+esc(img)+'\')"></div>':'')+'</a></li>';
}
function run(q,push){state.q=q;state.tab='all';state.shown=20;if(rows)res=search(q);render();
  try{var u=new URL(location.href);if(q)u.searchParams.set('keyword',q);else u.searchParams.delete('keyword');history.replaceState(null,'',u.toString())}catch(e){}
  d.title=(q?q+' 검색 | ':'검색 | ')+'로지브릿지(LOGIBRIDGE)';}

function load(i){
  i=i||0;if(i>=IDX.length){root.querySelector('.res').innerHTML='<div class="empty">검색 데이터를 불러오는 중입니다. 잠시만 기다려 주세요…</div>';setTimeout(function(){load(0)},15000);return}
  fetch(IDX[i]+(i?'?v='+Math.floor(Date.now()/3e5):'')).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
    rows=j.rows;rows.forEach(function(r){r._t=norm(r[1]);r._d=norm(r[2])});res=search(state.q);render();
  }).catch(function(){load(i+1)});
}

function mount(){
  var dc=d.getElementById('displayCanvas');if(!dc)return false;
  if(d.getElementById('lbsr'))return true;
  var st=d.createElement('style');st.id='lbsr-css';st.textContent=css;d.head.appendChild(st);
  root=d.createElement('div');root.id='lbsr';
  var q0='';try{q0=new URLSearchParams(location.search).get('keyword')||''}catch(e){}
  root.innerHTML='<div class="hd"><div class="w"><p class="ey">LOGIBRIDGE SEARCH</p><h1>물류의 모든 기록을 검색합니다</h1>'+
   '<form role="search"><input type="search" name="keyword" autocomplete="off" placeholder="기업명·키워드 (예: CJ대한통운, 풀필먼트, 안전운임)" aria-label="사이트 검색"><button type="submit">검색</button></form>'+
   '<div class="chips">'+CHIPS.map(function(c){return '<a data-q="'+esc(c)+'">'+esc(c)+'</a>'}).join('')+'</div></div></div>'+
   '<div class="w"><div class="tabs" role="tablist"></div><div class="res"></div></div>';
  dc.insertBefore(root,dc.firstChild);
  var inp=root.querySelector('input');inp.value=q0;state.q=q0;try{var tb=new URLSearchParams(location.search).get('tab');if(tb&&ORDER.indexOf(tb)>-1)state.tab=tb}catch(e){}
  var tmr;inp.addEventListener('input',function(){clearTimeout(tmr);tmr=setTimeout(function(){run(inp.value)},180)});
  root.querySelector('form').addEventListener('submit',function(e){e.preventDefault();run(inp.value);inp.blur()});
  root.addEventListener('click',function(e){var c=e.target.closest('[data-q]');if(c){inp.value=c.getAttribute('data-q');run(inp.value);return}
    var t=e.target.closest('[data-t]');if(t){state.tab=t.getAttribute('data-t');state.shown=20;render();return}
    if(e.target.closest('.more')){state.shown+=30;render()}});
  render();load();
  if(!q0)setTimeout(function(){try{inp.focus({preventScroll:true})}catch(e){}},300);
  return true;
}
var n=0;(function go(){if(!mount()&&n++<60)setTimeout(go,100)})();
})();
