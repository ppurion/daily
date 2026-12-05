/* ---------- 영어 중등 (중1~중3 공통, 나중에 난이도별 세분화) ---------- */
const E_M={
SET:{id:'EM-D001',track:'영어 중등',label:'중등'},
PASSAGE:`Many students think that they have to study for long hours to do well. But short and <u>regular</u> practice is often more helpful. When you <u>review</u> new words for ten minutes every day, your brain <u>remembers</u> them better than when you study for two hours once a week. This is because the brain needs time to <u>store</u> <u>information</u>. It is also important to say the words out loud. Hearing your own voice helps you <u>notice</u> <u>mistakes</u>. So, instead of studying all night before a test, try to make learning a small daily <u>habit</u>.`,
WORDS:[
 {w:'regular',ipa:'/ˈreɡjələr/',pos:'형',m:'규칙적인',s:'But short and regular practice is often more helpful.',k:'짧고 규칙적인 연습이 더 도움이 될 때가 많다.',n:['반의어','irregular 불규칙한']},
 {w:'review',ipa:'/rɪˈvjuː/',pos:'동',m:'복습하다, 다시 살펴보다',s:'When you review new words for ten minutes every day',k:'새 단어를 매일 10분씩 복습하면',n:['명사','review 복습, 후기']},
 {w:'remember',ipa:'/rɪˈmembər/',pos:'동',m:'기억하다',s:'your brain remembers them better',k:'뇌가 그것들을 더 잘 기억한다',n:['반의어','forget 잊다']},
 {w:'store',ipa:'/stɔːr/',pos:'동',m:'저장하다',s:'the brain needs time to store information.',k:'뇌는 정보를 저장할 시간이 필요하다.',n:['다의어','명사로 "가게"']},
 {w:'information',ipa:'/ˌɪnfərˈmeɪʃən/',pos:'명',m:'정보',s:'the brain needs time to store information.',k:'정보를 저장할 시간',n:['주의','셀 수 없는 명사: informations (X)']},
 {w:'notice',ipa:'/ˈnoʊtɪs/',pos:'동',m:'알아차리다',s:'Hearing your own voice helps you notice mistakes.',k:'자기 목소리를 들으면 실수를 알아차리는 데 도움이 된다.',n:['다의어','명사로 "공지, 안내문"']},
 {w:'mistake',ipa:'/mɪˈsteɪk/',pos:'명',m:'실수',s:'helps you notice mistakes.',k:'실수를 알아차리는 데 도움이 된다',n:['표현','make a mistake 실수하다']},
 {w:'habit',ipa:'/ˈhæbɪt/',pos:'명',m:'습관',s:'try to make learning a small daily habit.',k:'공부를 작은 매일의 습관으로 만들어 보라.',n:['표현','break a habit 습관을 버리다']}
],
VOCAB:[
 {id:'v1',t:'mc',kind:'문맥 속 뜻',w:'review',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'When you <mark>review</mark> new words for ten minutes every day, your brain remembers them better.',o:['예습하다','복습하다','발표하다','평가하다'],a:1,e:'re(다시) + view(보다) = 다시 보다 → <b>복습하다</b>. 이미 배운 단어를 매일 다시 보는 상황이에요.'},
 {id:'v2',t:'mc',kind:'문맥 속 뜻',w:'regular',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'But short and <mark>regular</mark> practice is often more helpful.',o:['어려운','특별한','규칙적인','시끄러운'],a:2,e:'"매일 10분씩"처럼 일정하게 반복하는 것 → <b>규칙적인</b>. 반대말은 irregular(불규칙한).'},
 {id:'v3',t:'mc',kind:'다의어',w:'store',q:'지문 속 store의 뜻으로 알맞은 것은?',s:'This is because the brain needs time to <mark>store</mark> information.',o:['가게','저장하다','이야기','층'],a:1,e:'store 뒤에 목적어 information이 있으니 동사예요 → <b>저장하다</b>. 명사로 쓰이면 "가게"예요. 예) a book store 서점'},
 {id:'v4',t:'mc',kind:'다의어',w:'notice',q:'지문 속 notice의 뜻으로 알맞은 것은?',s:'Hearing your own voice helps you <mark>notice</mark> mistakes.',o:['공지하다','알아차리다','무시하다','설명하다'],a:1,e:'help + 사람 + <b>동사원형</b> 구조라서 notice는 동사예요 → <b>알아차리다</b>. 명사로는 "공지, 안내문"이에요.'},
 {id:'v5',t:'spell',kind:'듣고 철자 쓰기',w:'review',hint:'동사 · 복습하다'},
 {id:'v6',t:'spell',kind:'듣고 철자 쓰기',w:'information',hint:'명사 · 정보'},
 {id:'v7',t:'spell',kind:'듣고 철자 쓰기',w:'habit',hint:'명사 · 습관'},
 {id:'s1',t:'speak',kind:'따라 말하기 (녹음 숙제)',w:'information',ipa:'/ˌɪnfərˈmeɪʃən/'},
 {id:'s2',t:'speak',kind:'따라 말하기 (녹음 숙제)',w:'habit',ipa:'/ˈhæbɪt/'}
],
GRAMMAR:[
 {id:'g1',s:'Many students thinks that they have to study for long hours.',ok:false,bad:'thinks',fix:['think'],tag:'주어-동사 수일치',e:'주어 <b>Many students</b>는 복수예요. 복수 주어 뒤에는 -s가 없는 <b>think</b>를 써요.'},
 {id:'g2',s:'Hearing your own voice helps you notice mistakes.',ok:true,tag:'동명사 주어 + help 원형',key:'helps',e:'동명사 주어 <b>Hearing ~</b>은 단수라서 <b>helps</b>가 맞아요. help 뒤에는 동사원형(notice)이 올 수 있어요.'},
 {id:'g3',s:'It is also important to saying the words out loud.',ok:false,bad:'saying',fix:['say'],tag:'to부정사',e:'가주어 It ~ to부정사 구조예요. to 뒤에는 <b>동사원형 say</b>가 와요.'},
 {id:'g4',s:'This is because the brain need time to store information.',ok:false,bad:'need',fix:['needs'],tag:'3인칭 단수 현재',e:'주어 <b>the brain</b>은 3인칭 단수예요. 현재 시제에서는 동사에 -s를 붙여 <b>needs</b>.'},
 {id:'g5',s:'So, instead of study all night, try to make learning a daily habit.',ok:false,bad:'study',fix:['studying'],tag:'전치사 + 동명사',e:'instead <b>of</b>의 of는 전치사예요. 전치사 뒤에는 동사가 올 때 <b>-ing(동명사)</b> 형태가 와요 → studying.'},
 {id:'g6',s:'When you review new words every day, your brain remembers them better.',ok:true,tag:'주어-동사 수일치',key:'remembers',e:'주어 <b>your brain</b>은 단수라서 <b>remembers</b>가 맞아요. 복수 대명사 them은 new words를 가리켜요.'}
],
SENTS:['Many students think that they have to study for long hours to do well.','But short and regular practice is often more helpful.','When you review new words for ten minutes every day, your brain remembers them better than when you study for two hours once a week.','This is because the brain needs time to store information.','It is also important to say the words out loud.','Hearing your own voice helps you notice mistakes.','So, instead of studying all night before a test, try to make learning a small daily habit.'],
READING:[
 {id:'r1',kind:'글의 요지',q:'다음 글의 요지로 가장 적절한 것은?',o:['오래 공부할수록 성적이 오른다.','짧더라도 규칙적으로 공부하는 것이 더 효과적이다.','시험 전날에는 밤을 새워 공부해야 한다.','단어는 눈으로만 읽는 것이 좋다.','일주일에 한 번 몰아서 공부하는 것이 좋다.'],a:1,ev:[2,7],e:'2번 문장(But ~)에서 주장이 나오고 7번 문장(So ~)에서 다시 정리해요. <b>짧고 규칙적인 연습</b>이 핵심이에요.'},
 {id:'r2',kind:'글의 제목',q:'다음 글의 제목으로 가장 적절한 것은?',o:['Small Daily Steps Beat Long Study Nights','Why Tests Are Unfair','How to Sleep Better','The History of the Brain','Studying Alone Is Boring'],a:0,ev:[2,3,7],e:'작은 매일의 공부(small daily steps)가 밤샘 공부(long study nights)보다 낫다는 내용이에요.'},
 {id:'r3',kind:'내용 일치',q:'다음 글의 내용과 <b>일치하는</b> 것은?',o:['일주일에 한 번 두 시간 공부하는 것이 가장 효과적이다.','뇌는 정보를 바로 저장한다.','소리 내어 말하면 실수를 알아차리는 데 도움이 된다.','시험 전날 밤샘 공부를 권한다.','단어는 소리 내지 않고 외워야 한다.'],a:2,ev:[5,6],e:'5·6번 문장: 단어를 소리 내어 말하고 <b>자기 목소리를 들으면 실수를 알아차리는 데 도움</b>이 돼요.'},
 {id:'r4',kind:'빈칸 추론',q:'빈칸에 들어갈 말로 가장 적절한 것은?',o:['time to store information','more hours at night','a louder voice','fewer new words','a longer test'],a:0,ev:[3],mask:[4,'time to store information'],e:'3번 문장에서 매일 조금씩 하면 더 잘 기억한다고 했죠. 그 이유는 뇌가 정보를 <b>저장할 시간</b>이 필요하기 때문이에요.'},
 {id:'r5',kind:'핵심 구문',q:'밑줄 친 부분의 의미로 알맞은 것은?<br><span style="font-weight:500"><u>instead of studying</u> all night before a test</span>',o:['공부하는 대신에','공부하기 위해서','공부하는 동안에','공부한 후에'],a:0,ev:[7],e:'<b>instead of + -ing</b> = "~하는 대신에". 밤새 공부하는 대신 작은 습관을 만들라는 뜻이에요.'}
]};

