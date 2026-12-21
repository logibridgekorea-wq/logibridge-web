async function lbgeoApply(x){
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const D=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
  const top='<!--LBGEO v1 START--><div style="border:1px solid #dbe3e2;border-left:4px solid #0b2a2e;background:#f3f6f5;padding:22px 24px;margin-top:0;margin-right:0;margin-bottom:28px;margin-left:0;border-radius:6px"><p style="margin-top:0;margin-right:0;margin-bottom:12px;margin-left:0;font-size:16.5px;font-weight:600;line-height:1.8;color:#0f1a1c">'+esc(x.sum)+'</p><ul style="margin-top:0;margin-right:0;margin-bottom:12px;margin-left:0;padding-left:20px;color:#0f1a1c;font-size:15px;line-height:1.75">'+x.pts.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul><p style="margin:0;font-size:12.5px;color:#5b6b6e"><b style="color:#0e6f63">핵심 요약</b> · '+esc(x.cat)+' · 로지브릿지 편집부 정리 · 업데이트 '+D+'</p></div><!--LBGEO v1 END-->';
  const bot='<!--LBGEO FAQ START--><div style="margin-top:36px;margin-right:0;margin-bottom:0;margin-left:0;padding:26px 0 0;border-top:2px solid #0b2a2e"><h2 style="font-size:22px;margin-top:0;margin-right:0;margin-bottom:14px;margin-left:0;color:#0b2a2e">자주 묻는 질문</h2>'+x.faq.map(q=>'<h3 style="font-size:17px;margin-top:18px;margin-right:0;margin-bottom:6px;margin-left:0;color:#0f1a1c">Q. '+esc(q[0])+'</h3><p style="font-size:15px;line-height:1.8;color:#46423c;margin:0">'+esc(q[1])+'</p>').join('')+'<p style="font-size:12.5px;color:#5b6b6e;margin-top:22px;margin-right:0;margin-bottom:0;margin-left:0">출처: 로지브릿지(LOGIBRIDGE) 웹진 · 문의 pr@logibridge.kr</p></div><!--LBGEO FAQ END-->';
  for(let i=0;i<40&&!(window.CKEDITOR&&CKEDITOR.instances.productDescription&&CKEDITOR.instances.productDescription.status==='ready');i++)await new Promise(r=>setTimeout(r,250));
  const e=CKEDITOR.instances.productDescription;let h=e.getData();
  if(/LBGEO v1 START/.test(h)){if(!x.replace)return 'skip(already)';h=h.replace(/<!--LBGEO v1 START-->[\s\S]*?<!--LBGEO v1 END-->/,'').replace(/<!--LBGEO FAQ START-->[\s\S]*?<!--LBGEO FAQ END-->/,'')}
  e.setData(top+h+bot);await new Promise(r=>setTimeout(r,1200));
  const h2=e.getData();if(!/LBGEO v1 START/.test(h2)||!/LBGEO FAQ END/.test(h2))return 'setData failed';
  e.updateElement();const b=document.querySelector('#saveShopProduct button.btn-purple, button#saveShopProduct')||[...document.querySelectorAll('button.btn-purple')].find(b=>b.offsetParent&&b.textContent.trim()==='저장'&&b.closest('.right-header'));if(!b)return 'no save btn';
  setTimeout(()=>b.click(),50);return 'saving';
}
