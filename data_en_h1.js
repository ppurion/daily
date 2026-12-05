/* index.html에서 옮긴 고1 데이터 (학습 페이지용) */
const H1_SET={id:'E1-D001',track:'영어 고1',label:'고1'};
const H1_PASSAGE=`When a new technology appears, people rarely <u>adopt</u> it all at once. At first, only a small group of curious users are <u>willing</u> to take the risk. Most others wait, because they want to see whether the tool will actually <u>meet</u> their needs. This <u>hesitation</u> is not simply a sign of laziness. Changing a familiar <u>routine</u> requires effort, and the benefits of a new tool are often <u>uncertain</u>. In fact, many people who seem <u>resistant</u> are making a <u>reasonable</u> calculation: they compare what they might gain with what they might lose. Over time, as more people use the technology, its advantages become <u>visible</u>, and the cost of ignoring it rises. Those who once hesitated begin to <u>adapt</u> their habits. Therefore, the speed at which an innovation spreads depends less on the technology itself than on how people <u>perceive</u> the balance between risk and <u>reward</u>.`;

const H1_WORDS=[
 {w:'adopt',ipa:'/əˈdɑːpt/',pos:'동',m:'채택하다, 받아들이다',s:'people rarely adopt it all at once.',k:'새 기술을 한꺼번에 받아들이는 일은 드물다.',n:['다의어','입양하다 (adopt a child)'],c:['혼동','adapt 맞추다, 적응시키다']},
 {w:'willing',ipa:'/ˈwɪlɪŋ/',pos:'형',m:'기꺼이 ~하는',s:'only a small group of curious users are willing to take the risk.',k:'호기심 많은 소수만 기꺼이 위험을 감수한다.',n:['표현','be willing to + 동사원형']},
 {w:'meet',ipa:'/miːt/',pos:'동',m:'(필요·조건을) 충족시키다',s:'whether the tool will actually meet their needs.',k:'그 도구가 실제로 필요를 충족시킬지',n:['다의어','만나다 / meet the deadline 마감을 맞추다']},
 {w:'hesitation',ipa:'/ˌhezɪˈteɪʃən/',pos:'명',m:'망설임, 주저',s:'This hesitation is not simply a sign of laziness.',k:'이 망설임은 단순히 게으름의 신호가 아니다.',n:['파생','hesitate 망설이다']},
 {w:'routine',ipa:'/ruːˈtiːn/',pos:'명',m:'일상, 늘 하던 방식',s:'Changing a familiar routine requires effort.',k:'익숙한 일상을 바꾸는 데는 노력이 든다.',n:['발음','루-틴, 강세는 뒤 tine']},
 {w:'uncertain',ipa:'/ʌnˈsɜːrtn/',pos:'형',m:'불확실한',s:'the benefits of a new tool are often uncertain.',k:'새 도구의 이점은 흔히 불확실하다.',n:['구조','un(부정) + certain(확실한)']},
 {w:'resistant',ipa:'/rɪˈzɪstənt/',pos:'형',m:'저항하는, 반대하는',s:'many people who seem resistant are making a reasonable calculation.',k:'저항하는 듯 보이는 많은 사람은 합리적인 계산을 하고 있다.',n:['철자','-ant (-ent 아님)']},
 {w:'reasonable',ipa:'/ˈriːzənəbl/',pos:'형',m:'합리적인, 타당한',s:'making a reasonable calculation',k:'합리적인 계산을 하는',n:['다의어','(가격이) 적당한']},
 {w:'visible',ipa:'/ˈvɪzəbl/',pos:'형',m:'눈에 보이는, 뚜렷한',s:'its advantages become visible.',k:'그것의 장점이 눈에 보이게 된다.',n:['철자','-ible (-able 아님)']},
 {w:'adapt',ipa:'/əˈdæpt/',pos:'동',m:'(상황에) 맞추다, 적응시키다',s:'Those who once hesitated begin to adapt their habits.',k:'한때 망설였던 사람들도 습관을 맞추기 시작한다.',c:['혼동','adopt 채택하다']},
 {w:'perceive',ipa:'/pərˈsiːv/',pos:'동',m:'인식하다, 여기다',s:'how people perceive the balance between risk and reward.',k:'사람들이 위험과 보상의 균형을 어떻게 인식하는지',c:['혼동','receive 받다 (둘 다 c 뒤 ei)']},
 {w:'reward',ipa:'/rɪˈwɔːrd/',pos:'명',m:'보상',s:'the balance between risk and reward.',k:'위험과 보상 사이의 균형',n:['짝','risk and reward 위험과 보상']}
];

