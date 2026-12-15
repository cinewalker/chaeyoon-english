/* ============================================================
   Yuni 화상영어 · 정규 18강 교안 확장 데이터
   앞면(1쪽): 한국어 문법 설명 + 표 + 도식
   뒷면(2쪽): 실전 문제 (정답 없음)
   ============================================================ */
window.PLAN_EXTRA = {

/* =========================== 초6 기초 E1 =========================== */
e1:{
  gram:[
    { t:"① be동사는 '하는 일'이 아니라 '상태'를 말해요",
      p:"be동사는 am, is, are 세 가지 모양으로만 쓰여요. 우리말의 '~이다, ~이 있다, ~한 상태다'를 영어로 옮길 때 씁니다. 그래서 be동사 뒤에는 **명사**(신분·이름)나 **형용사**(기분·성격·나이)가 옵니다. 반대로 '먹다, 놀다'처럼 몸을 움직이는 일은 be동사로 말하지 않아요.",
      ex:[["I am twelve.","나는 열두 살이에요 (나이 = 상태)"],["She is my teacher.","그녀는 내 선생님이에요 (신분 = 명사)"],["I am hungry.","나는 배고파요 (기분 = 형용사)"]] },
    { t:"② 주어가 바뀌면 be동사도 같이 바뀌어요",
      p:"**I** 뒤에는 무조건 **am**, **you·we·they** 뒤에는 **are**, **he·she·it** 뒤에는 **is**를 씁니다. 이 짝은 외워 두면 문장의 절반이 해결돼요. 사람 이름(Mia, Yuni)이나 my mom, my dad처럼 '한 사람'을 가리키는 말도 he/she와 똑같이 **is**를 씁니다.",
      ex:[["I am ready.","나는 준비됐어요"],["My mom is kind.","우리 엄마는 친절해요"]] },
    { t:"③ 부정문은 be동사 바로 뒤에 not",
      p:"'아니에요'라고 말할 때는 be동사 뒤에 not을 붙여요. I am not은 **I'm not**으로 줄이고, is not은 **isn't**, are not은 **aren't**로 줄입니다. am not만 줄임말이 따로 있어서(amn't) 실제로는 쓰지 않아요.",
      ex:[["I'm not hungry.","나는 배고프지 않아요"],["She isn't angry.","그녀는 화나지 않았어요"]] },
    { t:"④ 의문문은 be동사를 주어 앞으로",
      p:"질문을 만들 때는 be동사를 문장 맨 앞으로 보내기만 하면 돼요. 대답할 때는 Yes, I am / No, I'm not처럼 **be동사를 다시 말해 주는 것**이 자연스러워요. 그냥 Yes만 말하면 어색하게 들려요.",
      ex:[["Are you ready? — Yes, I am.","준비됐어요? — 네"],["Is she your teacher? — No, she isn't.","그녀가 선생님이에요? — 아니요"]] }
  ],
  tbl:{ cap:"주어에 따라 달라지는 be동사 (이 표만 외우면 끝)",
    head:["주어","be동사","줄임말","부정 줄임말","예문"],
    rows:[["I","am","I'm","I'm not","I'm twelve."],
          ["you / we / they","are","you're","aren't","You are kind."],
          ["he / she / it","is","he's","isn't","She is my teacher."],
          ["my mom / Mia","is","—","isn't","My mom is busy."]] },
  flow:{ cap:"be동사 문장 만드는 순서", steps:["주어","+ be동사","+ 명사 / 형용사"],
    note:"부정문: be동사 + not (isn't / aren't)  ·  의문문: be동사를 주어 앞으로 (Are you ~?)" },
  drill:[
    {k:"빈칸", q:"I ___ twelve years old.   ( am / is / are )", lines:1},
    {k:"빈칸", q:"My best friend ___ very funny.   ( am / is / are )", lines:1},
    {k:"어순", q:"she / my / is / English / teacher   → 문장을 완성하세요.", lines:1},
    {k:"고치기", q:"I are hungry after school.", lines:1},
    {k:"고치기", q:"Are you ready? — Yes, I are.", lines:1},
    {k:"영작", q:"나는 오늘 조금 피곤해요. (tired)", lines:2}
  ]
},

/* =========================== E2 =========================== */
e2:{
  gram:[
    { t:"① 일반동사는 '하는 일'을 말해요",
      p:"play, like, study, eat처럼 몸이나 마음이 실제로 하는 일을 나타내는 동사예요. 일반동사 문장에는 be동사를 넣지 않아요. **I am play**(×)가 아니라 **I play**(○)예요. 이 실수는 중학교 시험에서도 가장 많이 나옵니다.",
      ex:[["I play Roblox after school.","나는 방과 후에 로블록스를 해요"],["We study English together.","우리는 함께 영어를 공부해요"]] },
    { t:"② he / she / it 뒤에는 동사에 -s를 붙여요",
      p:"주어가 한 사람·한 가지 일 때(I, you, we, they가 아닐 때) 동사 끝에 -s를 붙입니다. 철자가 바뀌는 경우도 있어요: 자음+y는 **y를 i로 바꾸고 es**(study→studies), s·x·ch·sh·o로 끝나면 **es**(watch→watches, go→goes), have는 **has**가 됩니다.",
      ex:[["She plays the piano.","그녀는 피아노를 쳐요"],["My dad likes coffee.","우리 아빠는 커피를 좋아하세요"],["He studies math every day.","그는 매일 수학을 공부해요"]] },
    { t:"③ 부정문·의문문은 do / does가 도와줘요",
      p:"'안 해요'는 don't(doesn't) + **동사원형**, 질문은 Do(Does) + 주어 + **동사원형**이에요. 여기서 가장 중요한 규칙: **-s는 이미 does에 붙었으므로 뒤 동사에는 다시 붙이지 않아요.** She doesn't plays(×) → She doesn't play(○).",
      ex:[["I don't play on Mondays.","월요일에는 하지 않아요"],["Does she like music? — Yes, she does.","그녀는 음악을 좋아하나요? — 네"]] },
    { t:"④ usually, always 같은 말은 동사 앞에",
      p:"얼마나 자주 하는지를 말하는 말(usually, always, often, sometimes, never)은 일반동사 **앞**에 놓아요. I usually play(○) / I play usually(×). 단, be동사와 함께 쓸 때는 be동사 **뒤**에 와요(I am always happy).",
      ex:[["I usually do my homework first.","나는 보통 숙제를 먼저 해요"]] }
  ],
  tbl:{ cap:"동사에 -s를 붙이는 세 가지 규칙",
    head:["동사 모양","규칙","바뀐 모양","예문"],
    rows:[["대부분","+ s","play → plays","She plays Roblox."],
          ["자음 + y","y → ies","study → studies","He studies English."],
          ["s, x, ch, sh, o","+ es","watch → watches / go → goes","My mom watches TV."],
          ["have","불규칙","have → has","She has a cat."]] },
  flow:{ cap:"일반동사 문장 3가지 모양", steps:["평서문: I play","부정문: I don't play","의문문: Do you play?"],
    note:"주어가 he/she/it이면 → plays / doesn't play / Does she play?" },
  drill:[
    {k:"빈칸", q:"She ___ ( play ) Roblox every day.", lines:1},
    {k:"빈칸", q:"My dad ___ ( like ) coffee very much.", lines:1},
    {k:"어순", q:"does / she / like / music / ?   → 질문 문장을 만드세요.", lines:1},
    {k:"고치기", q:"He don't like math.", lines:1},
    {k:"고치기", q:"Does she likes music?", lines:1},
    {k:"영작", q:"나는 매일 방과 후에 숙제를 해요. (do my homework)", lines:2}
  ]
},

/* =========================== E3 =========================== */
e3:{
  gram:[
    { t:"① a / an은 '하나'라는 뜻이에요",
      p:"셀 수 있는 것 하나를 말할 때 명사 앞에 a 또는 an을 붙여요. 기준은 **철자가 아니라 첫 소리**예요. 모음 소리(a, e, i, o, u)로 시작하면 an, 나머지는 a를 씁니다. an hour는 h를 읽지 않아 '아워'라서 an, a university는 '유' 소리라서 a예요.",
      ex:[["an apple, an egg, an umbrella","모음 소리 → an"],["a book, a game, a musical","자음 소리 → a"]] },
    { t:"② the는 '그' — 이미 정해진 것",
      p:"a/an은 처음 이야기하는 '아무 하나', the는 **이미 알고 있는 특정한 것**이에요. I have a book.(책 한 권 있어요) → The book is fun.(그 책은 재미있어요). 세상에 하나뿐인 것(the sun, the sky)에도 the를 씁니다.",
      ex:[["I saw a musical. The musical was great.","뮤지컬을 봤어요. 그 뮤지컬은 훌륭했어요"]] },
    { t:"③ 셀 수 있는 것 many, 셀 수 없는 것 much",
      p:"books, friends, apples처럼 하나·둘로 셀 수 있으면 **many**, water, time, money, homework처럼 셀 수 없으면 **much**를 씁니다. much와 many는 보통 부정문·의문문에서 잘 쓰여요. 셀 수 없는 명사에는 복수형이 없어요(homeworks ×, moneys ×).",
      ex:[["I have many books.","책이 많이 있어요"],["I don't have much time.","시간이 별로 없어요"]] },
    { t:"④ some은 긍정문, any는 부정문·의문문",
      p:"'조금, 몇 개'라는 뜻으로 **긍정문에는 some**, **부정문과 의문문에는 any**를 씁니다. 단, 상대에게 권하거나 부탁할 때(Can I have some water?)는 some을 써요. 대답은 Yes, I have some. / No, I don't have any.로 받습니다.",
      ex:[["I have some snacks.","간식이 좀 있어요"],["Do you have any questions? — No, I don't have any.","질문 있나요? — 없어요"]] }
  ],
  tbl:{ cap:"수량 표현 한눈에 정리",
    head:["구분","셀 수 있는 것","셀 수 없는 것"],
    rows:[["많은","many books, many friends","much water, much time"],
          ["조금 (긍정)","some apples","some water"],
          ["조금 (부정·의문)","any apples","any water"],
          ["하나","a book / an apple","(a water × → some water)"]] },
  flow:{ cap:"명사 앞에 무엇을 붙일까? (3단계로 판단)",
    steps:["① 셀 수 있나?","② 몇 개인가?","③ 긍정문인가?"],
    note:"셀 수 있음 + 하나 → a/an · 셀 수 있음 + 많음 → many · 셀 수 없음 + 많음 → much · 긍정이면 some, 부정·의문이면 any" },
  drill:[
    {k:"빈칸", q:"I have ___ apple and ___ book in my bag.   ( a / an )", lines:1},
    {k:"빈칸", q:"I don't have ___ time today.   ( many / much )", lines:1},
    {k:"어순", q:"any / do / have / you / snacks / ?   → 질문을 만드세요.", lines:1},
    {k:"고치기", q:"I have many water in my bottle.", lines:1},
    {k:"고치기", q:"I don't have some homework today.", lines:1},
    {k:"영작", q:"내 가방 안에 책 몇 권과 간식이 조금 있어요.", lines:2}
  ]
},

/* =========================== E4 =========================== */
e4:{
  gram:[
    { t:"① 지금 하고 있는 일은 be동사 + -ing",
      p:"현재진행형은 **am/is/are + 동사-ing** 모양이에요. '지금 이 순간' 하고 있는 일을 생생하게 보여 줍니다. be동사가 빠지면 문장이 아니게 되니 주의하세요: I watching(×) → **I am watching**(○).",
      ex:[["I am watching a musical now.","나는 지금 뮤지컬을 보고 있어요"],["She is playing the piano.","그녀는 피아노를 치고 있어요"]] },
    { t:"② -ing 붙이는 철자 규칙",
      p:"대부분은 그냥 -ing를 붙이지만 세 가지 규칙이 있어요. ① 끝의 e는 떼고 ing(make→making, come→coming) ② 짧은 모음+자음 하나로 끝나면 자음을 한 번 더(run→running, swim→swimming, sit→sitting) ③ ie로 끝나면 y로 바꾸고 ing(lie→lying).",
      ex:[["play → playing / study → studying","그대로 붙임"],["make → making / take → taking","e를 떼고"],["run → running / swim → swimming","자음 한 번 더"]] },
    { t:"③ 현재형과 현재진행형은 뜻이 달라요",
      p:"현재형은 **습관·반복**(I play Roblox every day), 현재진행형은 **지금 하는 중**(I am playing Roblox now)이에요. every day, usually가 있으면 현재형, now, right now, look!이 있으면 현재진행형을 씁니다.",
      ex:[["I play Roblox every day.","매일 해요 (습관)"],["I am playing Roblox now.","지금 하는 중이에요"]] },
    { t:"④ 현재진행형의 부정문·의문문",
      p:"부정은 be동사 뒤에 not(I'm not watching), 질문은 be동사를 주어 앞으로(Are you watching?) 보냅니다. 의문사가 있으면 What are you doing?처럼 **의문사 + be동사 + 주어 + -ing** 순서예요.",
      ex:[["I'm not sleeping.","나는 자고 있지 않아요"],["What are you doing?","뭐 하고 있어요?"]] }
  ],
  tbl:{ cap:"현재형 vs 현재진행형",
    head:["","현재형","현재진행형"],
    rows:[["모양","동사원형 (+s)","am/is/are + 동사-ing"],
          ["뜻","습관, 반복, 사실","지금 하는 중"],
          ["함께 쓰는 말","every day, usually","now, right now, look"],
          ["예문","She plays the piano.","She is playing the piano."]] },
  flow:{ cap:"현재진행형 문장 공식", steps:["주어","+ am/is/are","+ 동사-ing"],
    note:"부정문: be동사 + not + -ing (I'm not sleeping)  ·  의문문: Be동사 + 주어 + -ing? (Are you sleeping?)" },
  drill:[
    {k:"빈칸", q:"I ___ ___ ( watch ) a musical now.", lines:1},
    {k:"빈칸", q:"She ___ ___ ( play ) the piano right now.", lines:1},
    {k:"어순", q:"are / what / doing / you / ?   → 질문을 만드세요.", lines:1},
    {k:"고치기", q:"I am go to school now.", lines:1},
    {k:"고치기", q:"He are playing Roblox in his room.", lines:1},
    {k:"영작", q:"지금 우리 엄마는 저녁을 요리하고 있어요. (cook dinner)", lines:2}
  ]
},

/* =========================== E5 =========================== */
e5:{
  gram:[
    { t:"① 의문사는 '무엇을 묻는지'를 정해요",
      p:"who(누구), what(무엇), where(어디), when(언제), why(왜), how(어떻게)는 질문의 목적을 정하는 말이에요. 한국어로는 '누가, 무엇을'이 문장 중간에 오지만 영어에서는 **의문사가 무조건 맨 앞**에 옵니다.",
      ex:[["Who is she?","그녀는 누구예요?"],["Where do you live?","어디에 살아요?"]] },
    { t:"② 의문사 뒤에는 be동사 아니면 do/does",
      p:"의문사 다음에 오는 말은 두 가지예요. be동사가 필요한 질문(상태)은 **의문사 + be동사 + 주어**(Where is your school?), 일반동사 질문은 **의문사 + do/does + 주어 + 동사원형**(What do you do?)입니다. 여기서 주어를 먼저 쓰면 What you are doing?(×)처럼 어순이 틀려요.",
      ex:[["Where is the bus stop?","버스 정류장이 어디예요?"],["What do you want?","무엇을 원해요?"],["Why does she like winter?","그녀는 왜 겨울을 좋아하나요?"]] },
    { t:"③ how many / how much로 수를 물어요",
      p:"셀 수 있는 것의 개수는 **How many + 복수명사**, 셀 수 없는 것의 양은 **How much + 명사**로 물어요. How many money(×), How much books(×)처럼 섞어 쓰지 않도록 주의하세요.",
      ex:[["How many books do you have?","책이 몇 권 있어요?"],["How much water do you drink?","물을 얼마나 마셔요?"]] },
    { t:"④ how + 형용사로 정도를 물어요",
      p:"how 뒤에 형용사·부사를 붙이면 정도를 묻는 질문이 돼요. how old, how long, how often처럼요.",
      ex:[["How old are you?","몇 살이에요?"],["How often do you play?","얼마나 자주 해요?"]] }
  ],
  tbl:{ cap:"의문사별 질문 공식",
    head:["의문사","묻는 것","공식","예문"],
    rows:[["Who","사람","Who + be동사 ~?","Who is your teacher?"],
          ["What","사물·일","What + do/does + 주어 ~?","What do you like?"],
          ["Where","장소","Where + be동사/do ~?","Where do you live?"],
          ["When","때","When + do/does ~?","When do you sleep?"],
          ["Why","이유","Why + do/does ~?","Why do you study English?"],
          ["How many/much","수·양","How many + 복수명사 ~?","How many books do you have?"]] },
  flow:{ cap:"의문문 어순 두 가지 (이 순서만 지키면 됩니다)",
    steps:["① 의문사","② be동사 또는 do/does","③ 주어","④ 나머지"],
    note:"상태를 물으면 be동사(Where is your school?) · 행동을 물으면 do/does(What do you do?)" },
  drill:[
    {k:"빈칸", q:"___ are you doing now?   ( Who / What )", lines:1},
    {k:"빈칸", q:"___ do you live? — I live in Seoul.   ( Where / When )", lines:1},
    {k:"어순", q:"is / where / school / your / ?   → 질문을 만드세요.", lines:1},
    {k:"고치기", q:"What you are doing?", lines:1},
    {k:"고치기", q:"How many money do you have?", lines:1},
    {k:"영작", q:"너는 왜 영어를 공부하니? (why / study English)", lines:2}
  ]
},

/* =========================== E6 =========================== */
e6:{
  gram:[
    { t:"① can은 '할 수 있다' — 뒤에는 동사원형",
      p:"can은 조동사라서 뒤에 **동사원형**이 옵니다. -s도, to도 붙이지 않아요. She can plays(×), can to swim(×). 부정은 can't(cannot), 질문은 Can you ~?로 be동사처럼 앞으로 보냅니다.",
      ex:[["I can swim.","나는 수영할 수 있어요"],["She can't jump high.","그녀는 높이 뛸 수 없어요"],["Can you help me? — Yes, I can.","도와줄 수 있어요? — 네"]] },
    { t:"② have to는 '해야 한다' — 뒤에는 동사원형",
      p:"have to는 '의무'를 말해요. 주어가 he/she/it이면 **has to**가 된다는 점이 핵심이에요. She have to(×) → **She has to**(○). 부정 don't have to는 '~할 필요가 없다'라는 뜻이에요(must not = 하면 안 된다와 다름).",
      ex:[["I have to do my homework.","나는 숙제를 해야 해요"],["She has to get up early.","그녀는 일찍 일어나야 해요"]] },
    { t:"③ can과 have to는 뜻이 달라요",
      p:"can은 **능력·가능**, have to는 **의무**예요. '나는 수영할 수 있어요'는 I can swim, '나는 수영해야 해요'는 I have to swim이에요. can't는 '할 수 없다', don't have to는 '할 필요 없다'라는 차이도 꼭 기억하세요.",
      ex:[["I can't go.","갈 수 없어요 (못 감)"],["I don't have to go.","갈 필요 없어요 (안 가도 됨)"]] },
    { t:"④ 조동사가 있으면 동사는 원형 하나만",
      p:"이미 can/have to가 문장의 역할을 하고 있으므로 뒤 동사는 절대 변하지 않아요. -s, -ed, -ing를 붙이지 않습니다. 이 규칙은 m6의 must, should에도 그대로 적용돼요.",
      ex:[["He can speak English.","그는 영어를 말할 수 있어요"],["He has to speak English.","그는 영어로 말해야 해요"]] }
  ],
  tbl:{ cap:"can · have to · must 비교",
    head:["표현","뜻","뒤에 오는 것","he/she일 때"],
    rows:[["can","~할 수 있다","동사원형","can (변화 없음)"],
          ["can't","~할 수 없다","동사원형","can't"],
          ["have to","~해야 한다","동사원형","has to"],
          ["don't have to","~할 필요 없다","동사원형","doesn't have to"]] },
  flow:{ cap:"조동사 문장 공식", steps:["주어","+ can / have to","+ 동사원형","+ 나머지"],
    note:"부정: can't / don't(doesn't) have to  ·  질문: Can you + 동사원형? / Do you have to + 동사원형?" },
  drill:[
    {k:"빈칸", q:"I ___ swim, but I can't jump.   ( can / can to )", lines:1},
    {k:"빈칸", q:"She ___ ___ clean her room every day.   ( have to )", lines:1},
    {k:"어순", q:"to / have / I / homework / do / my   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"She can plays the piano very well.", lines:1},
    {k:"고치기", q:"He have to study English today.", lines:1},
    {k:"영작", q:"나는 내일 일찍 일어나야 해요. (get up early)", lines:2}
  ]
},

/* =========================== 예비 중1 M1 =========================== */
m1:{
  gram:[
    { t:"① be동사는 '상태', 일반동사는 '행동'",
      p:"이 둘을 섞으면 가장 흔한 실수가 나와요. be동사 뒤에는 명사·형용사(상태), 일반동사 뒤에는 목적어(행동)가 옵니다. I am a student.(상태) / I like pizza.(행동) — **I am like pizza(×)**처럼 be동사와 일반동사를 한 문장에 같이 쓰면 안 돼요.",
      ex:[["I am a student.","나는 학생이에요 (상태)"],["I like pizza.","나는 피자를 좋아해요 (행동)"],["I am happy.","나는 행복해요 (상태)"]] },
    { t:"② 문장을 바꿀 때 무엇을 바꿀지 정해요",
      p:"부정문·의문문을 만들 때도 기준이 달라요. be동사 문장은 be동사를 앞으로 보내고(Are you happy?), 일반동사 문장은 do/does를 새로 데려옵니다(Do you like pizza?). 'be동사 문장인지' 먼저 확인하는 습관이 중요해요.",
      ex:[["Are you a student? — Yes, I am.","be동사 의문문"],["Do you like pizza? — Yes, I do.","일반동사 의문문"]] },
    { t:"③ 나이·이름·기분은 be동사로",
      p:"한국어 '나는 열두 살이에요'를 I have twelve years(×)라고 하기 쉬운데, 나이는 **be동사**로 말해요. I am twelve (years old). 이름도 My name is ~, 기분도 I am tired처럼 be동사를 씁니다.",
      ex:[["I am twelve years old.","나는 열두 살이에요"],["My name is Yuni.","내 이름은 유니예요"]] },
    { t:"④ 자기소개 3문장 공식",
      p:"① I am + 이름/나이 ② I like + 좋아하는 것 ③ I am + 성격. 이 세 문장이면 첫 만남 인사가 완성돼요. and로 이으면 자연스러운 한 문단이 됩니다.",
      ex:[["I'm Yuni. I'm twelve, and I like musicals.","유니예요. 열두 살이고 뮤지컬을 좋아해요"]] }
  ],
  tbl:{ cap:"be동사 vs 일반동사 — 이것만 구분하면 됩니다",
    head:["","be동사","일반동사"],
    rows:[["뜻","~이다, ~한 상태다","~하다 (행동)"],
          ["뒤에 오는 말","명사 / 형용사","목적어 (명사)"],
          ["-s 변화","am/is/are","he/she/it → 동사 + s"],
          ["부정","be + not (isn't)","don't / doesn't + 동사원형"],
          ["의문","be동사를 앞으로","Do / Does + 주어 + 동사원형"],
          ["예문","She is kind.","She likes music."]] },
  flow:{ cap:"문장을 만들기 전 1초 점검", steps:["① 상태인가, 행동인가?","② 상태 → be동사","③ 행동 → 일반동사"],
    note:"상태: I am twelve / She is kind  ·  행동: I play / She likes music" },
  drill:[
    {k:"빈칸", q:"I ___ a student, and I ___ Roblox.   ( am / like )", lines:1},
    {k:"빈칸", q:"My mom ___ a teacher.   ( is / does )", lines:1},
    {k:"어순", q:"twelve / I / old / am / years   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"I am like pizza very much.", lines:1},
    {k:"고치기", q:"She is have two cats.", lines:1},
    {k:"영작", q:"나는 열두 살이고, 뮤지컬을 좋아해요.", lines:2}
  ]
},

/* =========================== M2 =========================== */
m2:{
  gram:[
    { t:"① 과거형은 '이미 끝난 일'",
      p:"yesterday, last week, last weekend, ~ ago처럼 **과거를 가리키는 말**이 있으면 동사를 과거형으로 바꿔요. 이때 현재형을 그대로 쓰면 시제가 어긋나 어색한 문장이 됩니다. Yesterday, I play(×) → Yesterday, I **played**(○).",
      ex:[["I watched a musical yesterday.","어제 뮤지컬을 봤어요"],["We went to the art center last week.","지난주에 아트센터에 갔어요"]] },
    { t:"② 규칙동사는 -ed, 불규칙동사는 통째로 외워요",
      p:"대부분은 동사 + -ed(play→played, watch→watched)예요. e로 끝나면 +d(like→liked), 자음+y는 y를 i로(study→studied), 짧은 모음+자음이면 자음을 한 번 더(stop→stopped). go→went, see→saw, eat→ate, have→had처럼 완전히 바뀌는 동사는 표로 외워야 해요.",
      ex:[["play → played / study → studied","규칙 변화"],["go → went / eat → ate / see → saw","불규칙 변화"]] },
    { t:"③ 부정문·의문문은 did + 동사원형",
      p:"과거의 부정·질문은 did가 과거를 대신 맡아요. 그래서 뒤 동사는 **반드시 동사원형**입니다. didn't ate(×) → didn't **eat**(○), Did you saw?(×) → **see**(○).",
      ex:[["I didn't eat breakfast.","아침을 먹지 않았어요"],["Did you see the musical? — Yes, I did.","뮤지컬 봤어요? — 네"]] },
    { t:"④ was / were는 be동사의 과거형",
      p:"am, is의 과거는 was, are의 과거는 were예요. I/he/she/it은 was, you/we/they는 were를 씁니다. 부정은 wasn't / weren't, 질문은 Was it fun?처럼 be동사를 앞으로 보내요.",
      ex:[["It was really fun.","정말 재미있었어요"],["They were at home.","그들은 집에 있었어요"]] }
  ],
  tbl:{ cap:"자주 쓰는 불규칙 과거형 (시험에 꼭 나옵니다)",
    head:["현재","과거","뜻","예문"],
    rows:[["go","went","가다","I went to school."],
          ["see","saw","보다","I saw a musical."],
          ["eat","ate","먹다","I ate noodles."],
          ["have","had","가지다·먹다","I had lunch."],
          ["make","made","만들다","She made a cake."],
          ["take","took","가져가다","I took a photo."]] },
  flow:{ cap:"과거 문장 3가지 모양", steps:["평서문: I played","부정문: I didn't play","의문문: Did you play?"],
    note:"did가 과거를 맡으면 뒤 동사는 무조건 동사원형! (didn't ate × → didn't eat ○)" },
  drill:[
    {k:"빈칸", q:"Yesterday, I ___ ( watch ) a musical with my family.", lines:1},
    {k:"빈칸", q:"Last weekend, we ___ ( go ) to the art center.", lines:1},
    {k:"어순", q:"did / you / eat / what / ?   → 질문을 만드세요.", lines:1},
    {k:"고치기", q:"I goed to school yesterday.", lines:1},
    {k:"고치기", q:"I didn't ate breakfast this morning.", lines:1},
    {k:"영작", q:"지난 주말에 나는 친구를 만나고 피자를 먹었어요.", lines:2}
  ]
},

/* =========================== M3 =========================== */
m3:{
  gram:[
    { t:"① will은 '그때 할 거야'라는 즉석 다짐",
      p:"will + 동사원형으로 미래를 말해요. 말하는 순간에 정한 일, 약속, 예측에 잘 써요. will to go(×), will goes(×)처럼 to나 -s를 붙이면 안 됩니다.",
      ex:[["I will call you tonight.","오늘 밤에 전화할게요"],["It will be cold tomorrow.","내일 추울 거예요"]] },
    { t:"② be going to는 '이미 정한 계획'",
      p:"am/is/are going to + 동사원형은 미리 마음먹고 준비한 계획이에요. will보다 확실한 느낌이에요. 주어에 따라 am/is/are가 바뀐다는 점만 주의하세요. I am going to see a musical.(볼 계획이에요)",
      ex:[["I am going to visit my grandma.","할머니 댁에 갈 계획이에요"],["She is going to study English.","그녀는 영어를 공부할 거예요"]] },
    { t:"③ 부정문과 의문문 만들기",
      p:"will의 부정은 will not(won't), 질문은 Will you ~?. be going to의 부정은 be동사 뒤에 not(I'm not going to), 질문은 Are you going to ~?예요. '~할래?'라고 물을 때는 Will you ~?가 자연스러워요.",
      ex:[["I won't be late.","늦지 않을게요"],["Are you going to come?","올 거예요?"]] },
    { t:"④ 미래를 말할 때 now/yesterday를 쓰지 않아요",
      p:"미래 문장에는 tomorrow, next week, this weekend, soon 같은 말이 어울려요. yesterday, last week는 과거 표현이라 함께 쓰면 뜻이 충돌합니다.",
      ex:[["I will go tomorrow.","내일 갈 거예요"],["I went yesterday.","어제 갔어요"]] }
  ],
  tbl:{ cap:"will vs be going to",
    head:["","will","be going to"],
    rows:[["모양","will + 동사원형","am/is/are going to + 동사원형"],
          ["느낌","지금 정한 일, 약속, 예측","이미 정한 계획"],
          ["부정","won't","am/is/are not going to"],
          ["의문","Will you ~?","Are you going to ~?"],
          ["함께 쓰는 말","tonight, I think","this weekend, already planned"]] },
  flow:{ cap:"미래 문장 공식", steps:["주어","+ will / be going to","+ 동사원형"],
    note:"부정: won't / isn't going to  ·  의문: Will you + 동사원형? / Are you going to + 동사원형?" },
  drill:[
    {k:"빈칸", q:"I ___ call you tonight.   ( will / will to )", lines:1},
    {k:"빈칸", q:"She ___ ___ ___ study English tomorrow.   ( be going to )", lines:1},
    {k:"어순", q:"going / I / am / to / see / a / musical   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"I will to go home now.", lines:1},
    {k:"고치기", q:"She will plays Roblox after dinner.", lines:1},
    {k:"영작", q:"이번 겨울방학에 나는 뮤지컬을 볼 거예요.", lines:2}
  ]
},

/* =========================== M4 =========================== */
m4:{
  gram:[
    { t:"① in · on · at은 '얼마나 넓은가'로 나눠요",
      p:"전치사는 1:1 대응이 없어 **범위**로 익혀요. **at은 한 점**(시각·지점), **on은 하루·표면**(요일·날짜), **in은 넓은 공간**(도시·나라·월·계절)이에요. at 7시 → on Monday → in March로 범위가 넓어져요.",
      ex:[["at seven o'clock","7시 (한 점)"],["on Monday","월요일 (하루)"],["in March / in Korea","3월 / 한국 (넓은 범위)"]] },
    { t:"② 시간 전치사 세 가지",
      p:"시각에는 **at**(at 7:30), 요일·날짜에는 **on**(on Monday), 월·계절·아침저녁에는 **in**(in May, in the morning)을 씁니다. on the morning(×) → in the morning(○)은 가장 흔한 실수예요.",
      ex:[["I get up at seven.","7시에 일어나요"],["We have a test on Monday.","월요일에 시험이 있어요"],["I read books in the evening.","저녁에 책을 읽어요"]] },
    { t:"③ 장소 전치사도 같은 원리",
      p:"도시·나라에는 in(in Seoul), 층·표면에는 on(on the second floor), 특정 지점에는 at(at the bus stop). '집에 있다'는 at home이고, go home에는 to를 쓰지 않아요.",
      ex:[["I live in Seoul.","서울에 살아요"],["I am at home.","집에 있어요"],["I go home at six.","6시에 집에 가요"]] },
    { t:"④ for · without도 함께 익혀요",
      p:"for는 '~를 위해, ~동안'(for you, for two hours), without은 '~없이'(without you)예요. 전치사 뒤에는 명사나 동명사(-ing)가 와요. without go(×) → without going(○).",
      ex:[["I can't live without music.","음악 없이는 못 살아요"]] }
  ],
  tbl:{ cap:"전치사 지도 — 범위가 좁을수록 at, 넓을수록 in",
    head:["전치사","시간","장소"],
    rows:[["at","시각 (at 7 o'clock)","한 지점 (at home, at the bus stop)"],
          ["on","요일·날짜 (on Monday, on May 5)","표면·층 (on the desk, on the 2nd floor)"],
          ["in","월·계절·연도·아침저녁 (in May, in winter)","도시·나라 (in Seoul, in Korea)"],
          ["for / without","기간 (for two hours)","~를 위해 / ~없이 (without you)"]] },
  flow:{ cap:"시간 표현 고르기 (3단계)", cols:[
      {h:"at", sub:"한 점", items:["7시 (at 7)", "정오 (at noon)", "밤 (at night)"]},
      {h:"on", sub:"하루·표면", items:["월요일 (on Monday)", "생일 (on my birthday)", "책상 위 (on the desk)"]},
      {h:"in", sub:"넓은 범위", items:["3월 (in March)", "겨울 (in winter)", "서울 (in Seoul)", "아침 (in the morning)"]}
    ], note:"범위가 넓어질수록 at → on → in 순서로 바뀝니다." },
  drill:[
    {k:"빈칸", q:"I get up ___ seven o'clock.   ( at / on / in )", lines:1},
    {k:"빈칸", q:"We have a test ___ Monday.   ( at / on / in )", lines:1},
    {k:"어순", q:"born / I / in / was / Korea   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"I go to school in Monday.", lines:1},
    {k:"고치기", q:"I study English on the morning.", lines:1},
    {k:"영작", q:"우리는 3월에 학교 축제가 있어요. (school festival)", lines:2}
  ]
},

/* =========================== M5 =========================== */
m5:{
  gram:[
    { t:"① 두 개를 비교하면 비교급 (-er / more)",
      p:"형용사가 짧으면 -er을 붙이고(short → shorter), 길면 앞에 more를 씁니다(interesting → more interesting). 비교급 뒤에는 **than**을 꼭 붙여요. more easy(×)처럼 짧은 형용사에 more를 붙이지 않도록 주의하세요.",
      ex:[["Roblox is easier than Minecraft.","로블록스가 마인크래프트보다 쉬워요"],["This book is more interesting than that one.","이 책이 저 책보다 더 재미있어요"]] },
    { t:"② 셋 이상 중 최고는 최상급 (the -est / the most)",
      p:"최상급은 '가장 ~한'이라는 뜻으로 앞에 **the**를 붙여요. the tallest, the most beautiful처럼 씁니다. 비교 대상이 범위로 올 때는 in my family, in my class처럼 in을 써요.",
      ex:[["She is the tallest in my class.","그녀는 우리 반에서 가장 커요"],["Golden World is the best musical for me.","골든월드는 나에게 최고의 뮤지컬이에요"]] },
    { t:"③ 철자가 바뀌는 비교급·최상급",
      p:"짧은 모음+자음으로 끝나면 자음을 한 번 더(big → bigger → biggest), 자음+y는 y를 i로(easy → easier → easiest), e로 끝나면 r/st만 붙여요(nice → nicer → nicest).",
      ex:[["big → bigger → the biggest","자음 한 번 더"],["easy → easier → the easiest","y → i"]] },
    { t:"④ good/bad는 완전히 달라져요",
      p:"good → better → the best, bad → worse → the worst는 규칙이 없어서 통째로 외워요. 또 '~만큼 ~하다'는 as + 형용사 + as를 써요(as tall as me). as tall than(×)은 시험에 자주 나오는 함정이에요.",
      ex:[["good → better → the best","좋다"],["bad → worse → the worst","나쁘다"],["She is as tall as me.","그녀는 나만큼 키가 커요"]] }
  ],
  tbl:{ cap:"비교급·최상급 만드는 법",
    head:["형용사","비교급","최상급","규칙"],
    rows:[["tall","taller","the tallest","+ er / est"],
          ["big","bigger","the biggest","자음 한 번 더"],
          ["easy","easier","the easiest","y → i"],
          ["nice","nicer","the nicest","e는 그대로 + r"],
          ["interesting","more interesting","the most interesting","긴 형용사는 more / most"],
          ["good / bad","better / worse","the best / the worst","불규칙"]] },
  flow:{ cap:"비교 문장 공식", steps:["A + is + 비교급 + than + B","A + is + the + 최상급 + in + 범위","A + is + as + 형용사 + as + B"],
    note:"두 개를 비교하면 비교급(than), 셋 이상 중 최고면 최상급(the + in my class)" },
  drill:[
    {k:"빈칸", q:"Roblox is ___ than Minecraft.   ( easy / easier / more easy )", lines:1},
    {k:"빈칸", q:"My dad is the ___ person in my family.   ( funny )", lines:1},
    {k:"어순", q:"taller / is / my / than / mom / me   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"This book is more easy than that one.", lines:1},
    {k:"고치기", q:"She is as tall than me.", lines:1},
    {k:"영작", q:"뮤지컬은 영화보다 더 재미있어요.", lines:2}
  ]
},

/* =========================== M6 =========================== */
m6:{
  gram:[
    { t:"① must는 '꼭 해야 한다'는 강한 의무",
      p:"must + 동사원형은 규칙·법처럼 반드시 지켜야 하는 일이에요. must to go(×), must goes(×)처럼 to나 -s를 붙이지 않습니다. 부정 must not(mustn't)은 '하면 안 된다'라는 **금지**예요.",
      ex:[["You must wear a helmet.","헬멧을 꼭 써야 해요"],["You mustn't run here.","여기서 뛰면 안 돼요"]] },
    { t:"② should는 '~하는 게 좋겠다'는 충고",
      p:"should도 동사원형이 오지만 must보다 부드러워요. 친구나 가족에게 조언할 때 씁니다. You should study a little every day.(매일 조금씩 공부하는 게 좋겠어)",
      ex:[["You should go to bed early.","일찍 자는 게 좋겠어요"],["She should try again.","그녀는 다시 해 보는 게 좋아요"]] },
    { t:"③ must not과 don't have to는 정반대",
      p:"must not은 '하면 안 된다'(금지), don't have to는 '할 필요 없다'(면제)예요. 이 차이는 중1 시험에서 단골로 나옵니다. You mustn't go(가면 안 돼) ↔ You don't have to go(안 가도 돼).",
      ex:[["You mustn't eat in class.","수업 중에 먹으면 안 돼요"],["You don't have to come today.","오늘은 안 와도 돼요"]] },
    { t:"④ 조동사 뒤에는 언제나 동사원형",
      p:"must, should, can, may 모두 조동사예요. 조동사가 있으면 뒤 동사는 원형 그대로이고, 주어가 he/she여도 변하지 않아요. She must go(○) / She must goes(×).",
      ex:[["He must study English.","그는 영어를 공부해야 해요"],["She should be careful.","그녀는 조심해야 해요"]] }
  ],
  tbl:{ cap:"조동사 비교 (must / should / can)",
    head:["조동사","뜻","강도","부정의 뜻"],
    rows:[["must","~해야 한다","아주 강함 (규칙·법)","mustn't = 하면 안 된다"],
          ["have to","~해야 한다","강함 (상황 때문에)","don't have to = 할 필요 없다"],
          ["should","~하는 게 좋다","부드러운 충고","shouldn't = 하지 않는 게 좋다"],
          ["can","~할 수 있다","능력·허락","can't = 할 수 없다"]] },
  flow:{ cap:"언제 무엇을 쓸까? (강도 순서)", steps:["must (꼭!)","have to (상황상)","should (충고)","can (할 수 있음)"],
    note:"모두 뒤에는 동사원형. to를 붙이지 않습니다." },
  drill:[
    {k:"빈칸", q:"You ___ wear a helmet.   ( must / must to )", lines:1},
    {k:"빈칸", q:"You ___ study a little every day.   ( should / should to )", lines:1},
    {k:"어순", q:"must / we / be / careful   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"She must to go home now.", lines:1},
    {k:"고치기", q:"You don't must run in the hall.", lines:1},
    {k:"영작", q:"너는 물을 많이 마셔야 해요. (drink water)", lines:2}
  ]
},

/* =========================== M7 =========================== */
m7:{
  gram:[
    { t:"① 주격과 목적격을 구분해요",
      p:"**I**는 문장의 주인(주어)일 때, **me**는 동사나 전치사 뒤(목적어)에서 써요. Me is twelve(×) → **I am twelve**(○). 문장 맨 앞에서 주어 자리에 me를 쓰는 실수가 가장 많아요.",
      ex:[["I like her.","나는 그녀를 좋아해요"],["She likes me.","그녀는 나를 좋아해요"],["Can you help me?","저를 도와줄 수 있어요?"]] },
    { t:"② 소유격과 소유대명사를 구분해요",
      p:"**my**는 뒤에 명사가 와요(my book). **mine**은 명사 없이 혼자 '내 것'이라는 뜻이에요(This is mine). mine book(×), my is(×)처럼 섞으면 안 됩니다.",
      ex:[["This is my book.","이건 내 책이에요"],["This book is mine.","이 책은 내 것이에요"]] },
    { t:"③ 인칭대명사 전체 표로 익히기",
      p:"I-me-my-mine, you-you-your-yours, he-him-his-his, she-her-her-hers, we-us-our-ours, they-them-their-theirs. 이 표는 중학교 내내 계속 나오니 지금 통째로 외우면 편해요.",
      ex:[["She - her - her - hers","그녀"],["they - them - their - theirs","그들"]] },
    { t:"④ his는 소유격과 소유대명사가 같아요",
      p:"his는 my/mine처럼 두 모양이 다르지 않고 하나예요(This is his book / This book is his). hers, ours, theirs는 명사 없이 혼자 씁니다.",
      ex:[["This is his bag. / This bag is his.","그의 가방"],["That is hers.","저건 그녀 것이에요"]] }
  ],
  tbl:{ cap:"인칭대명사 완전 정리",
    head:["주격 (주어)","목적격 (목적어)","소유격 (+명사)","소유대명사 (혼자)"],
    rows:[["I","me","my","mine"],
          ["you","you","your","yours"],
          ["he","him","his","his"],
          ["she","her","her","hers"],
          ["we","us","our","ours"],
          ["they","them","their","theirs"]] },
  flow:{ cap:"어떤 대명사를 쓸까? (위치로 판단)", steps:["문장 맨 앞·주어 자리 → I","동사·전치사 뒤 → me","명사 앞 → my","혼자 '내 것' → mine"],
    note:"전치사 뒤에도 목적격! with me, for her, to them" },
  drill:[
    {k:"빈칸", q:"This is ___ book.   ( I / my )", lines:1},
    {k:"빈칸", q:"That bag is ___ .   ( her / hers )", lines:1},
    {k:"어순", q:"me / can / you / help / ?   → 질문을 만드세요.", lines:1},
    {k:"고치기", q:"Me is twelve years old.", lines:1},
    {k:"고치기", q:"This is mine phone.", lines:1},
    {k:"영작", q:"그녀는 내 가장 친한 친구예요. (best friend)", lines:2}
  ]
},

/* =========================== M8 =========================== */
m8:{
  gram:[
    { t:"① 감탄문은 What과 How 두 가지",
      p:"**What + a + 형용사 + 명사!**(What a beautiful day!)는 명사가 중심일 때, **How + 형용사!**(How beautiful!)는 형용사가 중심일 때 써요. How a beautiful day(×)처럼 how 뒤에 a를 붙이지 않도록 주의하세요.",
      ex:[["What a beautiful day!","정말 아름다운 날이에요!"],["How beautiful!","정말 아름다워요!"],["How nice the music is!","음악이 정말 좋네요!"]] },
    { t:"② 감탄문의 어순",
      p:"What 감탄문은 What + a/an + 형용사 + 명사 + (주어+동사)! 순서예요. What a kind girl she is!처럼 주어와 동사를 뒤에 붙이면 더 완전한 문장이 됩니다.",
      ex:[["What a funny cat (it is)!","정말 웃긴 고양이야!"],["What a great musical it was!","정말 멋진 뮤지컬이었어!"]] },
    { t:"③ 명령문은 주어 없이 동사원형으로 시작",
      p:"'~해라'라고 말할 때는 you를 쓰지 않고 동사원형으로 시작해요. Be careful.(조심해) Sit down.(앉아) Please가 붙으면 공손해지고, 부정 명령은 Don't + 동사원형이에요.",
      ex:[["Be careful!","조심해!"],["Listen to me.","내 말 들어."],["Don't run here.","여기서 뛰지 마."]] },
    { t:"④ Please의 위치",
      p:"Please는 문장 앞이나 뒤에 와요. Please sit down. / Sit down, please. 둘 다 맞아요. please you sit down(×)처럼 you를 넣지 않습니다.",
      ex:[["Please be quiet.","조용히 해 주세요"],["Open the window, please.","창문 좀 열어 주세요"]] }
  ],
  tbl:{ cap:"감탄문 · 명령문 한눈에",
    head:["종류","공식","예문","뜻"],
    rows:[["감탄 (명사)","What + a/an + 형용사 + 명사!","What a nice day!","정말 좋은 날이야!"],
          ["감탄 (형용사)","How + 형용사 (+ 주어 + 동사)!","How nice!", "정말 좋다!"],
          ["명령 (긍정)","동사원형 ~","Be careful.","조심해"],
          ["명령 (부정)","Don't + 동사원형 ~","Don't run.","뛰지 마"],
          ["공손한 명령","Please + 동사원형","Please sit down.","앉아 주세요"]] },
  flow:{ cap:"감탄문 고르기", steps:["명사가 중심? → What a + 형용사 + 명사!","형용사만? → How + 형용사!"],
    note:"How 뒤에 a를 쓰지 않아요 (How a nice day ×)" },
  drill:[
    {k:"빈칸", q:"___ a beautiful day!   ( What / How )", lines:1},
    {k:"빈칸", q:"___ nice the music is!   ( What / How )", lines:1},
    {k:"어순", q:"careful / be / !   → 명령문을 만드세요.", lines:1},
    {k:"고치기", q:"How a beautiful day!", lines:1},
    {k:"고치기", q:"You be quiet, please.", lines:1},
    {k:"영작", q:"조용히 해 주세요. (quiet)", lines:2}
  ]
},

/* =========================== M9 =========================== */
m9:{
  gram:[
    { t:"① to부정사는 'to + 동사원형'",
      p:"to 뒤에 동사를 원형 그대로 쓰면 '~하는 것, ~하기 위해'라는 뜻이 돼요. want, hope, plan, decide, learn 뒤에 잘 옵니다. want playing(×) → **want to play**(○).",
      ex:[["I want to play Roblox.","나는 로블록스를 하고 싶어요"],["She wants to be a singer.","그녀는 가수가 되고 싶어 해요"]] },
    { t:"② 주어가 he/she면 want가 wants로",
      p:"to부정사는 변하지 않지만 **앞의 본동사**는 주어에 따라 변해요. She want to go(×) → She **wants** to go(○). 이때 -s는 want에만 붙고 to go에는 붙지 않아요.",
      ex:[["He wants to study English.","그는 영어를 공부하고 싶어 해요"],["They want to go home.","그들은 집에 가고 싶어 해요"]] },
    { t:"③ '~하기 위해'의 to부정사",
      p:"목적을 말할 때도 to부정사를 써요. I went to the store to buy milk.(우유를 사러 가게에 갔다) 이때 '~하러'는 to + 동사원형이지 for to가 아니에요.",
      ex:[["I went out to buy snacks.","간식을 사러 나갔어요"],["She studies to be a doctor.","그녀는 의사가 되려고 공부해요"]] },
    { t:"④ to부정사를 쓰는 대표 동사",
      p:"want, hope, plan, decide, need, learn, try, promise는 뒤에 to부정사가 와요. enjoy, finish, stop은 to부정사가 아니라 -ing가 와요(m10에서 배워요).",
      ex:[["I hope to see you again.","다시 만나길 바라요"],["We decided to go home.","우리는 집에 가기로 했어요"]] }
  ],
  tbl:{ cap:"to부정사 vs 동명사 (-ing) — 뒤에 무엇이 올까?",
    head:["동사","뒤에 오는 모양","예문"],
    rows:[["want / hope / plan","to + 동사원형","I want to go."],
          ["decide / learn / try","to + 동사원형","I decided to study."],
          ["enjoy / finish / stop","동사-ing","I enjoy playing."],
          ["like / love / hate","둘 다 가능","I like to play / playing."],
          ["go (활동)","-ing (go shopping)","I go swimming."]] },
  flow:{ cap:"'~하고 싶다' 문장 공식", steps:["주어","+ want(s)","+ to + 동사원형","+ 나머지"],
    note:"주어가 he/she/it이면 wants · to 뒤 동사는 절대 변하지 않아요" },
  drill:[
    {k:"빈칸", q:"I want ___ ( go ) home now.", lines:1},
    {k:"빈칸", q:"She wants ___ ( be ) a singer.", lines:1},
    {k:"어순", q:"to / English / study / I / want   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"I want playing Roblox with my friends.", lines:1},
    {k:"고치기", q:"I went to the store for to buy milk.", lines:1},
    {k:"영작", q:"나는 뮤지컬 배우가 되고 싶어요. (musical actor)", lines:2}
  ]
},

/* =========================== M10 =========================== */
m10:{
  gram:[
    { t:"① 동명사는 '동사 + -ing'가 명사처럼 쓰이는 것",
      p:"동사를 -ing 모양으로 바꾸면 '~하는 것'이라는 명사가 돼요. 문장의 주어도 되고(Swimming is fun.), 동사 뒤 목적어도 됩니다(I enjoy swimming).",
      ex:[["Swimming is fun.","수영은 재미있어요 (주어)"],["I enjoy swimming.","나는 수영하는 것을 즐겨요 (목적어)"]] },
    { t:"② enjoy 뒤에는 반드시 -ing",
      p:"enjoy, finish, stop, mind는 뒤에 to부정사가 아니라 **-ing**가 와요. enjoy to swim(×) → enjoy swimming(○). 이 네 동사는 묶어서 외우면 좋아요.",
      ex:[["I enjoy playing Roblox.","나는 로블록스 하는 걸 즐겨요"],["She enjoys singing.","그녀는 노래 부르는 걸 즐겨요"]] },
    { t:"③ '~하러 가다'는 go + -ing",
      p:"go shopping, go swimming, go camping처럼 활동을 하러 간다는 뜻은 go + -ing로 말해요. go to shopping(×)이 아니에요.",
      ex:[["I go shopping on weekends.","주말에 쇼핑하러 가요"],["We went swimming yesterday.","어제 수영하러 갔어요"]] },
    { t:"④ -ing 철자 규칙은 현재진행형과 같아요",
      p:"make → making, run → running, lie → lying처럼 e를 떼거나 자음을 한 번 더 붙이는 규칙이 현재진행형(e4)과 똑같아요. 한 번 익혀 두면 두 곳에서 다 써요.",
      ex:[["make → making","e를 떼고"],["run → running","자음 한 번 더"]] }
  ],
  tbl:{ cap:"동명사를 쓰는 대표 동사",
    head:["동사","뜻","예문"],
    rows:[["enjoy","즐기다","I enjoy reading."],
          ["finish","끝내다","I finished doing my homework."],
          ["stop","그만두다","Stop talking, please."],
          ["like / love","좋아하다","I like drawing."],
          ["go","~하러 가다","I go swimming."]] },
  flow:{ cap:"동명사 문장 공식", steps:["주어(동사-ing)","+ 동사","+ 나머지"],
    note:"Swimming is fun. / I enjoy playing. / I go shopping. — enjoy·finish·stop 뒤에는 꼭 -ing" },
  drill:[
    {k:"빈칸", q:"I enjoy ___ ( play ) Roblox after school.", lines:1},
    {k:"빈칸", q:"She enjoys ___ ( sing ) musical songs.", lines:1},
    {k:"어순", q:"is / swimming / fun / very   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"I enjoy to read books.", lines:1},
    {k:"고치기", q:"He enjoy playing the piano.", lines:1},
    {k:"영작", q:"나는 주말에 쇼핑하는 것을 좋아해요. (go shopping)", lines:2}
  ]
},

/* =========================== M11 =========================== */
m11:{
  gram:[
    { t:"① because는 이유, when은 때",
      p:"because + 문장은 '왜냐하면 ~때문에', when + 문장은 '~할 때'예요. 두 접속사가 있으면 문장 두 개를 이어 길게 말할 수 있어요. because 뒤에는 반드시 **주어 + 동사**가 있는 문장이 와요.",
      ex:[["I was late because the bus was slow.","버스가 느려서 늦었어요"],["When I got home, I did my homework.","집에 왔을 때 숙제를 했어요"]] },
    { t:"② because so를 같이 쓰지 않아요",
      p:"한국어 '~해서 그래서'를 그대로 옮기면 because so가 되는데, 영어에서는 둘 중 하나만 써요. I like winter because so I can see snow(×) → because I can see snow(○) 또는 so I can see snow(○).",
      ex:[["I like winter because I can see snow.","눈을 볼 수 있어서 겨울을 좋아해요"]] },
    { t:"③ when 절에서는 미래를 현재형으로",
      p:"when으로 시작하는 절 안에서는 will을 쓰지 않아요. When I will get home(×) → **When I get home**(○). 미래의 일이지만 시간을 말하는 절은 현재형으로 씁니다.",
      ex:[["When I get home, I will call you.","집에 도착하면 전화할게요"]] },
    { t:"④ 접속사가 이끄는 절의 순서는 자유로워요",
      p:"Because I was sick, I stayed home. / I stayed home because I was sick. 둘 다 맞아요. 다만 Because로 시작한 절 뒤에는 쉼표(,)를 찍는 것이 자연스러워요.",
      ex:[["Because I was sick, I stayed home.","아파서 집에 있었어요"],["I stayed home because I was sick.","같은 뜻, 순서만 다름"]] }
  ],
  tbl:{ cap:"이유·때를 이어 주는 접속사",
    head:["접속사","뜻","뒤에 오는 것","예문"],
    rows:[["because","왜냐하면","주어 + 동사 (문장)","because it was fun"],
          ["when","~할 때","주어 + 동사 (문장)","when I was seven"],
          ["so","그래서","주어 + 동사 (문장)","so I ran home"],
          ["and / but","그리고 / 하지만","문장 또는 말","and I was happy"]] },
  flow:{ cap:"문장 두 개 잇기", steps:["① 첫 문장","② because / when","③ 두 번째 문장"],
    note:"because so는 함께 쓰지 않아요 · when 절 안에는 will을 쓰지 않아요" },
  drill:[
    {k:"빈칸", q:"I was late ___ the bus was slow.   ( because / when )", lines:1},
    {k:"빈칸", q:"___ I got home, I did my homework.   ( Because / When )", lines:1},
    {k:"어순", q:"because / happy / I / am / you / here / are   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"When I will get home, I will call you.", lines:1},
    {k:"고치기", q:"I like winter because so I can see snow.", lines:1},
    {k:"영작", q:"나는 아파서 학교에 가지 않았어요.", lines:2}
  ]
},

/* =========================== M12 =========================== */
m12:{
  gram:[
    { t:"① 시제를 한 문장 안에서 섞지 않아요",
      p:"과거를 말하다가 현재형으로 돌아오면 듣는 사람이 헷갈려요. Last year I go(×) → Last year I **went**(○). 시간 표현(yesterday, last year, next week)과 동사 시제를 항상 짝지어 확인하세요.",
      ex:[["Last year I went to Jeju.","작년에 제주에 갔어요"],["Next summer I will go again.","내년 여름에 다시 갈 거예요"]] },
    { t:"② 현재 · 과거 · 미래를 한 문단으로",
      p:"1분 스피킹의 기본 구조는 ① 지금 나는(현재) ② 예전에 나는(과거) ③ 앞으로 나는(미래)이에요. 이 세 줄기만 있으면 어떤 질문에도 30초는 말할 수 있어요.",
      ex:[["Now I am twelve. Last year I was eleven. Next year I will be thirteen.","현재·과거·미래 3문장"]] },
    { t:"③ 조동사 + 연결어로 문장 늘리기",
      p:"can, have to, should, want to에 because, when, and를 붙이면 문장이 확 길어져요. She can speak English because she studies every day.처럼 '주장 + 이유' 구조를 만들어 보세요.",
      ex:[["I study English because I want to travel.","여행하고 싶어서 영어를 공부해요"]] },
    { t:"④ 1분 말하기 순서 (이 순서를 외우세요)",
      p:"① 인사·주제 ② 지금(현재형) ③ 예전(과거형) ④ 앞으로(미래) ⑤ 마무리 한 문장. 말하는 도중 막히면 because로 이유를 붙이면 시간이 벌어져요.",
      ex:[["Hi, I'm Yuni. I love musicals.","① 인사·주제"],["Last year I saw Golden World.","③ 과거"]] }
  ],
  tbl:{ cap:"18강 핵심 문법 총정리",
    head:["문법","공식","예문"],
    rows:[["be동사","I am / she is","I am twelve."],
          ["일반동사","he/she + -s","She plays Roblox."],
          ["과거","동사-ed / 불규칙","I went to school."],
          ["미래","will / be going to + 원형","I will go."],
          ["조동사","can / must / should + 원형","I can swim."],
          ["to부정사·동명사","want to / enjoy -ing","I enjoy singing."]] },
  flow:{ cap:"1분 스피킹 5단계", steps:["① 인사·주제","② 현재","③ 과거","④ 미래","⑤ 마무리"],
    note:"막히면 because로 이유를 붙이면 문장이 길어져요" },
  drill:[
    {k:"빈칸", q:"Yesterday I ___ ( see ) a musical, and next week I ___ ( see ) another one.", lines:1},
    {k:"빈칸", q:"I ___ ( be ) twelve now, and I ___ ( be ) thirteen next year.", lines:1},
    {k:"어순", q:"because / English / study / I / want to / travel   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"Last year I go to Jeju and I will go again next summer.", lines:1},
    {k:"고치기", q:"She can to speak English very well.", lines:1},
    {k:"영작", q:"나의 꿈은 뮤지컬 배우가 되는 것이고, 그래서 나는 매일 영어를 공부해요.", lines:2}
  ]
}

};

/* ============================================================
   뒷면 실전 문제 10문항 확장
   기존 6문항(빈칸2 · 어순1 · 고치기2 · 영작1)에 강별 4문항을 더해
   빈칸 3 · 어순 2 · 고치기 3 · 영작 2 = 10문항이 되게 한다.
   (정답은 쓰지 않는다 — 수업에서 함께 확인)
   ============================================================ */
window.PLAN_EXTRA_MORE = {
  e1:[
    {k:"빈칸", q:"They ___ my classmates.   ( am / is / are )", lines:1},
    {k:"어순", q:"busy / my / is / very / mom   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"She am a middle school student.", lines:1},
    {k:"영작", q:"내 친구는 지금 학교에 있어요. (at school)", lines:2}
  ],
  e2:[
    {k:"빈칸", q:"He ___ ( study ) English every evening.", lines:1},
    {k:"어순", q:"every / play / I / Roblox / day   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"My mom watch TV every night.", lines:1},
    {k:"영작", q:"나는 보통 저녁에 영어를 공부해요. (usually)", lines:2}
  ],
  e3:[
    {k:"빈칸", q:"She has ___ umbrella and ___ old book.   ( a / an )", lines:1},
    {k:"어순", q:"any / I / don't / have / homework / today   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"I have much friends in my class.", lines:1},
    {k:"영작", q:"우리 집에는 책이 많이 있어요. (many books)", lines:2}
  ],
  e4:[
    {k:"빈칸", q:"They ___ ___ ( run ) in the park now.", lines:1},
    {k:"어순", q:"raining / it / is / now / outside   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"She is runing to the gate.", lines:1},
    {k:"영작", q:"지금 아빠는 거실에서 TV를 보고 있어요. (watch TV)", lines:2}
  ],
  e5:[
    {k:"빈칸", q:"___ is your favorite singer?   ( Who / Where )", lines:1},
    {k:"어순", q:"you / how / school / go / do / to / ?   → 질문을 만드세요.", lines:1},
    {k:"고치기", q:"Where you do live?", lines:1},
    {k:"영작", q:"너는 몇 시에 일어나니? (what time / get up)", lines:2}
  ],
  e6:[
    {k:"빈칸", q:"We ___ ___ wear a helmet at the pool.   ( have to )", lines:1},
    {k:"어순", q:"can / she / the / play / piano   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"He can to ride a bike.", lines:1},
    {k:"영작", q:"나는 오늘 숙제를 안 해도 돼요. (don't have to)", lines:2}
  ],
  m1:[
    {k:"빈칸", q:"She ___ very shy, but she ___ dancing.   ( is / likes )", lines:1},
    {k:"어순", q:"like / I / don't / math   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"My dad is work at a hospital.", lines:1},
    {k:"영작", q:"나는 축구를 좋아하지만 잘하지는 못해요. (be good at)", lines:2}
  ],
  m2:[
    {k:"빈칸", q:"Last night, I ___ ( eat ) dinner with my family.", lines:1},
    {k:"어순", q:"did / go / where / you / yesterday / ?   → 질문을 만드세요.", lines:1},
    {k:"고치기", q:"She didn't watched the movie last night.", lines:1},
    {k:"영작", q:"어제 나는 도서관에서 책을 읽었어요. (read)", lines:2}
  ],
  m3:[
    {k:"빈칸", q:"We ___ ___ ___ visit my grandma this weekend.   ( be going to )", lines:1},
    {k:"어순", q:"I / won't / forget / my / promise   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"She is going to plays the piano tonight.", lines:1},
    {k:"영작", q:"나는 내일 친구들과 영화를 볼 거예요. (watch a movie)", lines:2}
  ],
  m4:[
    {k:"빈칸", q:"My birthday is ___ April.   ( at / on / in )", lines:1},
    {k:"어순", q:"by / I / school / go / to / bus   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"I will meet you at Sunday morning.", lines:1},
    {k:"영작", q:"나는 아빠와 함께 버스를 타고 학교에 가요. (with my dad / by bus)", lines:2}
  ],
  m5:[
    {k:"빈칸", q:"This musical is ___ than the movie.   ( interesting )", lines:1},
    {k:"어순", q:"the / she / is / tallest / in / our / class   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"My bag is more heavy than yours.", lines:1},
    {k:"영작", q:"겨울이 여름보다 더 좋아요. (better)", lines:2}
  ],
  m6:[
    {k:"빈칸", q:"Students ___ be quiet in the library.   ( must / should to )", lines:1},
    {k:"어순", q:"should / you / more / water / drink   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"You must to finish your homework first.", lines:1},
    {k:"영작", q:"너는 일찍 자는 게 좋아요. (go to bed early)", lines:2}
  ],
  m7:[
    {k:"빈칸", q:"These shoes are ___ .   ( my / mine )", lines:1},
    {k:"어순", q:"by / I / made / it / myself   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"Her is my best friend.", lines:1},
    {k:"영작", q:"이것은 나의 가방이고, 저것은 너의 가방이에요. (mine / yours)", lines:2}
  ],
  m8:[
    {k:"빈칸", q:"___ delicious the pizza is!   ( What / How )", lines:1},
    {k:"어순", q:"don't / the / run / in / hall / !   → 명령문을 만드세요.", lines:1},
    {k:"고치기", q:"What a amazing musical it was!", lines:1},
    {k:"영작", q:"정말 무거운 책상이에요! (What a ~!)", lines:2}
  ],
  m9:[
    {k:"빈칸", q:"I hope ___ ( see ) you again soon.", lines:1},
    {k:"어순", q:"easy / this / is / to / read / book   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"She wants to being a teacher.", lines:1},
    {k:"영작", q:"나는 영어를 잘하기 위해 매일 공부해요. (to speak English well)", lines:2}
  ],
  m10:[
    {k:"빈칸", q:"She is good at ___ ( draw ) pictures.", lines:1},
    {k:"어순", q:"going / we / are / swimming / tomorrow   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"I like to going shopping with my mom.", lines:1},
    {k:"영작", q:"나는 노래 부르는 것을 아주 좋아해요. (love singing)", lines:2}
  ],
  m11:[
    {k:"빈칸", q:"I stayed home ___ it was raining.   ( because / when )", lines:1},
    {k:"어순", q:"when / I / am / happy / I / listen to / music   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"Because I was tired, so I went to bed early.", lines:1},
    {k:"영작", q:"나는 여름을 좋아해요, 왜냐하면 수영을 할 수 있기 때문이에요. (because)", lines:2}
  ],
  m12:[
    {k:"빈칸", q:"I ___ ( be ) good at English now, and I ___ ( be ) better next year.", lines:1},
    {k:"어순", q:"to / I / want / travel / around / the world   → 문장을 만드세요.", lines:1},
    {k:"고치기", q:"She can sings very well because she practice every day.", lines:1},
    {k:"영작", q:"나는 어제 뮤지컬을 봤고, 다음 주에는 친구와 영화를 볼 거예요.", lines:2}
  ]
};

/* 기존 drill 뒤에 붙여 강별 10문항으로 만든다 (순서: 빈칸·어순·고치기·영작 묶음 유지) */
(function(){
  var M = window.PLAN_EXTRA_MORE, P = window.PLAN_EXTRA;
  if(!M || !P) return;
  Object.keys(M).forEach(function(k){
    var L = P[k]; if(!L) return;
    L.drill = (L.drill || []).concat(M[k]);
  });
})();
