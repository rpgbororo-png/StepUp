// Borology v3.7 — middle-school-only curriculum + diversified question pool.
(function(){
  // Preserve the learner's middle-school data while converting old grade indexes 6–8 to 0–2.
  const migrated=localStorage.getItem('borology-middle-only-v37')==='yes';
  const oldBank=bank.slice(), idMap=new Map(), kept=[], keptGrades=[], customSet=new Set(custom.filter(Boolean));
  oldBank.forEach((q,oldId)=>{
    const oldGrade=gradeOf.get(oldId), isCustom=customSet.has(q);
    let nextGrade=null;
    if(isCustom){if(migrated&&oldGrade>=0&&oldGrade<=2)nextGrade=oldGrade;else if(oldGrade>=6&&oldGrade<=8)nextGrade=oldGrade-6;}
    else if(oldGrade>=6&&oldGrade<=8)nextGrade=oldGrade-6;
    if(nextGrade!==null){idMap.set(oldId,kept.length);kept.push(q);keptGrades.push(nextGrade)}
  });
  bank.splice(0,bank.length,...kept);
  gradeOf.clear();keptGrades.forEach((g,i)=>gradeOf.set(i,g));
  if(!migrated){
    data.wrong=(data.wrong||[]).map(id=>idMap.get(id)).filter(id=>id!==undefined);
    data.favs=(data.favs||[]).map(id=>idMap.get(id)).filter(id=>id!==undefined);
    if(Array.isArray(data.exams22)) data.exams22=data.exams22.filter(x=>x.grade>=6&&x.grade<=8).map(x=>({...x,grade:x.grade-6}));
    if(data.history21&&data.history21.misses){const next={};Object.entries(data.history21.misses).forEach(([k,m])=>{if(m.kind==='bank'){const id=idMap.get(m.id);if(id!==undefined){m.id=id;next['bank:'+id]=m}}else next[k]=m});data.history21.misses=next;}
  }
  custom=custom.filter(q=>q && (migrated?(q[5]>=0&&q[5]<=2):(q[5]===undefined||(q[5]>=6&&q[5]<=8)))).map(q=>{if(q[5]===undefined)q[5]=0;else if(!migrated)q[5]-=6;return q});
  try{localStorage.setItem('stepup-custom',JSON.stringify(custom));localStorage.setItem('stepup-grade',String(grade));}catch(e){}

  // Keep only authored middle-school units and remap their grade indexes.
  const middleUnits=unitSeeds.filter(u=>u && u[1]>=6 && u[1]<=8);
  unitSeeds.splice(0,unitSeeds.length,...middleUnits);
  unitSeeds.forEach(u=>u[1]-=6);
  try{
    const us=JSON.parse(localStorage.getItem('stepup-units')||'{}');
    if(Array.isArray(us.custom)) us.custom=us.custom.filter(u=>u && (migrated?(u[1]>=0&&u[1]<=2):(u[1]>=6&&u[1]<=8))).map(u=>{if(!migrated)u[1]-=6;return u});
    localStorage.setItem('stepup-units',JSON.stringify(us));
  }catch(e){}

  // Add playable multiple-choice items from the detailed unit question sets.
  // Deduplicate by subject + normalized prompt; distractors come from the same grade and subject.
  const promptSet=new Set(bank.map(q=>String(q[0]+'|'+q[1]).replace(/\s+/g,'').toLowerCase()));
  const answerPool={};
  unitSeeds.forEach(u=>{
    if(!Array.isArray(u[7]))return;
    const k=u[0]+'|'+u[1];answerPool[k]??=[];
    u[7].forEach(r=>{if(r&&r[1]!=null&&!answerPool[k].includes(String(r[1])))answerPool[k].push(String(r[1]))});
  });
  let added=0;
  unitSeeds.forEach(u=>{
    const [sub,g,term,name,concept,detail,example,rows]=u;
    if(!Array.isArray(rows)||!rows.length)return;
    const pool=answerPool[sub+'|'+g]||[];
    rows.forEach((r,j)=>{
      if(!r||!r[0]||r[1]===undefined)return;
      const prompt=String(r[0]).trim(), answer=String(r[1]).trim();
      const key=String(sub+'|'+prompt).replace(/\s+/g,'').toLowerCase();
      if(!prompt||!answer||promptSet.has(key))return;
      promptSet.add(key);
      let opts;
      if(answer==='참'||answer==='거짓') opts=['참','거짓'];
      else {
        const candidates=pool.filter(x=>x!==answer);
        const distractors=[];
        for(let n=0;n<candidates.length&&distractors.length<3;n++){
          const candidate=candidates[(j*7+n*3+g)%candidates.length];
          if(!distractors.includes(candidate))distractors.push(candidate);
        }
        // Fallbacks are intentionally generic and never replace the correct answer.
        ['해당 없음','반대 개념','알 수 없음'].forEach(x=>{if(distractors.length<3&&x!==answer&&!distractors.includes(x))distractors.push(x)});
        opts=[answer,...distractors.slice(0,3)];
      }
      const shuffled=opts.map((v,i)=>({v,i}));
      for(let n=shuffled.length-1;n>0;n--){const z=(j*13+n*5+g*3)% (n+1);[shuffled[n],shuffled[z]]=[shuffled[z],shuffled[n]]}
      const finalOpts=shuffled.map(x=>x.v),correct=finalOpts.indexOf(answer);
      const item=[sub,prompt,finalOpts,correct,`${name} · ${concept} ${detail||''}`];
      item._grade=g;item._unit=name;item._term=term;
      bank.push(item);gradeOf.set(bank.length-1,g);added++;
    });
  });

  // Make the middle-school course structure visible in unit browsing.
  const oldUnitHome=unitHome;
  unitHome=function(){
    oldUnitHome();
    const note=document.createElement('div');note.className='panel';
    note.innerHTML='<b>중등 교육과정</b><p class="small">중1 · 중2 · 중3을 학년별로 나누고, 과목 → 학기 → 단원 → 개념 → 문제 순서로 학습할 수 있어요. 단원별 수록 범위는 계속 확장됩니다.</p>';
    const first=document.querySelector('#app .panel');if(first)first.after(note);
  };

  // A small authored set of genuinely multi-step challenge items ensures each grade has a real "지옥" pool.
  function addHell37(g,sub,prompt,opts,correct,ex,topic){
    const q=[sub,prompt,opts,correct,ex];q._grade=g;q._unit=topic;q._term=2;q._hell=true;
    bank.push(q);gradeOf.set(bank.length-1,g);
  }
  [
    [0,'수학','(-3)×4 + 18÷(-3) - (-2)의 값은?',['-16','-14','-20','16'],0,'곱셈과 나눗셈을 먼저 계산하면 -12-6+2=-16입니다.','정수의 사칙연산'],
    [0,'수학','3/4 ÷ 2/3 - 1/8의 값은?',['1','5/4','7/8','9/8'],0,'나눗셈을 곱셈으로 바꾸면 9/8-1/8=1입니다.','유리수의 사칙연산'],
    [0,'수학','2(x-3)+5=13을 만족하는 x의 값은?',['7','6','8','9'],0,'괄호를 풀면 2x-1=13, 따라서 2x=14이고 x=7입니다.','일차방정식'],
    [0,'수학','24,000원 상품을 15% 할인한 뒤 배송비 2,000원을 더하면 총 얼마인가요?',['22,400원','20,400원','22,000원','23,600원'],0,'할인액은 3,600원이므로 상품 가격은 20,400원입니다. 배송비를 더하면 22,400원입니다.','비율과 실생활 계산'],
    [0,'수학','어떤 수의 2/3가 8입니다. 그 수에서 3을 뺀 값은?',['9','8','10','12'],0,'어떤 수는 8×3/2=12이므로 12-3=9입니다.','분수와 방정식 응용'],
    [1,'수학','x+y=9, 2x-y=6을 동시에 만족하는 x의 값은?',['5','4','6','3'],0,'두 식을 더하면 3x=15이므로 x=5입니다.','연립일차방정식'],
    [1,'수학','y=-3x+12의 x절편과 y절편의 합은?',['16','12','4','8'],0,'x절편은 4, y절편은 12이므로 합은 16입니다.','일차함수와 좌표'],
    [1,'수학','3(2x-1) ≤ 4x+7을 만족하는 x의 범위는?',['x≤5','x≥5','x≤4','x≥4'],0,'6x-3≤4x+7에서 2x≤10이므로 x≤5입니다.','일차부등식'],
    [1,'수학','연속한 세 정수의 합이 72일 때 가장 큰 정수는?',['25','24','26','23'],0,'세 정수의 평균은 24이므로 23, 24, 25이고 가장 큰 수는 25입니다.','문자와 식의 활용'],
    [1,'수학','한 상품을 20% 할인한 가격이 28,000원입니다. 할인 전 가격은?',['35,000원','33,600원','30,000원','36,000원'],0,'할인 후 가격은 원래 가격의 80%이므로 28,000÷0.8=35,000원입니다.','일차방정식과 백분율'],
    [2,'수학','x²-7x+12=0의 두 해 중 큰 값은?',['4','3','6','7'],0,'(x-3)(x-4)=0이므로 해는 3과 4입니다. 큰 값은 4입니다.','이차방정식'],
    [2,'수학','이차함수 y=x²-4x+3의 그래프가 x축과 만나는 두 점의 x좌표의 합은?',['4','3','1','-4'],0,'x²-4x+3=0을 인수분해하면 (x-1)(x-3)=0이므로 합은 4입니다.','이차함수와 인수분해'],
    [2,'수학','서로 다른 두 주사위를 던질 때 눈의 합이 8이거나 두 눈의 차가 2일 확률은?',['11/36','9/36','13/36','5/18'],0,'합이 8인 경우 5개, 차가 2인 경우 8개이며 겹치는 2개를 한 번 빼면 11개입니다. 전체 36가지이므로 11/36입니다.','확률의 합집합'],
    [2,'수학','직각삼각형의 두 직각변의 길이가 9cm와 12cm일 때 빗변의 길이는?',['15cm','18cm','21cm','13cm'],0,'피타고라스 정리에 따라 √(9²+12²)=√225=15cm입니다.','피타고라스 정리'],
    [2,'수학','x²-5x+6=0의 두 해를 모두 더한 값은?',['5','6','3','-5'],0,'(x-2)(x-3)=0이므로 두 해는 2와 3, 합은 5입니다.','이차방정식과 인수분해']
  ].forEach(x=>addHell37(...x));
  function addHard37(g,prompt,opts,correct,ex,topic){
    const q=['수학',prompt,opts,correct,ex];q._grade=g;q._unit=topic;q._term=1;q._hard=true;
    bank.push(q);gradeOf.set(bank.length-1,g);
  }
  [
    [0,'-7 + 3×(-2)의 값은?',['-13','-11','-9','-5'],0,'곱셈을 먼저 하여 -7-6=-13입니다.','정수의 혼합 계산'],
    [0,'5/6 - 1/4의 값은?',['7/12','4/10','1/2','3/12'],0,'공통분모 12로 바꾸면 10/12-3/12=7/12입니다.','유리수의 계산'],
    [0,'4(x+2)=2x+18일 때 x는?',['5','4','6','7'],0,'4x+8=2x+18에서 2x=10이므로 x=5입니다.','일차방정식'],
    [0,'정비례 y=ax에서 x=3일 때 y=12입니다. x=5일 때 y는?',['20','15','18','24'],0,'비례상수 a=4이므로 y=4×5=20입니다.','정비례'],
    [0,'가로 8cm, 세로 5cm인 직사각형의 넓이와 둘레의 차는?',['14','13','15','16'],0,'넓이는 40cm², 둘레는 26cm이므로 차는 14입니다.','평면도형의 넓이와 둘레'],
    [1,'x+y=5, 2x+3y=13을 만족하는 y는?',['3','2','4','5'],0,'첫 식에서 x=5-y. 대입하면 10+y=13이므로 y=3입니다.','연립일차방정식'],
    [1,'일차함수 y=2x-3에서 x=4일 때 y는?',['5','4','6','8'],0,'y=2×4-3=5입니다.','일차함수'],
    [1,'3(x-2)>2x+1을 만족하는 x의 범위는?',['x>7','x<7','x>5','x<5'],0,'3x-6>2x+1에서 x>7입니다.','일차부등식'],
    [1,'삼각형의 세 각이 2x°, 3x°, 4x°일 때 x는?',['20','15','18','25'],0,'세 각의 합은 180°이므로 9x=180, x=20입니다.','삼각형의 성질'],
    [1,'축척 1:25,000인 지도에서 거리가 4cm이면 실제 거리는?',['1km','250m','500m','2km'],0,'실제 거리는 4×25,000cm=100,000cm=1km입니다.','지도와 축척'],
    [2,'x²+5x+6을 인수분해한 것은?',['(x+2)(x+3)','(x-2)(x-3)','(x+1)(x+6)','(x-1)(x-6)'],0,'곱이 6이고 합이 5인 두 수는 2와 3입니다.','인수분해'],
    [2,'x²-2x-8=0의 두 해 중 큰 값은?',['4','2','-2','8'],0,'(x-4)(x+2)=0이므로 해는 4와 -2입니다.','이차방정식'],
    [2,'닮음비가 작은 도형:큰 도형=2:3입니다. 작은 도형의 한 변이 8cm이면 대응하는 큰 변은?',['12cm','10cm','14cm','16cm'],0,'8×3/2=12cm입니다.','도형의 닮음'],
    [2,'서로 독립인 두 사건 A, B의 확률이 각각 1/3, 1/2일 때 P(A와 B가 모두 일어남)은?',['1/6','2/5','5/6','1/3'],0,'독립 사건의 곱셈 법칙에 따라 1/3×1/2=1/6입니다.','확률'],
    [2,'직각삼각형의 빗변이 13cm이고 한 직각변이 5cm일 때 나머지 직각변은?',['12cm','10cm','8cm','14cm'],0,'피타고라스 정리에 따라 √(13²-5²)=√144=12cm입니다.','피타고라스 정리']
  ].forEach(x=>addHard37(...x));

  // Give the question classifier more context for authored unit questions.
  difficultyScore34=function(q){
    if(q&&q._hell)return 6;
    if(q&&q._hard)return 3;
    const prompt=String(q?.[1]||''),unit=String(q?._unit||'');
    let score=q&&q._grade===2?0.5:0;
    if(/연립일차방정식|이차방정식|피타고라스|삼각비|확률|이차함수|관계대명사|현재완료|수동태|중화 반응|옴의 법칙/.test(prompt))score+=2;
    if(/연립|이차|인수분해|피타고라스|삼각비|확률|함수|현재완료|관계대명사|전류|저항|헌법|논증/.test(unit))score+=1;
    if(/모두|각각|동시에|조건을 만족|구한 다음|비교하여|먼저.*다음|두 조건|세 조건|가장 큰.*가장 작은/.test(prompt))score+=2;
    const ops=(prompt.match(/[+−×÷=]/g)||[]).length;
    if(ops>=2)score+=1;if(ops>=4)score+=1;
    if(/\d+\/\d+/.test(prompt)&&/[+−×÷]/.test(prompt))score+=1;
    if(prompt.length>85)score+=1;
    return score;
  };
  difficultyMatches34=function(q,d){const n=difficultyScore34(q);return d==='쉬움'?n<1:d==='보통'?n>=1&&n<2:d==='어려움'?n>=2&&n<4:d==='지옥'?n>=4:true};

  // Reset the old service-worker cache on deployment; keep the learner's saved XP and progress.
  const style=document.createElement('style');style.textContent='.middleBadge37{display:inline-block;background:#e8f2ff;color:#15528e;border-radius:9px;padding:4px 8px;font-size:12px;font-weight:800;margin-left:6px}';document.head.appendChild(style);
  try{localStorage.setItem('borology-middle-only-v37','yes')}catch(e){}
  console.info(`Borology 3.7: middle-school only; ${added} unit questions added.`);
  home();
})();