const H1_VOCAB=[
 {id:'v1',t:'mc',kind:'문맥 속 뜻',w:'hesitation',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'Most others wait. This <mark>hesitation</mark> is not simply a sign of laziness.',o:['게으름','망설임','실망','반대'],a:1,e:'앞 문장에서 사람들이 <b>기다린다(wait)</b>고 했죠. 그 기다림을 가리키는 말이 hesitation, 즉 <b>망설임</b>이에요. 같은 문장의 laziness(게으름)가 함정이에요.'},
 {id:'v2',t:'mc',kind:'문맥 속 뜻',w:'uncertain',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'Changing a familiar routine requires effort, and the benefits of a new tool are often <mark>uncertain</mark>.',o:['분명한','불공평한','불확실한','불필요한'],a:2,e:'<b>un(아님) + certain(확실한)</b> = 불확실한. 노력은 확실히 드는데 이점은 확실하지 않으니 망설인다는 흐름이에요.'},
 {id:'v3',t:'mc',kind:'문맥 속 뜻',w:'resistant',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'In fact, many people who seem <mark>resistant</mark> are making a reasonable calculation.',o:['참을성 있는','저항하는','무관심한','열정적인'],a:1,e:'resist(저항하다) + -ant(형용사) = <b>저항하는, 반대하는</b>. 새 기술을 바로 받아들이지 않는 사람들을 말해요.'},
 {id:'v4',t:'mc',kind:'문맥 속 뜻',w:'visible',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'Over time, as more people use the technology, its advantages become <mark>visible</mark>.',o:['가능한','귀중한','눈에 보이는','다양한'],a:2,e:'vis(보다) + -ible(~할 수 있는) = <b>눈에 보이는</b>. 쓰는 사람이 늘수록 장점이 <b>드러난다</b>는 뜻이에요. possible(가능한)과 헷갈리지 마세요.'},
 {id:'v5',t:'mc',kind:'문맥 속 뜻',w:'reasonable',q:'밑줄 친 단어의 뜻으로 알맞은 것은?',s:'They are making a <mark>reasonable</mark> calculation: they compare what they might gain with what they might lose.',o:['합리적인','감정적인','비싼','계절적인'],a:0,e:'콜론(:) 뒤가 설명이에요. 얻을 것과 잃을 것을 <b>비교</b>하는 계산이니 <b>합리적인</b> 계산이죠. reason(이성) + able.'},
 {id:'v6',t:'mc',kind:'다의어',w:'meet',q:'지문 속 meet의 뜻으로 알맞은 것은?',s:'They want to see whether the tool will actually <mark>meet</mark> their needs.',o:['만나다','충족시키다','모이다','마주치다'],a:1,e:'<b>meet + needs(필요)</b>는 "필요를 충족시키다"예요. meet은 사람이 목적어면 "만나다", 필요·조건·기한이 목적어면 "충족시키다, 맞추다"예요. <br>예) meet the deadline 마감을 맞추다'},
 {id:'v7',t:'mc',kind:'다의어',w:'adopt',q:'adopt가 지문과 <b>같은 뜻</b>으로 쓰인 문장은?',s:'When a new technology appears, people rarely <mark>adopt</mark> it all at once.',o:['They decided to adopt a puppy from the shelter.','The school adopted a new rule this year.','The couple adopted a baby girl.'],a:1,e:'지문의 adopt는 새 기술을 <b>채택하다, 받아들이다</b>예요. 규칙을 받아들인 2번이 같은 뜻이에요. 1·3번은 <b>입양하다</b>라는 뜻이에요.'},
 {id:'v8',t:'mc',kind:'혼동 어휘',w:'adapt',q:'문맥에 맞는 단어를 고르세요.',s:'Those who once hesitated begin to ( ? ) their habits.',o:['adopt','adapt'],a:1,e:'습관을 새 상황에 <b>맞게 바꾸는</b> 것이니 <b>adapt</b>.<br>기억법: ad<b>apt</b> ← apt(알맞은): 알맞게 맞추다 / ad<b>opt</b> ← opt(고르다): 골라서 받아들이다'},
 {id:'v9',t:'mc',kind:'혼동 어휘',w:'perceive',q:'문맥에 맞는 단어를 고르세요.',s:'It depends on how people ( ? ) the balance between risk and reward.',o:['receive','perceive'],a:1,e:'균형을 "받는" 게 아니라 어떻게 <b>인식하는지</b>예요 → <b>perceive</b>. receive는 받다. 둘 다 <b>c 뒤에 ei</b>라는 철자도 같이 외워 두세요.'},
 {id:'v10',t:'mc',kind:'혼동 어휘',w:'rise',q:'문맥에 맞는 단어를 고르세요.',s:'Over time, the cost of ignoring it ( ? ).',o:['rises','raises'],a:0,e:'뒤에 목적어가 없죠. <b>rise(오르다)</b>는 자동사, <b>raise(올리다)</b>는 목적어가 필요한 타동사예요.<br>예) Prices rise. / They raise prices.'},
 {id:'v11',t:'spell',kind:'듣고 철자 쓰기',w:'hesitation',hint:'명사 · 망설임, 주저'},
 {id:'v12',t:'spell',kind:'듣고 철자 쓰기',w:'perceive',hint:'동사 · 인식하다'},
 {id:'v13',t:'spell',kind:'듣고 철자 쓰기',w:'resistant',hint:'형용사 · 저항하는'},
 {id:'v14',t:'spell',kind:'듣고 철자 쓰기',w:'visible',hint:'형용사 · 눈에 보이는'},
 {id:'v15',t:'spell',kind:'듣고 철자 쓰기',w:'reasonable',hint:'형용사 · 합리적인'},
 {id:'s1',t:'speak',kind:'따라 말하기 (녹음 숙제)',w:'adopt',ipa:'/əˈdɑːpt/'},
 {id:'s2',t:'speak',kind:'따라 말하기 (녹음 숙제)',w:'hesitation',ipa:'/ˌhezɪˈteɪʃən/'},
 {id:'s3',t:'speak',kind:'따라 말하기 (녹음 숙제)',w:'perceive',ipa:'/pərˈsiːv/'}
];

