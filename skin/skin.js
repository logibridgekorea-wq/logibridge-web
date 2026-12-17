/* LOGIBRIDGE site skin — header restyle + homepage (logibridge.kr) */
(function(){"use strict";
if(window.__lbskin)return;window.__lbskin=1;
var d=document,P=location.pathname.replace(/\/+$/,'')||'/';
function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
if(!d.querySelector('link[data-lb-font]')){var l=el('link');l.rel='stylesheet';l.setAttribute('data-lb-font','1');l.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';d.head.appendChild(l)}
var F='"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
var C={ink:'#0b2a2e',ink2:'#123a3f',sig:'#ffcd00',sea:'#2fb39a',paper:'#f3f6f5',tx:'#0f1a1c',mu:'#5b6b6e',ln:'#dbe3e2'};
var CSS=''+
/* header */
'#siteHeader{background:#fff!important;border-bottom:1px solid '+C.ln+'!important;box-shadow:none!important}'+
'#siteHeader .headerLogo{font-family:'+F+'!important;font-weight:800!important;letter-spacing:.04em!important;color:'+C.ink+'!important;margin-right:28px!important;white-space:nowrap!important}'+
'@media(min-width:1001px){#siteHeader ul.headerMenuListContents.desktop{display:flex!important;flex-wrap:wrap!important;justify-content:flex-start!important;align-items:center!important;gap:2px 22px!important;width:auto!important;max-width:none!important}'+
'#siteHeader ul.headerMenuListContents.desktop>li.menu-navi{width:auto!important;min-width:0!important;margin:0!important;padding:0!important;float:none!important;flex:0 0 auto!important;text-align:left!important}}'+
'#siteHeader .headerMenuListContents.desktop .menu-navi>a.menu-name{font-family:'+F+'!important;font-size:14.5px!important;font-weight:600!important;color:'+C.tx+'!important;letter-spacing:-.015em!important;text-transform:none!important;padding:8px 0!important;border-bottom:2px solid transparent}'+
'#siteHeader .headerMenuListContents.desktop .menu-navi>a.menu-name:hover{border-bottom-color:'+C.sig+'}'+
'#siteHeader .menu-navi.lb-new>a.menu-name:after,.headerMenuList.mobile .menu-navi.lb-new>a:after,ul.mobileSubmenuList .menu-navi.lb-new>a:after{content:"NEW";display:inline-block;font-size:9.5px;font-weight:800;letter-spacing:.04em;background:'+C.sig+';color:'+C.ink+';padding:2px 5px;margin-left:6px;vertical-align:2px;border-radius:3px}'+
'#siteHeader .headerCustomer,#siteHeader .headerCustomer *{font-family:'+F+'!important}#siteHeader .headerCustomer{white-space:nowrap!important}#siteHeader .headerCustomer a,#siteHeader .headerCustomer span{white-space:nowrap!important;writing-mode:horizontal-tb!important}'+
'.lb-darkbar{background:'+C.ink+'!important}'+
/* popup */
'html body #lfhp{font-family:'+F+'}html body #lfhp .hp-bg{background:rgba(7,30,33,.6)}html body #lfhp .hp-card{background:'+C.ink+';border:1px solid rgba(255,205,0,.35);border-radius:14px}'+
'html body #lfhp .hp-vis{background:'+C.ink2+'}html body #lfhp .hp-grid i{border-top:6px solid '+C.sig+'}html body #lfhp .hp-fade{background:linear-gradient(90deg,rgba(11,42,46,0) 55%,'+C.ink+' 100%),linear-gradient(0deg,rgba(11,42,46,.55),rgba(11,42,46,0) 45%)}'+
'html body #lfhp .hp-live{background:rgba(11,42,46,.9);border-color:rgba(255,205,0,.6);color:'+C.sig+'}html body #lfhp .hp-k{color:'+C.sig+'}html body #lfhp h2{background:none;-webkit-text-fill-color:#fff;color:#fff}html body #lfhp .hp-d{color:#c3d3d1}html body #lfhp .hp-d b{color:'+C.sig+'}'+
'html body #lfhp li:before{background:'+C.sig+'}html body #lfhp .hp-go{background:'+C.sig+';color:'+C.ink+'!important;box-shadow:none;border-radius:10px}html body #lfhp .hp-join{border-radius:10px}html body #lfhp .hp-today{color:#8fb0ad}'+
'@media(max-width:680px){html body #lfhp .hp-card{border-radius:14px 14px 0 0}html body #lfhp .hp-fade{background:linear-gradient(0deg,'+C.ink+' 0%,rgba(11,42,46,0) 70%)}}'+
/* home */
'.lbh{font-family:'+F+';color:'+C.tx+';-webkit-font-smoothing:antialiased;word-break:keep-all;text-align:left;letter-spacing:-.012em;line-height:1.7;background:'+C.paper+'}'+
'.lbh *{box-sizing:border-box;margin:0;padding:0}.lbh a{color:inherit;text-decoration:none}.lbh .w{max-width:1240px;margin:0 auto;padding:0 32px}'+
'.lbh-hero{background:'+C.ink+';color:#fff;position:relative;overflow:hidden}'+
'.lbh-hero:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:64px 64px;mask-image:linear-gradient(90deg,transparent,#000 60%);-webkit-mask-image:linear-gradient(90deg,transparent,#000 60%)}'+
'.lbh-hero .w{position:relative;display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,.85fr);gap:56px;padding-top:88px;padding-bottom:80px;align-items:end}'+
'.lbh-eb{font-size:12.5px;font-weight:700;letter-spacing:.16em;color:'+C.sig+';margin-bottom:22px}'+
'.lbh h1{font-size:clamp(36px,5.2vw,68px);line-height:1.12;letter-spacing:-.045em;font-weight:300}.lbh h1 b{font-weight:800;color:'+C.sig+'}'+
'.lbh-lead{font-size:17px;line-height:1.8;color:#c3d3d1;max-width:600px;margin:22px 0 30px}'+
'.lbh-q{display:flex;background:#fff;max-width:660px}.lbh-q input{flex:1;min-width:0;border:0;outline:0;padding:18px 20px;font:500 16px '+F+';color:'+C.tx+'}.lbh-q input::placeholder{color:#8a9a9c}.lbh-q button{border:0;background:'+C.sig+';color:'+C.ink+';font:800 15px '+F+';padding:0 24px;cursor:pointer}'+
'.lbh-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.lbh-chips a{font-size:13px;font-weight:600;color:#d7e3e1;border:1px solid rgba(255,255,255,.22);padding:6px 12px;border-radius:999px}.lbh-chips a:hover{border-color:'+C.sig+';color:'+C.sig+'}'+
'.lbh-stats{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid rgba(255,255,255,.16)}.lbh-stats div{padding:16px 0;border-bottom:1px solid rgba(255,255,255,.16)}.lbh-stats b{display:block;font-size:34px;font-weight:600;letter-spacing:-.03em;line-height:1.15}.lbh-stats span{font-size:12.5px;color:#9fb5b2}'+
'.lbh-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 20px;font-size:15px;font-weight:800;border-radius:8px;margin-top:12px;border:1px solid transparent}'+
'.lbh-btn.y{background:'+C.sig+';color:'+C.ink+'!important;margin-top:20px}.lbh-btn.y:hover{filter:brightness(1.06)}.lbh-btn.o{border-color:rgba(255,255,255,.4);color:#fff!important}.lbh-btn.o:hover{border-color:#fff}'+
'.lbh-sec{padding:84px 0 0}.lbh-sh{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:24px}.lbh-sh h2{font-size:clamp(25px,3vw,36px);letter-spacing:-.045em;line-height:1.2;font-weight:800;color:'+C.ink+'}.lbh-sh p{color:'+C.mu+';font-size:15px;margin-top:6px}.lbh-sh>a{font-size:14px;font-weight:700;color:'+C.ink+';white-space:nowrap}'+
'.lbh-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}'+
'.lbh-card{display:flex;flex-direction:column;background:#fff;border:1px solid '+C.ln+';border-radius:14px;padding:26px 26px 24px;min-height:220px;transition:border-color .15s,transform .15s}'+
'.lbh-card:hover{border-color:'+C.ink+';transform:translateY(-2px)}'+
'.lbh-ic{width:44px;height:44px;border-radius:10px;background:'+C.paper+';color:'+C.ink+';display:flex;align-items:center;justify-content:center}.lbh-card:hover .lbh-ic{background:'+C.sig+'}'+
'.lbh-card h3{font-size:21px;letter-spacing:-.035em;font-weight:800;margin:18px 0 8px;color:'+C.ink+';display:flex;align-items:center;gap:8px}.lbh-card p{font-size:15px;color:'+C.mu+';flex:1}.lbh-card em{font-style:normal;font-size:13.5px;font-weight:700;color:'+C.ink+';margin-top:16px}'+
'.lbh-new{font-size:10px;font-weight:800;background:'+C.sig+';color:'+C.ink+';padding:2px 6px;border-radius:3px;letter-spacing:.04em}'+
'.lbh-tools{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));background:#fff;border:1px solid '+C.ln+';border-radius:14px;overflow:hidden}'+
'.lbh-tools a{padding:20px 18px;border-right:1px solid '+C.ln+'}.lbh-tools a:last-child{border-right:0}.lbh-tools b{display:block;font-size:16px;color:'+C.ink+';letter-spacing:-.02em}.lbh-tools span{display:block;font-size:13px;color:'+C.mu+';margin-top:3px}.lbh-tools a:hover{background:'+C.paper+'}'+
'.lbh-expo{margin-top:84px;background:'+C.ink+';color:#fff}.lbh-expo .w{display:grid;grid-template-columns:1.3fr .7fr;gap:48px;padding-top:68px;padding-bottom:68px;align-items:center}'+
'.lbh-expo h2{font-size:clamp(28px,3.6vw,48px);letter-spacing:-.045em;line-height:1.15;font-weight:300}.lbh-expo h2 b{font-weight:800;color:'+C.sig+'}.lbh-expo p{color:#c3d3d1;margin-top:16px;max-width:560px}'+
'.lbh-faq{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.lbh-faq div{background:#fff;border:1px solid '+C.ln+';border-radius:14px;padding:24px}.lbh-faq h3{font-size:17px;color:'+C.ink+';letter-spacing:-.02em;margin-bottom:8px}.lbh-faq p{font-size:15px;color:'+C.mu+'}'+
'.lbh-nl{margin-top:84px;background:#fff;border-top:1px solid '+C.ln+';border-bottom:1px solid '+C.ln+'}.lbh-nl .w{display:flex;justify-content:space-between;align-items:center;gap:24px;padding-top:40px;padding-bottom:40px;flex-wrap:wrap}.lbh-nl h2{font-size:clamp(21px,2.4vw,28px);letter-spacing:-.04em;color:'+C.ink+'}.lbh-nl p{color:'+C.mu+';font-size:14px;margin-top:4px}.lbh-nl .lbh-btn{margin:0;background:'+C.ink+';color:#fff!important;padding:0 26px}'+
'.lbh-pad{height:72px;background:'+C.paper+'}'+
'.lb-dirhero .background-image,.lb-dirhero .background-mask,.lb-dirhero .section-cover{display:none!important}.lb-dirhero .background-color{background:'+C.ink+'!important;opacity:1!important}.lb-dirhero>.section,.lb-dirhero>.section *{color:#fff!important}.lbd input{color:'+C.tx+'!important}.lbd .seg b{color:'+C.ink+'!important}.lb-dirhero h1,.lb-dirhero h1 *{font-family:'+F+'!important;letter-spacing:-.035em!important}'+'.lbd{background:'+C.ink+';color:#fff;font-family:'+F+';border-top:1px solid rgba(255,255,255,.12)}.lbd *{box-sizing:border-box}.lbd .w{max-width:1240px;margin:0 auto;padding:22px 32px 30px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}'+'.lbd .q{flex:1 1 420px;display:flex;background:#fff;border-radius:6px;overflow:hidden}.lbd input{flex:1;min-width:0;border:0;outline:0;padding:15px 16px;font:500 15.5px '+F+';color:'+C.tx+'}.lbd .q span{display:flex;align-items:center;padding:0 16px;color:'+C.mu+';font-size:13.5px;white-space:nowrap}'+'.lbd a{display:inline-flex;align-items:center;min-height:50px;padding:0 18px;border-radius:6px;font-weight:800;font-size:14.5px;text-decoration:none;white-space:nowrap}.lbd a.y{background:'+C.sig+';color:'+C.ink+'!important}.lbd a.o{border:1px solid rgba(255,255,255,.4);color:#fff!important}.lbd a.o:hover{border-color:#fff}'+'.lbd .seg{display:inline-flex;border:1px solid rgba(255,255,255,.25);border-radius:6px;overflow:hidden}.lbd .seg b,.lbd .seg a{min-height:48px;display:inline-flex;align-items:center;padding:0 14px;font-size:13.5px;border-radius:0}.lbd .seg b{background:#fff;color:'+C.ink+'}.lbd .seg a{color:#d7e3e1!important;font-weight:700}'+'.lb-dir .shopProductWrapper{background:#fff;border:1px solid '+C.ln+'!important;border-radius:12px!important;overflow:hidden!important;transition:border-color .15s,transform .15s}.lb-dir .shopProductWrapper:hover{border-color:'+C.ink+'!important;transform:translateY(-2px)}'+'.lb-dir .shopProduct.productName{font-family:'+F+'!important;font-weight:700!important;letter-spacing:-.02em!important}'+'.lb-dir .productListFilter-navi{font-family:'+F+'!important;font-weight:600!important;border-radius:999px!important}.lb-dir .productListFilter-navi.active,.lb-dir .productListFilter-navi.selected,.lb-dir .productListFilter-navi.on{background:'+C.ink+'!important;color:#fff!important;border-color:'+C.ink+'!important}'+'.lb-dir .lbx-faq h2,.lb-dir .lbx-faq h3{color:'+C.ink+'!important}'+'@media(max-width:600px){.lbd .w{padding:16px 20px 22px}.lbd a{flex:1 1 auto;justify-content:center}.lbd .seg{width:100%}.lbd .seg b,.lbd .seg a{flex:1;justify-content:center}}'+'@media(max-width:1000px){.lbh-hero .w{grid-template-columns:1fr;gap:36px;padding-top:60px;padding-bottom:56px}.lbh-grid{grid-template-columns:1fr 1fr}.lbh-tools{grid-template-columns:repeat(3,1fr)}.lbh-tools a:nth-child(3n){border-right:0}.lbh-tools a{border-bottom:1px solid '+C.ln+'}.lbh-expo .w{grid-template-columns:1fr}.lbh-faq{grid-template-columns:1fr}}'+
'@media(max-width:600px){.lbh .w{padding:0 20px}.lbh-lead{font-size:16px}.lbh-q input{padding:16px;font-size:16px}.lbh-q button{padding:0 16px}.lbh-grid{grid-template-columns:1fr}.lbh-card{min-height:0}.lbh-tools{grid-template-columns:1fr 1fr}.lbh-tools a:nth-child(3n){border-right:1px solid '+C.ln+'}.lbh-tools a:nth-child(2n){border-right:0}.lbh-sec{padding-top:60px}.lbh-expo{margin-top:60px}.lbh-sh{flex-direction:column;align-items:flex-start}}';
var st=el('style');st.id='lb-skin-css';st.textContent=CSS;d.head.appendChild(st);

/* menu: reorder + add EXPO + mark tools */
var ORDER=['/contents','/service','/experts','/tools','/tbm','/library','/question','/datacenter','/daily','/guide','/aboutus'];
function fixMenu(ul){if(!ul||ul.getAttribute('data-lb'))return;var lis=[].slice.call(ul.children).filter(function(x){return x.tagName==='LI'});if(!lis.length)return;ul.setAttribute('data-lb','1');
 var map={};lis.forEach(function(li){var a=li.querySelector('a.menu-name,a');var h=a&&a.getAttribute('href');if(!h&&a&&/물류 도구/.test(a.textContent)){h='/tools';a.setAttribute('href','/tools')}if(h)map[h.replace(/https?:\/\/[^/]+/,'')]=li});
 if(!map['/tbm']&&map['/tools']){var c=map['/tools'].cloneNode(true);var ca=c.querySelector('a');ca.setAttribute('href','/tbm');ca.textContent='로지필드 EXPO';ca.setAttribute('alt','로지필드 EXPO');c.removeAttribute('data-pageno');c.classList.remove('lb-new');var sub=c.querySelector('.subMenuNaviListDiv');if(sub)sub.remove();map['/tbm']=c}
 if(map['/tools'])map['/tools'].classList.add('lb-new');
 ORDER.forEach(function(k){if(map[k])ul.appendChild(map[k])});
 lis.forEach(function(li){if(ORDER.every(function(k){return map[k]!==li}))ul.appendChild(li)})}
function menus(){[].forEach.call(d.querySelectorAll('ul.headerMenuListContents, ul.mobileSubmenuList, .headerMenuList ul'),function(u){if(u.querySelector(':scope>li.menu-navi'))fixMenu(u)})}

/* dark sections → black */
function dark(){[].forEach.call(d.querySelectorAll('.marquee-wrapper'),function(m){var w=m.closest('.section-wrapper');if(w)w.classList.add('lb-darkbar')})}

/* homepage */
var HOME='<div class="lbh" id="lbh">'+
'<section class="lbh-hero"><div class="w"><div><div class="lbh-eb">LOGIBRIDGE · 물류·공급망 전문 미디어</div>'+
'<h1>물류를 읽고, 찾고,<br><b>계산하는 곳.</b></h1>'+
'<p class="lbh-lead">2019년부터 물류·공급망·유통 현장을 다뤄 온 로지브릿지가 매일의 뉴스와 분석, 물류기업·전문가 디렉터리, 실무 계산 도구를 한곳에서 무료로 제공합니다.</p>'+
'<form class="lbh-q" action="/productSearch" method="get" role="search"><input name="keyword" type="search" placeholder="기사·기업·전문가 검색 (예: 냉동물류, WMS, 포워딩)" aria-label="사이트 검색"><button type="submit">검색</button></form>'+
'<div class="lbh-chips"><a href="/tools#safe">#안전운임 계산</a><a href="/tools#cbm">#CBM 계산</a><a href="/productSearch?keyword=풀필먼트">#풀필먼트</a><a href="/productSearch?keyword=WMS">#WMS</a><a href="/productSearch?keyword=냉동">#냉동·콜드체인</a><a href="/productSearch?keyword=포워딩">#포워딩</a></div></div>'+
'<div><div class="lbh-stats"><div><b>약 5,300</b><span>뉴스레터 구독 실무자</span></div><div><b>100</b><span>EXPO 출품 기업</span></div><div><b>21</b><span>물류 실무 도구</span></div><div><b>2019</b><span>창간</span></div></div>'+
'<a class="lbh-btn y" href="/daily">뉴스레터 무료 구독 →</a><a class="lbh-btn o" href="/guide">우리 회사 알리기</a></div></div></section>'+
'<section class="lbh-sec"><div class="w"><div class="lbh-sh"><div><h2>무엇을 찾으세요?</h2><p>로지브릿지에서 할 수 있는 여섯 가지</p></div></div><div class="lbh-grid">'+
'<a class="lbh-card" href="/contents"><span class="lbh-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h11v14H6a1 1 0 0 1-1-1z"/><path d="M16 9h3v9a1 1 0 0 1-1 1h-2"/><path d="M8 9h5M8 12h5M8 15h3"/></svg></span><h3>실시간 콘텐츠</h3><p>매일 아침 물류·유통·모빌리티 주요 뉴스와 현장 인터뷰, 숫자로 읽는 심층 분석.</p><em>콘텐츠 보기 →</em></a><a class="lbh-card" href="/service"><span class="lbh-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V8l8-4 8 4v12"/><path d="M9 20v-6h6v6"/><path d="M8 10h1M15 10h1"/></svg></span><h3>물류기업 찾기</h3><p>3PL·풀필먼트·포워딩·운송·창고·자동화까지 분야별로 정리한 물류기업 정보.</p><em>기업 찾기 →</em></a><a class="lbh-card" href="/experts"><span class="lbh-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/></svg></span><h3>물류전문가 찾기</h3><p>물류·SCM 분야별 경험과 전문성을 확인하고 필요한 전문가와 연결됩니다.</p><em>전문가 찾기 →</em></a><a class="lbh-card" href="/tools"><span class="lbh-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h4"/></svg></span><h3>물류 실무 도구 <span class="lbh-new">NEW</span></h3><p>안전운임·CBM·운임중량·관부가세 등 21가지 계산과 조회를 로그인 없이.</p><em>도구 열기 →</em></a><a class="lbh-card" href="/tbm"><span class="lbh-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-5 9 5"/><path d="M5 10v9h14v-9"/><path d="M9 19v-5h6v5"/></svg></span><h3>로지필드 EXPO</h3><p>공급망 흐름 순서로 둘러보는 365일 온라인 물류 전시회. 관람·입점 무료.</p><em>전시관 입장 →</em></a><a class="lbh-card" href="/library"><span class="lbh-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/></svg></span><h3>물류 지식</h3><p>물류·SCM 개념부터 실무까지, 필요한 지식을 주제별로 정리했습니다.</p><em>지식 보기 →</em></a>'+
'</div></div></section>'+
'<section class="lbh-sec"><div class="w"><div class="lbh-sh"><div><h2>자주 쓰는 계산, 바로 열기</h2><p>국토교통부 고시 원문으로 검증한 안전운임 계산 포함</p></div><a href="/tools">도구 전체 보기 →</a></div><div class="lbh-tools">'+
'<a href="/tools#safe"><b>안전운임</b><span>14개 기점·읍면동</span></a><a href="/tools#cbm"><b>CBM·적재</b><span>20/40/45FT</span></a><a href="/tools#cw"><b>운임중량</b><span>항공·특송·LCL</span></a><a href="/tools#duty"><b>관세·부가세</b><span>CIF·FOB</span></a><a href="/tools#cno"><b>컨테이너 번호</b><span>ISO 6346</span></a><a href="/tools#plt"><b>팔레트 적재</b><span>T11·EUR</span></a>'+
'</div></div></section>'+
'<section class="lbh-expo"><div class="w"><div><h2>흩어진 물류 기업을,<br><b>한 곳에서.</b></h2><p>로지필드 EXPO는 공급망·물류·유통·IT 기업의 서비스와 기술을 공급망 흐름 순서대로 보여 주는 상설 온라인 전시관입니다. 우리 회사 부스도 무료로 열 수 있습니다.</p></div>'+
'<div><div class="lbh-stats"><div><b>365</b><span>일 상시 운영</span></div><div><b>8</b><span>개 전문관</span></div></div><a class="lbh-btn y" href="/tbm">전시관 입장 →</a></div></div></section>'+
'<section class="lbh-sec"><div class="w"><div class="lbh-sh"><div><h2>로지브릿지는 어떤 곳인가요?</h2></div><a href="/aboutus">회사소개서 →</a></div><div class="lbh-faq">'+
'<div><h3>어떤 매체인가요?</h3><p>로지브릿지(LOGIBRIDGE)는 2019년 4월 문을 연 물류·공급망·유통 전문 미디어입니다. 웹진, 뉴스레터, 유튜브, 인스타그램 등 여러 채널로 물류 현장의 변화를 전합니다.</p></div>'+
'<div><h3>뉴스레터는 어떻게 받나요?</h3><p>매주 화요일과 목요일 아침, 물류·유통 최신 트렌드를 메일로 보냅니다. 약 5,300명의 물류·유통 실무자가 구독하며(2026년 기준) 구독은 무료입니다.</p></div>'+
'<div><h3>기업은 어떻게 활용하나요?</h3><p>물류기업 찾기 등록, 로지필드 EXPO 부스, 인터뷰·기획 기사, 웨비나와 뉴스레터 광고로 실무자에게 회사를 알릴 수 있습니다. 문의 pr@logibridge.kr · 070-8286-1403</p></div>'+
'</div></div></section>'+
'<section class="lbh-nl"><div class="w"><div><h2>매주 화·목 아침, 물류 인사이트를 메일로.</h2><p>무료 · 언제든 수신 거부 가능</p></div><a class="lbh-btn" href="/daily">뉴스레터 무료 구독 →</a></div></section>'+
'<div class="lbh-pad"></div></div>';
var LD={"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://www.logibridge.kr/#org","name":"로지브릿지","alternateName":"LOGIBRIDGE","url":"https://www.logibridge.kr/","email":"pr@logibridge.kr","telephone":"+82-70-8286-1403","foundingDate":"2019-04","description":"물류·공급망·유통 전문 미디어이자 지식 플랫폼. 뉴스·분석, 물류기업·전문가 디렉터리, 물류 실무 도구, 온라인 전시회 로지필드 EXPO를 운영합니다."},
{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"로지브릿지는 어떤 매체인가요?","acceptedAnswer":{"@type":"Answer","text":"로지브릿지(LOGIBRIDGE)는 2019년 4월 문을 연 물류·공급망·유통 전문 미디어로, 웹진·뉴스레터·유튜브·인스타그램 등 여러 채널로 물류 현장의 변화를 전합니다."}},{"@type":"Question","name":"로지브릿지 뉴스레터는 어떻게 받나요?","acceptedAnswer":{"@type":"Answer","text":"매주 화요일과 목요일 아침 물류·유통 최신 트렌드를 메일로 보내며, 약 5,300명의 실무자가 구독합니다(2026년 기준). 구독은 무료이며 logibridge.kr/daily에서 신청합니다."}},{"@type":"Question","name":"물류기업은 로지브릿지를 어떻게 활용할 수 있나요?","acceptedAnswer":{"@type":"Answer","text":"물류기업 찾기 등록, 로지필드 EXPO 부스, 인터뷰·기획 기사, 웨비나와 뉴스레터 광고로 물류·유통 실무자에게 회사를 알릴 수 있습니다. 문의는 pr@logibridge.kr입니다."}}]}]};
function home(){if(P!=='/'||d.getElementById('lbh'))return;var g=d.getElementById('sectionWrapper16623187');var page=d.querySelector('#displayCanvas .page');if(!page)return false;
 var box=el('div');box.innerHTML=HOME;var node=box.firstChild;
 if(g){g.style.display='none';g.parentNode.insertBefore(node,g)}else page.appendChild(node);
 var cb=d.getElementById('sectionWrapper15205262');if(cb)cb.classList.add('lb-darkbar');
 var s=el('script');s.type='application/ld+json';s.text=JSON.stringify(LD);d.head.appendChild(s);return true}

