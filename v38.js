// Borology v3.8: offline procedural question generator, focused on English and mathematics.
(function(){
 const oldHome38=home, oldAnswer38=answer, oldQuestion38=question;
 let auto38=false, autoIds38=[], autoSub38='영어';
 const pick38=a=>a[Math.floor(Math.random()*a.length)], num38=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
 const shuffle38=a=>{let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
 const uniq38=a=>[...new Set(a.map(String))];
 function make38(sub,q,correct,wrong,ex,topic){let answer=String(correct),ws=uniq38(wrong).filter(x=>x!==undefined&&x!==answer);if(ws.length<3)return null;let opts=shuffle38([answer,...shuffle38(ws).slice(0,3)]);let c=opts.indexOf(answer);let item=[sub,q,opts,c,ex];item._auto38=true;item._topic38=topic;let hardEn=['현재완료','수동태','관계대명사','가정법','현재완료진행형'];let midEn=['현재진행형','과거시제','미래시제','비교급','최상급','to부정사','동명사','접속사','too ... to','문장 완성','문장 번역','생활 영어','문맥 어휘'];let level='쉬움';if(sub==='영어'){if(hardEn.includes(topic)||(grade===0&&['문장 번역','문장 완성','접속사'].includes(topic))||(grade>=1&&['문장 번역','문장 완성','생활 영어'].includes(topic)))level='어려움';else if(midEn.includes(topic))level='보통'}else{let hardMath=grade===0?['계산 순서','일차방정식','비례식']:grade===1?['연립방정식','일차부등식','확률']:['인수분해','이차방정식','피타고라스 정리','도형의 닮음','삼각비'];let midMath=grade===0?['정수의 곱셈','문자와 식','평면도형']:grade===1?['일차함수','삼각형의 성질','도형의 넓이']:['이차함수','확률'];if(hardMath.includes(topic))level='어려움';else if(midMath.includes(topic))level='보통'}item._difficulty38=level;return item}
 const vocab38=[
  ['arrive','도착하다','leave','forget','borrow'],['borrow','빌리다','lend','break','return'],['choose','선택하다','refuse','forget','hide'],['decide','결정하다','doubt','follow','invite'],['different','다른','similar','usual','simple'],['early','일찍, 이른','late','slowly','quietly'],['enough','충분한','empty','almost','always'],['important','중요한','careless','ordinary','weak'],['invite','초대하다','거절하다','발견하다','수리하다'],['healthy','건강한','dangerous','hungry','famous'],['improve','향상시키다','reduce','lose','forget'],['instead','대신에','together','perhaps','already'],['journey','여행','habit','message','reason'],['kind','친절한','rude','lazy','strict'],['lend','빌려주다','borrow','거절하다','keep'],['mistake','실수','advice','success','choice'],['possible','가능한','impossible','usual','careful'],['protect','보호하다','attack','damage','waste'],['quiet','조용한','noisy','crowded','bright'],['receive','받다','send','offer','spend'],['suggest','제안하다','refuse','repeat','prepare'],['through','~을 통과하여','between','against','during'],['useful','유용한','useless','harmful','usual'],['wonder','궁금해하다','decide','believe','arrive'],['wonderful','멋진','terrible','ordinary','boring'],['environment','환경','equipment','experience','education'],['opportunity','기회','problem','memory','promise'],['comfortable','편안한','expensive','dangerous','nervous'],['attention','주의','information','invitation','direction'],['experience','경험','exercise','example','excuse']
 ];
 function english38(g,limit){let out=[],seen=new Set();const add=(q,a,w,e,t)=>{let z=make38('영어',q,a,w,e,t);if(z&&!seen.has(q)){seen.add(q);out.push(z)}};
  const names=['Mina','Jin','Tom','Amy','Kevin','Sora','David','Yuna','Chris','Jisoo'];
  const verbs=[['play','plays','played','playing','soccer'],['watch','watches','watched','watching','TV'],['study','studies','studied','studying','English'],['go','goes','went','going','to school'],['have','has','had','having','lunch'],['make','makes','made','making','a cake'],['eat','eats','ate','eating','breakfast'],['write','writes','wrote','writing','a letter'],['read','reads','read','reading','a book'],['take','takes','took','taking','a photo'],['visit','visits','visited','visiting','a museum'],['buy','buys','bought','buying','a notebook']];
  const subjects=[['I','am','was','do'],['You','are','were','do'],['He','is','was','does'],['She','is','was','does'],['They','are','were','do'],['We','are','were','do'],['My brother','is','was','does'],['The students','are','were','do']];
  // Core vocabulary bank: reusable word meanings with distractors chosen from the same level.
  const vocab=vocab38.slice(0, g===0?20:g===1?26:30);
  for(let k=0;k<Math.min(limit, vocab.length*4);k++){let v=vocab[k%vocab.length],style=Math.floor(k/vocab.length)%4;let q=style===0?`'${v[0]}'의 뜻으로 가장 알맞은 것은?`:style===1?`'${v[0]}'와 가장 가까운 뜻은?`:style===2?`What does '${v[0]}' mean in Korean?`:`Choose the correct Korean translation of '${v[0]}'.`;add(q,v[1],shuffle38(vocab.filter(x=>x[0]!==v[0]).map(x=>x[1])).slice(0,3),`'${v[0]}'는 '${v[1]}'라는 뜻입니다.`,`어휘`)}
  // Grammar: grade-calibrated patterns.
  for(let i=0;i<48;i++){let v=pick38(verbs),s=pick38(subjects),n=pick38(names),past=pick38(['yesterday','last Sunday','two days ago','last night']);
   if(g===0){
    let type=i%7;
    if(type===0){let ans=s[1];add(`${s[0]} ___ happy today.`,ans,['am','is','are'].filter(x=>x!==ans),`주어에 따라 be동사 am/is/are를 씁니다.`,`be동사`)}
    if(type===1){let ans=s[3].charAt(0).toUpperCase()+s[3].slice(1);add(`___ ${s[0].toLowerCase()} like music?`,ans,['Do','Does','Are'].filter(x=>x!==ans),`일반동사 의문문은 주어에 따라 Do/Does를 씁니다.`,`일반동사`)}
    if(type===2){let ans=s[0]==='He'||s[0]==='She'||s[0]==='My brother'?v[1]:v[0];add(`${s[0]} ___ ${v[4]} every day.`,ans,[v[0],v[1],v[2],v[3]].filter(x=>x!==ans),`현재시제에서 3인칭 단수 주어 뒤에는 동사에 -(e)s를 붙입니다.`,`현재시제`)}
    if(type===3){let ans=v[2];add(`I ___ ${v[4]} ${past}.`,ans,[v[0],v[1],v[3]].filter(x=>x!==ans),`과거를 나타내는 표현이 있으므로 동사의 과거형을 씁니다.`,`과거시제`)}
    if(type===4){let ans=pick38(['a','an']);let noun=ans==='an'?pick38(['apple','orange','umbrella','egg']):pick38(['book',' pencil','dog','student']).trim();add(`I have ___ ${noun}.`,ans, [ans==='a'?'an':'a','the','some'],`모음 소리로 시작하는 단수 명사 앞에는 an, 그 외에는 a를 씁니다.`,`관사`)}
    if(type===5){let ans='must';add(`You ___ be quiet in the library. (도서관에서는 조용히 해야 한다)`,ans,['can','should','may'],`의무를 나타낼 때 must를 씁니다.`,`조동사`)}
    if(type===6){let ans=pick38(['children','men','mice','teeth']);let pair={'children':'child','men':'man','mice':'mouse','teeth':'tooth'};add(`'${pair[ans]}'의 복수형은?`,ans,['childs','mans','mouses','tooths'].filter(x=>x!==ans),`불규칙 복수형을 기억하세요.`,`명사의 복수형`)}
   }else if(g===1){
    let type=i%8;
    if(type===0){let ans=v[3];add(`${n} is ___ ${v[4]} now.`,ans,[v[0],v[1],v[2]].filter(x=>x!==ans),`now가 있으므로 현재진행형 be동사+동사-ing를 씁니다.`,`현재진행형`)}
    if(type===1){let ans=v[2];add(`${n} ___ ${v[4]} ${past}.`,ans,[v[0],v[1],v[3]].filter(x=>x!==ans),`과거를 나타내는 말과 함께 동사의 과거형을 씁니다.`,`과거시제`)}
    if(type===2){let ans=pick38(['will visit','is going to visit']);add(`We ___ our teacher tomorrow.`,ans,['visited','visiting','visits'],`미래의 계획이나 일을 나타내는 표현을 씁니다.`,`미래시제`)}
    if(type===3){let ans=pick38(['bigger','more beautiful','faster']);let base=ans==='bigger'?'big':ans==='faster'?'fast':'beautiful';add(`This bag is ___ than that one. (${base})`,ans,['biggest','beautifully','fastest'].filter(x=>x!==ans),`than이 있으므로 비교급을 씁니다.`,`비교급`)}
    if(type===4){let ans=pick38(['the tallest','the most interesting','the fastest']);add(`She is ___ student in her class.`,ans,['taller','more interesting','fast'].filter(x=>x!==ans),`셋 이상을 비교할 때 최상급을 씁니다.`,`최상급`)}
    if(type===5){let ans='to study';add(`I want ___ English every day.`,ans,['study','studying','studies'],`want 뒤에는 to부정사를 씁니다.`,`to부정사`)}
    if(type===6){let ans='because';add(`I stayed home ___ it was raining.`,ans,['but','or','so'],`이유를 나타내는 접속사 because가 자연스럽습니다.`,`접속사`)}
    if(type===7){let ans='too';add(`The box is ___ heavy for me to carry.`,ans,['enough','very','so'],`too+형용사+to부정사는 '~하기에 너무 ...한'이라는 뜻입니다.`,`too ... to`)}
   }else{
    let type=i%8;
    if(type===0){let ans='has lived';add(`${n} ___ here for five years.`,ans,['live','lived','is living'],`for+기간과 현재까지 이어지는 상태에는 현재완료를 쓸 수 있습니다.`,`현재완료`)}
    if(type===1){let ans='was written';add(`This book ___ by a famous writer.`,ans,['wrote','is writing','has write'],`책은 쓰이는 대상이므로 수동태 be동사+과거분사를 씁니다.`,`수동태`)}
    if(type===2){let ans='who';add(`The boy ___ is running is my brother.`,ans,['which','where','when'],`사람을 선행사로 하는 주격 관계대명사는 who입니다.`,`관계대명사`)}
    if(type===3){let ans='which';add(`This is the movie ___ I watched yesterday.`,ans,['who','where','when'],`사물을 선행사로 하는 관계대명사는 which 또는 that입니다.`,`관계대명사`)}
    if(type===4){let ans='had';add(`If I ___ more time, I would travel.`,ans,['have','will have','has'],`가정법 과거의 if절에는 과거형을 씁니다.`,`가정법`)}
    if(type===5){let ans='to finish';add(`She decided ___ the project today.`,ans,['finish','finishing','finished'],`decide 뒤에는 to부정사가 옵니다.`,`to부정사`)}
    if(type===6){let ans='Although';add(`___ it was cold, they went outside.`,ans,['Because','So','Unless'],`양보의 의미로 although를 씁니다.`,`접속사`)}
    if(type===7){let ans='has been studying';add(`He ___ English since this morning.`,ans,['studies','studied','is study'],`since와 현재까지 이어지는 동작에는 현재완료진행형이 알맞습니다.`,`현재완료진행형`)}
   }
  }
  // Context-rich vocabulary prompts multiply the usable English pool without relying on AI.
  const contexts=[['We should ___ the environment.','protect'],['Please ___ a book.','choose'],['I will ___ my friend to the party.','invite'],['Can I ___ your pen for a minute?','borrow'],['We need to ___ today.','decide'],['Exercise helps us stay ___.','healthy'],['This tool is very ___ for students.','useful'],['I received an important message.','important'],['She arrived ___.','early'],['The view was really ___.','wonderful']];
  for(let i=0;i<Math.min(90,limit);i++){let v=pick38(vocab),ctx=pick38(contexts),style=i%3;let q=style===0?`In the sentence “${ctx[0].replace('___',ctx[1])}”, what does “${ctx[1]}” mean?`:style===1?`Choose the Korean meaning of “${v[0]}” in a school context.`:`Which meaning best matches the word “${v[0]}”?`;let target=style===0?vocab38.find(x=>x[0]===ctx[1])||v:v;add(q,target[1],shuffle38(vocab38.filter(x=>x[0]!==target[0]).map(x=>x[1])).slice(0,3),`문장 속 단어의 의미를 문맥과 함께 확인합니다.`,`문맥 어휘`)}
  // Sentence order, error correction and contextual mini-dialogue items.
  const sentences=g===0?[
   ['She goes to school by bus.','She / goes / to school / by bus.'],['I am interested in music.','I / am / interested / in music.'],['They played soccer yesterday.','They / played / soccer / yesterday.'],['Does he like science?','Does / he / like / science?'],['My sister can swim well.','My sister / can / swim / well.']
  ]:g===1?[
   ['I have to finish my homework.','I / have / to finish / my homework.'],['The train is faster than the bus.','The train / is / faster / than the bus.'],['She was reading a book then.','She / was reading / a book / then.'],['There are many students in the room.','There / are / many students / in the room.'],['I went to bed early because I was tired.','I / went to bed / early / because / I was tired.']
  ]:[
   ['The letter was sent by my friend.','The letter / was sent / by my friend.'],['I have known her since 2020.','I / have known / her / since 2020.'],['The girl who lives next door is kind.','The girl / who lives next door / is kind.'],['If I were you, I would ask for help.','If I were you / I would / ask for help.'],['This is the best book that I have ever read.','This / is / the best book / that I have ever read.']
  ];
  const sentenceBank=g===0?[
   ['She goes to school every day.',['She go to school every day.','She going to school every day.','She is go to school every day.']],
   ['They were happy yesterday.',['They was happy yesterday.','They are happy yesterday.','They be happy yesterday.']],
   ['Does he play soccer?',['Do he play soccer?','Does he plays soccer?','Is he play soccer?']],
   ['I have an apple.',['I has an apple.','I am have an apple.','I having an apple.']],
   ['We can swim well.',['We cans swim well.','We can swims well.','We are can swim well.']]
  ]:g===1?[
   ['She was reading when I called.',['She were reading when I called.','She read when I was called.','She was read when I called.']],
   ['This book is more interesting than that one.',['This book is most interesting than that one.','This book is interestinger than that one.','This book more interesting than that one.']],
   ['I decided to visit my aunt.',['I decided visit my aunt.','I decided visiting my aunt.','I decide to visited my aunt.']],
   ['There are three windows in the room.',['There is three windows in the room.','There be three windows in the room.','There has three windows in the room.']],
   ['You should drink enough water.',['You should drinks enough water.','You should to drink enough water.','You should drinking enough water.']]
  ]:[
   ['The window was broken by the ball.',['The window broke by the ball.','The window was break by the ball.','The window has broken by the ball.']],
   ['I have known him for years.',['I have knew him for years.','I knew him for years.','I am knowing him for years.']],
   ['The man who called you is my uncle.',['The man which called you is my uncle.','The man where called you is my uncle.','The man whose called you is my uncle.']],
   ['If I had more time, I would learn French.',['If I have more time, I would learn French.','If I will have more time, I would learn French.','If I had more time, I will learned French.']],
   ['This is the house that my grandfather built.',['This is the house where my grandfather built.','This is the house who my grandfather built.','This is the house what my grandfather built.']]
  ];
  sentenceBank.forEach((x,i)=>add(`다음 중 문법적으로 올바른 문장은? (문장 ${i+1})`,x[0],x[1],`주어와 동사의 수, 시제, 문장 구조를 확인하세요.`,`문장 완성`));
  const dialogs=g===0?[
   ['A: Thank you.  B: ___','You are welcome.',['I am fine.','Good night.','See you yesterday.']],
   ['A: How are you?  B: ___','I am fine, thanks.',['I am twelve years.','It is Monday.','At seven.']],
   ['A: What time is it?  B: ___','It is seven o’clock.',['I am seven.','It is sunny.','On Monday.']],
   ['A: I am sorry.  B: ___','That is okay.',['You are welcome.','Good morning.','Here you are.']],
   ['A: Would you like some water?  B: ___','Yes, please.',['I like swim.','At home.','I am water.']]
  ]:[
   ['A: How often do you exercise?  B: ___','Twice a week.',['For two hours ago.','Since Monday.','At the gym yesterday.']],
   ['A: How long have you lived here?  B: ___','For three years.',['Three years ago.','At three o’clock.','Twice a week.']],
   ['A: Would you mind opening the window?  B: ___','Not at all.',['Yes, I would.','Never mind opening.','I do not mind to.']],
   ['A: What does this sign mean?  B: ___','It means you cannot park here.',['It is a sign yesterday.','I mean the park.','At the corner.']],
   ['A: Why do you study English?  B: ___','Because I want to communicate with more people.',['For two hours.','At the library.','Since last year.']]
  ];
  dialogs.forEach((x,i)=>add(`${x[0]} 알맞은 응답은?`,x[1],x[2],`대화의 질문 의도와 자연스러운 응답을 연결합니다.`,`생활 영어`));
  const translations=g===0?[['나는 매일 영어를 공부한다.','I study English every day.',['I studies English every day.','I studying English every day.','I am study English every day.']],['그녀는 지금 책을 읽고 있다.','She is reading a book now.',['She reads a book yesterday.','She reading a book now.','She are reading a book now.']],['너는 축구를 할 수 있니?','Can you play soccer?',['Do you can play soccer?','Can you plays soccer?','Are you play soccer?']]]:g===1?[['나는 어제 영화를 보았다.','I watched a movie yesterday.',['I watch a movie yesterday.','I was watch a movie yesterday.','I watching a movie yesterday.']],['그는 나보다 키가 크다.','He is taller than me.',['He is tallest than me.','He taller than me.','He is more tall than me.']],['나는 숙제를 끝내야 한다.','I have to finish my homework.',['I have finish my homework.','I have to finishing my homework.','I has to finish my homework.']]]:[['그 편지는 어제 쓰였다.','The letter was written yesterday.',['The letter wrote yesterday.','The letter was write yesterday.','The letter is writing yesterday.']],['나는 2020년부터 여기에 살고 있다.','I have lived here since 2020.',['I live here since 2020.','I have live here since 2020.','I lived here since 2020.']],['내가 너라면 그 제안을 받아들일 것이다.','If I were you, I would accept the offer.',['If I am you, I will accept the offer.','If I was you, I accept the offer.','If I will be you, I would accept the offer.']]];
  translations.forEach((x,i)=>add(`다음 문장의 올바른 영어 표현은? (번역 ${i+1}) ${x[0]}`,x[1],x[2],`한국어 문장의 의미와 영어 어순·시제를 확인합니다.`,`문장 번역`));
  for(let i=0;i<24;i++){let v=pick38(verbs),s=pick38(subjects),ans=s[0]==='He'||s[0]==='She'||s[0]==='My brother'?v[1]:v[0];add(`다음 문장의 빈칸에 알맞은 것은? ${s[0]} ___ English every day.`,ans,[v[0],v[2],v[3]].filter(x=>x!==ans),`주어와 시제에 맞는 동사 형태를 고릅니다.`,`문법 종합`)}
  // Fill with additional unique vocabulary and usage items so English pools stay large.
  let tries=0;while(out.length<limit&&tries<limit*8){tries++;let v=pick38(vocab);let form=num38(0,2);if(form===0)add(`'${v[0]}'와 가장 가까운 뜻은?`,v[1],shuffle38(vocab.filter(x=>x[0]!==v[0]).map(x=>x[1])).slice(0,3),`문맥에 맞는 어휘의 뜻을 고릅니다.`,`어휘`);else if(form===1)add(`다음 중 '${v[0]}'의 뜻으로 알맞은 것은?`,v[1],shuffle38(vocab.filter(x=>x[0]!==v[0]).map(x=>x[1])).slice(0,3),`기본 어휘의 의미를 확인합니다.`,`어휘`);else{let ans=pick38(['because','but','so','when']);let q=ans==='because'?'I was late ___ the bus was delayed.':ans==='but'?'I was tired, ___ I finished my homework.':ans==='so'?'It was raining, ___ we stayed inside.':'Call me ___ you arrive.';add(q,ans,['because','but','so','when'].filter(x=>x!==ans),`문장 사이의 의미 관계에 맞는 접속사를 고릅니다.`,`접속사`)}}
  return out.slice(0,limit);
 }
 function math38(g,limit){let out=[],seen=new Set();const add=(q,a,w,e,t)=>{let z=make38('수학',q,a,w,e,t);if(z&&!seen.has(q)){seen.add(q);out.push(z)}};
  let tries=0;while(out.length<limit&&tries<limit*15){tries++;let a=num38(2,15),b=num38(2,12),c=num38(2,9),type=num38(0,8),ans,q,wrong,ex,topic;
   if(g===0){switch(type){case 0:ans=a-b;q=`${a} - ${b}의 값은?`;wrong=[a+b,b-a,a-b+2];ex='뺄셈을 계산합니다.';topic='정수의 계산';break;case 1:ans=-a+b;q=`-${a} + ${b}의 값은?`;wrong=[a+b,-a-b,a-b];ex='음수와 양수의 절댓값을 비교해 계산합니다.';topic='정수의 계산';break;case 2:ans=a*b;q=`-${a} × (-${b})의 값은?`;wrong=[-a*b,a+b,a*b+1];ex='음수와 음수의 곱은 양수입니다.';topic='정수의 곱셈';break;case 3:ans=(a+b)*c;q=`${a} + ${b} × ${c}의 값은?`;ans=a+b*c;wrong=[(a+b)*c,a*b+c,a+b+c];ex='곱셈을 먼저 계산합니다.';topic='계산 순서';break;case 4:ans=b;q=`${a}x = ${a*b}일 때 x의 값은?`;wrong=[a*b,a,b+1];ex='양변을 x의 계수로 나눕니다.';topic='일차방정식';break;case 5:ans=2*a+3;q=`2x + 3에서 x=${a}일 때 식의 값은?`;wrong=[2*(a+3),2*a-3,a+5];ex='x에 주어진 값을 대입합니다.';topic='문자와 식';break;case 6:ans=3*a;q=`비례식 x : ${a} = 3 : 1에서 x는?`;wrong=[a/3,a+3,3+a];ex='3:1의 비율에 맞게 a에 3을 곱합니다.';topic='비례식';break;case 7:ans=2*(a+b);q=`가로 ${a}cm, 세로 ${b}cm인 직사각형의 둘레는?`;wrong=[a*b,a+b,2*a+b];ex='직사각형의 둘레는 (가로+세로)×2입니다.';topic='평면도형';break;default:ans=(a+b)/2;q=`두 수 ${a}, ${b}의 평균은?`;wrong=[a+b,a*b,(a+b)/2+1];ex='자료의 합을 자료의 개수 2로 나눕니다.';topic='자료의 정리';}}
   else if(g===1){switch(type){case 0:ans=b;q=`x+y=${a+b}, x=${a}일 때 y는?`;wrong=[a-b,a*b,a+b+1];ex='x의 값을 대입하여 y를 구합니다.';topic='연립방정식';break;case 1:ans=2*a-3;q=`일차함수 y=2x-3에서 x=${a}일 때 y는?`;wrong=[2*a+3,a-3,2*a];ex='x에 값을 대입합니다.';topic='일차함수';break;case 2:ans=a+4;q=`3x - 4 > ${3*a+8}을 만족하는 x의 범위는?`;ans=a+4;wrong=[a-4,a+3,a+5];ex='양변에 4를 더한 뒤 3으로 나눕니다.';topic='일차부등식';break;case 3:ans=180-(a*5+b*3);q=`삼각형의 두 각이 ${a*5}°, ${b*3}°일 때 나머지 한 각은?`;wrong=[a*5+b*3,180-a*5,90];ex='삼각형의 내각의 합은 180°입니다.';topic='삼각형의 성질';break;case 4:ans=a*b;q=`밑변 ${a}cm, 높이 ${2*b}cm인 삼각형의 넓이는?`;wrong=[a*2*b,a+b,a*b+2];ex='밑변×높이÷2로 계산합니다.';topic='도형의 넓이';break;case 5:ans=1/2;q=`서로 독립인 두 사건의 확률이 각각 1/2, 1/2일 때 모두 일어날 확률은?`;wrong=['1/4','1/2','3/4'];ans='1/4';ex='독립 사건의 확률은 곱합니다.';topic='확률';break;case 6:ans=2*a;q=`정비례 y=2x에서 x=${a}일 때 y는?`;wrong=[a, a+2,2*a+2];ex='x에 2를 곱합니다.';topic='정비례';break;case 7:ans=a+2;q=`2(x-${a})=4일 때 x는?`;wrong=[a-2,2*a+4,a+4];ex='양변을 2로 나눈 뒤 a를 더합니다.';topic='일차방정식';break;default:ans=2*a;q=`평행사변형의 밑변이 ${a}cm, 높이가 2cm일 때 넓이는?`;wrong=[a+2,2*a+2,a*2+4];ex='밑변×높이입니다.';topic='도형의 넓이';}}
   else{switch(type){case 0:ans=a+b;q=`x² + ${a+b}x + ${a*b}를 인수분해하면?`;wrong=[`(x+${a})(x+${b+1})`,`(x-${a})(x-${b})`,`(x+${a+b})(x+1)`];ans=`(x+${a})(x+${b})`;ex='곱이 상수항이고 합이 x의 계수인 두 수를 찾습니다.';topic='인수분해';break;case 1:ans=a+b;q=`x² - ${a+b}x + ${a*b}=0의 두 근의 합은?`;wrong=[a*b,a-b,-(a+b)];ex='이차방정식의 두 근의 합은 x의 계수의 반대 부호입니다.';topic='이차방정식';break;case 2:ans=a;q=`x²=${a*a}이고 x>0일 때 x는?`;wrong=[a*2,a+2,a*a+1];ex='양수인 제곱근을 구합니다.';topic='제곱근';break;case 3:ans=2*a-3;q=`이차함수 y=x²-3x+2에서 x=${a}일 때 y는?`;ans=a*a-3*a+2;wrong=[a*a+3*a+2,a*a-2,a*a-3];ex='x에 값을 대입해 계산합니다.';topic='이차함수';break;case 4:ans=5;q=`직각삼각형의 두 직각변이 3cm, 4cm일 때 빗변은?`;wrong=[6,7,8];ex='피타고라스 정리에 따라 3²+4²=5²입니다.';topic='피타고라스 정리';break;case 5:ans='1/6';q=`서로 독립인 두 사건의 확률이 1/2, 1/3일 때 모두 일어날 확률은?`;wrong=['1/5','2/5','5/6'];ex='독립 사건의 확률은 곱합니다.';topic='확률';break;case 6:ans=a;q=`닮음비가 2:3이고 작은 도형의 대응변이 ${2*a}cm일 때 큰 도형의 대응변은?`;ans=3*a;wrong=[2*a,a,4*a];ex='작은 도형의 길이에 3/2를 곱합니다.';topic='도형의 닮음';break;case 7:ans=1;q=`이차함수 y=(x-${a})²+${b}의 꼭짓점의 x좌표는?`;ans=a;wrong=[-a,b,a+b];ex='꼭짓점 형태 y=(x-p)²+q의 꼭짓점은 (p,q)입니다.';topic='이차함수';break;default:ans=2*a;q=`sin 30°의 값이 1/2일 때, 2sin 30°의 값은?`;ans=1;wrong=[0.5,2,Math.sqrt(3)];ex='2×1/2=1입니다.';topic='삼각비';}}
   if(typeof ans==='number'&&Number.isFinite(ans)){let val=Math.round(ans*100)/100;ans=String(val);wrong=wrong.map(x=>String(Math.round(Number(x)*100)/100))}
   add(q,ans,wrong,ex,topic);
  }
  return out.slice(0,limit);
 }
 function autoScreen38(){mode='자동 생성';auto38=false;app.innerHTML=`<header><button class="back" onclick="home()">← 홈</button><b>자동 문제 생성</b></header><div class="panel"><h2>새로운 문제 만들기</h2><p class="small">앱이 선택한 학년의 교육과정에 맞춰 문제를 즉석에서 생성합니다. 인터넷이나 AI 연결이 필요하지 않습니다.</p><label>과목<select id="autoSub38"><option value="영어">영어 집중</option><option value="수학">수학 집중</option><option value="혼합">수학 + 영어</option></select></label><label>문제 수<select id="autoCount38"><option value="10">10문제</option><option value="20">20문제</option><option value="30">30문제</option><option value="50" selected>50문제</option><option value="100">100문제</option><option value="150">150문제</option><option value="180">180문제</option></select></label><label>난이도<select id="autoDiff38"><option>전체</option><option>쉬움</option><option>보통</option><option>어려움</option></select></label><p class="small">영어는 어휘·문법·시제·문장 구조·접속사 문제를 특히 많이 생성합니다. 수학은 학년별 계산·방정식·함수·도형·확률 유형을 생성합니다.</p><button class="wide" onclick="beginAuto38()">✨ 문제 생성하고 풀기</button></div>`}
 function beginAuto38(){autoSub38=document.querySelector('#autoSub38').value;let count=Number(document.querySelector('#autoCount38').value)||50;let diff=document.querySelector('#autoDiff38').value;let eng=english38(grade,autoSub38==='수학'?0:180),mat=math38(grade,autoSub38==='영어'?0:180);let pool=autoSub38==='영어'?eng:autoSub38==='수학'?mat:shuffle38(eng.concat(mat));
  if(diff!=='전체')pool=pool.filter(q=>q._difficulty38===diff);
  if(!pool.length){queue=[];autoIds38=[];auto38=false;alert('선택한 조건의 문제를 생성하지 못했습니다. 다른 난이도를 선택해 주세요.');autoScreen38();return}
  pool=shuffle38(pool);autoIds38=[];pool.slice(0,Math.min(count,pool.length)).forEach(q=>{let id=bank.length;bank.push(q);gradeOf.set(id,grade);autoIds38.push(id)});queue=autoIds38.slice();pos=0;hearts=3;selected=null;finished=false;auto38=true;session34={key:'auto38',seen:[],count,correct:0,bonusGiven:false};difficulty34=diff;question();
 }
 question=function(){if(!auto38)return oldQuestion38();if(pos>=queue.length||hearts<=0){finishStudy34();return}let id=queue[pos],q=bank[id];currentChoices34=shuffle38(q[2].map((_,i)=>i));selected=null;app.innerHTML=`<header><button class="back" onclick="home()">← 홈</button><b>자동 생성 · ${esc(q[0])}</b><span>❤️ ${hearts}</span></header><div class="bar" style="margin:16px 0"><i style="width:${pos/queue.length*100}%"></i></div><div class="small">${pos+1} / ${queue.length} · ${esc(q._topic38||'신규 문제')}</div><div class="panel quizQuestion34"><h2>${fmt(q[1])}</h2></div><div id="answers">${currentChoices34.map((orig,i)=>`<button class="wide answer" onclick="answer(${i})"><span class="choiceNo34">${['A','B','C','D'][i]}</span> ${fmt(q[2][orig])}</button>`).join('')}</div><div id="feedback"></div>`};
 answer=function(i){if(!auto38)return oldAnswer38(i);if(selected!==null)return;selected=i;sound34('tap');vibrate34();let id=queue[pos],q=bank[id],orig=currentChoices34[i],ok=orig===q[3];data.done++;data.counts[q[0]]=(data.counts[q[0]]||0)+1;if(ok){data.correct++;data.xp+=10;session34.correct++;sound34('right');vibrate34(24)}else{hearts--;sound34('wrong');vibrate34(45)}save();document.querySelectorAll('#answers button').forEach((b,j)=>{b.disabled=true;if(currentChoices34[j]===q[3])b.classList.add('good');else if(j===i)b.classList.add('bad')});document.querySelector('#feedback').innerHTML=`<div class="panel feedback34 ${ok?'right34':'wrong34'}"><b>${ok?'정답! +10 XP':'오답 - 정답 확인'}</b><p>${esc(q[4])}</p><button class="wide" onclick="next()">${pos+1>=queue.length||hearts<=0?'결과 보기':'다음 문제 →'}</button></div>`};
 const oldFinish38=finishStudy34;finishStudy34=function(){let wasAuto=auto38;oldFinish38();if(wasAuto){let again=app.querySelector('.finish34 .wide');if(again){again.textContent='다른 자동 문제 풀기';again.setAttribute('onclick','autoScreen38()')}auto38=false;autoIds38=[]}};
 window.generatePool38=(g)=>english38(g,180).concat(math38(g,180));
 window.autoScreen38=autoScreen38;window.beginAuto38=beginAuto38;
 home=function(){auto38=false;oldHome38();app.insertAdjacentHTML('beforeend','<button class="wide" onclick="autoScreen38()">✨ 자동 문제 생성 (수학·영어 집중)</button>')};
 const st=document.createElement('style');st.textContent='.auto38note{font-size:13px;color:#41617f}';document.head.appendChild(st);
 console.info('Borology 3.8: offline procedural generator enabled.');
 home();
})();