/* ---------- 영어 고2 ---------- */
const E_H2={
SET:{id:'E2-D001',track:'영어 고2',label:'고2'},
PASSAGE:`We usually <u>assume</u> that having more options makes people happier. However, studies on decision making <u>suggest</u> that too many choices can actually reduce <u>satisfaction</u>. In one well-known experiment, shoppers who saw a table with twenty-four kinds of jam were more likely to stop and look, but far fewer of them bought anything than those who saw only six kinds. When the number of <u>alternatives</u> grows, comparing them requires more mental effort, and people become afraid of making the wrong decision. Even after they choose, they tend to imagine how the <u>rejected</u> options might have been better, which makes them less <u>content</u> with what they have. This does not mean that choice is bad in itself. Rather, it suggests that beyond a certain point, adding options no longer increases freedom but turns into a <u>burden</u>. Therefore, those who design products or services should <u>consider</u> not only how many options to offer but also how to help people choose among them.`,
WORDS:[
 {w:'assume',ipa:'/əˈsuːm/',pos:'동',m:'(사실이라고) 가정하다, 여기다',s:'We usually assume that having more options makes people happier.',k:'우리는 보통 선택지가 많을수록 사람들이 더 행복하다고 여긴다.',n:['명사','assumption 가정']},
 {w:'suggest',ipa:'/səˈdʒest/',pos:'동',m:'시사하다, 보여 주다',s:'studies on decision making suggest that too many choices can actually reduce satisfaction.',k:'연구들은 너무 많은 선택이 만족을 줄일 수 있음을 시사한다.',n:['다의어','제안하다 (suggest that + 주어 + (should) 동사원형)']},
 {w:'satisfaction',ipa:'/ˌsætɪsˈfækʃən/',pos:'명',m:'만족',s:'too many choices can actually reduce satisfaction.',k:'너무 많은 선택은 실제로 만족을 줄일 수 있다.',n:['형용사','satisfied 만족한']},
 {w:'alternative',ipa:'/ɔːlˈtɜːrnətɪv/',pos:'명',m:'대안, 선택지',s:'When the number of alternatives grows',k:'대안의 수가 늘어나면',n:['형용사','alternative 대안의, 대체의']},
 {w:'reject',ipa:'/rɪˈdʒekt/',pos:'동',m:'거부하다, 버리다',s:'they tend to imagine how the rejected options might have been better',k:'선택하지 않은 선택지가 더 나았을지 상상하는 경향이 있다',n:['반의어','accept 받아들이다']},
 {w:'content',ipa:'/kənˈtent/',pos:'형',m:'만족하는',s:'which makes them less content with what they have.',k:'그것이 가진 것에 덜 만족하게 만든다.',n:['다의어','명사 /ˈkɑːntent/ 내용, 목차 (강세 위치가 달라요)']},
 {w:'burden',ipa:'/ˈbɜːrdn/',pos:'명',m:'부담, 짐',s:'adding options no longer increases freedom but turns into a burden.',k:'선택지를 더하는 것은 더 이상 자유를 늘리지 않고 부담이 된다.',n:['형용사','burdensome 부담스러운']},
 {w:'consider',ipa:'/kənˈsɪdər/',pos:'동',m:'고려하다',s:'should consider not only how many options to offer',k:'얼마나 많은 선택지를 제공할지뿐만 아니라 고려해야 한다',n:['표현','consider + -ing (~하는 것을 고려하다)']}
],
VOCAB:[
 {id:'v1',t:'mc',kind:'문맥 속 뜻',w:'alternative',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'When the number of <mark>alternatives</mark> grows, comparing them requires more mental effort.',o:['대안','변화','장점','손님'],a:0,e:'비교(comparing)의 대상이 되는 것 → 고를 수 있는 <b>대안, 선택지</b>예요. 지문의 options와 같은 말이에요.'},
 {id:'v2',t:'mc',kind:'문맥 속 뜻',w:'burden',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'adding options no longer increases freedom but turns into a <mark>burden</mark>.',o:['기회','부담','보상','자유'],a:1,e:'<b>not A but B</b>: 자유(A)가 아니라 B가 된다 → freedom과 반대 느낌인 <b>부담</b>이에요.'},
 {id:'v3',t:'mc',kind:'다의어',w:'content',q:'지문 속 content의 뜻으로 알맞은 것은?',s:'which makes them less <mark>content</mark> with what they have.',o:['내용','목차','만족하는','함유량'],a:2,e:'make + 목적어 + <b>형용사</b> 구조 → content는 형용사 <b>만족하는</b>(be content with ~에 만족하다). 명사 "내용"은 강세가 앞(CON-tent)이에요.'},
 {id:'v4',t:'mc',kind:'다의어',w:'suggest',q:'지문 속 suggest의 뜻으로 알맞은 것은?',s:'studies on decision making <mark>suggest</mark> that too many choices can actually reduce satisfaction.',o:['제안하다','시사하다, 보여 주다','요구하다','반대하다'],a:1,e:'주어가 사람이 아니라 <b>연구(studies)</b>이고, that절이 <b>사실</b>을 말해요 → "시사하다, 보여 주다". "제안하다"일 때는 that절에 (should) + 동사원형이 와요.'},
 {id:'v5',t:'mc',kind:'혼동 어휘',w:'affect',q:'문맥에 맞는 단어를 고르세요.',s:'Too many options can ( ? ) how satisfied people feel.',o:['affect','effect'],a:0,e:'빈칸은 조동사 can 뒤 <b>동사</b> 자리 → <b>affect(영향을 미치다)</b>. effect는 주로 명사 "효과, 영향"이에요. 예) have an effect on'},
 {id:'v6',t:'spell',kind:'듣고 철자 쓰기',w:'satisfaction',hint:'명사 · 만족'},
 {id:'v7',t:'spell',kind:'듣고 철자 쓰기',w:'alternative',hint:'명사 · 대안'},
 {id:'v8',t:'spell',kind:'듣고 철자 쓰기',w:'burden',hint:'명사 · 부담'},
 {id:'s1',t:'speak',kind:'따라 말하기 (녹음 숙제)',w:'alternative',ipa:'/ɔːlˈtɜːrnətɪv/'},
 {id:'s2',t:'speak',kind:'따라 말하기 (녹음 숙제)',w:'satisfaction',ipa:'/ˌsætɪsˈfækʃən/'}
],
GRAMMAR:[
 {id:'g1',s:'We usually assume that having more options make people happier.',ok:false,bad:'make',fix:['makes'],tag:'수일치: 동명사 주어',e:'that절의 주어는 동명사구 <b>having more options</b>예요. 동명사 주어는 단수 → <b>makes</b>. 바로 앞 options(복수)에 속지 마세요.'},
 {id:'g2',s:'Shoppers who saw a table with twenty-four kinds of jam was more likely to stop and look.',ok:false,bad:'was',fix:['were'],tag:'수일치: 관계절 뒤 주어',e:'주어의 핵심은 <b>Shoppers</b>(복수)예요. who ~ jam은 꾸미는 말이라 동사는 <b>were</b>.'},
 {id:'g3',s:'When the number of alternatives grows, comparing them requires more mental effort.',ok:true,tag:'the number of + 단수동사',key:'grows',e:'<b>the number of</b> + 복수명사는 "~의 수"라서 <b>단수</b> 취급 → grows가 맞아요. (a number of + 복수명사는 "많은"이라 복수 취급)'},
 {id:'g4',s:'They imagine how the rejected options might have been better, that makes them less content.',ok:false,bad:'that',fix:['which'],tag:'관계대명사 계속적 용법',e:'콤마(,) 뒤에서 앞 내용 전체를 받는 관계대명사는 <b>which</b>예요. <b>that은 계속적 용법(콤마 뒤)에 쓸 수 없어요.</b>'},
 {id:'g5',s:'This does not mean that choice is badly in itself.',ok:false,bad:'badly',fix:['bad'],tag:'2형식 보어 자리',e:'be동사 is 뒤는 <b>보어</b> 자리예요. 보어에는 부사가 아니라 <b>형용사 bad</b>가 와요.'},
 {id:'g6',s:'Designers should consider how to help people choose among them.',ok:true,tag:'help + 목적어 + 동사원형',key:'choose',e:'<b>help + 목적어 + (to) 동사원형</b>: help people choose / help people to choose 둘 다 맞아요. how to help도 "어떻게 도울지"라는 명사구로 맞아요.'}
],
SENTS:['We usually assume that having more options makes people happier.','However, studies on decision making suggest that too many choices can actually reduce satisfaction.','In one well-known experiment, shoppers who saw a table with twenty-four kinds of jam were more likely to stop and look, but far fewer of them bought anything than those who saw only six kinds.','When the number of alternatives grows, comparing them requires more mental effort, and people become afraid of making the wrong decision.','Even after they choose, they tend to imagine how the rejected options might have been better, which makes them less content with what they have.','This does not mean that choice is bad in itself.','Rather, it suggests that beyond a certain point, adding options no longer increases freedom but turns into a burden.','Therefore, those who design products or services should consider not only how many options to offer but also how to help people choose among them.'],
READING:[
 {id:'r1',kind:'글의 주제',q:'다음 글의 주제로 가장 적절한 것은?',o:['how too many choices can lower people\'s satisfaction','the benefits of variety in modern markets','ways to make decisions more quickly','the history of food experiments','why freedom is the key to happiness'],a:0,ev:[2,7],e:'2번 문장(However ~)에서 통념을 뒤집어요: 선택지가 너무 많으면 <b>만족이 줄어들 수 있다</b>. 7번 문장에서 같은 내용을 다시 말해요.'},
 {id:'r2',kind:'글의 제목',q:'다음 글의 제목으로 가장 적절한 것은?',o:['When More Becomes Less: The Hidden Cost of Choice','Why Freedom Is Always Good','Shopping Tips for Smart Buyers','How Jam Changed Marketing','The More, the Merrier'],a:0,ev:[2,7],e:'선택지가 "더 많아지면(more)" 만족은 "더 적어진다(less)" → ①. ⑤ The more, the merrier(많을수록 좋다)는 글이 반박하는 통념이에요.'},
 {id:'r3',kind:'글의 요지',q:'다음 글의 요지로 가장 적절한 것은?',o:['선택지는 많을수록 소비자에게 이롭다.','선택지가 지나치게 많으면 만족이 줄 수 있으므로, 선택을 돕는 방법까지 고려해야 한다.','소비자는 항상 가장 싼 상품을 고른다.','선택의 자유는 나쁜 것이므로 줄여야 한다.','실험 결과는 일상생활에 적용할 수 없다.'],a:1,ev:[7,8],e:'7번(문제 제기)과 8번(Therefore, 결론)을 합친 것이 요지예요. ④는 6번 문장 "선택 자체가 나쁜 것은 아니다"와 맞지 않아요.'},
 {id:'r4',kind:'빈칸 추론',q:'빈칸에 들어갈 말로 가장 적절한 것은?',o:['always makes people happier','no longer increases freedom but turns into a burden','helps people decide much faster','reduces the price of products','makes shopping more enjoyable'],a:1,ev:[4,5],mask:[7,'no longer increases freedom but turns into a burden'],e:'4·5번 문장: 선택지가 늘면 정신적 노력이 늘고, 고른 뒤에도 덜 만족해요. 그러니 어느 지점을 넘으면 선택지 추가가 <b>자유가 아니라 부담</b>이 돼요.'},
 {id:'r5',kind:'내용 불일치',q:'다음 글의 내용과 <b>일치하지 않는</b> 것은?',o:['선택지가 많으면 비교에 더 많은 정신적 노력이 든다.','24가지 잼을 본 손님들이 6가지를 본 손님들보다 더 많이 구매했다.','사람들은 고른 뒤에도 선택하지 않은 것을 떠올리는 경향이 있다.','글쓴이는 선택 자체가 나쁘다고 보지 않는다.','상품을 설계하는 사람은 선택을 돕는 방법도 고려해야 한다.'],a:1,ev:[3],e:'3번 문장: 24가지 쪽은 <b>멈춰서 구경한 사람</b>이 더 많았지만, <b>구매한 사람은 훨씬 적었어요(far fewer)</b>.'},
 {id:'r6',kind:'핵심 구문',q:'밑줄 친 부분의 의미로 알맞은 것은?<br><span style="font-weight:500">should consider <u>not only</u> how many options to offer <u>but also</u> how to help people choose</span>',o:['A뿐만 아니라 B도','A가 아니라 B','A이거나 B','A도 B도 아닌'],a:0,ev:[8],e:'<b>not only A but also B</b> = "A뿐만 아니라 B도" (= B as well as A). 비교: not A but B = "A가 아니라 B" (7번 문장에 쓰였어요).'}
]};

