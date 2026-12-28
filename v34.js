// Borology v3.4: tactile quiz flow, difficulty selection, variety, rewards and sound.
let difficulty34='보통',questionCount34=25,currentChoices34=[],session34={};
let soundEnabled34=localStorage.getItem('borology-sound')!=='off';
let audio34=null;
function sound34(kind='tap'){
 if(!soundEnabled34)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  audio34=audio34||new AC();if(audio34.state==='suspended')audio34.resume();
  const now=audio34.currentTime;
  const notes=kind==='right'?[[660,0,.10],[880,.11,.14]]:kind==='wrong'?[[220,0,.18]]:kind==='finish'?[[523,0,.12],[659,.13,.12],[784,.26,.12],[1047,.39,.28]]:[[420,0,.045]];
  notes.forEach(([freq,delay,duration])=>{const o=audio34.createOscillator(),g=audio34.createGain();o.type=kind==='wrong'?'triangle':'sine';o.frequency.setValueAtTime(freq,now+delay);g.gain.setValueAtTime(.0001,now+delay);g.gain.exponentialRampToValueAtTime(kind==='tap'?.035:.065,now+delay+.012);g.gain.exponentialRampToValueAtTime(.0001,now+delay+duration);o.connect(g);g.connect(audio34.destination);o.start(now+delay);o.stop(now+delay+duration+.02)});
 }catch(e){}
}
function vibrate34(ms=16){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}
function shuffle34(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function questionKey34(q){return String(q[0]+'|'+q[1]).replace(/\s+/g,'').toLowerCase()}
function difficultyScore34(q){let t=[q[1],...(q[2]||[]),q[4]].join(' ');let score=0;
 // 지옥은 단순히 긴 문장이 아니라 여러 개념·조건·계산이 겹치는 문제만 통과시킨다.
 if(/[xXyY]|\d+\/\d+|%|²|³|제곱근|방정식|연립|함수|부등식|비례|넓이|부피|확률|평균|비율|중화|전류|인플레이션|현재완료|관계대명사|수동태/.test(t))score+=2;
 if(/[+−×÷=\-]/.test(t))score+=1;if(t.length>55)score+=1;if((t.match(/\d/g)||[]).length>=5)score+=1;
 if(/모두|각각|동시에|이때|이후|처음부터|몇 단계|옳은 것만|옳지 않은 것 모두|조건을 만족|가장 큰|가장 작은/.test(t))score+=2;
 if(/그리고|따라서|때문에|반면|비교하여|구한 다음|먼저.*다음/.test(t))score+=1;
 if((t.match(/[+−×÷=]/g)||[]).length>=2)score+=1;
 return score;
}
function difficultyMatches34(q,d){let n=difficultyScore34(q);return d==='쉬움'?n<=1:d==='보통'?n>=2&&n<3:d==='어려움'?n>=3&&n<6:d==='지옥'?n>=6:true}
function start(s){
 mode=s;let pool=bank.map((q,i)=>({q,i})).filter(x=>x.q&&gradeOf.get(x.i)===grade&&(s==='혼합'||(s==='즐겨찾기'?(data.favs||[]).includes(x.i):s==='오답'?data.wrong.includes(x.i):x.q[0]===s)));
 if(!pool.length){alert('이 학년에 해당하는 문제가 없습니다.');home();return}
 app.innerHTML=`<header><button class="back" onclick="home()">← 홈</button><b>${esc(s)} 학습</b></header><div class="panel"><h2>학습 설정</h2><label>문제 난이도<select id="difficulty34"><option>쉬움</option><option selected>보통</option><option>어려움</option><option>지옥</option><option>전체</option></select></label><label>문제 수<select id="count34"><option value="10">10문제</option><option value="15">15문제</option><option value="25" selected>25문제</option></select></label><p class="small">난이도는 문제의 계산·개념 복잡도를 기준으로 분류해요. 지옥은 여러 개념·조건을 동시에 처리해야 하는 고난도 문제만 출제해요. 해당 문제가 부족하면 더 쉬운 문제로 채우지 않고, 출제 가능한 문제 수만 제공해요.</p><button class="wide" onclick="beginStudy34()">🚀 학습 시작</button></div>`;
}
function beginStudy34(){
 difficulty34=document.querySelector('#difficulty34').value;questionCount34=Number(document.querySelector('#count34').value)||25;
 let pool=bank.map((q,i)=>({q,i})).filter(x=>x.q&&gradeOf.get(x.i)===grade&&(mode==='혼합'||(mode==='즐겨찾기'?(data.favs||[]).includes(x.i):mode==='오답'?data.wrong.includes(x.i):x.q[0]===mode)));
 // 선택한 난이도만 출제한다. 부족한 문제를 다른 난이도나 반복 문제로 채우지 않는다.
 if(difficulty34!=='전체')pool=pool.filter(x=>difficultyMatches34(x.q,difficulty34));
 if(!pool.length){alert(`${difficulty34} 난이도에 해당하는 문제가 아직 부족해요. 다른 난이도를 선택해 주세요.`);start(mode);return}
 let unique=[],keys=new Set();pool.forEach(x=>{let k=questionKey34(x.q);if(!keys.has(k)){keys.add(k);unique.push(x)}});
 let seen={};try{seen=JSON.parse(localStorage.getItem('borology-seen-v34')||'{}')}catch(e){}
 let key=grade+'|'+mode+'|'+difficulty34,old=seen[key]||[];
 let fresh=shuffle34(unique.filter(x=>!old.includes(questionKey34(x.q))));
 let previouslySeen=shuffle34(unique.filter(x=>old.includes(questionKey34(x.q))));
 let ordered=fresh.concat(previouslySeen);
 let chosen=ordered.slice(0,Math.min(questionCount34,ordered.length));
 queue=chosen.map(x=>x.i);session34={key,seen:old.slice(),count:questionCount34,correct:0,bonusGiven:false};
 let updated=old.concat(chosen.map(x=>questionKey34(x.q))).slice(-300);seen[key]=updated;try{localStorage.setItem('borology-seen-v34',JSON.stringify(seen))}catch(e){}
 pos=0;hearts=3;selected=null;finished=false;question();
}
function question(){
 if(pos>=queue.length||hearts<=0){finishStudy34();return}
 let id=queue[pos],q=bank[id];currentChoices34=shuffle34(q[2].map((_,i)=>i));selected=null;
 app.innerHTML=`<header><button class="back" onclick="home()">← 홈</button><b>${esc(mode)} · ${difficulty34}</b><span>❤️ ${hearts}</span></header><div class="bar" style="margin:16px 0"><i style="width:${pos/queue.length*100}%"></i></div><div class="small quizCount34">${pos+1} / ${queue.length}${difficulty34==='지옥'?' · 최고 난이도':''}</div><div class="panel quizQuestion34"><h2>${fmt(q[1])}</h2></div><button class="wide muted" onclick="toggleFav23(${id})">${(data.favs||[]).includes(id)?'★ 즐겨찾기 해제':'☆ 즐겨찾기'}</button><div id="answers">${currentChoices34.map((original,i)=>`<button class="wide answer" onclick="answer(${i})"><span class="choiceNo34">${['A','B','C','D'][i]}</span> ${fmt(q[2][original])}</button>`).join('')}</div><div id="feedback"></div>`;
}
function answer(i){
 if(selected!==null)return;selected=i;sound34('tap');vibrate34();
 let id=queue[pos],q=bank[id],original=currentChoices34[i],ok=original===q[3];track21(q[0],ok,'bank',id);data.done++;data.counts[q[0]]=(data.counts[q[0]]||0)+1;
 if(ok){data.correct++;data.xp+=10;session34.correct++;data.wrong=data.wrong.filter(x=>x!==id);sound34('right');vibrate34(24)}else{hearts--;if(!data.wrong.includes(id))data.wrong.push(id);sound34('wrong');vibrate34(45)}
 save();document.querySelectorAll('#answers button').forEach((b,j)=>{b.disabled=true;let orig=currentChoices34[j];if(orig===q[3])b.classList.add('good');else if(j===i)b.classList.add('bad')});
 document.querySelector('#feedback').innerHTML=`<div class="panel feedback34 ${ok?'right34':'wrong34'}"><b>${ok?'정답! +10 XP':'아쉬워요! 정답을 확인해 봐요'}</b><p>${esc(q[4])}</p><button class="wide" onclick="next()">${pos+1>=queue.length||hearts<=0?'결과 보기':'다음 문제 →'}</button></div>`;
}
function next(){pos++;selected=null;question()}
function finishStudy34(){
 if(finished)return;finished=true;let complete=pos>=queue.length&&queue.length>=25;let bonus=complete?100:0;
 if(complete){data.xp+=bonus;data.quiz25Wins34=(data.quiz25Wins34||0)+1;save();sound34('finish');vibrate34([40,30,80])}
 let pct=queue.length?Math.round(session34.correct/queue.length*100):0;
 app.innerHTML=`<div class="finish34"><div class="trophy34">${complete?'🏆':'📘'}</div><h1>${complete?'25문제 완주!':'학습 종료!'}</h1><p>${pos} / ${queue.length}문제 진행 · 정답 ${session34.correct}개</p><div class="panel"><h2>${pct}% 정답률</h2><p>획득 XP: ${session34.correct*10+bonus} XP</p>${complete?'<h2 class="bonus34">🎁 완주 보너스 +100 XP</h2><p>25문제 완주 업적을 달성했어요!</p>':hearts<=0?'<p>하트를 모두 사용했어요. 다시 도전해 봐요!</p>':'<p>25문제를 모두 풀면 특별 보상을 받을 수 있어요.</p>'}</div><button class="wide" onclick="start(mode)">한 번 더 도전</button><button class="wide muted" onclick="home()">홈으로</button></div>${complete?'<div class="confetti34">'+Array.from({length:34},(_,i)=>`<i style="--i:${i}"></i>`).join('')+'</div>':''}`;
 if(complete){let c=document.querySelector('.confetti34');if(c)setTimeout(()=>c.remove(),3600)}
}
const home34Base=home;home=function(){home34Base();app.insertAdjacentHTML('beforeend',`<div class="soundSetting34"><span>🔊 효과음</span><button class="soundToggle34" onclick="toggleSound34()">${soundEnabled34?'켜짐':'꺼짐'}</button></div>`)};
app.addEventListener('pointerdown',e=>{if(e.target.closest('button')&&!e.target.closest('.answer'))sound34('tap')});
function toggleSound34(){soundEnabled34=!soundEnabled34;localStorage.setItem('borology-sound',soundEnabled34?'on':'off');sound34('tap');let b=document.querySelector('.soundToggle34');if(b)b.textContent=soundEnabled34?'켜짐':'꺼짐'}
const style34=document.createElement('style');style34.textContent=`
button{transition:transform .12s ease,filter .12s ease,box-shadow .12s ease;touch-action:manipulation}button:active{transform:scale(.965);filter:brightness(.92)}button:focus-visible{outline:3px solid #1769c2;outline-offset:3px}
.answer{border:2px solid #9bb8d8;background:#f5f9ff;color:#18324f;min-height:60px;box-shadow:0 3px 0 #d5e3f2;text-align:left}.answer:active{box-shadow:0 1px 0 #d5e3f2;transform:translateY(2px) scale(.99)}
.good{background:#087b43!important;color:#fff!important;border-color:#075c34!important;box-shadow:0 3px 0 #064a2b!important;animation:pop34 .28s ease}.bad{background:#c62828!important;color:#fff!important;border-color:#941b1b!important;box-shadow:0 3px 0 #761313!important;animation:shake34 .28s ease}
.choiceNo34{display:inline-grid;place-items:center;width:27px;height:27px;border-radius:9px;background:#dcecff;color:#174d83;margin-right:8px;font-size:13px;font-weight:850}
.quizQuestion34{border:1px solid #cfe2f7;box-shadow:0 7px 18px #1c5d9915;animation:rise34 .25s ease}.quizCount34{font-weight:800;color:#24558b}.feedback34{animation:rise34 .22s ease}.right34{border:2px solid #078449;background:#e5fff0}.wrong34{border:2px solid #c62828;background:#fff0f0}
.soundSetting34{display:flex;align-items:center;justify-content:space-between;background:#edf5ff;border-radius:14px;padding:10px 14px;margin-top:16px;color:#24558b;font-weight:700}.soundToggle34{background:#1d67b2;padding:8px 17px;border-radius:10px}
.finish34{text-align:center;padding:28px 4px;position:relative;z-index:2;animation:rise34 .35s ease}.finish34 .panel{text-align:center;border:1px solid #b8d8f8}.trophy34{font-size:68px;animation:bounce34 .8s ease infinite alternate}.bonus34{color:#075eae}.confetti34{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:5}.confetti34 i{position:absolute;top:-15px;left:calc(var(--i)*3%);width:8px;height:13px;background:hsl(calc(var(--i)*29),85%,55%);animation:fall34 calc(1.5s + (var(--i)%7)*.22s) linear forwards;animation-delay:calc((var(--i)%8)*.08s);border-radius:2px}
@keyframes fall34{to{transform:translateY(110vh) rotate(760deg);opacity:.2}}@keyframes pop34{50%{transform:scale(1.035)}}@keyframes shake34{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}@keyframes rise34{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}@keyframes bounce34{to{transform:translateY(-9px) rotate(-5deg)}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;document.head.appendChild(style34);