var DIR={'/service':{h:'sectionWrapper16595674',ph:'기업명·서비스·키워드 (예: 냉동, WMS, 풀필먼트)',seg:1,u:'곳',cta:['우리 회사 무료 등록','mailto:pr@logibridge.kr?subject=%5B%EB%AC%BC%EB%A5%98%EA%B8%B0%EC%97%85%20%EC%B0%BE%EA%B8%B0%5D%20%EB%AC%B4%EB%A3%8C%20%EB%93%B1%EB%A1%9D%20%EB%AC%B8%EC%9D%98']},
'/experts':{h:null,ph:'이름·분야·키워드 (예: 물류센터, SCM, 컨설팅)',seg:0,u:'명',cta:['전문가로 등록하기','mailto:pr@logibridge.kr?subject=%5B%EB%AC%BC%EB%A5%98%EC%A0%84%EB%AC%B8%EA%B0%80%20%EC%B0%BE%EA%B8%B0%5D%20%EB%93%B1%EB%A1%9D%20%EB%AC%B8%EC%9D%98']}};
function dir(){var cfg=DIR[P];if(!cfg||d.getElementById('lbd'))return;var page=d.querySelector('#displayCanvas .page');if(!page)return false;
 var cards=d.querySelectorAll('.shopProductWrapper');if(!cards.length)return false;
 page.classList.add('lb-dir');
 var hero=cfg.h?d.getElementById(cfg.h):null;if(!hero){var h1=d.querySelector('h1.lbx-dir-h1');hero=h1&&h1.closest('.section-wrapper')}
 if(!hero)hero=page.querySelector('.section-wrapper.custom-section');
 if(hero)hero.classList.add('lb-dirhero');
 var bar=el('div','lbd');bar.id='lbd';
 bar.innerHTML='<div class="w"><label class="q"><input type="search" placeholder="'+cfg.ph+'" aria-label="목록 검색"><span class="cnt"></span></label>'+(cfg.seg?'<span class="seg"><b>목록으로 보기</b><a href="/tbm">공급망 전시관으로 보기 →</a></span>':'')+'<a class="y" href="'+cfg.cta[1]+'">'+cfg.cta[0]+'</a></div>';
 if(hero){bar.style.position='relative';bar.style.zIndex='2';bar.style.borderTop='0';hero.appendChild(bar)}else page.insertBefore(bar,page.firstChild);
 var inp=bar.querySelector('input'),cnt=bar.querySelector('.cnt');
 function f(){var q=inp.value.trim().toLowerCase(),n=0,all=d.querySelectorAll('.shopProductWrapper');[].forEach.call(all,function(c){var m=!q||c.textContent.toLowerCase().indexOf(q)>-1;c.style.display=m?'':'none';if(m)n++});cnt.textContent=q?n+cfg.u:'전체 '+all.length+cfg.u}
 inp.addEventListener('input',f);f();return true}
var n=0;function run(){menus();dark();var ok=home();var ok2=dir();if(ok2===false)ok=false;if((ok===false||!d.querySelector('ul.headerMenuListContents[data-lb]'))&&n++<40)setTimeout(run,150)}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('load',function(){menus();dark();home();dir()});
})();