const H1_GRAMMAR=[
 {id:'g1',s:'Most others wait, because they want to see whether the tool will actually meet their needs.',ok:true,tag:'명사절 접속사 whether',key:'whether',e:'see의 목적어 자리에서 "~인지 아닌지"를 나타내니 <b>whether</b>가 맞아요. 뒤에 주어(the tool)와 동사(will meet)를 갖춘 완전한 문장이 왔어요.'},
 {id:'g2',s:'This hesitation is not simple a sign of laziness.',ok:false,bad:'simple',fix:['simply'],tag:'형용사 vs 부사',e:'형용사 simple은 관사 a 앞에서 명사를 꾸밀 수 없어요. "단순히 ~인 것은 아니다"는 <b>not simply</b>, 부사가 와야 해요.'},
 {id:'g3',s:'Changing a familiar routine require effort, and the benefits are often uncertain.',ok:false,bad:'require',fix:['requires'],tag:'수일치: 동명사 주어',e:'주어는 동명사구 <b>Changing a familiar routine</b>이에요. 동명사 주어는 <b>단수</b> 취급 → <b>requires</b>.'},
 {id:'g4',s:'The benefits of a new tool are often uncertain at first.',ok:true,tag:'수일치: 수식어 뒤 주어',key:'are',e:'주어의 핵심은 <b>benefits</b>(복수)예요. of a new tool은 꾸며 주는 말일 뿐이라 동사는 <b>are</b>가 맞아요. 바로 앞의 tool(단수)에 속지 마세요.'},
 {id:'g5',s:'In fact, many people who seems resistant are making a reasonable calculation.',ok:false,bad:'seems',fix:['seem'],tag:'수일치: 주격 관계대명사',e:'주격 관계대명사 who 뒤 동사는 <b>선행사</b>에 맞춰요. 선행사가 many <b>people</b>(복수)이니 <b>seem</b>.'},
 {id:'g6',s:'They compare what they might gain with which they might lose.',ok:false,bad:'which',fix:['what'],tag:'관계대명사 what',e:'with 뒤에 <b>선행사가 없고</b>, lose의 목적어가 빠진 불완전한 문장이에요. "~하는 것"을 뜻하는 <b>what</b>이 와야 해요. 앞의 what they might gain과 짝을 이뤄요.'},
 {id:'g7',s:'As more people use the technology, its advantages become visibly.',ok:false,bad:'visibly',fix:['visible'],tag:'2형식 보어 자리',e:'become은 뒤에 <b>보어</b>가 오는 동사예요. 보어 자리에는 부사가 아니라 <b>형용사 visible</b>이 와요.'},
 {id:'g8',s:'Over time, the cost of ignoring the technology raises.',ok:false,bad:'raises',fix:['rises'],tag:'자동사 vs 타동사',e:'raise(올리다)는 목적어가 꼭 필요한 타동사인데 뒤에 목적어가 없어요. "오르다"는 자동사 <b>rises</b>.'},
 {id:'g9',s:'Those who once hesitated begin to adapt their habits.',ok:true,tag:'those who + 복수동사',key:'begin',e:'<b>Those who</b>는 "~하는 사람들"(복수)이라 동사 <b>begin</b>이 맞아요. begin to + 동사원형(adapt)도 맞아요.'},
 {id:'g10',s:'The speed which an innovation spreads depends on how people perceive the risk.',ok:false,bad:'which',fix:['at which','with which'],tag:'전치사 + 관계대명사',e:'which 뒤 an innovation spreads는 빠진 성분이 없는 <b>완전한 문장</b>이에요. 그래서 관계대명사만으로는 안 되고 <b>at which</b>(= at the speed)처럼 전치사가 필요해요.'}
];

