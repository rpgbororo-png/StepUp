// Borology dashboard refresh: subject-first home, grouped expandable sections.
function home33(){
 mode='';
 const lv=Math.floor(data.xp/100)+1;
 const tools=[
  ["🔢 수학 무한 문제","mathLab31()"],["✏️ 서술형 연습","shortMenu31()"],["🧠 암기 카드","flash31()"],
  ["📖 개념 사전","concept31()"],["🔊 영어 듣기·발음","speechMenu31()"],["🎯 실력 진단","diagnose31()"],
  ["🧭 맞춤 난이도","adaptive31()"],["🏅 칭호","titles31()"],["🎨 테마 변경","theme31()"]
 ];
 const study=[
  ["📝 오답 복습","start('오답')"],["✏️ 문제 만들기","editor()"],["📷 사진으로 문제 만들기","photoPage()"],
  ["📚 내 문제 관리","myList()"],["📝 모의고사","examMenu22()"],["⭐ 즐겨찾기","favPage23()"]
 ];
 const records=[
  ["📊 학습 대시보드","dashboard28()"],["📅 학습 계획","planPage30()"],["📒 오답 노트","notebook29()"],
  ["📈 단원 숙련도","masteryPage25()"],["📉 약점 분석","stats21()"],["📆 최근 7일 통계","weeklyPage24()"],
  ["🎯 일일 미션·업적","missionPage24()"],["🗂 시험 기록","examHistory23()"],["💾 데이터 백업·복원","backupPage()"]
 ];
 const tiles=(arr)=>arr.map(([t,f])=>`<button class="dashLink33" onclick="${f}">${t}</button>`).join('');
 app.innerHTML=`<header><h1>Borology</h1><span class="small">${grades[grade]}</span></header>
 <div class="panel"><div style="display:flex;justify-content:space-between;align-items:center"><b>레벨 ${lv}</b><b>${data.xp} XP</b></div><div class="bar" style="margin:10px 0"><i style="width:${data.xp%100}%"></i></div><div class="small">정답 ${data.correct} / 풀이 ${data.done} · 다음 레벨까지 ${100-data.xp%100} XP</div></div>
 <div class="panel"><label>학년 선택 <select id="grade" onchange="setGrade(this.value)">${grades.map((g,i)=>`<option value="${i}" ${i===grade?'selected':''}>${g}</option>`).join('')}</select></label><span class="small">학년에 맞는 문제와 학습 내용을 표시해요.</span></div>
 <h2>과목 선택</h2><div class="grid">${subjects.map((s,i)=>`<button class="tile" onclick="start('${s}')">${icons[i]} ${s}<br><span class="small">풀이 ${data.counts[s]||0}회</span></button>`).join('')}</div>
 <div class="grid" style="margin-top:10px"><button class="tile" onclick="start('혼합')">🎯 혼합 학습<br><span class="small">여러 과목 섞어서 풀기</span></button><button class="tile" onclick="start('오답')">📝 오답 복습<br><span class="small">${data.wrong.length}개 저장됨</span></button></div>
 <h2 style="margin-top:24px">바로 시작하기</h2><div class="grid"><button class="tile" onclick="editor()">✏️ 문제 만들기</button><button class="tile" onclick="photoPage()">📷 사진으로 문제 만들기</button></div>
 <details class="dashGroup33"><summary>📚 학습·문제 관리</summary><div class="dashGrid33">${tiles(study)}</div></details>
 <details class="dashGroup33"><summary>🧠 추가 학습 도구</summary><div class="dashGrid33">${tiles(tools)}</div></details>
 <details class="dashGroup33"><summary>📈 기록·도전·설정</summary><div class="dashGrid33">${tiles(records)}</div></details>
 <p class="small" style="text-align:center;margin:20px 0">학습 기록은 이 기기에 자동 저장됩니다.</p>`;
}
home=home33;
const css33=document.createElement('style');
css33.textContent=`.dashGroup33{background:#fff;border:1px solid #dce8f5;border-radius:16px;margin:11px 0;overflow:hidden}.dashGroup33 summary{padding:17px;font-weight:750;color:#24558b;cursor:pointer;list-style:none}.dashGroup33 summary::-webkit-details-marker{display:none}.dashGroup33 summary:after{content:'＋';float:right;color:#5288bd}.dashGroup33[open] summary:after{content:'−'}.dashGrid33{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:0 12px 12px}.dashLink33{background:#edf5ff;color:#24558b;border:1px solid #d8e8f8;text-align:left;border-radius:12px;padding:12px 10px;min-height:54px;font-size:13px;font-weight:650}.dashGroup33[open]{padding-bottom:0}`;
document.head.appendChild(css33);
home33();
