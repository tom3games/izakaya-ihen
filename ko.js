// 深夜の居酒屋 異変探し: 韓国語（2026-12-02）。IH_DATA に ko を足す（既存の ja / en は触らない）
;(function () {
  const D = window.IH_DATA
  const ANOM = {
    chips: '감자칩 봉지', ball: '방석이 짐볼', kotatsu: '다다미 좌석에 코타쓰', rice: '카운터에 밥솥', xmas: '초롱이 크리스마스 전구', unicycle: '외발자전거가 혼자 달린다',
    stare: '단골들이 전부 이쪽을 보고 있다', moai: '다다미 좌석에 머리띠 맨 모아이', roomba: '마네키네코를 태운 청소 로봇', cake: '회 접시에 쇼트케이크', tapioca: '맥주잔에 타피오카',
    wataame: '꼬치에 솜사탕', mic: '노래방 마이크', goldfish: '맥주잔에서 금붕어가 헤엄친다', magonote: '젓가락통에 효자손', uranai: '화장실 팻말이 “점집”', cupmen: '메뉴판에 “컵라면 1,200엔”',
    takoyaki: '가정용 타코야키 기계', petcase: '냉장 쇼케이스에 차 페트병뿐', conbini: '점장 앞치마가 편의점풍', fork: '젓가락통에 포크와 빨대', dagashi: '기본 안주가 불량식품',
    peas: '풋콩이 완두콩', ketchup: '간장병에 케첩', dango: '닭꼬치가 삼색 경단', juice: '맥주 서버에 주스 라벨',
  }
  for (const a of D.ANOM) a.ko = ANOM[a.id]
  const RK = [
    ['해고', '너 계속 폰만 봤지? 내일부터 나오지 마.'],
    ['연수\n필요', '가게 안 제대로 봤어? 감자칩 놓여 있었어.'],
    ['합격', '꽤 잘 보잖아. 내일도 부탁해.'],
    ['정식\n채용', '다 알아챘어? 내일부터 점장 해.'],
  ]
  D.RANKS.forEach((r, i) => { r.st.ko = RK[i][0]; r.cmt.ko = RK[i][1] })
  const OT = [
    ['하루만 직업 체험 이자카야 홀', '왜인지 외발자전거로 생맥주를 나른다'],
    ['하루만 직업 체험 터키 아이스크림 가게', '아이스크림을 주는 척하고, 안 준다'],
    ['방귀 인랑', '코타쓰에서 몰래 방귀'],
    ['밀실 방귀 선수권', '엘리베이터에서 안 들키고 방귀'],
  ]
  D.others.forEach((g, i) => { g.ko = OT[i][0]; g.dk = OT[i][1] })
  D.T.ko = {
    title: '심야의 이자카야 이변 찾기',
    badge: '폐점 후 순찰 알바', logo: '심야의 이자카야<br><b>이변 찾기</b>', start: '순찰하러 가기', how: '게임 방법', back: '돌아가기',
    bossName: '점장', lead: '문 닫기 전에 가게 안 한 바퀴 돌아봐. 이자카야에 있을 리 없는 물건이 있으면 손가락으로 가리켜서 알려줘.',
    howT: '게임 방법',
    how1: '폐점 후의 가게를 <b>안쪽 화장실</b>까지 돌아보고 <b>카운터로 돌아온다</b>',
    how2: '이자카야인데 <b>이상한 물건</b>이 있으면 <b>탭해서 신고</b>. 아무것도 없는 밤도 있다',
    how3: '아무것도 없는 곳을 신고하면 <b>오신고</b>. 7밤을 돌면 동이 튼다. 급여 명세서가 나온다',
    fwd: '앞으로', backS: '뒤로', turn: '돌아보기', lookL: '왼쪽', lookR: '오른쪽',
    tutGo: '앞으로를 누르고 있는 동안만 걷는다', tutGoPC: '↑키로 걷는다', tutLook: '화면을 쓸면 둘러볼 수 있다', tutLookPC: '드래그나 ← →로 둘러본다',
    tutNormal: '이게 평소 가게. 잘 봐 둬', tutTurn: '돌아서 카운터로', tutTurnPC: '스페이스로 돌아본다', tutBack: '카운터로 돌아가 보고',
    tutTap: '이상한 물건을 탭', tutTapPC: '이상한 물건을 클릭',
    found: '이변 있음', wrong: '오신고', again: '이미 표시함', tag: '이변 있음',
    goFar: '안쪽 화장실까지 보고 와',
    nightStart: ['순찰 부탁해', '한 번 더 부탁해', '…부탁해', '부탁 부탁 부탁'],
    askReport: '어땠어?',
    ok: '좋아', okNone: '아무것도 없었어. 좋아', missT: '놓침', wrongT: '오신고',
    foundN: '{F}/{N}개 발견', missOne: '“{A}” 놓침', wrongN: '오신고 {W}회',
    clock: '{H}:00', dawn: '동틀 녘', dawnSub: '수고했어',
    job: '폐점 후 순찰', series: '심야의 이자카야 이변 찾기', who: '심야 알바 님',
    pFound: '이변 수당', pFoundN: '{N}개', dMiss: '놓침', dMissN: '{N}개', dWrong: '오신고', dWrongN: '{N}회',
    footer: 'tom3games.github.io/izakaya-ihen',
    again2: '한 밤 더', toTitle: '타이틀', save: '명세서 저장', xPost: '포스트', more: '다른 바보 게임', moreS: '다른 게임', moreT: '다른 바보 게임', close: '닫기',
    share: '심야의 이자카야에서 이변을 {F}개 찾았다【{S}】 #이변찾기 #공포게임 #바보게임',
    loading: '불러오는 중…',
  }
})()
