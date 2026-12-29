/* 욕설 필터 — 단어 목록은 badwords-ko(MIT, https://www.npmjs.com/package/badwords-ko)를 바탕으로 수업에 맞게 고침.
   띄어쓰기·숫자·기호·초성으로 피해 쓴 것도 잡고, '영향을 미친', '다시 발표', '새끼손가락' 같은 정상 문장은 통과시킴. */
window.isBad = (function () {
  const OK = /시발점|시발역|시바견|시바이누|새끼(손가락|발가락|고양이|강아지|동물|줄)|졸라매|곱씹|(무지|조|번|베)개같|영향을?(크게|많이|모두)?미[치친쳤칠칩][가-힣]*/g;
  const BAD = new RegExp(['[시씨쉬쒸슈쓔][이]*[발빨팔벌펄뻘]', '^[아오에이]*[시씨]바[알라앙류]?$', '[시씨][부뷰][럴렬랄]', '[시씨]방새', '십새|십창|십할|씹(새|할|년|창|덕|못|팔|치|귀)', '썅|쌍[년놈]|개년|년놈|미친[년놈넘새개]|미친것|미쳤[나냐네니어]|미췬|미틴',
    '새끼|새퀴|색[희히]|샛기|쌔끼|섀끼|샊기|새키', '병신|븅신|빙신|병크|등신|또라이|똘아이|돌아이|도라이|찐따|저능아', '지랄|[지G]랄|염병|옘병|엠병', '존나|졸라|존내|좆|좇|엿먹|엿같|개같|개소리|개쓰레기|쓰레기새|인간말종', '꺼져|꺼지세요|닥쳐라|닥치세|입닥|뒤져라|뒤질래|뒤졌|뒤진다|뒈져|죽여버|죽어라|죽여줄',
    '애미|앰창|엠창|엄창|느금|느그|니엄마|니애비|느개비|니미럴', '빠큐|뻐큐|뻑큐|뻑유|아가리|대갈|주둥이닥', '창녀|걸레년|섹스|섹쓰|야동|자위(해|하자|중)|강간|딸딸이|보빨', '짱깨|짱개|짱꼴라|쪽바리|쪽발이|떼놈|때놈|되놈|깜둥이|검둥이|니그로', '한남충|김치녀|된장녀|맘충|틀딱|급식충|홍어',
    'ㅅㅂ|ㅆㅂ|ㅅ발|ㅆ발|시ㅂ|씨ㅂ|ㅂㅅ|ㅄ|ㅂ신|ㅈㄹ|ㅈ랄|지ㄹ|ㅈㄴ|ㅈ나|ㅈ같|ㄲㅈ|ㅁㅊ|ㄱㅅㄲ|ㅅㄲ|ㅅ끼|새ㄲ|ㄴㄱㅁ|ㄷㅊ|ㅗ',
    'fuck|fck|shit|bitch|asshole|nigg|sibal|ssibal|shibal|tlqkf|qudtls|wlfkf|rotori'].join('|'));
  return function (text) {
    const words = String(text || '').toLowerCase().normalize('NFC').split(/\s+/).map(w => w.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-z]/g, ''));
    const out = []; let run = '';                                  // 한 글자씩 띄어 쓴 것("시 발")은 붙여서 검사
    words.forEach(w => { if (!w) return; if (w.length === 1) run += w; else { if (run) out.push(run); run = ''; if (w) out.push(w); } }); if (run) out.push(run);
    const joined = out.join(' ').replace(/영향을? ?(크게|많이)? ?미[치친쳤칠칩][가-힣]*/g, '');
    if (/(^|야 ?|좀 |너 ?|그냥 )닥쳐$/.test(joined)) return true;
    return joined.split(' ').some(w => { const t = w.replace(OK, ''); return BAD.test(t) || BAD.test(t.replace(/[ㅏ-ㅣ]/g, '')) || BAD.test(t.replace(/(.)\1+/g, '$1')); });
  };
})();
