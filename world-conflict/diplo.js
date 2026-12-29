/* ═══════════════════════════════════════════════════════════
   외교 배틀 (4차시) — 나라 대표가 되어 주장 카드로 맞붙고, 협상으로 합의하기
   학생용(index.html)과 진행판(teacher.html)이 같이 써요. shared.js 다음에 불러와야 해요.
   ═══════════════════════════════════════════════════════════ */
window.DIPLO = (function () {
  'use strict';
  const W = window.WR, esc = W.esc;
  const C = { IN: '#e39b3d', PK: '#2f8f5b', CN: '#c8453a', PH: '#2f7fb8', RU: '#7a5fa8', JP: '#5b8bd6', TW: '#a3a8ad', OLD: '#b08d57' };

  /* 대표 인물 — 실존 인물이 아닌 가상의 외교관 */
  const CHARS = {
    arjun: { name: '아르준', country: '인도', color: C.IN, img: 'img/char_arjun.png', flag: 'in' },
    aisha: { name: '아이샤', country: '파키스탄', color: C.PK, img: 'img/char_aisha.png', flag: 'pk' },
    lin:   { name: '린', country: '중국', color: C.CN, img: 'img/char_lin.png', flag: 'cn' },
    maria: { name: '마리아', country: '필리핀', color: C.PH, img: 'img/char_maria.png', flag: 'ph' },
    ivan:  { name: '이반', country: '러시아', color: C.RU, img: 'img/char_ivan.png', flag: 'ru' },
    yuki:  { name: '유키', country: '일본', color: C.JP, img: 'img/char_yuki.png', flag: 'jp' }
  };

  /* 지도 위 표시용 모양 */
  const KASH = [[73.0, 34.6], [73.6, 36.3], [74.6, 37.0], [75.8, 36.9], [77.0, 35.9], [78.4, 35.6], [79.6, 35.5], [80.3, 34.3], [79.4, 32.9], [78.6, 32.6], [75.8, 32.3], [74.6, 32.6], [73.8, 33.3], [73.4, 34.0]];
  const LOC = [[74.5, 32.85], [74.1, 33.5], [73.9, 34.2], [74.3, 34.6], [75.0, 34.75], [75.8, 34.75], [76.4, 34.9], [77.0, 35.4]];
  const INDUS = [[80.5, 31.2], [79.0, 32.7], [77.6, 34.15], [76.0, 34.8], [74.7, 35.8], [73.4, 35.0], [72.6, 34.0], [71.6, 32.7], [70.9, 30.5], [69.4, 28.2], [68.3, 25.5], [67.6, 24.2]];
  const NINE = [[108.3, 17.8], [109.6, 14.5], [109.8, 11], [109.3, 7.5], [111.8, 4.3], [114.3, 4.4], [116.2, 7.3], [118.2, 10.4], [119.2, 14.2], [119.4, 17.8], [120.8, 21.2]];
  const KURIL = [{ at: [147.95, 45.0], r: [1.15, .22], rot: -38, n: '에토로후' }, { at: [145.95, 44.05], r: [.75, .17], rot: -40, n: '구나시리' }, { at: [146.75, 43.8], r: [.22, .09], rot: -30, n: '시코탄' }, { at: [145.85, 43.45], r: [.2, .08], rot: -30, n: '하보마이' }];

  /* ───────── 분쟁 4개 ───────── a = 먼저 나오는 나라, b = 상대 나라 */
  const CASES = [
    { id: 'kash', main: true, name: '카슈미르', title: '외교 배틀: 카슈미르', a: 'arjun', b: 'aisha', peaceName: '카슈미르 사람들 평화 지수',
      story: [
        { map: { v: [76, 28, 42], hl: [['356', C.IN], ['586', C.PK]], reg: { pts: KASH, pulse: 1 }, lab: [[79, 22, '인도'], [68.5, 28.5, '파키스탄'], [76.3, 36.3, '카슈미르']] },
          s: ["얘들아, 이 산 좀 봐. 예쁘지? 그런데 이 땅 하나 때문에 두 나라가 <b>80년 가까이</b> 싸우고 있어. 전쟁까지 여러 번 했어.", "땅 이름은 <b>카슈미르</b>. 싸우는 나라는 <b>인도</b>와 <b>파키스탄</b>. 도대체 왜 이렇게까지 싸우는 걸까? 처음부터 말해 줄게."] },
        { map: { v: [78, 25, 46], hl: [['356', C.OLD], ['586', C.OLD], ['050', C.OLD]], lab: [[78.5, 21, '영국의 지배를 받던 땅']] },
          s: ["원래 인도와 파키스탄은 따로 있던 나라가 아니야. 둘 다 <b>영국</b>이 지배하던 한 땅이었어.", "거기에는 <b>힌두교</b>를 믿는 사람과 <b>이슬람교</b>를 믿는 사람이 같이 살았어. 그런데 1947년, 영국이 떠나. 그러면서 이 큰 땅이 둘로 갈라져."] },
        { map: { v: [78, 25, 46], hl: [['356', C.IN], ['586', C.PK], ['050', C.PK]], lab: [[79, 21, '인도'], [68.5, 28.5, '파키스탄'], [90.4, 26.4, '동파키스탄'], [90.4, 21.6, '지금의 방글라데시']] },
          s: ["나누는 기준이 뭐였는지 알아? <b>종교</b>였어. 힌두교가 많은 곳은 <b>인도</b>, 이슬람교가 많은 곳은 <b>파키스탄</b>.", "하루아침에 내 동네가 다른 나라가 된 거야. 천만 명이 넘는 사람이 짐을 싸서 떠났고, 길에서 큰 충돌이 일어나 많은 사람이 목숨을 잃었어."] },
        { map: { v: [76.2, 34.2, 13], hl: [['356', C.IN], ['586', C.PK]], reg: { pts: KASH, pulse: 1 }, mark: [{ k: 'crown', at: [74.8, 34.1] }], lab: [[76.6, 36.4, '카슈미르'], [78.6, 31.6, '인도'], [71.6, 33.2, '파키스탄']] },
          s: ["그런데 카슈미르가 문제였어. 여기는 왕이 있어서, 왕이 어느 나라로 갈지 골라야 했거든.", "여기서 꼬여. 사는 사람들은 대부분 <b>이슬람교</b>인데, 왕은 <b>힌두교</b>야. 왕은 결정을 못 하고 계속 미뤄.", "그러다 파키스탄 쪽에서 무장한 사람들이 쳐들어와. 깜짝 놀란 왕은 인도에 말해. “군대 좀 보내 주세요!” 인도의 대답은 이랬어. “그럼 먼저 인도에 들어온다고 서명해요.”", "왕은 결국 <b>서명</b>했어. 이 종이 한 장 때문에 지금까지 싸우는 거야.", ["a", "왕이 직접 서명했잖아. 그럼 카슈미르는 인도 땅이지!"], ["b", "잠깐, 거기 사는 사람들한테는 물어봤어? 대부분 이슬람교를 믿는데?"]] },
        { map: { v: [76.2, 34.2, 13], hl: [['356', C.IN], ['586', C.PK]], reg: { pts: KASH }, line: [{ pts: LOC, color: '#fff7e6', dash: 1, w: 2.4 }], lab: [[74.6, 36.0, '파키스탄이 관리'], [77.4, 33.3, '인도가 관리'], [75.9, 35.05, '— 멈춘 자리의 선 —']] },
          s: ["둘 다 안 물러나. 그래서 진짜로 전쟁이 났어. 유엔이 나서서 겨우 멈췄고, 멈춘 자리에 선을 하나 그었어.", "그 선이 지금도 있어. 카슈미르는 그때부터 <b>둘로 갈라져</b> 있어. 유엔은 “주민들이 투표로 정하자”고 했는데, 그 투표는 아직도 못 했어.", "그런데 이제 <b>누가 이 문제를 풀지</b>를 두고도 싸워. 1972년에 두 나라가 “우리끼리 대화로 풀자”고 약속했거든.", ["a", "약속했잖아. 유엔은 빠지고 우리 둘이서 정하자."], ["b", "둘이서는 계속 못 풀었잖아. 유엔이 도와줘야 해."]] },
        { map: { v: [76.2, 34.2, 13], hl: [['356', C.IN], ['586', C.PK]], reg: { pts: KASH }, line: [{ pts: LOC, color: '#fff7e6', dash: 1, w: 2.4 }], mark: [{ k: 'boom', at: [74.1, 33.5] }, { k: 'boom', at: [74.3, 34.6], d: .5 }, { k: 'boom', at: [75.8, 34.75], d: 1 }, { k: 'boom', at: [76.9, 35.3], d: 1.5 }] },
          s: ["그 뒤로도 또 싸웠어. 그러다 1998년, 두 나라가 같은 달에 <b>핵무기</b> 실험을 해. 이제 여기서 총소리가 나면 전 세계가 긴장해."] },
        { map: { v: [73, 30, 22], hl: [['356', C.IN], ['586', C.PK]], reg: { pts: KASH }, line: [{ pts: INDUS, color: '#4aa3ff', w: 3.4, flow: 1 }], lab: [[70.2, 27.6, '인더스강'], [77.5, 28, '인도'], [67, 30.5, '파키스탄']] },
          s: ["여기서 끝이 아니야. <b>물</b> 이야기도 있어. 강물이 인도 쪽을 먼저 지나서 파키스탄으로 내려가. 인도가 위에서 막으면 파키스탄은 농사를 못 지어.", "그래서 1960년에 약속했어. “인도는 파키스탄으로 가는 강물을 함부로 막지 않는다.” 전쟁을 하면서도 이 약속만큼은 지켰어.", "그런데 2025년, 카슈미르에 놀러 온 관광객 <b>26명</b>이 총에 맞아 숨졌어. 인도는 화가 나서 말해. “파키스탄이 도운 거지? 그럼 <b>강물 약속도 이제 안 지켜.</b>”", ["b", "우리가 한 거 아니야! 그리고 물을 막으면 우리는 뭘 먹고 살아?"], ["a", "공격부터 멈춰. 그 전에는 약속 못 지켜."]] },
        { map: { v: [76, 28, 42], hl: [['356', C.IN], ['586', C.PK]], reg: { pts: KASH, pulse: 1 } }, end: 1,
          s: ["자, 이제 너희 차례야. 한 명은 인도 대표 <b>아르준</b>, 한 명은 파키스탄 대표 <b>아이샤</b>.", "80년 동안 어른들도 못 푼 문제야. 말싸움에서 이기는 것도 좋지만, 끝내 합의를 못 하면 카슈미르 사람들은 내일도 불안하게 살아야 해."] }
      ],
      quiz: { q: '두 나라가 카슈미르를 “우리 땅”이라고 말하는 까닭을 바르게 짝지은 것은?',
        ok: '인도: 왕이 인도에 들어간다고 서명했다 / 파키스탄: 사람들 대부분이 이슬람교를 믿는다',
        no: ['인도: 사람들 대부분이 힌두교를 믿는다 / 파키스탄: 왕이 서명했다', '인도: 영국이 선물로 줬다 / 파키스탄: 유엔이 선물로 줬다', '두 나라 모두: 카슈미르에서 석유가 나와서'] },
      brief: {
        a: ['1947년 카슈미르 왕이 인도에 들어온다고 서명했어.', '1972년에 두 나라가 대화로 풀기로 약속했어.', '카슈미르에서 일어나는 공격을 먼저 멈춰야 해.'],
        b: ['카슈미르 사람들은 대부분 이슬람교를 믿어.', '카슈미르 사람들이 투표로 정하게 해야 해.', '강물을 막으면 우리 국민이 힘들어.'] },
      claims: {
        a: [{ id: 'a1', t: '1947년 카슈미르 왕이 인도에 들어온다는 문서에 서명했어. 그러니까 인도 땅이야.', r: 'rb1' },
            { id: 'a2', t: '1972년에 두 나라가 대화로 풀기로 약속했어. 그러니까 유엔 말고 우리 둘이서 정하자.', r: 'rb2' },
            { id: 'a3', t: '파키스탄 쪽 무장 세력 때문에 카슈미르에서 공격이 일어나.', r: 'rb3' }],
        b: [{ id: 'b1', t: '카슈미르 사람들은 대부분 이슬람교를 믿어. 나라를 나눈 기준대로라면 파키스탄 땅이야.', r: 'ra1' },
            { id: 'b2', t: '카슈미르 사람들이 직접 투표해서 어느 나라에 속할지 정하게 하자.', r: 'ra2' },
            { id: 'b3', t: '인도가 강물을 막지 않겠다는 약속을 깼어. 물을 막는 건 우리 국민을 괴롭히는 거야.', r: 'ra3' }] },
      rebuts: {
        a: [{ id: 'ra1', t: '인도는 종교로 나라를 나누지 않았어. 여러 종교를 믿는 사람이 함께 사는 나라야.' },
            { id: 'ra2', t: '왕이 이미 정식으로 서명했어. 그리고 카슈미르에서는 선거로 뽑힌 사람들이 일하고 있어.' },
            { id: 'ra3', t: '공격이 멈추지 않는데 약속만 지킬 수는 없어. 공격부터 막아.' },
            { id: 'xa', t: '파키스탄 말은 믿을 수 없어.', emo: 1 }],
        b: [{ id: 'rb1', t: '그때 카슈미르 사람들에게는 한 번도 묻지 않았어.' },
            { id: 'rb2', t: '둘이서 50년 넘게 못 풀었잖아. 주민 투표를 하자고 한 유엔이 함께 봐야 해.' },
            { id: 'rb3', t: '우리는 공격을 돕지 않았어. 증거 없이 우리 탓을 하지 마.' },
            { id: 'xb', t: '인도는 원래 나쁜 나라야.', emo: 1 }] },
      sols: [
        { id: 's1', t: '지금 그어진 선을 그대로 국경으로 정하기', a: 4, b: 2 },
        { id: 's2', t: '카슈미르 사람들이 투표로 정하기', a: 1, b: 5 },
        { id: 's3', t: '카슈미르 전체를 인도 땅으로 정하기', a: 5, b: 0 },
        { id: 's4', t: '카슈미르 전체를 파키스탄 땅으로 정하기', a: 0, b: 5 },
        { id: 's5', t: '두 나라가 카슈미르를 함께 관리하기', a: 2, b: 3 },
        { id: 's6', t: '카슈미르를 독립된 나라로 만들기', a: 0, b: 1, peace: 5 } ],
      conds: [
        { id: 'c1', t: '인도가 강물을 막지 않기로 다시 약속하기', a: -1, b: 2 },
        { id: 'c2', t: '무장 세력의 공격을 함께 막기', a: 2, b: -1 },
        { id: 'c3', t: '선 양쪽의 군대 줄이기', a: 1, b: 1, peace: 10 },
        { id: 'c4', t: '선을 열어 가족 만나기·장사하기', a: 1, b: 1, peace: 10 },
        { id: 'c5', t: '유엔 감시단 두기', a: -1, b: 2 } ],
      reasons: {
        a: ['우리 땅을 너무 많이 잃어', '공격이 또 일어날까 봐 걱정돼', '이건 우리 둘이서 풀기로 했어', '우리 국민들이 반대할 거야'],
        b: ['우리 땅을 너무 많이 잃어', '강물이 걱정돼', '카슈미르 사람들 뜻을 안 물어봤어', '우리 국민들이 반대할 거야'] } },

    { id: 'scs', name: '남중국해', title: '외교 배틀: 남중국해', a: 'lin', b: 'maria', peaceName: '바다 어부들 평화 지수',
      story: [
        { map: { v: [114, 13, 30], hl: [['156', C.CN], ['608', C.PH], ['704', '#c9a27a'], ['458', '#c9a27a'], ['096', '#c9a27a']], mark: [{ k: 'pulse', at: [114, 12] }], lab: [[112.5, 24.6, '중국'], [123.4, 12.4, '필리핀'], [106.2, 15.5, '베트남'], [113.5, 2.4, '말레이시아'], [114, 13.2, '남중국해']] },
          s: ["이 바다 보여? 물 색깔이 끝내주지. 그런데 여기서 배끼리 <b>물대포</b>를 쏘고 부딪치고 난리야.", "이름은 <b>남중국해</b>. 중국, 필리핀, 베트남, 말레이시아까지 다들 “여기 내 바다야!”라고 해. 오늘은 그중에 제일 세게 붙은 <b>중국</b>과 <b>필리핀</b> 이야기야."] },
        { map: { v: [114, 13, 30], hl: [['156', C.CN], ['608', C.PH]], line: [{ pts: [[103.9, 1.3], [106, 4], [110, 8], [113, 13], [116, 18], [119.5, 22.5], [121.5, 25.5]], color: '#fff7e6', w: 2.2, flow: 1 }, { pts: [[103.9, 1.3], [108, 6], [112, 12], [114.5, 19], [114.2, 22.2]], color: '#fff7e6', w: 2.2, flow: 1 }], mark: [{ k: 'oil', at: [112.5, 8.5] }, { k: 'oil', at: [116.2, 11] }, { k: 'oil', at: [110.6, 15.5] }, { k: 'fish', at: [117.5, 15] }, { k: 'fish', at: [111.5, 11.5] }] },
          s: ["왜 다들 이 바다를 갖고 싶어 할까? 일단 물고기가 엄청 잡혀. 바다 밑에는 <b>석유</b>와 <b>천연가스</b>도 있대.", "게다가 전 세계 물건을 실은 배들이 여기로 지나다녀. 여기를 가진 나라는 힘이 세지는 거지."] },
        { map: { v: [114, 13, 30], hl: [['156', C.CN], ['608', C.PH]], line: [{ pts: NINE, color: C.CN, w: 3.6, dash: 2 }], lab: [[115.2, 6.2, '중국이 그은 구단선']] },
          s: ["그런데 중국이 지도에 선 9개를 쭉쭉 긋더니 말해. “이 안은 거의 다 중국 바다야.” 이 선이 바로 <b>구단선</b>이야.", "문제는 그 선이 필리핀 바로 앞바다까지 온다는 거야.", ["b", "잠깐만, 거기는 우리 집 앞바다인데?"], ["a", "옛날부터 중국 어부들이 다니던 바다야."]] },
        { map: { v: [114, 13, 30], hl: [['156', C.CN], ['608', C.PH]], line: [{ pts: NINE, color: C.CN, w: 3.6, dash: 2 }], mark: [{ k: 'court', at: [118, 12.6] }], lab: [[118, 9.4, '2016년 국제 재판']] },
          s: ["필리핀은 참다가 국제 재판소로 가. “재판으로 정하자!” 그리고 2016년, 결과가 나왔어.", "<b>“중국의 구단선 주장은 법적인 근거가 없다.”</b> 필리핀이 이겼어! 그럼 이제 끝난 거 아니냐고?", ["a", "우리는 그 재판 인정 안 해."], "재판에서 이겼는데 달라진 게 없어. 판결을 억지로 지키게 할 <b>세계 정부</b>가 없거든."] },
        { map: { v: [114.5, 10.5, 9], hl: [['608', C.PH]], mark: [{ k: 'base', at: [112.9, 9.55] }, { k: 'base', at: [115.53, 9.9] }, { k: 'base', at: [114.08, 10.92] }, { k: 'boom', at: [115.85, 9.75], d: .4 }], lab: [[114.1, 8.3, '바다 위에 만든 섬들'], [118.6, 10.4, '필리핀']] },
          s: ["그사이 중국은 뭘 했게? 바다 한가운데 암초에 모래를 부어서 <b>섬을 만들었어</b>. 그 위에 비행기 활주로까지 깔았어.", "필리핀도 가만있지 않았어. 1999년에 낡은 군함 한 척을 암초 위에 일부러 올려놨어. 녹이 잔뜩 슬었는데 지금도 군인들이 그 안에서 지내.", ["b", "여기는 우리가 지킨다. 절대 안 나가."], ["a", "그 배 당장 치워."]] },
        { map: { v: [114, 13, 30], hl: [['156', C.CN], ['608', C.PH]], line: [{ pts: NINE, color: C.CN, w: 3.6, dash: 2 }] }, end: 1,
          s: ["군인들에게 밥을 갖다주려는 필리핀 배가 오면, 중국 배가 물대포를 쏘며 막아. 평범한 어부들은 무서워서 고기도 마음대로 못 잡아.", "이제 너희가 나설 차례야. 한 명은 중국 대표 <b>린</b>, 한 명은 필리핀 대표 <b>마리아</b>. 이 바다, 어떻게 할래?"] }
      ],
      quiz: { q: '2016년 국제 재판소는 어떤 판결을 내렸을까?', ok: '중국의 구단선 주장은 법적인 근거가 없다', no: ['남중국해는 모두 중국 바다다', '필리핀은 이 바다를 쓸 수 없다', '바다를 정확히 반으로 나눠라'] },
      brief: {
        a: ['옛날부터 중국 어부들이 이 바다를 이용했어.', '그 재판은 인정할 수 없어.', '우리가 만든 섬은 우리가 지킬 거야.'],
        b: ['우리 바닷가 가까운 바다는 국제법상 우리가 쓸 수 있어.', '2016년 판결은 우리 편이야.', '우리 어부들이 안전하게 고기를 잡아야 해.'] },
      claims: {
        a: [{ id: 'a1', t: '옛날부터 중국 어부들이 이 바다를 이용했어. 구단선 안은 중국 바다야.', r: 'rb1' },
            { id: 'a2', t: '그 재판은 중국이 동의하지 않았으니 따를 필요가 없어.', r: 'rb2' },
            { id: 'a3', t: '우리가 만든 섬 주변 바다도 이제 중국 바다야.', r: 'rb3' }],
        b: [{ id: 'b1', t: '국제법에 따르면 우리 바닷가에서 200해리까지는 우리가 고기를 잡고 자원을 캘 수 있어.', r: 'ra1' },
            { id: 'b2', t: '중국 배가 우리 배에 물대포를 쐈어. 너무 위험해.', r: 'ra2' },
            { id: 'b3', t: '국제법은 모든 나라가 지켜야 하는 약속이야. 판결을 따라.', r: 'ra3' }] },
      rebuts: {
        a: [{ id: 'ra1', t: '그런 국제법이 생기기 훨씬 전부터 중국 어부들이 다니던 바다야.' },
            { id: 'ra2', t: '필리핀 배가 먼저 우리 바다에 들어왔어. 우리는 지키는 거야.' },
            { id: 'ra3', t: '우리는 그 재판에 참여하지 않았어. 두 나라끼리 대화로 풀자.' },
            { id: 'xa', t: '필리핀은 작은 나라잖아.', emo: 1 }],
        b: [{ id: 'rb1', t: '2016년 국제 재판소가 구단선은 법적인 근거가 없다고 판결했어.' },
            { id: 'rb2', t: '중국도 유엔 해양법 협약에 가입했어. 그 협약에 따른 판결이야.' },
            { id: 'rb3', t: '바위를 메워 만든 섬은 주변 바다를 가질 수 없어. 국제법이 그렇게 정했어.' },
            { id: 'xb', t: '중국은 욕심이 많아.', emo: 1 }] },
      sols: [
        { id: 's1', t: '판결대로, 각 나라 바닷가에서 가까운 바다를 나눠 갖기', a: 0, b: 5 },
        { id: 's2', t: '구단선 안 바다를 중국 바다로 인정하기', a: 5, b: 0 },
        { id: 's3', t: '다툼이 있는 바다는 자원을 함께 캐고 이익 나누기', a: 3, b: 3 },
        { id: 's4', t: '다툼이 있는 바다에서는 두 나라 어부가 같이 고기 잡기', a: 2, b: 3 },
        { id: 's5', t: '주인 문제는 미루고 대화를 계속하기', a: 3, b: 1 },
        { id: 's6', t: '주변 나라 모두 모여 ‘바다 행동 규칙’ 만들기', a: 2, b: 3 } ],
      conds: [
        { id: 'c1', t: '물대포 같은 위험한 행동 금지', a: -1, b: 2, peace: 10 },
        { id: 'c2', t: '만든 섬에 군사 시설 더 짓지 않기', a: -2, b: 2 },
        { id: 'c3', t: '필리핀 어부가 안전하게 고기 잡게 하기', a: -1, b: 2, peace: 10 },
        { id: 'c4', t: '다른 나라 군함은 부르지 않기', a: 2, b: -1 },
        { id: 'c5', t: '캔 자원의 이익을 반반 나누기', a: 1, b: 1 } ],
      reasons: {
        a: ['옛날부터 우리 바다였어', '우리가 만든 섬을 포기할 수 없어', '재판 말고 우리끼리 정하고 싶어', '우리 국민들이 반대할 거야'],
        b: ['우리 바다를 너무 많이 잃어', '우리 어부들이 위험해', '판결을 무시하는 거잖아', '우리 국민들이 반대할 거야'] } },

    { id: 'kuril', name: '쿠릴 열도', title: '외교 배틀: 쿠릴 열도', a: 'ivan', b: 'yuki', peaceName: '섬 사람들 평화 지수',
      story: [
        { map: { v: [145.5, 45, 12], hl: [['643', C.RU], ['392', C.JP]], isl: { color: '#e8dcc0', pulse: 1 }, lab: [[142.8, 43.2, '일본 홋카이도'], [143.2, 48.6, '러시아 사할린'], [149.2, 44.2, '4개 섬']] },
          s: ["섬 4개가 있어. 그런데 이름이 두 개야. 러시아는 <b>‘남쿠릴 열도’</b>, 일본은 <b>‘북방 영토’</b>라고 불러.", "이름만 다른 게 아니야. 두 나라 다 자기 땅이래. 이 섬들 때문에 아직까지 <b>평화 조약도 못 맺었어</b>."] },
        { map: { v: [145.5, 45, 12], hl: [['643', C.RU], ['392', C.JP]], isl: { color: C.JP }, line: [{ pts: [[148.6, 46.05], [150.7, 45.1]], color: '#fff7e6', w: 2.6, dash: 1 }], lab: [[150.2, 46.3, '1855년 경계'], [149.2, 44.2, '일본 땅']] },
          s: ["처음에는 사이가 괜찮았어. 1855년에 두 나라가 만나서 딱 정했거든. “이 4개는 <b>일본</b>, 그 위쪽은 <b>러시아</b>.” 깔끔하지?", "그렇게 90년이 흘러."] },
        { map: { v: [145.5, 45, 12], hl: [['643', C.RU], ['392', C.JP]], isl: { color: C.RU }, line: [{ pts: [[146.6, 44.3], [145.4, 43.8], [144.2, 43.4]], color: '#fff7e6', w: 2.2, flow: 1 }], lab: [[149.2, 44.2, '소련이 차지']] },
          s: ["1945년 8월, 제2차 세계 대전에서 일본이 항복한다고 발표해. 다들 이제 끝났다고 생각했어.", "그런데 바로 그 뒤에 <b>소련</b> 군대가 이 섬에 들어와. 소련은 지금의 러시아야. 섬 4개가 며칠 만에 소련 손에 넘어갔어.", "섬에 살던 일본 사람 <b>1만 7천여 명</b>은 집도 배도 두고 고향을 떠나야 했어.", ["b", "항복한다고 했는데 들어온 거잖아. 돌려줘!"], ["a", "전쟁에서 이긴 나라들끼리 이미 약속한 거야. 이제 러시아 땅이야."]] },
        { map: { v: [145.5, 45, 12], hl: [['643', C.RU], ['392', C.JP]], isl: { color: C.RU, two: '#ffd24d' }, lab: [[147.6, 42.9, '작은 섬 2개']] },
          s: ["1956년, 드디어 풀리나 싶었어. 소련이 이렇게 말했거든. “평화 조약을 맺으면 작은 섬 <b>2개</b>는 넘겨줄게.”", ["b", "2개? 4개 다 돌려줘야지."], ["a", "약속한 건 2개뿐이야."], "그래서 어떻게 됐냐고? 아무것도 못 받고, 조약도 못 맺었어. 전쟁이 끝난 지 80년이 넘었는데 전쟁을 마무리하는 약속을 아직 못 한 거야."] },
        { map: { v: [145.5, 45, 12], hl: [['643', C.RU], ['392', C.JP]], isl: { color: C.RU }, mark: [{ k: 'base', at: [147.9, 45.05] }, { k: 'base', at: [145.95, 44.1] }, { k: 'house', at: [147.6, 44.75] }, { k: 'house', at: [146.15, 44.25] }] },
          s: ["지금 섬에는 누가 살까? <b>러시아 사람들</b>이야. 여기서 태어나 학교 다니고 어른이 된 사람들도 많아. 러시아 군대도 있어.", "2022년에 러시아가 우크라이나를 침공하고, 일본이 여기에 반대하면서 두 나라 대화는 뚝 끊겼어."] },
        { map: { v: [145.5, 45, 12], hl: [['643', C.RU], ['392', C.JP]], isl: { color: '#e8dcc0', pulse: 1 } }, end: 1,
          s: ["고향을 잃은 일본 할머니, 할아버지. 그리고 지금 그 섬이 고향인 러시아 아이들. 누구 말을 들어야 할까?", "너희가 정해 봐. 한 명은 러시아 대표 <b>이반</b>, 한 명은 일본 대표 <b>유키</b>야."] }
      ],
      quiz: { q: '러시아와 일본이 아직 맺지 못한 것은?', ok: '전쟁을 공식적으로 마무리하는 평화 조약', no: ['두 나라 사이의 비행기 노선', '올림픽을 함께 여는 약속', '서로 물건을 사고파는 약속'] },
      brief: {
        a: ['1945년 전쟁의 결과로 러시아 땅이 됐어.', '지금 섬에는 러시아 사람들이 살고 있어.', '1956년에 약속한 건 작은 섬 2개뿐이야.'],
        b: ['1855년 조약에서 4개 섬은 일본 땅이 됐어.', '섬에 살던 일본 사람들이 고향을 떠나야 했어.', '4개 섬을 모두 돌려받아야 해.'] },
      claims: {
        a: [{ id: 'a1', t: '1945년 전쟁의 결과로 정해진 거야. 이 섬들은 러시아 땅이야.', r: 'rb1' },
            { id: 'a2', t: '지금 이 섬에는 러시아 사람들이 살고 있어. 그 사람들 집을 빼앗을 거야?', r: 'rb2' },
            { id: 'a3', t: '1956년에 넘겨주기로 약속한 건 작은 섬 2개뿐이야.', r: 'rb3' }],
        b: [{ id: 'b1', t: '4개 섬은 원래 일본 땅이었어. 1855년 조약에도 그렇게 적혀 있어.', r: 'ra1' },
            { id: 'b2', t: '평화 조약을 맺으려면 섬 문제부터 풀어야 해.', r: 'ra2' },
            { id: 'b3', t: '섬 주변 바다에서 우리 어부들도 고기를 잡게 해 줘.', r: 'ra3' }] },
      rebuts: {
        a: [{ id: 'ra1', t: '전쟁이 끝날 때 연합국들이 합의해서 소련이 가지게 된 거야.' },
            { id: 'ra2', t: '평화 조약부터 맺자. 섬 이야기는 그다음이야.' },
            { id: 'ra3', t: '러시아 바다니까 러시아의 허락을 받아야 해.' },
            { id: 'xa', t: '일본은 우리보다 약하잖아.', emo: 1 }],
        b: [{ id: 'rb1', t: '1855년 조약에서 이 4개 섬은 일본 땅으로 정했어.' },
            { id: 'rb2', t: '원래 살던 일본 사람 1만 7천여 명이 떠나야 했어. 그 사람들 고향이야.' },
            { id: 'rb3', t: '2개만으로는 끝낼 수 없어. 4개 섬 모두 일본 땅이야.' },
            { id: 'xb', t: '러시아는 무서운 나라야.', emo: 1 }] },
      sols: [
        { id: 's1', t: '4개 섬 모두 일본에 돌려주기', a: 0, b: 5 },
        { id: 's2', t: '4개 섬 모두 러시아 땅으로 확정하기', a: 5, b: 0 },
        { id: 's3', t: '작은 섬 2개만 일본에 주고 평화 조약 맺기', a: 4, b: 2 },
        { id: 's4', t: '두 나라가 섬을 함께 개발하고 관리하기', a: 3, b: 3 },
        { id: 's5', t: '섬 문제는 미루고 평화 조약부터 맺기', a: 4, b: 1 },
        { id: 's6', t: '섬은 러시아가 다스리고, 옛 일본 주민은 자유롭게 방문하기', a: 3, b: 2 } ],
      conds: [
        { id: 'c1', t: '지금 사는 러시아 주민은 계속 살 수 있게 하기', a: 1, b: 0, peace: 10 },
        { id: 'c2', t: '섬에 군사 기지 두지 않기', a: -2, b: 2 },
        { id: 'c3', t: '일본 어부도 고기 잡을 수 있게 하기', a: -1, b: 2 },
        { id: 'c4', t: '일본이 섬 발전에 돈을 투자하기', a: 2, b: -1 },
        { id: 'c5', t: '옛 주민이 고향 섬을 자유롭게 방문하기', a: 0, b: 1, peace: 10 } ],
      reasons: {
        a: ['전쟁으로 정해진 걸 바꿀 수 없어', '지금 사는 러시아 주민이 걱정돼', '군사적으로 중요한 섬이야', '우리 국민들이 반대할 거야'],
        b: ['우리 땅을 너무 많이 잃어', '옛 주민들의 고향이야', '약속이 너무 작아', '우리 국민들이 반대할 거야'] } },

    { id: 'senkaku', name: '센카쿠 열도', title: '외교 배틀: 센카쿠 열도', a: 'yuki', b: 'lin', peaceName: '바다 어부들 평화 지수',
      story: [
        { map: { v: [124, 27, 16], hl: [['392', C.JP], ['156', C.CN], ['158', C.TW]], mark: [{ k: 'pulse', at: [123.5, 25.75] }], lab: [[117.6, 28.6, '중국'], [121, 23.4, '타이완'], [128.6, 27.4, '일본 오키나와'], [124.2, 24.9, '센카쿠 열도']] },
          s: ["사람이 한 명도 안 사는 섬이 있어. 집도 없고 가게도 없어. 그런데 이 섬 앞에 <b>경비선</b>이 매일같이 떠 있어.", "일본은 <b>‘센카쿠 열도’</b>, 중국은 <b>‘댜오위다오’</b>라고 불러. 빈 섬을 두고 왜 이렇게 난리일까?"] },
        { map: { v: [124, 27, 16], hl: [['392', C.JP], ['156', C.CN], ['158', C.TW]], mark: [{ k: 'flagjp', at: [123.5, 25.75] }], lab: [[124.2, 24.9, '1895년']] },
          s: ["1895년으로 가 보자. 일본이 말해. “주인 없는 섬이네? 이제 <b>일본 땅</b>으로 할게.” 그런데 그때가 하필 일본과 중국이 전쟁하던 때였어.", ["a", "아무도 다스리지 않던 섬이었어. 정식으로 넣은 거야."], ["b", "전쟁하느라 정신없을 때 가져간 거잖아!"]] },
        { map: { v: [124, 27, 16], hl: [['392', C.JP], ['156', C.CN], ['158', C.TW]], mark: [{ k: 'pulse', at: [123.5, 25.75] }, { k: 'oil', at: [124.6, 26.6] }, { k: 'oil', at: [122.7, 26.3] }, { k: 'oil', at: [124.1, 25.2] }] },
          s: ["그 뒤로 한참 조용했어. 그런데 1969년, 바다를 조사하던 사람들이 깜짝 놀랄 말을 해. “이 섬 밑에 <b>석유</b>가 있을지도 몰라요.”", "그때부터 분위기가 확 바뀌어. 중국도 타이완도 “그 섬 우리 땅인데?” 하고 나서기 시작했어.", ["a", "석유 얘기 나오니까 갑자기 자기 땅이래."], ["b", "갑자기가 아니야. 옛날 기록에도 나와!"]] },
        { map: { v: [124, 27, 16], hl: [['392', C.JP], ['156', C.CN], ['158', C.TW]], mark: [{ k: 'dot', at: [127.8, 26.3] }, { k: 'pulse', at: [123.5, 25.75] }], line: [{ pts: [[127.6, 26.3], [125.6, 26.0], [123.8, 25.8]], color: '#fff7e6', w: 2.2, flow: 1 }], lab: [[128.6, 27.4, '오키나와'], [125.8, 26.9, '1972년']] },
          s: ["여기에 미국도 나와. 제2차 세계 대전 뒤에 미국이 오키나와와 이 섬들을 맡고 있었거든. 1972년에 오키나와를 일본에 돌려주면서 이 섬들도 같이 넘겼어.", ["b", "그걸 왜 미국이 정해?"]] },
        { map: { v: [124, 27, 16], hl: [['392', C.JP], ['156', C.CN], ['158', C.TW]], mark: [{ k: 'boom', at: [121.5, 31.2] }, { k: 'boom', at: [119.3, 26.1], d: .6 }, { k: 'ship', at: [123.9, 26.1] }, { k: 'ship', at: [123.1, 25.4] }, { k: 'pulse', at: [123.5, 25.75] }] },
          s: ["2012년, 일본 정부가 섬 주인에게서 섬 3개를 <b>돈 주고 사 버려</b>. 약 20억 엔에. 이 섬에 땅 주인이 따로 있었던 거야.", "중국은 난리가 났어. 여러 도시에서 큰 시위가 벌어지고 일본 가게가 부서졌어. 그 뒤로 중국 배가 섬 근처에 훨씬 자주 와."] },
        { map: { v: [124, 27, 16], hl: [['392', C.JP], ['156', C.CN], ['158', C.TW]], mark: [{ k: 'pulse', at: [123.5, 25.75] }] }, end: 1,
          s: ["진짜 힘든 건 누구일까? 그 바다에서 고기를 잡는 어부들이야. 큰 경비선들 사이에서 일해야 하니까.", "이제 너희가 풀어 봐. 한 명은 일본 대표 <b>유키</b>, 한 명은 중국 대표 <b>린</b>이야."] }
      ],
      quiz: { q: '1969년 이후 이 섬들을 둘러싼 갈등이 커진 까닭은?', ok: '섬 주변 바다 밑에 석유가 있을 수 있다는 조사 결과', no: ['섬에 사람들이 많이 살기 시작해서', '섬에서 금이 발견돼서', '섬이 바다에 잠기기 시작해서'] },
      brief: {
        a: ['1895년, 아무도 다스리지 않던 섬을 일본 땅으로 정했어.', '1972년부터 일본이 관리하고 있어.', '중국은 석유 이야기가 나온 뒤에야 주장했어.'],
        b: ['전쟁 중에 일본이 가져간 섬이야.', '옛날 중국 기록에도 이 섬이 나와.', '일본 정부가 섬을 사들인 건 선을 넘은 거야.'] },
      claims: {
        a: [{ id: 'a1', t: '1895년, 아무 나라도 다스리지 않던 섬을 정식으로 일본 땅에 넣었어.', r: 'rb1' },
            { id: 'a2', t: '1972년 미국이 오키나와와 함께 돌려줬어. 지금 일본이 관리하고 있어.', r: 'rb2' },
            { id: 'a3', t: '중국은 석유 이야기가 나온 1970년대에야 갑자기 주장하기 시작했어.', r: 'rb3' }],
        b: [{ id: 'b1', t: '옛날 중국 기록에도 댜오위다오가 나와. 중국 사람들이 먼저 알고 이용했어.', r: 'ra1' },
            { id: 'b2', t: '중국 배는 중국 바다를 순찰하는 거야.', r: 'ra2' },
            { id: 'b3', t: '일본 정부가 섬을 사들인 건 선을 넘은 거야.', r: 'ra3' }] },
      rebuts: {
        a: [{ id: 'ra1', t: '기록에 이름이 나온다고 그 나라 땅이 되는 건 아니야. 실제로 다스린 건 일본이야.' },
            { id: 'ra2', t: '일본이 관리하는 바다에 허락 없이 들어오는 거야. 위험해.' },
            { id: 'ra3', t: '일본 땅을 일본 정부가 관리하는 것뿐이야.' },
            { id: 'xa', t: '중국은 너무 커서 불안해.', emo: 1 }],
        b: [{ id: 'rb1', t: '그때는 두 나라가 전쟁 중이었어. 전쟁 틈에 가져간 거야.' },
            { id: 'rb2', t: '미국이 마음대로 넘길 수 있는 섬이 아니야.' },
            { id: 'rb3', t: '옛날 중국 기록에도 이 섬 이름이 나와. 원래 중국 섬이야.' },
            { id: 'xb', t: '일본은 작은 섬나라잖아.', emo: 1 }] },
      sols: [
        { id: 's1', t: '섬은 지금처럼 일본이 계속 관리하기', a: 5, b: 0 },
        { id: 's2', t: '섬을 중국에 넘겨주기', a: 0, b: 5 },
        { id: 's3', t: '주인 문제는 미루고 바다 자원은 함께 개발하기', a: 2, b: 3 },
        { id: 's4', t: '국제 사법 재판소에 판단을 맡기기', a: 1, b: 1 },
        { id: 's5', t: '두 나라 모두 섬에 사람·배를 보내지 않기로 약속하기', a: 3, b: 2 },
        { id: 's6', t: '섬 주변을 ‘평화의 바다’로 정해 함께 고기 잡기', a: 2, b: 3 } ],
      conds: [
        { id: 'c1', t: '중국 배가 섬 근처에 들어오지 않기', a: 2, b: -1 },
        { id: 'c2', t: '섬에 새 시설을 짓지 않기', a: -1, b: 2 },
        { id: 'c3', t: '두 나라 사이에 비상 전화 만들기', a: 1, b: 1, peace: 10 },
        { id: 'c4', t: '두 나라 어부의 안전 지켜 주기', a: 1, b: 1, peace: 10 },
        { id: 'c5', t: '석유 이익을 반반 나누기', a: -1, b: 2 } ],
      reasons: {
        a: ['지금 관리하는 섬을 포기할 수 없어', '중국 배가 계속 들어올까 봐 걱정돼', '다툼이 있다고 인정하는 게 싫어', '우리 국민들이 반대할 거야'],
        b: ['원래 우리 섬이야', '일본만 이익을 보잖아', '전쟁 때 일을 인정하는 게 싫어', '우리 국민들이 반대할 거야'] } }
  ];
  const caseById = id => CASES.find(c => c.id === id);
  const FINAL_Q = '실제로는 이 분쟁들이 수십 년째 풀리지 않고 있어. 왜 합의가 이렇게 어려울까?';

  /* ═════════════ 아래부터는 화면을 그리는 부분 ═════════════ */
  const f1 = n => Math.round(n * 10) / 10;
  const strip = s => String(s || '').replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/·/g, '');

  /* ───── 국기 (30×20) ───── */
  function flagSVG(code, w) {
    w = w || 34; const S = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + f1(x + rr * Math.sin(a)) + ' ' + f1(y - rr * Math.cos(a)); } return d + 'Z'; };
    const k = {
      in: '<rect width="30" height="6.7" fill="#e8873a"/><rect y="6.7" width="30" height="6.6" fill="#fbf3e2"/><rect y="13.3" width="30" height="6.7" fill="#2f8f5b"/><circle cx="15" cy="10" r="2.3" fill="none" stroke="#2a4a8a" stroke-width=".9"/>',
      pk: '<rect width="30" height="20" fill="#2f7a4f"/><rect width="7.5" height="20" fill="#fbf3e2"/><circle cx="18.5" cy="10" r="5" fill="#fbf3e2"/><circle cx="20" cy="9" r="4.3" fill="#2f7a4f"/><path d="' + S(21.6, 7.4, 1.6) + '" fill="#fbf3e2"/>',
      cn: '<rect width="30" height="20" fill="#c8453a"/><path d="' + S(5.5, 5.5, 3) + '" fill="#f2c94c"/><path d="' + S(10.5, 2.5, 1) + S(12.3, 4.6, 1) + S(12.3, 7.4, 1) + S(10.5, 9.4, 1) + '" fill="#f2c94c"/>',
      ph: '<rect width="30" height="10" fill="#2f6fb8"/><rect y="10" width="30" height="10" fill="#c8453a"/><path d="M0 0L13 10L0 20Z" fill="#fbf3e2"/><circle cx="4.6" cy="10" r="2" fill="#f2c94c"/>',
      ru: '<rect width="30" height="6.7" fill="#fbf3e2"/><rect y="6.7" width="30" height="6.6" fill="#3d63a8"/><rect y="13.3" width="30" height="6.7" fill="#c8453a"/>',
      jp: '<rect width="30" height="20" fill="#fbf3e2"/><circle cx="15" cy="10" r="5.4" fill="#c8453a"/>'
    };
    return `<svg class="dp-flag" viewBox="0 0 30 20" width="${w}" height="${f1(w * 2 / 3)}" aria-hidden="true">${k[code] || ''}<rect width="30" height="20" fill="none" stroke="#3d2618" stroke-width="1.2"/></svg>`;
  }
  /* ───── 얼굴: img/ 그림이 없으면 동그란 이니셜 ───── */
  function faceHTML(ch, size) {
    return `<div class="dp-face" style="--c:${ch.color};--s:${size || 120}px"><b>${ch.country[0]}</b><img src="${window.artURL(ch.img)}" alt="${ch.country} 대표 ${ch.name}" onerror="this.remove()">${flagSVG(ch.flag, Math.round((size || 120) * .34))}</div>`;
  }

  /* ───── 장면 지도 ───── */
  function markSVG(mk, s) {
    const [x, y] = W.proj(mk.at).map(f1), z = s * 1.25, d = mk.d || 0;
    const T = inner => `<g transform="translate(${x} ${y}) scale(${f1(z)})">${inner}</g>`;
    const ink = 'stroke="#3d2618" stroke-width="1.4" stroke-linejoin="round"';
    switch (mk.k) {
      case 'pulse': return `<circle cx="${x}" cy="${y}" r="${f1(4 * z)}" fill="none" stroke="#ff4d5e" stroke-width="${f1(1.6 * z)}"><animate attributeName="r" dur="1.4s" begin="${d}s" repeatCount="indefinite" values="${f1(4 * z)};${f1(14 * z)}"/><animate attributeName="opacity" dur="1.4s" begin="${d}s" repeatCount="indefinite" values="1;0"/></circle><circle cx="${x}" cy="${y}" r="${f1(3.6 * z)}" fill="#ff4d5e" stroke="#fff" stroke-width="${f1(z)}"/>`;
      case 'boom': return `<circle cx="${x}" cy="${y}" r="0" fill="url(#wr-boom)"><animate attributeName="r" dur="2.2s" begin="${d}s" repeatCount="indefinite" values="0;${f1(12 * z)};${f1(15 * z)}" keyTimes="0;.25;1"/><animate attributeName="opacity" dur="2.2s" begin="${d}s" repeatCount="indefinite" values="1;1;0" keyTimes="0;.25;1"/></circle>`;
      case 'crown': return T(`<path d="M-8 4L-9 -6L-4 -1L0 -8L4 -1L9 -6L8 4Z" fill="#f2c94c" ${ink}/>`);
      case 'oil': return T(`<path d="M0 -8Q6 0 6 3A6 6 0 0 1 -6 3Q-6 0 0 -8Z" fill="#3a2a22" ${ink} stroke="#fff7e6"/>`);
      case 'fish': return T(`<path d="M-7 0Q-2 -5 4 0Q-2 5 -7 0ZM4 0L8 -4L8 4Z" fill="#fff7e6" ${ink}/>`);
      case 'court': return T(`<path d="M0 -9V8M-6 8H6M-9 -5H9" fill="none" stroke="#3d2618" stroke-width="1.8" stroke-linecap="round"/><path d="M-12 2H-6Q-9 7 -12 2ZM6 2H12Q9 7 6 2Z" fill="#f2c94c" ${ink}/><path d="M-9 -5L-12 2M-9 -5L-6 2M9 -5L6 2M9 -5L12 2" stroke="#3d2618" stroke-width=".9"/>`);
      case 'base': return T(`<path d="M-7 5H7V-1H-7Z" fill="#cfd8e3" ${ink}/><path d="M-3 -1V-9M-3 -9H4L2 -7L4 -5H-3" fill="#c8453a" ${ink}/>`);
      case 'house': return T(`<path d="M-6 5V-1L0 -6L6 -1V5Z" fill="#fff7e6" ${ink}/>`);
      case 'ship': return T(`<path d="M-8 1H8L5 6H-5Z" fill="#cfd8e3" ${ink}/><path d="M-2 1V-6H3V1" fill="#c8453a" ${ink}/>`);
      case 'flagjp': return T(`<path d="M-4 6V-9" stroke="#3d2618" stroke-width="1.6"/><rect x="-4" y="-9" width="12" height="8" fill="#fbf3e2" ${ink}/><circle cx="2" cy="-5" r="2.3" fill="#c8453a"/>`);
      default: return `<circle cx="${x}" cy="${y}" r="${f1(4 * z)}" fill="#fff7e6" stroke="#3d2618" stroke-width="${f1(z)}"/>`;
    }
  }
  function sceneMap(m) {
    let base = W.zoomSVG({ zoom: m.v, hl: m.hl || [] }, false)
      .replace('fill="#07111f"', 'fill="#86aebd"').replace('fill="#1b3653" stroke="#3a6f9e"', 'fill="#eadfc8" stroke="#7d6248"');
    const P = W.proj, w = m.v[2] * 6, s = w / 420, fs = w / 23;
    let x = '';
    if (m.reg) { const d = 'M' + m.reg.pts.map(p => P(p).map(f1).join(' ')).join('L') + 'Z';
      x += `<path d="${d}" fill="#ff4d5e" fill-opacity="${m.reg.pulse ? .3 : .12}" stroke="#7a2233" stroke-width="${f1(1.8 * s)}" stroke-dasharray="${f1(4 * s)} ${f1(2.6 * s)}">${m.reg.pulse ? '<animate attributeName="fill-opacity" dur="1.6s" repeatCount="indefinite" values=".08;.45;.08"/>' : ''}</path>`; }
    if (m.isl) KURIL.forEach((k, i) => { const [cx, cy] = P(k.at).map(f1), col = m.isl.two && i >= 2 ? m.isl.two : m.isl.color;
      x += `<ellipse cx="${cx}" cy="${cy}" rx="${f1(k.r[0] * 6)}" ry="${f1(k.r[1] * 9)}" transform="rotate(${k.rot} ${cx} ${cy})" fill="${col}" stroke="#3d2618" stroke-width="${f1(1.4 * s)}">${m.isl.pulse ? '<animate attributeName="opacity" dur="1.4s" repeatCount="indefinite" values="1;.45;1"/>' : ''}</ellipse>`; });
    (m.line || []).forEach(l => { const d = 'M' + l.pts.map(p => P(p).map(f1).join(' ')).join('L');
      const dash = l.dash === 2 ? `${f1(9 * s)} ${f1(6 * s)}` : l.dash ? `${f1(4 * s)} ${f1(3 * s)}` : l.flow ? `${f1(6 * s)} ${f1(4 * s)}` : '';
      x += `<path d="${d}" fill="none" stroke="#3d2618" stroke-opacity=".55" stroke-width="${f1((l.w + 1.6) * s)}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
        + `<path d="${d}" fill="none" stroke="${l.color}" stroke-width="${f1(l.w * s)}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}>${l.flow ? `<animate attributeName="stroke-dashoffset" from="${f1(20 * s)}" to="0" dur="1s" repeatCount="indefinite"/>` : ''}</path>`; });
    (m.mark || []).forEach(mk => { x += markSVG(mk, s); });
    (m.lab || []).forEach(([lo, la, t]) => { const [px, py] = P([lo, la]).map(f1); x += `<text x="${px}" y="${py}" text-anchor="middle" font-size="${f1(fs)}" font-weight="800" fill="#fff" stroke="#3d2618" stroke-width="${f1(fs / 3.4)}" paint-order="stroke" font-family="Gowun Batang,serif">${t}</text>`; });
    return base.replace(/<\/svg>$/, x + '</svg>');
  }

  /* ───── 움직이는 그림책 ───── */
  function sayHTML(ch, line, side) {
    return `<div class="dp-say ${side}">${faceHTML(ch, 132)}<div class="dp-bub">${line ? `<span>${ch.country} 대표 ${ch.name}</span>${line}` : `<span>${ch.country} 대표</span>${ch.name}`}</div></div>`;
  }
  const art = (id,i) => 'img/'+id+'-'+i+'.webp';
  CASES.forEach(cs=>{
    cs.story=cs.story.flatMap((sc,i)=>sc.s.map(x=>Array.isArray(x)?{map:sc.map,pic:i,t:x[1],who:cs[x[0]]}:{map:sc.map,pic:i,t:x}));   // s: 한 장에 한 줄씩, ['a', 말] 은 대표가 하는 말
  });
  function storyHTML(cs,i,opt={}) {
    const sc=cs.story[i],ch=CHARS[sc.who],n=cs.story.length;
    const tools=`<button class="compare" onclick="const f=this.closest('.frame');f.classList.toggle('geo');this.textContent=f.classList.contains('geo')?'이야기로':'지도 크게'">지도 크게</button>${opt.extra||'<button id="storyExit">나가기</button>'}<div class="chart">${sceneMap(sc.map)}</div>`;
    const nav=`<small>${i+1} / ${n}</small>${i?'<button data-go="-1">이전</button>':''}<button data-go="1">${i<n-1?'다음':opt.lastLabel||'끝'}</button>`;
    return Book.panel(cs.id+'-'+sc.pic,sc.t,ch?ch.img:'j-'+[0,1,2][sc.pic%3],ch?ch.country+' 대표 '+ch.name:cs.name,nav,tools,sc.who===cs.b);
  }
  /* 읽어 주기 (기기에 한국어 음성이 있을 때) */
  let voice = null;
  function pickVoice() { try { const v = speechSynthesis.getVoices(); voice = v.find(x => /ko/i.test(x.lang)) || null; } catch (e) { } }
  try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) { }
  function speak(cs, i, done) {
    const sc = cs.story[i], A = CHARS[cs.a], B = CHARS[cs.b];
    const parts = [strip(sc.t)].concat(sc.a ? [`${A.country} 대표 ${A.name}. ${sc.a}`] : [], sc.b ? [`${B.country} 대표 ${B.name}. ${sc.b}`] : [], sc.tip ? [strip(sc.tip)] : []);
    let stopped = false;
    if (!voice || !window.speechSynthesis) { const t = setTimeout(() => !stopped && done && done(), 2500 + parts.join(' ').length * 110); return () => { stopped = true; clearTimeout(t); }; }
    speechSynthesis.cancel();
    parts.forEach((p, k) => { const u = new SpeechSynthesisUtterance(p); u.voice = voice; u.lang = 'ko-KR'; u.rate = 1; if (k === parts.length - 1) u.onend = () => !stopped && done && setTimeout(done, 900); speechSynthesis.speak(u); });
    return () => { stopped = true; try { speechSynthesis.cancel(); } catch (e) { } };
  }

  /* ───── 점수 계산 ───── */
  const sideCh = (cs, side) => CHARS[cs[side]];
  const other = s => s === 'a' ? 'b' : 'a';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function satOf(cs, side, sol, conds) { const S = cs.sols.find(x => x.id === sol); if (!S) return 0; return clamp(S[side] + (conds || []).reduce((t, c) => t + ((cs.conds.find(x => x.id === c) || {})[side] || 0), 0), 0, 7); }
  function peaceOf(cs, r2, agreed) {
    let p = 50 - 5 * ((r2 && r2.rej) || 0);
    if (agreed) { p += 20 + ((cs.sols.find(x => x.id === agreed.sol) || {}).peace || 0); (agreed.conds || []).forEach(c => { p += (cs.conds.find(x => x.id === c) || {}).peace || 0; }); }
    return clamp(p, 0, 100);
  }
  const R1_HIT = 2, BONUS = 4, MAX_OFFERS = 6;
  const claimant = step => step % 2 === 0 ? 'a' : 'b';

  /* ───── CSS ───── */
  const CSS = `
  .dp-root { --ink:#3d2a20; --page:#ece2cc; --page2:#e2d4b6; --core:#f8f1e2; --accent:#a8432f; --edge:#c9b48c; }
  .dp-face { position:relative; width:var(--s); height:var(--s); flex:none; border-radius:50%; background:var(--c); box-shadow:0 0 0 4px #f8f1e2, 0 0 0 6px #3d2618, 4px 7px 10px rgb(20 10 4 / .45); display:grid; place-items:center; overflow:visible; }
  .dp-face b { font-size:calc(var(--s) * .46); color:#fff; font-weight:800; text-shadow:0 2px 0 rgb(0 0 0 / .25); }
  .dp-face img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; border-radius:50%; background:var(--c); }
  .dp-face .dp-flag { position:absolute; right:-4%; bottom:-2%; border-radius:2px; box-shadow:1px 2px 2px rgb(0 0 0 / .35); }
  .dp-story { display:flex; flex-direction:column; gap:14px; min-height:calc(100dvh - 90px); }
  .dp-scene { position:relative; flex:1; min-height:46vh; border-radius:6px; overflow:hidden; box-shadow:0 0 0 2px #3d2618, 6px 10px 24px rgb(0 0 0 / .45); background:#86aebd; }
  .dp-map, .dp-map svg { position:absolute; inset:0; width:100%; height:100%; }
  .dp-map svg { object-fit:cover; }
  .dp-cast { position:absolute; left:0; right:0; bottom:0; display:flex; justify-content:space-between; align-items:flex-end; padding:14px; gap:14px; pointer-events:none; }
  .dp-say { display:flex; align-items:flex-end; gap:10px; max-width:49%; animation:dpIn .7s cubic-bezier(.2,1.4,.4,1) both; }
  .dp-say.r { flex-direction:row-reverse; animation-delay:.25s; }
  .dp-bub { background:#f8f1e2; color:#3d2a20; border-radius:4px 10px 6px 8px; padding:12px 16px; font-size:clamp(16px, 2.1vw, 22px); font-weight:700; line-height:1.45; box-shadow:0 0 0 2px #3d2618, 4px 6px 0 rgb(61 38 24 / .35); margin-bottom:24px; }
  .dp-bub span { display:block; font-size:.62em; letter-spacing:.08em; color:#a8432f; margin-bottom:2px; }
  @keyframes dpIn { from { transform:translateY(40%) rotate(-4deg); opacity:0; } to { transform:none; opacity:1; } }
  .dp-narr { font-size:clamp(18px, 2.3vw, 26px); line-height:1.6; padding:16px 22px !important; }
  .dp-narr p { margin:0; } .dp-step { font-size:13px; letter-spacing:.14em; font-weight:700; opacity:.7; margin-bottom:4px; }
  .dp-tip { margin-top:10px; background:#f3e7b8; border-radius:3px 6px 3px 5px; padding:8px 14px; font-weight:800; box-shadow:inset 0 0 0 1px rgb(61 38 24 / .4); }
  .dp-nav { display:flex; align-items:center; gap:12px; justify-content:space-between; position:sticky; bottom:8px; z-index:4; }
  .dp-dots { display:flex; gap:7px; } .dp-dots i { width:11px; height:11px; border-radius:50%; background:rgb(248 241 226 / .3); } .dp-dots i.on { background:#f8f1e2; }
  @media (max-width:700px) { .dp-scene { flex:none; } .dp-cast { position:static; background:#e3d8c0; } .dp-say { max-width:none; flex:1; } .dp-scene { min-height:auto; } .dp-map { position:relative; aspect-ratio:16/10; } .dp-cast .dp-face { --s:76px !important; } .dp-bub { margin-bottom:6px; font-size:15px; } }
  /* 로비 */
  .dp-big { font-size:clamp(30px, 5vw, 52px); margin:.1em 0; color:#f8f1e2; }
  .dp-acts { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:16px; margin-top:18px; }
  .dp-acts .pbtn { min-height:150px; font-size:24px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; }
  .dp-acts .pbtn small { font-size:15px; font-weight:700; opacity:.8; }
  .dp-cases { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:14px; margin-top:14px; }
  .dp-case { font-family:inherit; text-align:left; color:#3d2a20; background:var(--fibre, none), #d9c08e; border:0; border-radius:2px 10px 3px 4px; padding:14px; min-height:150px; box-shadow:inset 1px 1px 0 rgb(248 241 226 / .75), 0 0 0 1px rgb(74 44 34 / .8), 1px 3px 0 #a88b58, 6px 10px 16px rgb(20 10 4 / .35); position:relative; }
  .dp-case.on { box-shadow:0 0 0 4px #a8432f, 6px 10px 16px rgb(20 10 4 / .35); transform:translateY(-4px); }
  .dp-case h3 { margin:.3em 0; font-size:23px; } .dp-case .vs { display:flex; align-items:center; gap:6px; font-weight:800; }
  .dp-case .main { position:absolute; right:10px; top:10px; background:#a8432f; color:#f8f1e2; font-size:12px; font-weight:800; padding:2px 8px; border-radius:3px; }
  @media (max-width:860px) { .dp-acts { grid-template-columns:1fr; } .dp-acts .pbtn { min-height:84px; flex-direction:row; } .dp-cases { grid-template-columns:repeat(2, minmax(0, 1fr)); } }
  .dp-code { display:flex; gap:12px; justify-content:center; margin:18px 0; }
  .dp-code span { width:clamp(64px, 12vw, 110px); aspect-ratio:3/4; display:grid; place-items:center; font-size:clamp(44px, 8vw, 80px); font-weight:800; background:#f8f1e2; color:#3d2a20; border-radius:4px 8px 4px 6px; box-shadow:0 0 0 2px #3d2618, 4px 7px 0 rgb(61 38 24 / .45); }
  .dp-codein { font-size:56px !important; text-align:center; letter-spacing:.4em; font-weight:800; padding:14px !important; }
  /* 배틀 */
  .dp-vs { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:12px; }
  .dp-who { display:flex; align-items:center; gap:14px; } .dp-who.r { flex-direction:row-reverse; text-align:right; }
  .dp-who .nm { font-size:clamp(18px, 2.4vw, 26px); font-weight:800; color:#f8f1e2; line-height:1.2; } .dp-who .nm small { display:block; font-size:.6em; opacity:.8; font-weight:700; }
  .dp-who .sc { font-size:clamp(30px, 4.6vw, 48px); font-weight:800; color:#f2c94c; line-height:1; }
  .dp-who.turn .dp-face { box-shadow:0 0 0 4px #f2c94c, 0 0 0 7px #3d2618, 0 0 26px #f2c94c; }
  .dp-mid { text-align:center; color:#f8f1e2; font-weight:800; font-size:15px; letter-spacing:.06em; }
  .dp-mid b { display:block; font-size:clamp(26px, 4vw, 40px); color:#f2c94c; letter-spacing:0; }
  .dp-arena { margin-top:16px; min-height:180px; display:grid; place-items:center; }
  .dp-claim { width:100%; min-height:min(34vh, 320px); display:flex; flex-direction:column; justify-content:center; font-size:clamp(22px, 3.2vw, 36px); line-height:1.5; font-weight:800; text-align:center; padding:22px 26px !important; }
  .dp-claim .who2 { font-size:14px; letter-spacing:.12em; color:#a8432f; display:block; margin-bottom:6px; }
  .dp-hand { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:14px; margin-top:16px; }
  .dp-card { font-family:inherit; text-align:left; color:#3d2a20; background:var(--fibre, none), #ece2cc; border:0; border-radius:3px 6px 3px 5px; padding:16px 18px; min-height:110px; font-size:clamp(17px, 2.1vw, 22px); font-weight:700; line-height:1.45; box-shadow:inset 1px 1px 0 rgb(248 241 226 / .75), 0 0 0 1px rgb(74 44 34 / .8), 1px 2px 0 #c9b48c, 6px 9px 14px rgb(20 10 4 / .35); transition:transform .2s; }
  .dp-card.sel { transform:translateY(-8px) rotate(-.8deg); box-shadow:0 0 0 4px #a8432f, 10px 16px 20px rgb(20 10 4 / .45); }
  .dp-card .tag2 { display:block; font-size:13px; letter-spacing:.1em; color:#a8432f; margin-bottom:4px; }
  .stars2 { display:block; margin-top:8px; color:#a8432f; font-size:18px; letter-spacing:.08em; } .stars2 i { font-style:normal; color:rgb(61 42 32 / .25); } .dp-claim .stars2 { display:inline; font-size:22px; }
  @media (max-width:700px) { .dp-hand { grid-template-columns:1fr; } .dp-vs .dp-face { --s:60px !important; } .dp-who .nm small { display:none; } .dp-who { gap:8px; } }
  .dp-hero { display:flex; align-items:center; justify-content:center; gap:clamp(16px, 4vw, 48px); margin-top:18px; }
  .dp-hero .who3 { text-align:center; color:#f8f1e2; font-weight:800; font-size:clamp(18px, 2.4vw, 26px); } .dp-hero .who3 small { display:block; font-size:.65em; opacity:.8; }
  .dp-hero .vs3 { font-size:clamp(36px, 6vw, 64px); font-weight:800; color:#f2c94c; text-align:center; line-height:1.1; } .dp-hero .vs3 small { display:block; font-size:16px; color:#f8f1e2; }
  .dp-wait { color:#f8f1e2; font-size:22px; font-weight:800; text-align:center; animation:dpBlink 1.4s ease-in-out infinite; }
  @keyframes dpBlink { 50% { opacity:.45; } }
  .dp-res { font-size:clamp(22px, 3.4vw, 34px); font-weight:800; text-align:center; padding:18px !important; animation:dpIn .6s both; }
  .dp-res.ok { background:#dfeccb !important; } .dp-res.no { background:#f0d2c6 !important; }
  .dp-say2 { font-size:15px; font-weight:700; color:#f8f1e2; text-align:center; margin-top:10px; }
  .dp-conds { display:flex; flex-wrap:wrap; gap:10px; margin-top:12px; }
  .dp-chip { font-family:inherit; font-size:17px; font-weight:800; color:#3d2a20; background:#e2d4b6; border:0; border-radius:3px 5px 4px 3px; padding:12px 16px; min-height:52px; box-shadow:0 0 0 1px rgb(74 44 34 / .8), 1px 3px 0 #b89f75; }
  .dp-chip.on { background:#f2c94c; } .dp-chip em { font-style:normal; font-size:14px; margin-left:6px; color:#a8432f; }
  .dp-peace { display:flex; align-items:center; gap:10px; color:#f8f1e2; font-weight:800; font-size:15px; margin-top:12px; }
  .dp-peace .bar { flex:1; height:16px; background:rgb(248 241 226 / .2); border-radius:3px; overflow:hidden; box-shadow:inset 0 0 0 1px rgb(248 241 226 / .4); }
  .dp-peace .bar i { display:block; height:100%; background:linear-gradient(90deg, #f2c94c, #7fbf6a); transition:width .6s; }
  .dp-btns { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:12px; margin-top:16px; }
  .dp-btns .pbtn { min-height:110px; font-size:26px; }
  .dp-blank { display:flex; flex-wrap:wrap; align-items:center; gap:8px; font-size:clamp(18px, 2.4vw, 24px); font-weight:800; line-height:2; }
  .dp-blank input { width:auto; flex:1; min-width:220px; font-size:20px !important; }
  .dp-score { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:14px; margin-top:14px; }
  .dp-score .pc { text-align:center; } .dp-score b { font-size:44px; display:block; }
  /* 진행판 같이 보기 */
  .dp-overlay { position:fixed; inset:0; z-index:60; overflow:auto; padding:18px 22px; background:radial-gradient(1100px 700px at 30% 0%, #4a3324 0, #2a1c14 70%); font-family:'Gowun Batang','Noto Serif KR',serif; color:#f8f1e2; }
  .dp-overlay .pc { position:relative; background:#ece2cc; color:#3d2a20; border-radius:3px 6px 4px 5px; box-shadow:inset 1px 1px 0 rgb(248 241 226 / .75), 0 0 0 1px rgb(74 44 34 / .8), 1px 2px 0 #c9b48c, 10px 14px 22px rgb(20 10 4 / .35); padding:18px 20px; }
  .dp-overlay .pbtn { font-family:inherit; font-weight:800; font-size:20px; color:#3d2a20; background:#ece2cc; border:0; border-radius:3px 5px 3px 6px; padding:14px 22px; min-height:56px; cursor:pointer; box-shadow:inset 1px 1px 0 rgb(248 241 226 / .75), 0 0 0 1px rgb(74 44 34 / .8), 1px 3px 0 #c9b48c, 6px 9px 14px rgb(20 10 4 / .35); }
  .dp-overlay .pbtn.primary { background:#a8432f; color:#f8f1e2; } .dp-overlay .pbtn.on { background:#f2c94c; }
  .dp-overlay .dp-story { min-height:calc(100dvh - 40px); } .dp-overlay .dp-narr { font-size:clamp(22px, 2.6vw, 34px); } .dp-overlay .dp-bub { font-size:clamp(18px, 2.3vw, 28px); }
  .dp-overlay .dp-face { --s:170px !important; }
  @media (prefers-reduced-motion: reduce) { .dp-say, .dp-res { animation:none !important; } }
  .dp-scene {display:grid;grid-template-columns:54% 46%;min-height:0;flex:none;background:#231b16}
  .dp-scene .illustration {width:100%;aspect-ratio:1.5;display:block;object-fit:cover}
  .dp-scene .dp-map {position:relative;aspect-ratio:auto;background:#86aebd}
  .compare{position:absolute;top:10px;right:10px;background:#282017ed;color:white;padding:10px 16px;border:1px solid #ffffff66;font:700 15px system-ui;border-radius:24px;cursor:pointer}
  .geo .illustration{visibility:hidden}.geo .dp-map{position:absolute;inset:0}
  .dp-story .dp-cast{position:static;align-items:center;padding:4px 8px;gap:16px}
  .dp-story .dp-cast .dp-face{--s:clamp(54px,7vw,92px)!important}
  .dp-story .dp-bub{margin:0;font-size:clamp(16px,1.6vw,22px)}
  .dp-say{align-items:center;animation:none}.dp-say.r{margin-left:auto}
  .dp-story .dp-narr{font-size:clamp(18px,1.8vw,26px);word-break:keep-all}
  .dp-story .dp-nav{position:static;background:#2a1c14;padding:8px;bottom:0;flex-wrap:wrap;border-radius:6px}
  body:has(.dp-overlay){overflow:hidden}
  .dp-overlay .dp-story{max-width:1440px;margin:auto}
  @media(min-width:761px){
  .dp-story .dp-scene{max-width:min(100%,98vh);width:100%;margin:auto}
  .dp-overlay .dp-story{gap:8px}
  .dp-overlay .dp-story .dp-narr{padding:10px 16px!important;font-size:clamp(17px,2.6vh,26px)}
  .dp-overlay .dp-story .dp-bub{font-size:clamp(16px,2.3vh,23px)}
  .dp-overlay .dp-story .dp-face{--s:8vh!important}
  .dp-overlay .dp-nav .pbtn{font-size:16px;padding:8px 12px;min-height:44px}
  }
  .dp-acts #dpBot:only-child{grid-column:1/-1;min-height:68px;background:#a8432f;color:white}
  .dp-cases .dp-case{min-height:100px;padding:10px}.dp-case .vs{flex-wrap:wrap}
  .dp-hero .dp-face{--s:clamp(82px,15vh,150px)!important;margin:auto}
  @media(max-width:760px){
    .dp-scene{grid-template-columns:1fr}.dp-scene:not(.geo) .dp-map{display:none}
    .dp-story .dp-cast{flex-direction:column;align-items:stretch;background:none}
    .dp-story .dp-say{max-width:100%}.dp-story .dp-bub{padding:8px}
    .dp-dots{display:none}.dp-story .dp-nav .pbtn{font-size:15px;min-height:42px;padding:8px}
    .dp-overlay{padding:10px}.dp-case .vs{font-size:13px}.dp-case .vs svg{display:none}
    .dp-case h3{font-size:18px}.dp-hero .dp-face{--s:22vw!important}
  }
  `;
  function ensureCSS() { if (document.getElementById('dp-css')) return; const s = document.createElement('style'); s.id = 'dp-css'; s.textContent = CSS; document.head.appendChild(s); document.body.classList.add('dp-root'); }

  /* ═════════════ 학생 화면 ═════════════ */
  let X = null;                                            // 학생 화면 문맥 (index.html이 넘겨줌)
  let U = { view: 'lobby', code: null, room: null, unsub: null, story: 0, sel: null, conds: [], quizW: 0, quizFb: '', opts: null, mode: null, caseSel: null, line1: '', line2: '', say: '', note: '', seen: '', reason: false, counter: false, screen: '' };
  const LSK = () => (X.SOLO ? 'wrSolo:' : 'wr:') + 'dpRoom';
  let R = 'rise';
  const enter = key => { R = key !== U.screen ? 'rise' : ''; U.screen = key; };

  function rerender() { if (!X) return; const a = document.activeElement; if (a && /INPUT|TEXTAREA/.test(a.tagName) && U.lastPhase === (U.room && U.room.phase + ':' + (U.room.r1 && U.room.r1.step) + ':' + (U.room.r2 && U.room.r2.n))) return; X.rerender(); }
  function mySide() { const r = U.room; if (!r || !r.sides) return null; return r.sides.a && r.sides.a.pid === X.myId ? 'a' : r.sides.b && r.sides.b.pid === X.myId ? 'b' : null; }
  const setRoom = (p, replace) => X.store.setRoom(U.code, p, replace);

  function watch(code) {
    if (U.unsub) U.unsub(); U.code = code; localStorage.setItem(LSK(), code);
    U.unsub = X.store.onRoom(code, room => {
      U.room = room;
      if (!room || room.phase === 'closed') { if (U.unsub) U.unsub(); U.unsub = null; U.room = null; U.view = 'lobby'; U.code = null; localStorage.removeItem(LSK()); X.rerender(); return; }
      else U.view = 'room';
      skipRead(); host(); bot(); saveRecord(); rerender();
    });
  }
  /* 이야기는 분쟁마다 한 번만: 읽은 것(dpRead)·확인 문제 맞힌 것(dpQuiz)을 내 기록에 남김 */
  const did = (k, id) => !!(X.me[k] || {})[id];
  const mark = (k, id) => { if (!did(k, id)) X.save({ [k]: Object.assign({}, X.me[k] || {}, { [id]: 1 }) }); };
  function skipRead() {
    const r = U.room, s = mySide(); if (!r || !s || r.phase !== 'story' || r.sides[s].ready || !did('dpRead', r.case)) return;
    if (did('dpQuiz', r.case)) { if (U.autoReady !== r.code) { U.autoReady = r.code; setRoom({ sides: { [s]: { ready: true, quizW: 0 } } }); } }
    else if (!U.reread) U.story = caseById(r.case).story.length;
  }
  function leave() { if (U.unsub) U.unsub(); U.unsub = null; U.room = null; U.code = null; localStorage.removeItem(LSK()); U.view = 'lobby'; U.story = 0; X.rerender(); }
  async function newCode() { for (let i = 0; i < 30; i++) { const c = String(1000 + Math.floor(Math.random() * 9000)); if (!(await X.store.getRoom(c))) return c; } return String(Date.now()).slice(-4); }
  async function create(caseId, withBot) {
    const code = await newCode(), side = Math.random() < .5 ? 'a' : 'b', me = { pid: X.myId, name: X.me.name, mate: X.me.mate || '' };
    const sides = { a: { pid: null }, b: { pid: null } };
    sides[side] = me; if (withBot) sides[other(side)] = { pid: 'bot', name: '컴퓨터', bot: true, ready: true, go: true };
    await X.store.setRoom(code, { code, case: caseId, mode: withBot ? 'bot' : 'net', round: 1, created: Date.now(), phase: withBot ? 'story' : 'wait', sides, r1: null, r2: null, res: null, lines: {} }, true);
    U.story = 0; U.reread = false; U.quizW = 0; U.opts = null; watch(code);
  }
  async function join(code) {
    const r = await X.store.getRoom(code);
    if (!r) { X.toast('그런 방 번호가 없어요. 다시 확인해 줘!'); return; }
    const s = r.sides.a.pid === X.myId ? 'a' : r.sides.b.pid === X.myId ? 'b' : !r.sides.a.pid ? 'a' : !r.sides.b.pid ? 'b' : null;
    if (!s) { X.toast('이미 두 팀이 들어간 방이에요.'); return; }
    if (r.sides[s].pid !== X.myId) await X.store.setRoom(code, { sides: { [s]: { pid: X.myId, name: X.me.name, mate: X.me.mate || '' } }, phase: r.phase === 'wait' ? 'story' : r.phase });
    U.story = 0; U.reread = false; U.quizW = 0; U.opts = null; watch(code);
  }

  /* 방장(a 쪽) 또는 컴퓨터 방의 학생이 단계를 넘김 */
  function host() {
    const r = U.room, s = mySide(); if (!r || !s) return;
    const iHost = r.mode === 'bot' || s === 'a'; if (!iHost) return;
    if (r.phase === 'story' && r.sides.a.ready && r.sides.b.ready) setRoom({ phase: 'brief' });
    else if (r.phase === 'brief' && r.sides.a.go && r.sides.b.go) setRoom({ phase: 'r1', r1: { step: 0, pending: null, log: [], score: { a: 0, b: 0 } } });
  }

  /* ───── 1라운드: 주장 카드 → 반박 카드 ───── */
  const cs = () => caseById(U.room.case);
  function playedClaims(r1, side) { return (r1.log || []).filter(l => l.by === side).map(l => l.claim); }
  function usedRebuts(r1, side) { return (r1.log || []).filter(l => l.by !== side && l.ok).map(l => l.rebut); }
  async function doClaim(side, id, say) { await setRoom({ r1: { pending: { by: side, claim: id, say: say || '' } } }); }
  async function doRebut(side, id) {
    const r = U.room, c = cs(), r1 = r.r1, p = r1.pending; if (!p || p.by === side) return;
    const cl = c.claims[p.by].find(x => x.id === p.claim), ok = cl.r === id;
    const score = Object.assign({}, r1.score); if (ok) score[side] += R1_HIT; else score[p.by] += R1_HIT;
    const log = (r1.log || []).concat([{ by: p.by, claim: p.claim, rebut: id, ok, say: p.say || '' }]), step = r1.step + 1;
    const patch = { r1: { step, pending: null, log, score } };
    if (step >= 6) { patch.phase = 'r2'; patch.r2 = { turn: score.a < score.b ? 'a' : score.b < score.a ? 'b' : 'a', n: 0, offer: null, log: [], rej: 0, agreed: null }; }
    await setRoom(patch);
  }
  /* ───── 2라운드: 제안 → 좋아 / 싫어 / 조건 붙이기 ───── */
  async function doOffer(side, sol, conds, note) { const r2 = U.room.r2; await setRoom({ r2: { offer: { by: side, sol, conds: conds || [], note: note || '' }, n: r2.n + 1, turn: other(side) } }); }
  async function finish(agreed, r2patch) {
    const r = U.room, c = cs(), r2 = Object.assign({}, r.r2, r2patch || {}), r1s = r.r1.score;
    const sat = { a: agreed ? satOf(c, 'a', agreed.sol, agreed.conds) : 0, b: agreed ? satOf(c, 'b', agreed.sol, agreed.conds) : 0 };
    const bonus = agreed ? BONUS : 0, total = { a: r1s.a + sat.a + bonus, b: r1s.b + sat.b + bonus };
    await setRoom({ phase: 'done', r2: Object.assign(r2patch || {}, { agreed: agreed || null, offer: null }), res: { agree: !!agreed, sol: agreed ? agreed.sol : null, conds: agreed ? agreed.conds : [], note: agreed ? agreed.note || '' : '', sat, r1: r1s, bonus, total, peace: peaceOf(c, r2, agreed) } });
  }
  async function doAccept(side) { const o = U.room.r2.offer; await finish({ sol: o.sol, conds: o.conds, note: o.note || '' }, { log: (U.room.r2.log || []).concat([{ offer: o, res: 'ok' }]) }); }
  async function doReject(side, reason) {
    const r2 = U.room.r2, o = r2.offer, log = (r2.log || []).concat([{ offer: o, res: 'no', reason }]), rej = (r2.rej || 0) + 1;
    if (r2.n >= MAX_OFFERS) return finish(null, { log, rej });
    await setRoom({ r2: { offer: null, log, rej, turn: side } });
  }
  async function doCounter(side, cond, note) {
    const r2 = U.room.r2, o = r2.offer;
    if (r2.n >= MAX_OFFERS) return;
    await setRoom({ r2: { offer: { by: side, sol: o.sol, conds: cond ? o.conds.concat([cond]) : o.conds, note: note || o.note || '' }, n: r2.n + 1, turn: other(side), log: (r2.log || []).concat([{ offer: o, res: 'counter', cond: cond || '' }]) } });
  }
  async function rematch() {
    const r = U.room, sa = Object.assign({}, r.sides.b, { go: !!r.sides.b.bot, ready: true }), sb = Object.assign({}, r.sides.a, { go: !!r.sides.a.bot, ready: true });
    await setRoom({ code: r.code, case: r.case, mode: r.mode, round: (r.round || 1) + 1, created: Date.now(), phase: 'brief', sides: { a: sa, b: sb }, r1: null, r2: null, res: null, lines: {} }, true);
  }
  /* 끝난 판을 내 기록에 남김 */
  function saveRecord(line) {
    const r = U.room, s = mySide(); if (!r || !s || r.phase !== 'done' || !r.res) return;
    const key = r.code + '_' + (r.round || 1), p4 = Object.assign({}, X.me.p4 || {}), c = caseById(r.case);
    if (p4[key] && line == null) return;
    p4[key] = Object.assign({}, p4[key] || {}, { case: r.case, side: s, country: sideCh(c, s).country, vsBot: r.mode === 'bot' ? 1 : 0, agree: r.res.agree, sol: r.res.sol || '', conds: r.res.conds || [], total: r.res.total[s], peace: r.res.peace, t: Date.now() }, line != null ? { line } : {});
    X.save({ p4 });
  }

  /* ───── 컴퓨터 상대 ───── */
  let botT = null, botKey = '';
  function bot() {
    const r = U.room; if (!r || r.mode !== 'bot') return;
    const b = r.sides.a.bot ? 'a' : 'b', c = caseById(r.case);
    let key = r.phase + ':' + (r.r1 ? r1Key(r.r1) : '') + ':' + (r.r2 ? r.r2.n + '/' + (r.r2.offer ? 'o' : '-') + r.r2.turn : '');
    if (key === botKey) return; botKey = key; clearTimeout(botT);
    const act = f => { botT = setTimeout(f, 1300 + Math.random() * 900); };
    if (r.phase === 'r1') {
      const r1 = r.r1, p = r1.pending;
      if (!p && claimant(r1.step) === b) { const left = c.claims[b].filter(x => !playedClaims(r1, b).includes(x.id)); act(() => doClaim(b, left[0].id)); }
      else if (p && p.by !== b) { const cl = c.claims[p.by].find(x => x.id === p.claim), hand = c.rebuts[b].filter(x => !usedRebuts(r1, b).includes(x.id)); const pick = Math.random() < .7 ? cl.r : (hand.find(x => x.id !== cl.r) || {}).id || cl.r; act(() => doRebut(b, pick)); }
    } else if (r.phase === 'r2') {
      const r2 = r.r2, o = r2.offer, hu = other(b);
      if (!o && r2.turn === b) {
        let best = null;
        c.sols.forEach(S => [[]].concat(c.conds.map(k => [k.id])).forEach(cd => { const mine = satOf(c, b, S.id, cd), his = satOf(c, hu, S.id, cd), v = Math.min(mine, his) * 2 + mine + Math.random() * .6; if (mine >= 3 && (!best || v > best.v)) best = { v, sol: S.id, cd }; }));
        if (!best) best = { sol: c.sols.slice().sort((x, y) => y[b] - x[b])[0].id, cd: [] };
        act(() => doOffer(b, best.sol, best.cd));
      } else if (o && o.by !== b) {
        const mine = satOf(c, b, o.sol, o.conds), his = satOf(c, hu, o.sol, o.conds);
        if (mine >= 4 || (r2.n >= 5 && mine >= 3) || (r2.n >= MAX_OFFERS && mine >= 2)) act(() => doAccept(b));
        else { const opt = r2.n < MAX_OFFERS ? c.conds.filter(k => !o.conds.includes(k.id)).map(k => ({ k, m: satOf(c, b, o.sol, o.conds.concat([k.id])), h: satOf(c, hu, o.sol, o.conds.concat([k.id])) })).filter(z => z.m > mine && z.h >= 2).sort((x, y) => y.m - x.m)[0] : null;
          if (opt && o.conds.length < 2) act(() => doCounter(b, opt.k.id)); else act(() => doReject(b, c.reasons[b][Math.floor(Math.random() * c.reasons[b].length)])); }
      }
    }
  }
  const r1Key = r1 => r1.step + (r1.pending ? 'p' + r1.pending.by : '');

  /* ───── 화면들 ───── */
  function vsHTML(r, s, opt) {
    const c = caseById(r.case), o = other(s), me = sideCh(c, s), op = sideCh(c, o), sc = opt.score || {};
    return `<div class="dp-vs"><div class="dp-who ${opt.turn === s ? 'turn' : ''}">${faceHTML(me, 92)}<div><div class="nm"><small>나 · ${me.country} 대표</small>${me.name}</div>${sc[s] != null ? `<div class="sc">${sc[s]}</div>` : ''}</div></div>
      <div class="dp-mid">${opt.mid || 'VS'}</div>
      <div class="dp-who r ${opt.turn === o ? 'turn' : ''}">${faceHTML(op, 92)}<div><div class="nm"><small>${r.mode === 'bot' ? '컴퓨터' : '상대'} · ${op.country} 대표</small>${op.name}</div>${sc[o] != null ? `<div class="sc">${sc[o]}</div>` : ''}</div></div></div>`;
  }
  function lobbyHTML() {
    const openAll = X.SOLO || X.state.dOpen !== 'main', list = openAll ? CASES : CASES.filter(c => c.main);
    if (!U.caseSel || !list.find(c => c.id === U.caseSel)) U.caseSel = list[0].id;
    return `<h1 class="dp-big">나라 대표가 되어 협상하라</h1>
      <div class="pc note ${R}" style="margin-top:10px;font-size:18px">1라운드는 <b>주장 대결</b>, 2라운드는 <b>협상</b>. 여섯 번 안에 합의하면 <b>보너스 4점!</b></div>
      ${list.length > 1 ? `<div class="dp-cases">${list.map(c => { const A = CHARS[c.a], B = CHARS[c.b]; return `<button class="dp-case ${U.caseSel === c.id ? 'on' : ''}" data-case="${c.id}">${c.main ? '<span class="main">메인</span>' : ''}<img class="cover" src="${Book.img(c.id+'-0')}" alt=""><h3>${c.name}</h3><div class="vs">${flagSVG(A.flag, 30)} ${A.country} <span style="opacity:.6">vs</span> ${flagSVG(B.flag, 30)} ${B.country}</div></button>`; }).join('')}</div>` : ''}
      ${(() => { const c = caseById(U.caseSel), A = CHARS[c.a], B = CHARS[c.b]; return `<div class="dp-hero ${R}"><div class="who3">${faceHTML(A, 150)}<div style="margin-top:12px"><small>${A.country} 대표</small>${A.name}</div></div><div class="vs3">VS<small>${c.name}</small></div><div class="who3">${faceHTML(B, 150)}<div style="margin-top:12px"><small>${B.country} 대표</small>${B.name}</div></div></div>`; })()}
      ${did('dpRead', U.caseSel) ? `<div class="dp-acts">
        ${X.SOLO ? '' : '<button class="pbtn primary" id="dpMake">방 만들기<small>짝과 대결</small></button><button class="pbtn slate" id="dpJoin">방 번호로 들어가기<small>짝이 만든 방에 입장</small></button>'}
        <button class="pbtn" id="dpBot">컴퓨터와 대결${X.SOLO ? '' : '<small>짝이 없을 때</small>'}</button></div><button class="pbtn again" id="readBook">이야기 다시 보기</button>`
      : `<button class="pbtn primary readfirst" id="readBook">무슨 일인지 이야기부터 보기<small>다 보면 대결이 열려</small></button>${X.SOLO ? '' : '<button class="pbtn again" id="dpJoin">짝이 만든 방 번호로 들어가기</button>'}`}`;
  }
  const byLine = t => t.split(' / ').map(x => { const m = x.match(/^([^:]{1,8}): (.*)$/); return m ? `<span class="ln"><b>${m[1]} :</b><span>${m[2]}</span></span>` : x; }).join('');
  function joinHTML() {
    return `<div class="pc ${R}" style="max-width:560px;margin:8vh auto 0;text-align:center"><h2>짝이 알려 준 방 번호</h2>
      <input id="dpCode" class="dp-codein" inputmode="numeric" maxlength="4" autocomplete="off" value="${U.typed || ''}">
      <div class="row" style="margin-top:16px;gap:12px"><button class="pbtn" id="dpBack">← 뒤로</button><button class="pbtn primary" id="dpGo" style="flex:1">들어가기</button></div></div>`;
  }
  function roomHTML() {
    const r = U.room, s = mySide(), c = caseById(r.case);
    if (!s) return `<div class="pc" style="text-align:center">이 방에서 나왔어요.<br><button class="pbtn primary" id="dpLeave" style="margin-top:12px">로비로</button></div>`;
    const me = r.sides[s], ch = sideCh(c, s);
    if (r.phase === 'wait') return `<div class="pc ${R}" style="max-width:760px;margin:4vh auto 0;text-align:center"><div class="plabel">${c.title}</div><h2 style="margin:.3em 0">짝에게 이 번호를 알려 줘!</h2>
      <div class="dp-code">${r.code.split('').map(d => `<span>${d}</span>`).join('')}</div>
      <div class="row" style="justify-content:center;gap:14px">${faceHTML(ch, 96)}<div style="text-align:left;font-size:20px"><b>나는 ${ch.country} 대표 ${ch.name}</b><br><span class="dimk">짝이 들어오면 바로 시작해요</span></div></div>
      <button class="pbtn" id="dpLeave" style="margin-top:18px">방 닫기</button></div>`;
    if (r.phase === 'story') {
      if (me.ready) return `<div class="pc ${R}" style="max-width:640px;margin:8vh auto 0;text-align:center"><h2>준비 완료!</h2>${faceHTML(ch, 120)}<p class="dp-wait" style="color:#3d2a20">상대가 이야기를 다 읽을 때까지 기다리는 중…</p></div>`;
      if (U.story < c.story.length) return storyHTML(c, U.story, { lastLabel: '확인 문제', extra: X.SOLO ? '' : ' ' });
      const q = c.quiz; if (!U.opts) U.opts = X.W.shuffle([{ t: q.ok, ok: 1 }].concat(q.no.map(t => ({ t }))));
      return `<div class="pc ${R}" style="max-width:860px;margin:2vh auto 0"><div class="plabel">시작 전 확인 문제</div><h2 style="margin:.3em 0 .6em">${q.q}</h2>
        <div class="dp-hand" style="grid-template-columns:1fr">${U.opts.map((o, i) => `<button class="dp-card ${o.x ? 'miss' : ''}" data-q="${i}" ${o.x ? 'disabled style="opacity:.4;text-decoration:line-through"' : ''}>${byLine(o.t)}</button>`).join('')}</div>
        ${U.quizFb ? `<p style="color:#a8432f;font-weight:800;font-size:18px">${U.quizFb}</p>` : ''}<button class="pbtn" id="dpReread" style="margin-top:14px"> 이야기 다시 보기</button></div>`;
    }
    if (r.phase === 'brief') {
      const B = c.brief[s];
      return `<div class="pc ${R}" style="max-width:980px;margin:1vh auto 0"><div class="row" style="gap:22px;align-items:center">${faceHTML(ch, 170)}<div style="flex:1;min-width:260px">
        <div class="plabel">${c.title}${r.round > 1 ? ' · 역할 바꿔 2판' : ''}</div><h2 style="font-size:34px;margin:.2em 0">나는 ${ch.country} 대표 ${ch.name}</h2>
        <ul style="font-size:20px;line-height:1.8;margin:.2em 0 0;padding-left:1.2em">${B.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
        <div class="dp-rules"><div class="pc"><h3>1라운드 · 주장 대결</h3><ol><li>번갈아 <b>주장 카드</b>를 한 장씩 내.</li><li>상대가 주장하면 <b>반박 카드</b>로 막아.</li><li>막으면 막은 사람이 <b>2점</b>, 못 막으면 주장한 사람이 <b>2점</b>.</li></ol></div>
        <div class="pc"><h3>2라운드 · 협상</h3><ol><li><b>해결 방법</b>을 하나 골라 제안해.</li><li>상대는 <b>좋아 · 싫어 · 조건 붙이기</b>로 대답해.</li><li>합의하면 둘 다 점수를 얻고, 여섯 번 안에 못 하면 <b>둘 다 0점</b>.</li></ol></div></div>
        ${me.go ? '<p class="dp-wait" style="color:#3d2a20;margin-top:16px">상대가 준비할 때까지 기다리는 중…</p>' : '<button class="pbtn primary wide" id="dpGoBattle" style="margin-top:16px;min-height:70px;font-size:24px">준비 완료!</button>'}</div>`;
    }
    if ((r.phase === 'r1' || r.phase === 'r2') && r.r1.log.length && U.seen !== seenKey(r) && !(r.phase === 'r2' && r.r2.n > 1)) return resultHTML(r, s, c);
    if (r.phase === 'r1') return r1HTML(r, s, c);
    if (r.phase === 'r2') return r2HTML(r, s, c);
    if (r.phase === 'done') return doneHTML(r, s, c);
    return '';
  }
  const writeHTML = (id, v, ph) => `<input class="dp-write" id="${id}" maxlength="50" autocomplete="off" value="${esc(v || '')}" placeholder="${ph}">`;
  /* 주장이 어떻게 막혔는지 — '다음'을 누를 때까지 그대로 보여줌 */
  const seenKey = r => r.code + '_' + (r.round || 1) + '_' + ((r.r1 && r.r1.log) || []).length;
  function resultHTML(r, s, c) {
    const L = r.r1.log[r.r1.log.length - 1], mine = L.by === s, o = other(L.by), cl = c.claims[L.by].find(x => x.id === L.claim), rb = c.rebuts[o].find(x => x.id === L.rebut), good = L.ok !== mine;
    const say = (side, t, my) => `<div class="dp-turnline ${side === s ? '' : 'r'}">${faceHTML(sideCh(c, side), 96)}<div class="pc"><span class="tag2">${side === s ? '나' : '상대'} · ${sideCh(c, side).country}</span>${t}${my ? `<em>“${esc(my)}”</em>` : ''}</div></div>`;
    return `<div class="dp-result ${R}"><div class="pc dp-res ${good ? 'ok' : 'no'}">${L.ok ? (mine ? '상대가 막았어! 상대 +2점' : '막았어! 나 +2점') : (mine ? '내 주장이 통했어! 나 +2점' : '못 막았어. 상대 +2점')}</div>
      ${say(L.by, cl.t, L.say)}${say(o, rb.t)}
      ${L.ok ? '' : `<div class="pc dp-why">${rb.emo ? '상대를 욕하는 말은 반박이 아니야.' : '이 주장에 맞는 대답이 아니었어.'}${mine ? '' : ` 이렇게 막으면 됐어 → <b>${c.rebuts[o].find(x => x.id === cl.r).t}</b>`}</div>`}
      <button class="pbtn primary wide" id="dpSeen">다음</button></div>`;
  }
  function r1HTML(r, s, c) {
    const r1 = r.r1, p = r1.pending, cl = claimant(r1.step), o = other(s);
    let h = vsHTML(r, s, { score: r1.score, turn: p ? other(p.by) : cl, mid: `1라운드<b>${Math.min(r1.step + 1, 6)} / 6</b>` });
    if (!p && cl === s) {
      const left = c.claims[s].filter(x => !playedClaims(r1, s).includes(x.id));
      h += `<div class="dp-arena"><div class="dp-wait">${r1.step ? '이번엔 내가 주장할 차례야!' : '내가 먼저 주장할 차례야!'}</div></div><div class="plabel" style="color:#e9d7b4;margin-top:14px">내 주장 카드 — 하나 골라서 내기</div>
        <div class="dp-hand">${left.map(x => `<button class="dp-card ${U.sel === x.id ? 'sel' : ''}" data-pick="${x.id}"><span class="tag2">${sideCh(c, s).country}의 주장</span>${x.t}</button>`).join('')}</div>
        ${U.sel ? '<div class="playbar write">' + writeHTML('dpSay', U.say, '내 말로 한마디 더 써도 돼') + '<button class="pbtn primary" id="dpClaim">이 주장 내기!</button></div>' : ''}`;
    } else if (!p) {
      h += `<p class="dp-wait" style="margin-top:20px">상대가 주장 카드를 고르는 중…</p>`;
    } else if (p.by === s) {
      const C1 = c.claims[s].find(x => x.id === p.claim);
      h += `<div class="dp-arena"><div class="pc dp-claim ${R}"><span class="who2">내가 낸 주장</span>${C1.t}${p.say ? `<em>“${esc(p.say)}”</em>` : ''}</div></div><p class="dp-say2"> 이 카드를 소리 내서 읽어 줘!</p><p class="dp-wait" style="margin-top:14px">상대가 반박 카드를 고르는 중…</p>`;
    } else {
      const C1 = c.claims[o].find(x => x.id === p.claim), hand = c.rebuts[s].filter(x => !usedRebuts(r1, s).includes(x.id));
      h += `<div class="dp-arena"><div class="pc dp-claim ${R}"><span class="who2">상대 ${sideCh(c, o).country}의 주장</span>${C1.t}${p.say ? `<em>“${esc(p.say)}”</em>` : ''}</div></div>
        <div class="plabel" style="color:#e9d7b4;margin-top:14px">이 주장을 막을 반박 카드를 골라!</div>
        <div class="dp-hand">${hand.map(x => `<button class="dp-card ${U.sel === x.id ? 'sel' : ''}" data-pick="${x.id}"><span class="tag2">반박</span>${x.t}</button>`).join('')}</div>
        ${U.sel ? '<div class="playbar"><button class="pbtn primary wide" id="dpRebut">이 카드로 반박!</button></div>' : ''}`;
    }
    return h;
  }
  const starsHTML = n => `<span class="stars2">${'★'.repeat(n)}<i>${'★'.repeat(7 - n)}</i></span>`;
  function offerText(c, o) { const S = c.sols.find(x => x.id === o.sol); return `${S.t}${o.conds.length ? `<div style="font-size:.75em;margin-top:6px">${o.conds.map(k => '+ ' + c.conds.find(x => x.id === k).t).join('<br>')}</div>` : ''}${o.note ? `<em>+ “${esc(o.note)}”</em>` : ''}`; }
  function r2HTML(r, s, c) {
    const r2 = r.r2, o = r2.offer, last = (r2.log || [])[r2.log.length - 1];
    let h = vsHTML(r, s, { turn: o ? other(o.by) : r2.turn, mid: `2라운드 · 협상<b>${r2.n} / ${MAX_OFFERS}</b>` });
    h += `<div class="dp-peace">${c.peaceName}<span class="bar"><i style="width:${peaceOf(c, r2)}%"></i></span>${peaceOf(c, r2)}</div>`;
    const lastMsg = last && last.offer && last.offer.by === s ? (last.res === 'no' ? `<div class="pc dp-res no ${R}" style="font-size:20px">상대가 거절했어: “${esc(last.reason)}”<div style="font-size:15px;margin-top:4px">이유를 보고 다른 안이나 조건을 골라 봐!</div></div>` : '') : '';
    if (!o && r2.turn === s) {
      const mine = U.sel ? satOf(c, s, U.sel, U.conds) : null;
      h += lastMsg + `<div class="plabel" style="color:#e9d7b4;margin-top:16px">해결안을 하나 골라 제안해 — ★는 <u>우리 나라 만족도</u> · 상대는 몰라!</div>
        <div class="dp-hand">${c.sols.map(x => `<button class="dp-card ${U.sel === x.id ? 'sel' : ''}" data-sol="${x.id}">${x.t}${starsHTML(satOf(c, s, x.id, []))}</button>`).join('')}</div>
        ${U.sel ? `<div class="plabel" style="color:#e9d7b4;margin-top:16px">조건 붙이기 · 2개까지</div><div class="dp-conds">${c.conds.map(k => `<button class="dp-chip ${U.conds.includes(k.id) ? 'on' : ''}" data-cond="${k.id}">${k.t}<em>${k[s] > 0 ? '우리 +' + k[s] : k[s] < 0 ? '우리 ' + k[s] : '우리 0'}</em></button>`).join('')}</div>
        <div class="playbar write">${writeHTML('dpNote', U.note, r.mode === 'bot' ? '조건을 직접 써도 돼 · 컴퓨터는 카드만 보고 대답해' : '조건을 직접 써도 돼')}<button class="pbtn primary" id="dpOffer">제안하기 · 우리 만족도 ${mine}/7</button></div>` : ''}`;
    } else if (!o) {
      h += lastMsg + `<p class="dp-wait" style="margin-top:30px">상대가 해결안을 고르는 중…</p>`;
    } else if (o.by === s) {
      h += `<div class="dp-arena"><div class="pc dp-claim ${R}"><span class="who2">내가 한 제안</span>${offerText(c, o)}</div></div><p class="dp-wait" style="margin-top:14px">상대가 생각하는 중…</p>`;
    } else {
      const mine = satOf(c, s, o.sol, o.conds), can = r2.n < MAX_OFFERS && o.conds.length < 3;
      const lastC = last && last.res === 'counter' ? `<p class="dp-say2">상대가 조건을 붙여서 다시 제안했어!</p>` : '';
      h += `<div class="dp-arena"><div class="pc dp-claim ${R}"><span class="who2">상대 ${sideCh(c, other(s)).country}의 제안</span>${offerText(c, o)}<div style="font-size:16px;margin-top:10px">우리 나라 만족도 ${starsHTML(mine)}</div></div></div>${lastC}
        ${r2.n >= MAX_OFFERS ? '<p class="dp-say2" style="color:#f2c94c"> 마지막 제안이야! 거절하면 합의 실패.</p>' : ''}`;
      if (U.reason) h += `<div class="plabel" style="color:#e9d7b4;margin-top:14px">왜 싫은지 알려 줘</div><div class="dp-conds">${c.reasons[s].map((t, i) => `<button class="dp-chip" data-reason="${i}">${t}</button>`).join('')}<button class="dp-chip" data-cancel="1">← 취소</button></div>`;
      else if (U.counter) h += `<div class="plabel" style="color:#e9d7b4;margin-top:14px">어떤 조건을 붙여서 다시 제안할까?</div><div class="playbar write">${writeHTML('dpNote', U.note, r.mode === 'bot' ? '조건 직접 쓰기 · 컴퓨터는 카드만 보고 대답해' : '조건 직접 쓰기')}<button class="pbtn primary" id="dpNoteGo">쓴 조건으로 제안</button></div><div class="dp-conds">${c.conds.filter(k => !o.conds.includes(k.id)).map(k => `<button class="dp-chip" data-counter="${k.id}">${k.t}<em>→ 우리 만족도 ${satOf(c, s, o.sol, o.conds.concat([k.id]))}/7</em></button>`).join('')}<button class="dp-chip" data-cancel="1">← 취소</button></div>`;
      else h += `<div class="dp-btns"><button class="pbtn primary" id="dpYes"> 좋아</button><button class="pbtn" id="dpNo"> 싫어</button><button class="pbtn slate" id="dpCnt" ${can ? '' : 'disabled'}> 조건 붙이기</button></div>`;
    }
    return h;
  }
  function doneHTML(r, s, c) {
    const res = r.res, o = other(s), me = sideCh(c, s), op = sideCh(c, o), myLine = (r.lines || {})[s];
    const S = res.sol && c.sols.find(x => x.id === res.sol);
    let h = `<div class="pc dp-res ${res.agree ? 'ok' : 'no'} ${R}" style="font-size:clamp(26px,4vw,40px)">${res.agree ? ' 합의 성공!' : '합의 실패 — 분쟁은 계속된다'}
      ${res.agree ? `<div style="font-size:18px;margin-top:8px">${S.t}${res.conds.length ? ' + ' + res.conds.map(k => c.conds.find(x => x.id === k).t).join(' + ') : ''}${res.note ? ` + “${esc(res.note)}”` : ''}</div>` : `<div style="font-size:18px;margin-top:8px">${c.name}의 사람들은 오늘도 불안 속에서 살아가.</div>`}</div>
      <div class="dp-peace" style="font-size:18px">${c.peaceName}<span class="bar"><i style="width:${res.peace}%"></i></span>${res.peace}</div>
      <div class="dp-score">${[[s, me, '나'], [o, op, '상대']].map(([k, ch, w]) => `<div class="pc">${faceHTML(ch, 70)}<div class="plabel" style="margin-top:8px">${w} · ${ch.country}</div><b>${res.total[k]}</b><div class="dimk" style="font-size:14px">주장 ${res.r1[k]} + 만족도 ${res.sat[k]} + 합의 보너스 ${res.bonus}</div></div>`).join('')}</div>`;
    if (myLine) h += `<div class="pc" style="margin-top:14px"><div class="plabel">내가 쓴 한 줄</div><p style="font-size:20px;margin:.4em 0 0">${esc(myLine)}</p></div>`;
    else h += `<div class="pc ${R}" style="margin-top:14px"><div class="plabel">마지막 한 줄</div><div class="dp-blank" style="margin-top:8px">${res.agree ? '우리가 합의한 안은' : '합의하지 못한 이유는'}<input id="dpL1" maxlength="60" value="${esc(U.line1)}" placeholder="${res.agree ? '무엇' : '무엇'}">${res.agree ? '이다.' : '이다.'}</div>
      <div class="dp-blank">${res.agree ? '왜냐하면' : '다음에는'}<input id="dpL2" maxlength="80" value="${esc(U.line2)}" placeholder="${res.agree ? '까닭' : '어떻게 해 보고 싶은지'}">${res.agree ? '때문이다.' : ''}</div>
      <button class="pbtn primary wide" id="dpLine" style="margin-top:12px">선생님 화면으로 보내기</button></div>`;
    h += `<div class="pc note" style="margin-top:14px;font-size:18px"><b>생각해 보기</b> — ${FINAL_Q}</div>
      <div class="row" style="margin-top:14px;gap:12px">${(r.round || 1) < 2 ? '<button class="pbtn slate" id="dpSwap" style="flex:1">역할 바꿔 한 번 더</button>' : ''}<button class="pbtn" id="dpLeave" style="flex:1">${X.SOLO || X.state.dOpen !== 'main' ? '다른 분쟁 하러 가기' : '처음으로'}</button></div>`;
    return h;
  }

  /* ───── 화면 그리기 + 버튼 연결 ───── */
  function view(ctx) {
    X = ctx; ensureCSS();
    if (!U.code && !U.tried) { U.tried = true; const saved = localStorage.getItem(LSK()); if (saved) { watch(saved); } }
    const r = U.room, s = r && mySide();
    U.lastPhase = r ? r.phase + ':' + (r.r1 && r.r1.step) + ':' + (r.r2 && r.r2.n) : '';
    const key = U.view === 'room' && r ? [r.code, r.round, r.phase, U.story, r.r1 ? r1Key(r.r1) : '', r.r2 ? r.r2.n + (r.r2.offer ? 'o' : '') : '', (r.sides[s || 'a'] || {}).ready, (r.sides[s || 'a'] || {}).go, (r.lines || {})[s] ? 1 : 0, U.seen === (r.r1 ? seenKey(r) : '')].join('|') : U.view;
    enter(key);
    { const cid = U.view === 'room' && r ? r.case : (U.caseSel || 'kash'), ph = U.view === 'room' && r ? r.phase : U.view === 'join' ? 'join' : 'lobby', last = cid === 'kash' ? 7 : 5;
      ctx.setBg(cid + '-' + ({ r1: cid === 'kash' ? 6 : 1, r2: last, done: last }[ph] || 0), 'd-' + ph); }
    const body = U.view === 'join' ? joinHTML() : U.view === 'room' && r ? roomHTML() : lobbyHTML();
    ctx.app.innerHTML = ctx.topbar() + `<div class="wrap dpl">${body}</div>`; ctx.bindTop();
    bind();
  }
  function bind() {
    const $ = q => document.querySelector(q), on = (q, f) => { const e = $(q); if (e) e.onclick = f; }, all = (q, f) => document.querySelectorAll(q).forEach(e => e.onclick = () => f(e));
    const Snd = X.Snd, again = () => X.rerender();
    all('[data-case]', e => { Snd.tap(); U.caseSel = e.dataset.case; again(); });
    on('#readBook', () => { Snd.flap(); const id = U.caseSel; storyOverlay(id, () => { mark('dpRead', id); again(); }); });
    on('#dpMake', () => { Snd.flap(); create(U.caseSel, false); });
    on('#storyExit', () => leave());
    on('#dpBot', () => { Snd.flap(); create(U.caseSel, true); });
    on('#dpJoin', () => { Snd.tap(); U.view = 'join'; again(); });
    on('#dpBack', () => { U.view = 'lobby'; again(); });
    const ci = $('#dpCode'); if (ci) { ci.focus(); ci.oninput = () => { U.typed = ci.value.replace(/\D/g, ''); ci.value = U.typed; }; const go = () => { if ((U.typed || '').length === 4) { Snd.flap(); join(U.typed); } else X.toast('네 자리 번호를 넣어 줘'); }; on('#dpGo', go); ci.onkeydown = e => { if (e.key === 'Enter') go(); }; }
    on('#dpLeave', () => { Snd.tap(); const r = U.room; if (r && r.phase === 'done') { const did4 = Object.values(X.me.p4 || {}).map(p => p.case), k = CASES.findIndex(c => c.id === r.case), rest = CASES.slice(k + 1).concat(CASES.slice(0, k)); U.caseSel = (rest.find(c => !did4.includes(c.id)) || rest[0]).id; }
      if (r && r.phase === 'wait') X.store.setRoom(r.code, { phase: 'closed', sides: { a: { pid: null }, b: { pid: null } } }); leave(); });
    const r = U.room, s = r && mySide(); if (!r || !s) return;
    const c = caseById(r.case);
    all('[data-go]', e => { Snd.flap(); U.story = Math.max(0, U.story + +e.dataset.go); if (U.story >= c.story.length) mark('dpRead', r.case); window.scrollTo(0, 0); again(); });
    on('#dpReread', () => { U.story = 0; U.reread = true; again(); });
    all('[data-q]', e => { const opt = U.opts[+e.dataset.q]; if (opt.ok) { Snd.ding(); U.quizFb = ''; mark('dpQuiz', r.case); setRoom({ sides: { [s]: { ready: true, quizW: U.quizW } } }); } else { Snd.bad(); opt.x = 1; U.quizW++; U.quizFb = '다시 생각해 봐! 이야기를 다시 봐도 돼.'; again(); } });
    on('#dpSeen', () => { Snd.tap(); U.seen = seenKey(r); again(); });
    on('#dpGoBattle', () => { Snd.flap(); setRoom({ sides: { [s]: { go: true } } }); });
    all('[data-pick]', e => { Snd.tap(); U.sel = U.sel === e.dataset.pick ? null : e.dataset.pick; again(); });
    on('#dpClaim', () => { const id = U.sel; const say = U.say.trim(); U.sel = null; U.say = ''; Snd.flap(); doClaim(s, id, say); });
    on('#dpRebut', () => { const id = U.sel; U.sel = null; const p = r.r1.pending, ok = c.claims[p.by].find(x => x.id === p.claim).r === id; ok ? Snd.ding() : Snd.bad(); doRebut(s, id); });
    all('[data-sol]', e => { Snd.tap(); U.sel = U.sel === e.dataset.sol ? null : e.dataset.sol; U.conds = []; again(); });
    all('[data-cond]', e => { Snd.tap(); const k = e.dataset.cond; U.conds = U.conds.includes(k) ? U.conds.filter(x => x !== k) : U.conds.length < 2 ? U.conds.concat([k]) : U.conds; again(); });
    on('#dpOffer', () => { const sol = U.sel, cd = U.conds; U.sel = null; U.conds = []; const nt = U.note.trim(); U.note = ''; Snd.flap(); doOffer(s, sol, cd, nt); });
    on('#dpYes', () => { Snd.win(); doAccept(s); });
    on('#dpNo', () => { Snd.tap(); U.reason = true; again(); });
    on('#dpCnt', () => { Snd.tap(); U.counter = true; again(); });
    all('[data-cancel]', () => { U.reason = false; U.counter = false; again(); });
    all('[data-reason]', e => { Snd.bad(); U.reason = false; doReject(s, c.reasons[s][+e.dataset.reason]); });
    all('[data-counter]', e => { Snd.flap(); U.counter = false; const nt = U.note.trim(); U.note = ''; doCounter(s, e.dataset.counter, nt); });
    on('#dpNoteGo', () => { const nt = U.note.trim(); if (nt.length < 2) { X.toast('조건을 써 줘!'); return; } U.counter = false; U.note = ''; Snd.flap(); doCounter(s, null, nt); });
    [['#dpSay', 'say'], ['#dpNote', 'note']].forEach(([q, k]) => { const e = $(q); if (e) e.oninput = () => U[k] = e.value; });
    const l1 = $('#dpL1'), l2 = $('#dpL2'); if (l1) { l1.oninput = () => U.line1 = l1.value; l2.oninput = () => U.line2 = l2.value; }
    on('#dpLine', () => { const a = U.line1.trim(), b = U.line2.trim(); if (a.length < 2 || b.length < 2) { X.toast('빈칸 두 개를 다 채워 줘!'); return; }
      const res = r.res, line = res.agree ? `우리가 합의한 안은 ${a}이다. 왜냐하면 ${b} 때문이다.` : `합의하지 못한 이유는 ${a}이다. 다음에는 ${b}`;
      Snd.win(); U.line1 = ''; U.line2 = ''; setRoom({ lines: { [s]: line } }); saveRecord(line); });
    on('#dpSwap', () => { Snd.flap(); rematch(); });
  }
  function reset() { document.querySelector('.dp-overlay [data-x]')?.click(); if (U.unsub) U.unsub(); U = { view: 'lobby', code: null, room: null, unsub: null, story: 0, sel: null, conds: [], quizW: 0, quizFb: '', opts: null, caseSel: null, line1: '', line2: '', say: '', note: '', seen: '', reason: false, counter: false, screen: '', tried: false }; }

  /* ═════════════ 진행판 ═════════════ */
  function storyOverlay(caseId, onDone) {
    ensureCSS();
    const c = caseById(caseId); let i = 0, auto = false, talk = !!voice, stop = null;
    const el = document.createElement('div'); el.className = 'dp-overlay dp-root'; document.body.appendChild(el);
    const close = () => { if (stop) stop(); el.remove(); document.removeEventListener('keydown', key); };
    const go = d => { if (stop) stop(); stop = null; i = clamp(i + d, 0, c.story.length - 1); draw(); };
    function draw() {
      el.scrollTop = 0; el.innerHTML = storyHTML(c, i, { lastLabel: onDone ? '다 봤어!' : '닫기', extra: `<button class="pbtn ${auto ? 'on' : ''}" data-auto="1">${auto ? ' 자동 멈춤' : ' 자동 넘김'}</button><button class="pbtn ${talk ? 'on' : ''}" data-talk="1">${talk ? '읽어 주기 켬' : ' 읽어 주기 끔'}</button><button class="pbtn" data-x="1">닫기</button>` });
      el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { if (+b.dataset.go > 0 && i === c.story.length - 1) { close(); return onDone && onDone(); } go(+b.dataset.go); });
      el.querySelector('[data-auto]').onclick = () => { auto = !auto; draw(); };
      el.querySelector('[data-talk]').onclick = () => { if(!voice) {pickVoice(); if(!voice){el.querySelector('[data-talk]').textContent='한국어 음성 없음';return;}} talk = !talk; if (!talk && stop) { stop(); stop = null; } draw(); };
      el.querySelector('[data-x]').onclick = close;
      if (stop) { stop(); stop=null; } if (talk || auto) { stop = talk ? speak(c, i, () => { if (auto && i < c.story.length - 1) go(1); }) : (t => () => clearTimeout(t))(setTimeout(() => { if (auto && i < c.story.length - 1) go(1); }, 4000 + strip(c.story[i].t).length * 90)); }
    }
    function key(e) { if (e.key === 'ArrowRight' || (e.key === ' ' && e.target.tagName!=='BUTTON')) {e.preventDefault();go(1);} else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', key); draw();
  }
  /* 방 목록 요약 (진행판) — reveal 전에는 결과를 숨김 */
  function teacherHTML(rooms, state, reveal) {
    const L = Object.values(rooms || {}).filter(r => r && r.phase && r.phase !== 'closed'), by = ph => L.filter(r => r.phase === ph).length;
    const done = L.filter(r => r.phase === 'done' && r.res), agree = done.filter(r => r.res.agree).length;
    const steps = [['wait', '짝 기다림'], ['story', '이야기 읽는 중'], ['brief', '역할 확인'], ['r1', '1라운드 주장'], ['r2', '2라운드 협상'], ['done', '끝']];
    let h = `<div class="card"><div class="stats" style="align-items:center">${steps.map(([k, t]) => `<div><span>${t}</span><b class="stat" style="font-size:28px${k === 'done' ? ';color:var(--grn)' : ''}">${by(k)}</b></div>`).join('')}
      <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap"><button class="btn ${state.dOpen !== 'main' ? 'on' : ''}" id="dpOpen">${state.dOpen !== 'main' ? '네 분쟁 모두 열림' : '카슈미르만 열림'}</button><button class="btn pri" id="dpReveal">${reveal ? ' 결과 숨기기' : ' 결과 공개'}</button></div></div>
      <p class="dim" style="margin:4px 0 0">그림책 같이 보기 ${CASES.map(c => `<button class="btn dpStory" data-id="${c.id}" style="margin:3px"> ${c.name}</button>`).join('')}</p></div>`;
    if (!reveal) return h + `<div class="card" style="margin-top:14px"><p class="ask">진행 중인 방 ${L.length}개 · 끝난 방 ${done.length}개</p></div>`;
    h += `<div class="card" style="margin-top:14px"><p class="ask"> 합의 성공 ${agree} / ${done.length}판</p>`;
    CASES.forEach(c => { const D = done.filter(r => r.case === c.id); if (!D.length) return; const cnt = {}; D.forEach(r => { const k = r.res.agree ? r.res.sol : 'none'; cnt[k] = (cnt[k] || 0) + 1; });
      h += `<h3 style="margin:14px 0 6px">${c.name} <span class="dim" style="font-size:14px">${D.length}판</span></h3>` + c.sols.concat([{ id: 'none', t: '합의 실패' }]).filter(S => cnt[S.id]).map(S => `<div class="bar" style="color:${S.id === 'none' ? 'var(--red)' : 'var(--cyan)'}"><span class="n">${cnt[S.id]}</span><span class="b" style="width:${cnt[S.id] / D.length * 50}%"></span><span style="color:var(--txt);flex:1">${S.t}</span></div>`).join(''); });
    const lines = []; done.forEach(r => { const c = caseById(r.case); ['a', 'b'].forEach(k => { const ln = (r.lines || {})[k]; if (ln && !r.sides[k].bot) lines.push(`<div class="why"><b>${esc(r.sides[k].name)} · ${CHARS[c[k]].country}</b> ${esc(ln)}</div>`); });
      ((r.r1 && r.r1.log) || []).filter(l => l.say).forEach(l => lines.push(`<div class="why"><b>${esc(r.sides[l.by].name)} · 직접 쓴 주장</b> ${esc(l.say)}</div>`)); if (r.res.note) lines.push(`<div class="why"><b>직접 쓴 조건</b> ${esc(r.res.note)}</div>`); });
    return h + `</div><div class="card" style="margin-top:14px"><p class="ask"> ${FINAL_Q}</p>${lines.join('') || '<p class="dim">학생들이 쓴 한 줄이 여기에 모여요.</p>'}</div>`;
  }

  return { CASES, CHARS, caseById, view, reset, storyOverlay, teacherHTML, sceneMap, storyHTML, satOf, FINAL_Q };
})();
