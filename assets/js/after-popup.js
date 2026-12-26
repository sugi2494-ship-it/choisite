/* 2027 최해숙의 컬러콘서트 — 참석자 애프터 선물 팝업
   메인(pbscolor.com/?after=1)으로 들어오면 열린다. 메인 index.html에는 이 파일을 불러오는 한 줄만 둔다. */
(function(){
  var q = location.search + location.hash;
  if (!/[?&#]after(=1)?(&|$)/.test(q)) return;
  var FREE_END = new Date('2027-01-01T00:00:00+09:00').getTime();
  var freeOn = Date.now() < FREE_END;
  try { if (localStorage.getItem('pbs-afp-hide') === new Date().toDateString()) return; } catch(e){}

  var css = '.afp{position:fixed;inset:0;z-index:2147483000;background:rgba(18,12,22,.35);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Pretendard,"Noto Sans KR",sans-serif}'
  + '.afp-b{background:#FAF6F0;color:#16121B;width:100%;max-width:380px;max-height:78vh;overflow:auto;border-radius:22px;padding:20px 14px 0;box-shadow:0 12px 40px rgba(0,0,0,.3);position:relative}'
  + '.afp-x{position:absolute;right:12px;top:10px;width:40px;height:40px;border:0;background:none;font-size:26px;color:#8A7F8C;cursor:pointer}'
  + '.afp-e{font-size:11px;letter-spacing:.16em;color:#E5007F;font-weight:800}'
  + '.afp-hd{display:flex;gap:12px;align-items:center;padding-right:26px}.afp-hd img{width:62px;flex:none;border-radius:3px;box-shadow:0 4px 12px rgba(0,0,0,.18)}.afp h2{font-size:20px;font-weight:900;margin:4px 0 2px;line-height:1.3}'
  + '.afp-s{color:#5A4E5C;font-size:13px;line-height:1.5}'
  + '.afp a.c{display:flex;align-items:center;gap:10px;background:#fff;border-radius:14px;padding:11px 12px;margin-top:8px;text-decoration:none;color:#16121B;box-shadow:0 2px 10px rgba(60,20,60,.07);border:1.5px solid transparent}'
  + '.afp a.c:active{border-color:#E5007F}'
  + '.afp .n{flex:none;width:28px;height:28px;border-radius:50%;background:#E5007F;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:16px}'
  + '.afp .t{flex:1;min-width:0}.afp .t b{display:block;font-size:15px;font-weight:900}.afp .t span{display:block;font-size:12.5px;color:#6B5F70;margin-top:3px;line-height:1.45}'
  + '.afp .t em{font-style:normal;color:#C0006A;font-weight:800}.afp .ar{flex:none;color:#E5007F;font-weight:900;font-size:18px}'
  + '.afp-f{position:sticky;bottom:0;display:flex;margin:14px -14px 0;background:#16121B;border-radius:0 0 22px 22px}.afp-f button{flex:1;padding:14px 0;border:0;background:none;color:#fff;font:inherit;font-size:14px;font-weight:700;cursor:pointer}.afp-f button+button{border-left:1px solid rgba(255,255,255,.2)}'
  + '.afp-cl{font-weight:900!important}';

  var cards = [];
  if (freeOn) cards.push(['/concert/mine/','10년 대운과 귀인 지혜','동양사주·서양 점성술·자미두수·수비학 풀이 · <em>🎉 12/31(목)까지 연장! 무료</em>']);
  cards.push(['/book48.html','나의 컬러강점 무료 진단','5분이면 나를 움직이는 엔진을 찾아요']);
  cards.push(['/concert/','참석자 후기 & SNS 이벤트','후기 보기 · 책 후기에 @pbscolor_ceo 태그하면 추첨 선물 <em>(추후 안내)</em>']);
  cards.push(['/academy/courses/?apply=cs','컬러강점 원데이 전문가 과정','12.20(일) 서울 · 2027.1.16(토)']);

  var html = '<div class="afp-b" role="dialog" aria-modal="true" aria-labelledby="afpT"><button class="afp-x" aria-label="닫기">×</button>'
    + '<div class="afp-hd"><img src="/assets/home/book-color.jpg" alt="나는 왜 이 컬러에 끌릴까?"><div><div class="afp-e">2027 최해숙의 컬러콘서트</div><h2 id="afpT">참석자 애프터 선물 🎁</h2><p class="afp-s">함께해 주셔서 감사합니다.<br>하나씩 눌러서 받아 가세요.</p></div></div>';
  cards.forEach(function(c,i){
    var ext = /^https?:/.test(c[0]);
    html += '<a class="c" href="'+c[0]+'"'+(ext?' target="_blank" rel="noopener"':'')+'><span class="n">'+(i+1)+'</span><span class="t"><b>'+c[1]+'</b><span>'+c[2]+'</span></span><span class="ar">›</span></a>';
  });
  html += '<div class="afp-f"><button class="afp-today">오늘 하루 보지 않기</button><button class="afp-cl">창 닫기 ✕</button></div></div>';

  function open(){
    var cs = document.getElementById('csPop');
    if (cs) { cs.hidden = true; document.documentElement.classList.remove('cspop-on'); }
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var w = document.createElement('div'); w.className = 'afp'; w.innerHTML = html; document.body.appendChild(w);
    var prev = document.body.style.overflow;
    function close(){ w.remove(); document.body.style.overflow = prev;
      try { history.replaceState(null,'',location.pathname); } catch(e){} }
    w.querySelector('.afp-x').onclick = close;
    w.querySelector('.afp-cl').onclick = close;
    w.querySelector('.afp-today').onclick = function(){ try{ localStorage.setItem('pbs-afp-hide', new Date().toDateString()); }catch(e){} close(); };
    w.addEventListener('click', function(e){ if (e.target === w) close(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && document.body.contains(w)) close(); });
  }
  if (document.readyState === 'complete') setTimeout(open, 300);
  else window.addEventListener('load', function(){ setTimeout(open, 300); });
})();