/* ---------- 오늘의 독해: 지문 문장 단위 + 고1 모의고사 유형 ---------- */
const H1_SENTS=[
 'When a new technology appears, people rarely adopt it all at once.',
 'At first, only a small group of curious users are willing to take the risk.',
 'Most others wait, because they want to see whether the tool will actually meet their needs.',
 'This hesitation is not simply a sign of laziness.',
 'Changing a familiar routine requires effort, and the benefits of a new tool are often uncertain.',
 'In fact, many people who seem resistant are making a reasonable calculation: they compare what they might gain with what they might lose.',
 'Over time, as more people use the technology, its advantages become visible, and the cost of ignoring it rises.',
 'Those who once hesitated begin to adapt their habits.',
 'Therefore, the speed at which an innovation spreads depends less on the technology itself than on how people perceive the balance between risk and reward.'
];
const H1_READING=[
 {id:'r1',kind:'글의 주제',q:'다음 글의 주제로 가장 적절한 것은?',o:['why the spread of new technology depends on people\'s perception','the dangers of relying too much on new technology','ways companies advertise new products to users','the role of laziness in resisting change','how technology has changed people\'s daily routines'],a:0,ev:[9,6],e:'결론은 <b>Therefore</b>로 시작하는 마지막 문장이에요. 확산 속도는 기술 자체보다 <b>사람들이 위험과 보상을 어떻게 인식하는지</b>에 달려 있다는 거죠. ④는 4번 문장에서 "단순히 게으름 때문이 아니다"라고 <b>부정한</b> 내용이라 함정이에요.'},
 {id:'r2',kind:'글의 제목',q:'다음 글의 제목으로 가장 적절한 것은?',o:['Technology Wins Only When It Is Perfect','Why We Wait: The Logic Behind Slow Adoption','Lazy Users Slow Down Innovation','How to Sell More Gadgets','Old Habits Never Change'],a:1,ev:[4,6],e:'사람들이 새 기술을 <b>기다리는(wait)</b> 이유가 게으름이 아니라 <b>합리적인 계산(logic)</b>이라는 글이에요. ③은 4번 문장과 반대, ⑤는 8번 문장(결국 습관을 바꾼다)과 반대예요.'},
 {id:'r3',kind:'글의 요지',q:'다음 글의 요지로 가장 적절한 것은?',o:['새 기술은 처음부터 모든 사람이 빠르게 받아들인다.','새 기술을 망설이는 것은 게으름 때문이므로 고쳐야 한다.','새 기술의 확산 속도는 사람들이 득실을 어떻게 판단하느냐에 달려 있다.','기술이 뛰어날수록 사람들은 그것을 더 빨리 받아들인다.','익숙한 습관은 바꾸기 어려우므로 바꾸지 않는 것이 좋다.'],a:2,ev:[9],e:'<b>less on A than on B</b>는 "A보다 B에 더 달려 있다"예요. 기술 자체(A)보다 사람들의 판단(B)이 중요하다는 게 요지예요. ④는 A를 강조해서 정반대 함정이에요.'},
 {id:'r4',kind:'밑줄 의미',q:'밑줄 친 <u>This hesitation</u>이 의미하는 바로 가장 적절한 것은?',o:['새 기술이 실제로 필요를 충족시키는지 지켜보며 사용을 미루는 것','새 기술의 위험을 무시하고 바로 사용하는 것','호기심 많은 소수가 먼저 기술을 써 보는 것','기술 개발자가 제품 출시를 늦추는 것','익숙한 습관을 고집하며 기술을 영원히 거부하는 것'],a:0,ev:[3],u:[4,'This hesitation'],e:'This는 바로 앞 문장을 가리켜요. 3번 문장: 대부분은 도구가 <b>필요를 충족시키는지 보려고 기다린다</b>. ⑤의 "영원히"는 8번 문장(결국 습관을 바꾼다)과 맞지 않아요.'},
 {id:'r5',kind:'빈칸 추론',q:'다음 빈칸에 들어갈 말로 가장 적절한 것은?',o:['how advanced the technology really is','how people perceive the balance between risk and reward','how much money companies spend on advertising','how quickly the price of the technology falls','how many experts recommend the new tool'],a:1,ev:[5,6],mask:[9,'how people perceive the balance between risk and reward'],e:'5·6번 문장이 단서예요. 사람들은 <b>얻을 것과 잃을 것을 비교</b>하는 계산을 한다고 했죠. 그러니 확산 속도는 <b>위험과 보상의 균형을 어떻게 인식하는지</b>에 달려 있어요. ①은 "기술 자체"라 less on 쪽에 해당해요.'},
 {id:'r6',kind:'내용 불일치',q:'다음 글의 내용과 <b>일치하지 않는</b> 것은?',o:['새 기술이 등장하면 처음에는 소수만 위험을 감수한다.','대부분의 사람은 도구가 필요를 충족시키는지 보려고 기다린다.','새 기술을 망설이는 사람들은 득실을 비교하고 있다.','사용자가 늘수록 기술을 무시하는 비용은 줄어든다.','한때 망설이던 사람들도 결국 습관을 맞추기 시작한다.'],a:3,ev:[7],e:'7번 문장: the cost of ignoring it <b>rises</b>, 무시하는 비용은 <b>올라가요</b>. 선택지는 "줄어든다"라서 불일치예요. 나머지는 2·3·6·8번 문장과 일치해요.'},
 {id:'r7',kind:'핵심 구문',q:'밑줄 친 부분의 의미로 알맞은 것은?<br><span style="font-weight:500">… depends <u>less on the technology itself than on</u> how people perceive …</span>',o:['기술 자체보다 사람들의 인식에 더 달려 있다','기술 자체와 사람들의 인식에 똑같이 달려 있다','사람들의 인식보다 기술 자체에 더 달려 있다','기술 자체에도 사람들의 인식에도 달려 있지 않다'],a:0,ev:[9],e:'<b>less A than B</b> = "A라기보다는 B" → B 쪽이 더 중요해요. 같은 뜻: <b>more B than A</b>. 요지·주제 문제의 정답 근거가 되는 구문이라 꼭 외워 두세요.'}
];

const E_H1={SET:H1_SET,PASSAGE:H1_PASSAGE,WORDS:H1_WORDS,VOCAB:H1_VOCAB,GRAMMAR:H1_GRAMMAR,SENTS:H1_SENTS,READING:H1_READING};
