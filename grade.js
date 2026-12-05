/* 뿌리온 데일리: 학년 선택(세 과목 공통) + 복사·인쇄 방지 */
(function(){
 /* 과목마다 학년을 따로 기억 (국어만, 수학만 듣는 학생도 있으므로) */
 var path=location.pathname;
 var SUBJ=/korean/.test(path)?'ko':/math/.test(path)?'ma':'en';
 var GKEY='ppurion_grade_'+SUBJ;
 var GRADES=['중1','중2','중3','고1','고2','고3'];
 window.PPU_GRADES=GRADES;
 window.ppuGetGrade=function(){try{var g=localStorage.getItem(GKEY);return GRADES.indexOf(g)>=0?g:''}catch(e){return ''}};
 window.ppuSetGrade=function(g){try{localStorage.setItem(GKEY,g)}catch(e){}};
 window.ppuGradeBar=function(el,onPick){
  function draw(){var cur=ppuGetGrade();
   el.innerHTML='<span class="gl">학년</span>'+GRADES.map(function(g){return '<button type="button" class="gb'+(g===cur?' on':'')+'" aria-pressed="'+(g===cur)+'">'+g+'</button>'}).join('');
   Array.prototype.forEach.call(el.querySelectorAll('.gb'),function(b){b.addEventListener('click',function(){ppuSetGrade(b.textContent);draw();onPick(b.textContent)})});}
  draw();
 };
 /* 학년을 아직 고르지 않았을 때 보여 줄 안내 카드 */
 window.ppuGradeCard=function(app,onPick){
  app.innerHTML='<section class="card"><h2>학년을 먼저 골라 주세요</h2><p class="lead">이 과목은 고른 학년 문제로 열리고, 다음 접속 때도 기억해요. 다른 과목은 그 과목에서 따로 골라요.</p><div class="gpick">'+GRADES.map(function(g){return '<button type="button" class="btn ghost gp">'+g+'</button>'}).join('')+'</div></section>';
  Array.prototype.forEach.call(app.querySelectorAll('.gp'),function(b){b.addEventListener('click',function(){ppuSetGrade(b.textContent);onPick(b.textContent)})});
 };
 /* 문제 복사·인쇄·저장 방지 (입력 칸은 예외) */
 var isField=function(t){return t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA')};
 ['copy','cut','contextmenu','dragstart','selectstart'].forEach(function(ev){document.addEventListener(ev,function(e){if(!isField(e.target))e.preventDefault()})});
 document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==='s'||k==='p'||k==='u'||(k==='c'&&!isField(e.target))))e.preventDefault()});
 var st=document.createElement('style');
 st.textContent='body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea{-webkit-user-select:text;user-select:text}@media print{body{display:none!important}}'+
 '.gradebar{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-top:8px}.gradebar .gl{font-size:12px;color:#999;margin-right:2px}.gradebar .gb{font-size:13px;font-weight:700;color:#ccc;background:none;border:1px solid #444;border-radius:999px;padding:3px 11px;min-height:30px;cursor:pointer}.gradebar .gb.on{background:#fff;color:#111;border-color:#fff}'+
 '.gpick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}';
 document.head.appendChild(st);
})();