/* ---------- 영어 고3 (문법 대신 어휘·독해 집중) ---------- */
const E_H3={
SET:{id:'E3-D001',track:'영어 고3',label:'고3'},
PASSAGE:`Scientists are often imagined as people who <u>abandon</u> a theory the moment it fails a single test. In practice, however, an <u>established</u> theory is rarely <u>discarded</u> because of one contradictory observation. When an experiment produces an unexpected result, researchers first suspect errors in their instruments, their measurements, or their assumptions about the experimental conditions. This <u>reluctance</u> is not mere stubbornness; a theory that has successfully explained a wide range of phenomena has earned a degree of trust that a single <u>anomaly</u> cannot easily cancel. Only when anomalies <u>accumulate</u> and resist repeated attempts to explain them away does the scientific community begin to seriously consider an alternative <u>framework</u>. Even then, the old theory is usually not abandoned until a rival theory is available that can <u>account for</u> both the old successes and the new puzzles. Scientific change, in other words, is less a matter of instant refutation than of a gradual shift in the balance of evidence.`,
WORDS:[
 {w:'abandon',ipa:'/əˈbændən/',pos:'동',m:'버리다, 포기하다',s:'people who abandon a theory the moment it fails a single test.',k:'이론이 한 번의 검증에 실패하자마자 그것을 버리는 사람들',n:['유의어','give up, discard']},
 {w:'established',ipa:'/ɪˈstæblɪʃt/',pos:'형',m:'확립된, 인정받는',s:'an established theory is rarely discarded',k:'확립된 이론은 좀처럼 폐기되지 않는다'},
 {w:'discard',ipa:'/dɪˈskɑːrd/',pos:'동',m:'버리다, 폐기하다',s:'an established theory is rarely discarded because of one contradictory observation.',k:'확립된 이론은 모순되는 관찰 하나 때문에 폐기되는 일이 드물다.'},
 {w:'reluctance',ipa:'/rɪˈlʌktəns/',pos:'명',m:'꺼림, 주저함',s:'This reluctance is not mere stubbornness',k:'이러한 주저함은 단순한 고집이 아니다',n:['형용사','reluctant to ~하기를 꺼리는']},
 {w:'anomaly',ipa:'/əˈnɑːməli/',pos:'명',m:'변칙, 예외적인 현상',s:'a single anomaly cannot easily cancel.',k:'하나의 변칙이 쉽게 무효로 만들 수 없다.',n:['복수','anomalies']},
 {w:'accumulate',ipa:'/əˈkjuːmjəleɪt/',pos:'동',m:'축적되다, 쌓이다',s:'Only when anomalies accumulate',k:'변칙들이 쌓일 때에야 비로소',n:['명사','accumulation 축적']},
 {w:'framework',ipa:'/ˈfreɪmwɜːrk/',pos:'명',m:'틀, 체계',s:'consider an alternative framework.',k:'대안적인 틀을 고려하다'},
 {w:'account for',ipa:'/əˈkaʊnt fɔːr/',pos:'동',m:'설명하다',s:'a rival theory that can account for both the old successes and the new puzzles.',k:'과거의 성공과 새로운 수수께끼를 모두 설명할 수 있는 경쟁 이론',n:['다의어','(비율을) 차지하다 / 책임지다']}
],
VOCAB:[
 {id:'v1',t:'mc',kind:'문맥 속 뜻',w:'discard',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'an established theory is rarely <mark>discarded</mark> because of one contradictory observation.',o:['증명되다','폐기되다','발표되다','수정되다'],a:1,e:'dis(떼어 냄) + card(카드) → 패를 버리다 → <b>폐기하다</b>. 1번 문장의 abandon과 같은 뜻으로 이어져요.'},
 {id:'v2',t:'mc',kind:'문맥 속 뜻',w:'reluctance',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'This <mark>reluctance</mark> is not mere stubbornness.',o:['열정','꺼림, 주저함','무관심','확신'],a:1,e:'앞 문장: 예상 밖 결과가 나와도 이론을 버리기 전에 먼저 오류를 의심해요 → 버리기를 <b>꺼리는 태도</b>. stubbornness(고집)와 비교되는 말이에요.'},
 {id:'v3',t:'mc',kind:'문맥 속 뜻',w:'anomaly',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'a theory ... has earned a degree of trust that a single <mark>anomaly</mark> cannot easily cancel.',o:['예외적인 현상','성공적인 실험','유명한 학자','정확한 측정'],a:0,e:'이론과 맞지 않는 <b>예외적·변칙적 현상</b>이에요. 앞의 contradictory observation, unexpected result를 다른 말로 바꿔 쓴 거예요.'},
 {id:'v4',t:'mc',kind:'다의어',w:'account for',q:'지문 속 account for의 뜻으로 알맞은 것은?',s:'a rival theory is available that can <mark>account for</mark> both the old successes and the new puzzles.',o:['(비율을) 차지하다','설명하다','책임지다','계산하다'],a:1,e:'목적어가 "성공과 수수께끼(현상)"이니 → <b>설명하다</b>(= explain). 숫자·비율이 목적어면 "차지하다"예요. 예) Women account for 60% of ~'},
 {id:'v5',t:'mc',kind:'혼동 어휘',w:'imply',q:'문맥에 맞는 단어를 고르세요.',s:'A single anomaly does not ( ? ) that the whole theory is wrong.',o:['imply','infer'],a:0,e:'주어가 사물(anomaly)이고 "~을 함축하다, 의미하다"이니 <b>imply</b>. <b>infer</b>는 사람이 "추론하다"예요. 예) I inferred from his tone that ~'},
 {id:'v6',t:'spell',kind:'듣고 철자 쓰기',w:'anomaly',hint:'명사 · 변칙'},
 {id:'v7',t:'spell',kind:'듣고 철자 쓰기',w:'accumulate',hint:'동사 · 축적되다'},
 {id:'v8',t:'spell',kind:'듣고 철자 쓰기',w:'reluctance',hint:'명사 · 꺼림'},
 {id:'s1',t:'speak',kind:'따라 말하기 (녹음 숙제)',w:'anomaly',ipa:'/əˈnɑːməli/'},
 {id:'s2',t:'speak',kind:'따라 말하기 (녹음 숙제)',w:'accumulate',ipa:'/əˈkjuːmjəleɪt/'}
],
GRAMMAR:[],
SENTS:['Scientists are often imagined as people who abandon a theory the moment it fails a single test.','In practice, however, an established theory is rarely discarded because of one contradictory observation.','When an experiment produces an unexpected result, researchers first suspect errors in their instruments, their measurements, or their assumptions about the experimental conditions.','This reluctance is not mere stubbornness; a theory that has successfully explained a wide range of phenomena has earned a degree of trust that a single anomaly cannot easily cancel.','Only when anomalies accumulate and resist repeated attempts to explain them away does the scientific community begin to seriously consider an alternative framework.','Even then, the old theory is usually not abandoned until a rival theory is available that can account for both the old successes and the new puzzles.','Scientific change, in other words, is less a matter of instant refutation than of a gradual shift in the balance of evidence.'],
READING:[
 {id:'r1',kind:'글의 주제',q:'다음 글의 주제로 가장 적절한 것은?',o:['why established scientific theories are not quickly abandoned','the importance of precise scientific instruments','how scientists became stubborn over time','the role of luck in scientific discovery','methods for designing fair experiments'],a:0,ev:[2,7],e:'2번 문장(however)이 통념(1번)을 뒤집어요: 확립된 이론은 <b>반례 하나로 버려지지 않는다</b>. 7번 문장이 결론이에요.'},
 {id:'r2',kind:'글의 제목',q:'다음 글의 제목으로 가장 적절한 것은?',o:['Not One Strike: How Science Really Changes Its Mind','Why Scientists Never Make Mistakes','The Fastest Way to Prove a Theory Wrong','Instruments That Changed History','Trust No Theory'],a:0,ev:[2,5,7],e:'한 번의 실패(one strike)로 이론을 바꾸지 않고, 증거가 쌓여야 바뀐다 → ①. ③은 글과 반대, ⑤는 4번 문장(이론이 얻은 신뢰)과 맞지 않아요.'},
 {id:'r3',kind:'글의 요지',q:'다음 글의 요지로 가장 적절한 것은?',o:['과학자는 실험 결과와 다른 이론을 즉시 버려야 한다.','확립된 과학 이론은 반례 하나가 아니라 증거가 점진적으로 쌓이며 바뀐다.','과학 이론은 결코 바뀌지 않는다.','실험 기구의 오류가 과학 발전을 막는다.','새로운 이론은 항상 옛 이론보다 단순하다.'],a:1,ev:[5,6,7],e:'5~7번: 변칙이 <b>축적</b>되고, 대안 이론이 나와야 비로소 바뀜 → 변화는 <b>점진적</b>. ③은 "결코"가 지나쳐요.'},
 {id:'r4',kind:'빈칸 추론',q:'빈칸에 들어갈 말로 가장 적절한 것은?',o:['a single decisive experiment','the authority of famous scientists','a gradual shift in the balance of evidence','public opinion about science','the instant rejection of old ideas'],a:2,ev:[5,6],mask:[7,'a gradual shift in the balance of evidence'],e:'<b>less A than B</b>에서 A(instant refutation, 즉각적 반박)와 반대되는 B가 들어가야 해요. 5·6번 문장의 "쌓이고, 대안이 나올 때까지"를 요약하면 <b>증거 균형의 점진적 변화</b>예요.'},
 {id:'r5',kind:'밑줄 의미',q:'밑줄 친 <u>This reluctance</u>가 의미하는 바로 가장 적절한 것은?',o:['예상 밖의 결과 하나로 기존 이론을 버리기를 꺼리는 태도','새로운 실험을 하기 싫어하는 태도','동료 과학자의 의견을 무시하는 태도','실험 기구를 새로 사기를 꺼리는 태도','과학 이론을 대중에게 알리기 싫어하는 태도'],a:0,ev:[2,3],u:[4,'This reluctance'],e:'This는 앞 내용을 받아요. 2·3번: 이론은 반례 하나로 버려지지 않고, 과학자는 먼저 오류를 의심해요 → <b>이론을 버리기를 꺼림</b>.'},
 {id:'r6',kind:'핵심 구문',q:'밑줄 친 부분의 의미로 알맞은 것은?<br><span style="font-weight:500"><u>Only when</u> anomalies accumulate ... <u>does</u> the scientific community begin to ...</span>',o:['변칙이 쌓일 때에야 비로소 과학계는 ~하기 시작한다','변칙이 쌓이면 과학계는 결코 ~하지 않는다','변칙이 쌓이는 동안에만 과학계는 ~한다','변칙이 쌓이기 전에 과학계는 ~한다'],a:0,ev:[5],e:'<b>Only + 부사절이 문장 앞</b>에 오면 주절이 도치돼요(does + 주어 + 동사원형). 뜻은 "<b>~할 때에야 비로소</b>". 수능 어법·해석에 자주 나와요.'}
]};
