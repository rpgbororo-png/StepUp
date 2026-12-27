// Borology: unified navigation and clean branding.
function menu32(){
 const groups=[
  ["📚 과목 학습",[...subjects.map((s,i)=>[`${icons[i]} ${s}`,`start('${s}')`]),["🎯 혼합 학습","start('혼합')"],["📝 오답 복습","start('오답')"],["🏆 레벨 도전","levelMenu()"]]],
  ["✏️ 문제 학습",[["문제 만들기","editor()"],["내 문제 관리","myList()"],["사진으로 문제 만들기","photoPage()"],["단원 직접 추가","extraUnit()"],["단원 편집","unitEditor()"]]],
  ["🧠 학습 도구",[["수학 무한 문제","mathLab31()"],["서술형 연습","shortMenu31()"],["암기 카드","flash31()"],["개념 사전","concept31()"],["영어 듣기·발음","speechMenu31()"]]],
  ["📈 학습 관리",[["오늘의 학습 계획","planPage30()"],["오답 노트","notebook29()"],["학습 대시보드","dashboard28()"],["학습 진행 상황","progressPage()"],["단원 숙련도","masteryPage25()"],["약점 분석","stats21()"],["실력 진단","diagnose31()"],["맞춤 난이도","adaptive31()"]]],
  ["🏅 도전과 기록",[["일일 미션·업적","missionPage24()"],["칭호","titles31()"],["모의고사","examMenu22()"],["시험 기록","examHistory23()"],["즐겨찾기","favPage23()"],["최근 7일 통계","weeklyPage24()"],["오늘의 추천 단원","recommend25()"]]],
  ["⚙️ 설정",[["테마 변경","theme31()"],["학습 데이터 백업·복원","backupPage()"]]]
 ];
 app.innerHTML=`<header><button class="back" onclick="home()">← 홈</button><b>전체 메뉴</b></header>${groups.map(g=>`<section class="menuGroup32"><h2>${g[0]}</h2><div class="menuGrid32">${g[1].map(([label,fn])=>`<button class="menuItem32" onclick="${fn}">${label}</button>`).join('')}</div></section>`).join('')}`;
}
function home32(){mode='';let lv=Math.floor(data.xp/100)+1;app.innerHTML=`<header><h1>Borology</h1><span class="small">${grades[grade]}</span></header><div class="panel"><b>레벨 ${lv}</b> · ${data.xp} XP<div class="bar" style="margin:10px 0"><i style="width:${data.xp%100}%"></i></div><div class="small">정답 ${data.correct} / 풀이 ${data.done}</div></div><div class="panel"><label>학년 선택 <select id="grade" onchange="setGrade(this.value)">${grades.map((g,i)=>`<option value="${i}" ${i===grade?'selected':''}>${g}</option>`).join('')}</select></label></div><button class="wide menuOpen32" onclick="menu32()">☰ 전체 메뉴</button><p class="small" style="text-align:center">학습 기록은 이 기기에 자동 저장됩니다.</p>`;}
home=home32;
const style32=document.createElement('style');style32.textContent=`.menuGroup32{margin:18px 0 24px}.menuGroup32 h2{font-size:17px;margin:12px 2px}.menuGrid32{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.menuItem32{min-height:58px;background:#edf5ff;color:#24558b;text-align:left;border:1px solid #d5e6fa;border-radius:13px;padding:12px;font-size:14px}.menuOpen32{background:#287acb;color:white;padding:17px;font-size:17px}`;document.head.appendChild(style32);applyTheme31();home32();
