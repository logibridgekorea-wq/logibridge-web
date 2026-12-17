/* LOGIBRIDGE site skin — header restyle + homepage (logibridge.kr) */
(function(){"use strict";
if(window.__lbskin)return;window.__lbskin=1;
var d=document,P=location.pathname.replace(/\/+$/,'')||'/';
function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
if(!d.querySelector('link[data-lb-font]')){var l=el('link');l.rel='stylesheet';l.setAttribute('data-lb-font','1');l.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';d.head.appendChild(l)}
var F='"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
var CSS=''+
'#siteHeader{background:#fff!important;border-bottom:1px solid #0c0c0d!important;box-shadow:none!important}'+
'#siteHeader .headerLogo{font-family:'+F+'!important;font-weight:800!important;letter-spacing:.02em!important;color:#0c0c0d!important}'+
'#siteHeader .headerMenuListContents.desktop .menu-navi>a.menu-name{font-family:'+F+'!important;font-size:14.5px!important;font-weight:600!important;color:#0c0c0d!important;letter-spacing:-.01em!important;text-transform:none!important}'+
'#siteHeader .headerMenuListContents.desktop .menu-navi>a.menu-name:hover{color:#ff4f00!important}'+
'#siteHeader .menu-navi.lb-new>a.menu-name:after,.headerMenuList.mobile .menu-navi.lb-new>a:after{content:"";display:inline-block;width:6px;height:6px;background:#ff4f00;margin-left:6px;vertical-align:3px}'+
'#siteHeader .headerCustomer,#siteHeader .headerCustomer *{font-family:'+F+'!important}'+
'.lb-darkbar{background:#0c0c0d!important}'+'#siteHeader .headerCustomer{white-space:nowrap!important}#siteHeader .headerCustomer a,#siteHeader .headerCustomer span{white-space:nowrap!important;writing-mode:horizontal-tb!important}'+'html body #lfhp{font-family:'+F+'}html body #lfhp .hp-bg{background:rgba(12,12,13,.55)}html body #lfhp .hp-card{background:#fff;color:#0c0c0d;border-radius:0;border:1px solid #0c0c0d;box-shadow:0 30px 80px rgba(0,0,0,.25)}'+'html body #lfhp .hp-x{background:#0c0c0d;color:#fff;border-radius:0}html body #lfhp .hp-vis{background:#f2f2f0}html body #lfhp .hp-grid i{border-radius:0;border-top:0;box-shadow:none;filter:grayscale(.15)}'+'html body #lfhp .hp-fade{background:linear-gradient(90deg,rgba(255,255,255,0) 60%,#fff 100%)}html body #lfhp .hp-live{background:#fff;border:1px solid #0c0c0d;color:#0c0c0d;border-radius:0}'+'html body #lfhp .hp-k{color:#ff4f00;letter-spacing:.12em}html body #lfhp h2{background:none;-webkit-text-fill-color:#0c0c0d;color:#0c0c0d;letter-spacing:-.04em;font-weight:800}html body #lfhp h2 small{color:#3d3d42;-webkit-text-fill-color:#3d3d42;font-weight:600}'+'html body #lfhp .hp-d{color:#3d3d42}html body #lfhp .hp-d b,html body #lfhp li b{color:#0c0c0d}html body #lfhp li{color:#3d3d42;border-top:1px solid #e6e6e3}html body #lfhp li:before{background:#ff4f00;border-radius:0;transform:none;width:7px;height:7px}'+'html body #lfhp .hp-btns a{border-radius:0}html body #lfhp .hp-go{background:#0c0c0d;color:#fff!important;box-shadow:none}html body #lfhp .hp-go:hover{background:#ff4f00}html body #lfhp .hp-join{background:#fff;color:#0c0c0d!important;border:1px solid #0c0c0d}html body #lfhp .hp-today{color:#77777f}'+'@media(max-width:680px){html body #lfhp .hp-card{border-radius:0}html body #lfhp .hp-fade{background:linear-gradient(0deg,#fff 0%,rgba(255,255,255,0) 70%)}}'+
'.lbh{font-family:'+F+';color:#0c0c0d;-webkit-font-smoothing:antialiased;word-break:keep-all;text-align:left;letter-spacing:-.011em;line-height:1.65}'+
'.lbh *{box-sizing:border-box;margin:0;padding:0}.lbh a{color:inherit;text-decoration:none}'+
'.lbh .w{max-width:1280px;margin:0 auto;padding:0 32px}'+
'.lbh-hero{padding:96px 0 64px}'+
'.lbh-eb{font:12px/1 ui-monospace,"SF Mono",Menlo,Consolas,monospace;color:#77777f;display:flex;align-items:center;gap:10px;margin-bottom:28px}.lbh-eb:before{content:"";width:8px;height:8px;background:#ff4f00}'+
'.lbh h1{font-size:clamp(40px,7vw,96px);line-height:1.0;letter-spacing:-.06em;font-weight:700;max-width:11ch}.lbh h1 em{font-style:normal;color:#8a8a91}'+
'.lbh-lead{font-size:18px;line-height:1.75;color:#3d3d42;max-width:640px;margin:32px 0 0}'+
'.lbh-cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:36px}.lbh-btn{display:inline-flex;align-items:center;gap:8px;padding:15px 22px;font-size:15px;font-weight:700;border:1px solid #0c0c0d}.lbh-btn.k{background:#0c0c0d;color:#fff!important}.lbh-btn:hover{border-color:#ff4f00}.lbh-btn.k:hover{background:#ff4f00}'+
'.lbh-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid #0c0c0d}'+
'.lbh-card{display:block;padding:30px 28px 34px 0;border-bottom:1px solid #e6e6e3;border-right:1px solid #e6e6e3;padding-left:28px;min-height:210px;position:relative;transition:background .15s}'+
'.lbh-card:nth-child(3n+1){padding-left:0}.lbh-card:nth-child(3n){border-right:0}'+
'.lbh-card:hover{background:#f6f6f4}.lbh-card:hover h3{color:#ff4f00}'+
'.lbh-no{font:12px ui-monospace,"SF Mono",Menlo,Consolas,monospace;color:#8a8a91}'+
'.lbh-card h3{font-size:26px;letter-spacing:-.04em;font-weight:700;margin:14px 0 10px;line-height:1.2}'+
'.lbh-card p{font-size:15px;color:#3d3d42;max-width:34ch}'+
'.lbh-tag{position:absolute;top:30px;right:28px;font-size:11.5px;font-weight:700;color:#ff4f00}'+
'.lbh-sec{padding:88px 0 0}.lbh-sh{display:flex;justify-content:space-between;align-items:baseline;gap:20px;margin-bottom:22px}'+
'.lbh-sh h2{font-size:clamp(26px,3.2vw,40px);letter-spacing:-.05em;line-height:1.15;font-weight:700}.lbh-sh a{font-size:14px;font-weight:700;border-bottom:1px solid #0c0c0d;padding-bottom:2px}'+
'.lbh-tools{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border-top:2px solid #0c0c0d}'+
'.lbh-tools a{padding:20px 16px 22px 0;border-bottom:1px solid #e6e6e3;display:block}.lbh-tools a+a{padding-left:16px;border-left:1px solid #e6e6e3}'+
'.lbh-tools b{display:block;font-size:16px;letter-spacing:-.02em}.lbh-tools span{display:block;font-size:13px;color:#77777f;margin-top:4px}.lbh-tools a:hover b{color:#ff4f00}'+
'.lbh-expo{margin-top:88px;background:#0c0c0d;color:#fff}.lbh-expo .w{display:grid;grid-template-columns:1.2fr .8fr;gap:48px;padding-top:72px;padding-bottom:72px;align-items:end}'+
'.lbh-expo h2{font-size:clamp(30px,4vw,56px);letter-spacing:-.055em;line-height:1.05;font-weight:700}.lbh-expo p{color:#b5b5bc;font-size:16px;margin-top:18px;max-width:520px}'+
'.lbh-expo .n{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #3a3a40}.lbh-expo .n div{padding:18px 0}.lbh-expo .n b{display:block;font-size:34px;letter-spacing:-.04em}.lbh-expo .n span{font-size:12.5px;color:#9a9aa2}'+
'.lbh-expo .lbh-btn{border-color:#fff;color:#fff;margin-top:28px}.lbh-expo .lbh-btn:hover{background:#ff4f00;border-color:#ff4f00}'+
'.lbh-faq{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 40px;border-top:2px solid #0c0c0d}.lbh-faq div{padding:22px 0;border-bottom:1px solid #e6e6e3}'+
'.lbh-faq h3{font-size:17px;letter-spacing:-.02em;margin-bottom:8px}.lbh-faq p{font-size:15px;color:#3d3d42}'+
'.lbh-nl{margin:88px 0 0;border-top:1px solid #0c0c0d;border-bottom:1px solid #0c0c0d}.lbh-nl .w{display:flex;justify-content:space-between;align-items:center;gap:24px;padding-top:40px;padding-bottom:40px;flex-wrap:wrap}'+
'.lbh-nl h2{font-size:clamp(22px,2.6vw,32px);letter-spacing:-.045em;line-height:1.25}.lbh-nl p{color:#77777f;font-size:14px;margin-top:6px}'+
'.lbh-pad{height:96px}'+
'@media(max-width:1000px){.lbh-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.lbh-card,.lbh-card:nth-child(3n+1){padding-left:24px}.lbh-card:nth-child(3n){border-right:1px solid #e6e6e3}.lbh-card:nth-child(2n+1){padding-left:0}.lbh-card:nth-child(2n){border-right:0}.lbh-tools{grid-template-columns:repeat(3,minmax(0,1fr))}.lbh-tools a,.lbh-tools a+a{padding-left:16px;border-left:1px solid #e6e6e3}.lbh-tools a:nth-child(3n+1){padding-left:0;border-left:0}.lbh-expo .w{grid-template-columns:1fr}.lbh-faq{grid-template-columns:1fr 1fr}}'+
'@media(max-width:600px){.lbh .w{padding:0 20px}.lbh-hero{padding:56px 0 44px}.lbh-lead{font-size:16px}.lbh-grid{grid-template-columns:1fr}.lbh-card,.lbh-card:nth-child(n){padding:24px 0 26px;border-right:0;min-height:0}.lbh-tag{right:0;top:24px}.lbh-card h3{font-size:23px}.lbh-tools{grid-template-columns:1fr 1fr}.lbh-tools a:nth-child(n){padding-left:14px;border-left:1px solid #e6e6e3}.lbh-tools a:nth-child(2n+1){padding-left:0;border-left:0}.lbh-faq{grid-template-columns:1fr}.lbh-sec{padding-top:64px}.lbh-expo{margin-top:64px}.lbh-expo .w{padding-top:52px;padding-bottom:52px}.lbh-btn{flex:1 1 auto;justify-content:center}}';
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
'<section class="lbh-hero"><div class="w"><div class="lbh-eb">Logistics · SCM · Retail media / since 2019</div>'+
'<h1>물류를 읽고,<br>찾고,<br><em>계산하는 곳.</em></h1>'+
'<p class="lbh-lead">로지브릿지는 2019년부터 물류·공급망·유통 현장을 다뤄 온 전문 미디어입니다. 매일의 뉴스와 분석, 물류기업·전문가 디렉터리, 실무 계산 도구를 한곳에서 무료로 제공합니다.</p>'+
'<div class="lbh-cta"><a class="lbh-btn k" href="/contents">오늘의 물류 콘텐츠 →</a><a class="lbh-btn" href="/tools">물류 실무 도구</a><a class="lbh-btn" href="/daily">뉴스레터 구독</a></div></div></section>'+
'<section><div class="w"><div class="lbh-grid">'+
'<a class="lbh-card" href="/contents"><span class="lbh-no">01 · 콘텐츠</span><h3>실시간 콘텐츠</h3><p>매일 아침 물류·유통·모빌리티 주요 뉴스와 현장 인터뷰, 숫자로 읽는 심층 분석.</p></a>'+
'<a class="lbh-card" href="/service"><span class="lbh-no">02 · 디렉터리</span><h3>물류기업 찾기</h3><p>3PL·풀필먼트·포워딩·운송·창고·자동화까지, 분야별로 정리한 물류기업 정보.</p></a>'+
'<a class="lbh-card" href="/experts"><span class="lbh-no">03 · 디렉터리</span><h3>물류전문가 찾기</h3><p>물류·SCM 분야별 경험과 전문성을 확인하고 필요한 전문가에게 연결됩니다.</p></a>'+
'<a class="lbh-card" href="/tools"><span class="lbh-tag">NEW</span><span class="lbh-no">04 · 도구</span><h3>물류 실무 도구</h3><p>안전운임·CBM·운임중량·관부가세 등 21가지 계산과 조회를 로그인 없이.</p></a>'+
'<a class="lbh-card" href="/tbm"><span class="lbh-no">05 · 전시</span><h3>로지필드 EXPO</h3><p>공급망 흐름 순서로 둘러보는 365일 온라인 물류 전시회. 입장·관람 무료.</p></a>'+
'<a class="lbh-card" href="/library"><span class="lbh-no">06 · 지식</span><h3>물류 지식</h3><p>물류·SCM 개념부터 실무까지, 필요한 지식을 주제별로 찾아봅니다.</p></a>'+
'</div></div></section>'+
'<section class="lbh-sec"><div class="w"><div class="lbh-sh"><h2>자주 쓰는 계산, 바로 열기</h2><a href="/tools">도구 전체 보기</a></div><div class="lbh-tools">'+
'<a href="/tools#safe"><b>안전운임</b><span>국토부 고시 운임표</span></a><a href="/tools#cbm"><b>CBM · 적재</b><span>20/40/45FT</span></a><a href="/tools#cw"><b>운임중량</b><span>항공·특송·LCL</span></a><a href="/tools#duty"><b>관세 · 부가세</b><span>CIF·FOB 기준</span></a><a href="/tools#cno"><b>컨테이너 번호</b><span>ISO 6346 검증</span></a><a href="/tools#plt"><b>팔레트 적재</b><span>T11·EUR</span></a>'+
'</div></div></section>'+
'<section class="lbh-expo"><div class="w"><div><h2>흩어진 물류 기업을,<br>한 곳에서.</h2><p>로지필드 EXPO는 공급망·물류·유통·IT 기업의 서비스와 기술을 공급망 흐름 순서대로 보여 주는 상설 온라인 전시관입니다. 우리 회사 부스도 무료로 열 수 있습니다.</p><a class="lbh-btn" href="/tbm">전시관 입장 →</a></div>'+
'<div class="n"><div><b>365</b><span>일 상시 운영</span></div><div><b>8</b><span>개 전문관</span></div><div><b>0원</b><span>관람·입점</span></div></div></div></section>'+
'<section class="lbh-sec"><div class="w"><div class="lbh-sh"><h2>로지브릿지는 어떤 곳인가요?</h2><a href="/aboutus">회사소개서</a></div><div class="lbh-faq">'+
'<div><h3>어떤 매체인가요?</h3><p>로지브릿지(LOGIBRIDGE)는 2019년 4월 문을 연 물류·공급망·유통 전문 미디어입니다. 웹진, 뉴스레터, 유튜브, 인스타그램 등 여러 채널로 물류 현장의 변화를 전합니다.</p></div>'+
'<div><h3>뉴스레터는 어떻게 받나요?</h3><p>매주 화요일과 목요일 아침, 물류·유통 최신 트렌드를 메일로 보냅니다. 약 5,300명의 물류·유통 실무자가 구독하고 있으며(2026년 기준) 구독은 무료입니다.</p></div>'+
'<div><h3>기업은 어떻게 활용하나요?</h3><p>물류기업 찾기 등록, 로지필드 EXPO 부스, 인터뷰·기획 기사, 웨비나와 뉴스레터 광고로 실무자에게 회사를 알릴 수 있습니다. 문의: pr@logibridge.kr · 070-8286-1403</p></div>'+
'</div></div></section>'+
'<section class="lbh-nl"><div class="w"><div><h2>매주 화·목 아침, 물류 인사이트를 메일로.</h2><p>무료 · 언제든 수신 거부 가능</p></div><a class="lbh-btn k" href="/daily">뉴스레터 무료 구독 →</a></div></section>'+
'<div class="lbh-pad"></div></div>';
var LD={"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://www.logibridge.kr/#org","name":"로지브릿지","alternateName":"LOGIBRIDGE","url":"https://www.logibridge.kr/","email":"pr@logibridge.kr","telephone":"+82-70-8286-1403","foundingDate":"2019-04","description":"물류·공급망·유통 전문 미디어이자 지식 플랫폼. 뉴스·분석, 물류기업·전문가 디렉터리, 물류 실무 도구, 온라인 전시회 로지필드 EXPO를 운영합니다."},
{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"로지브릿지는 어떤 매체인가요?","acceptedAnswer":{"@type":"Answer","text":"로지브릿지(LOGIBRIDGE)는 2019년 4월 문을 연 물류·공급망·유통 전문 미디어로, 웹진·뉴스레터·유튜브·인스타그램 등 여러 채널로 물류 현장의 변화를 전합니다."}},{"@type":"Question","name":"로지브릿지 뉴스레터는 어떻게 받나요?","acceptedAnswer":{"@type":"Answer","text":"매주 화요일과 목요일 아침 물류·유통 최신 트렌드를 메일로 보내며, 약 5,300명의 실무자가 구독합니다(2026년 기준). 구독은 무료이며 logibridge.kr/daily에서 신청합니다."}},{"@type":"Question","name":"물류기업은 로지브릿지를 어떻게 활용할 수 있나요?","acceptedAnswer":{"@type":"Answer","text":"물류기업 찾기 등록, 로지필드 EXPO 부스, 인터뷰·기획 기사, 웨비나와 뉴스레터 광고로 물류·유통 실무자에게 회사를 알릴 수 있습니다. 문의는 pr@logibridge.kr입니다."}}]}]};
function home(){if(P!=='/'||d.getElementById('lbh'))return;var g=d.getElementById('sectionWrapper16623187');var page=d.querySelector('#displayCanvas .page');if(!page)return false;
 var box=el('div');box.innerHTML=HOME;var node=box.firstChild;
 if(g){g.style.display='none';g.parentNode.insertBefore(node,g)}else page.appendChild(node);
 var cb=d.getElementById('sectionWrapper15205262');if(cb)cb.classList.add('lb-darkbar');
 var s=el('script');s.type='application/ld+json';s.text=JSON.stringify(LD);d.head.appendChild(s);return true}
var n=0;function run(){menus();dark();var ok=home();if((ok===false||!d.querySelector('ul.headerMenuListContents[data-lb]'))&&n++<40)setTimeout(run,150)}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('load',function(){menus();dark();home()});
})();
