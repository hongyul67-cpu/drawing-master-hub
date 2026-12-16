/* ══════════════════════════════════════════════════════════════
   제도 마스터 — 수업 슬라이드 원고
   index.html 이 공용 뷰어(links/board-pro.js)로 띄운다. window.LESSON / window.UNITS 로 읽힌다.
   단원 6개 · 슬라이드 25장 — 단원마다 3~5장.

   슬라이드 한 장 =
     u    단원 이름(상단 표시)
     t    제목
     svg  칠판에 띄울 그림(인라인 SVG · 흰 배경 위에 그린다)
     cap  그림 설명 한 줄
     pts  요점(먼저 보여 줄 내용) — HTML 허용
     ask  발문(학생에게 던지는 질문) — 한 번 눌러야 열린다
     ansq/anso/ansa/anse  확인 퀴즈 · 보기 · 정답번호(0부터) · 해설
     go   [버튼 문구, 학생용 도구 주소] — 이 주제를 바로 실습으로 넘길 때
   ══════════════════════════════════════════════════════════════ */

var P = 'https://hongyul67-cpu.github.io/';   /* 학생용 도구 주소 앞부분 */

/* 그림 공통 — 흰 배경에 어울리는 색 */
var C = {
  ink:'#111827', dim:'#6b7280', line:'#374151',
  red:'#dc2626', blue:'#2563eb', green:'#059669', gold:'#b45309'
};

function svg(w, h, body){
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="max-height:38vh" '
       + 'xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">'
       /* 도면은 흰 종이 위에 그린다. 공용 뷰어의 그림칸은 어두운 색이라
          바탕을 깔지 않으면 검은 선이 보이지 않는다. */
       + '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="10" fill="#ffffff"/>'
       + '<defs>'
       + '<marker id="ar" markerWidth="9" markerHeight="9" refX="8" refY="3" orient="auto">'
       +   '<path d="M0,0 L8,3 L0,6 z" fill="' + C.ink + '"/></marker>'
       + '<marker id="arS" markerWidth="9" markerHeight="9" refX="1" refY="3" orient="auto">'
       +   '<path d="M8,0 L0,3 L8,6 z" fill="' + C.ink + '"/></marker>'
       + '</defs>' + body + '</svg>';
}
function tx(x, y, s, o){
  o = o || {};
  return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '" '
       + 'fill="' + (o.c || C.ink) + '" text-anchor="' + (o.a || 'start') + '" '
       + (o.b ? 'font-weight="700" ' : '') + '>' + s + '</text>';
}
/* 45° 해칭 — 잘린 면. dir 이 -1 이면 반대 방향(135°)으로 긋는다 */
function hatch(x, y, w, h, step, color, dir){
  var o = '', s = step || 12, c = color || C.ink, i;
  for (i = -h; i < w; i += s){
    var x1 = x + i, y1 = (dir === -1) ? y : y + h;
    var x2 = x + i + h, y2 = (dir === -1) ? y + h : y;
    if (x1 < x){ y1 = (dir === -1) ? y + (x - x1) : y + h - (x - x1); x1 = x; }
    if (x2 > x + w){ y2 = (dir === -1) ? y + h - (x2 - (x + w)) : y + (x2 - (x + w)); x2 = x + w; }
    if (x1 >= x + w || x2 <= x) continue;
    o += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="1"/>';
  }
  return o;
}

/* 양쪽 화살표 치수선 */
function dim(x1, y1, x2, y2){
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" '
       + 'stroke="' + C.ink + '" stroke-width="1" marker-start="url(#arS)" marker-end="url(#ar)"/>';
}

var LESSON = [

/* ───────────────── 단원 ① 도면의 기초 ───────────────── */
{
  u:'① 도면의 기초', t:'도면은 약속이다 — 양식부터 맞춘다',
  svg: svg(520, 272,
      '<rect x="10" y="10" width="500" height="240" fill="none" stroke="' + C.dim + '" stroke-width="1"/>' +
      '<rect x="28" y="28" width="464" height="204" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<rect x="322" y="162" width="170" height="70" fill="#f3f4f6" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="322" y1="185" x2="492" y2="185" stroke="' + C.ink + '"/>' +
      '<line x1="322" y1="208" x2="492" y2="208" stroke="' + C.ink + '"/>' +
      '<line x1="410" y1="185" x2="410" y2="232" stroke="' + C.ink + '"/>' +
      tx(330, 179, '품 명', {size:11}) + tx(330, 202, '척 도', {size:11}) +
      tx(418, 202, '투상법', {size:11}) + tx(330, 225, '작성자', {size:11}) +
      tx(418, 225, '날 짜', {size:11}) +
      '<line x1="260" y1="18" x2="260" y2="30" stroke="' + C.red + '" stroke-width="2.5"/>' +
      '<line x1="260" y1="230" x2="260" y2="242" stroke="' + C.red + '" stroke-width="2.5"/>' +
      '<line x1="18" y1="130" x2="30" y2="130" stroke="' + C.red + '" stroke-width="2.5"/>' +
      '<line x1="490" y1="130" x2="502" y2="130" stroke="' + C.red + '" stroke-width="2.5"/>' +
      tx(150, 90, '도 형 을 그 리 는 자 리', {size:15, c:C.dim, a:'middle'}) +
      tx(255, 258, '① 윤곽선  ② 중심마크(빨강)  ③ 표제란', {size:12, c:C.dim, a:'middle'})),
  cap:"A3 용지의 윤곽선·중심마크·표제란 배치 예시",
  pts:["<b>윤곽선</b> — 종이 가장자리에서 안쪽으로 들여 그은 굵은 사각형. 인쇄·복사할 때 도형이 잘리지 않게 지켜 주는 선이다.", "<b>중심마크</b> — 네 변의 한가운데 그은 짧은 선. 도면을 접거나 마이크로필름으로 찍을 때 <b>중심을 맞추는 기준</b>이 된다.", "이 예시의 표제란은 오른쪽 아래에 있다. 품명·척도·투상법·작성자·날짜 등을 확인한다.", "이 칸이 오른쪽 아래인 이유는 간단하다. 도면을 A4 크기로 접었을 때 <b>맨 위로 올라오는 자리</b>라서, 펴 보지 않고도 무슨 도면인지 알 수 있다."],
  ask:"도면을 접어서 서류철에 꽂아 두었다. 펴 보지 않고 무슨 부품 도면인지 알려면 어디를 봐야 할까?",
  ansq:"이 수업의 A3 가로 도면에서 표제란의 위치는?",
  anso:["왼쪽 위", "오른쪽 위", "왼쪽 아래", "오른쪽 아래"],
  ansa:3,
  anse:"표제란은 <b>오른쪽 아래</b>가 원칙입니다. 도면을 규정대로 접으면 표제란이 겉으로 드러나기 때문입니다.",
  go:["📐 도면 양식 · 척도 도구 열기", "https://hongyul67-cpu.github.io/paper-scale-master/"],
  reviewReason:"오른쪽 아래 표제란의 품명을 봅니다. 이 예시처럼 표제란이 겉으로 나오게 접으면 도면 전체를 펴지 않아도 부품을 찾을 수 있습니다."
},

{
  u:'① 도면의 기초', t:'척도 — 실물과 그림의 비율',
  svg: svg(520, 220,
      '<rect x="30" y="67.5" width="90" height="45" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      tx(75, 45, '현척 1 : 1', {a:'middle', b:1}) + tx(75, 140, '그린 크기 = 실물', {a:'middle', size:11, c:C.dim}) +
      '<rect x="200" y="78.75" width="45" height="22.5" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      tx(222, 45, '축척 1 : 2', {a:'middle', b:1}) + tx(222, 140, '실물보다 작게', {a:'middle', size:11, c:C.dim}) +
      '<rect x="320" y="45" width="180" height="90" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      tx(410, 32, '배척 2 : 1', {a:'middle', b:1}) + tx(410, 161, '실물보다 크게', {a:'middle', size:11, c:C.dim}) +
      tx(260, 184, '실물 80 × 40 mm  ·  척도 비교용 모식도', {a:'middle', size:15, b:1}) + tx(260, 207, 'A : B  =  도면에 그린 길이  :  실물 길이', {a:'middle', size:14, b:1, c:C.blue})),
  cap:"같은 부품을 세 가지 척도로 그린 모습 — 치수는 세 장 모두 똑같이 적는다",
  pts:["척도는 <b>A : B = 도면 길이 : 실물 길이</b>. 앞이 도면, 뒤가 실물이다.", "<b>현척 1:1</b> 실물과 같게 · <b>축척 1:2, 1:5</b> 작게 · <b>배척 2:1, 5:1</b> 크게.", "가장 중요한 원칙 — <b>척도를 바꿔도 치수 숫자는 실물 치수 그대로 적는다.</b> 1:2로 줄여 그렸다고 치수를 반으로 적으면 안 된다.", "축소 인쇄하거나 화면 배율을 바꾸면 보이는 길이가 달라진다. 제품 크기는 기입된 치수로 읽는다."],
  ask:"실물 80 × 40 mm 판을 1:2로 그립니다. 종이에 그릴 가로와 세로는 몇 mm이고, 기입할 가로 치수는 얼마인가요?",
  ansq:"배척 5 : 1 로 그린 도면에 대한 설명으로 옳은 것은?",
  anso:["실물보다 5배 작게 그렸다", "실물보다 5배 크게 그렸다", "실물과 같은 크기다", "치수를 5배로 적는다"],
  ansa:1,
  anse:"앞이 도면, 뒤가 실물이므로 <b>도면 5 : 실물 1</b> — 크게 그린 배척입니다. 작은 부품을 볼 때 씁니다. 치수는 언제나 실물 치수를 적습니다.",
  go:["📐 도면 양식 · 척도 도구 열기", "https://hongyul67-cpu.github.io/paper-scale-master/"],
  reviewReason:"1:2에서는 가로 80 ÷ 2 = 40 mm, 세로 40 ÷ 2 = 20 mm로 그립니다. 가로 치수는 실제 길이인 80을 적습니다. 화면이나 인쇄물에 보이는 모식도를 자로 재지 않습니다."
},

{
  u:'① 도면의 기초', t:'선의 종류 — 굵기와 모양으로 말한다',
  svg: svg(520, 250,
      /* 외형선 */
      '<rect x="60" y="40" width="180" height="90" fill="none" stroke="' + C.ink + '" stroke-width="3"/>' +
      /* 숨은선 */
      '<line x1="105" y1="40" x2="105" y2="130" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      '<line x1="150" y1="40" x2="150" y2="130" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      /* 중심선 */
      '<line x1="40" y1="85" x2="260" y2="85" stroke="' + C.red + '" stroke-width="1.2" stroke-dasharray="16 4 3 4"/>' +
      /* 가상선 */
      '<path d="M240,40 L300,40 L300,130 L240,130" fill="none" stroke="' + C.blue + '" stroke-width="1.4" stroke-dasharray="16 4 3 4 3 4"/>' +
      tx(330, 52, '굵은 실선 · 외형선', {size:13}) +
      tx(330, 82, '가는 파선 · 숨은선', {size:13}) +
      tx(330, 112, '─·─·─  가는 1점쇄선 = 중심선', {size:13, c:C.red}) +
      tx(330, 142, '─··─··  가는 2점쇄선 = 가상선', {size:13, c:C.blue}) +
      tx(260, 200, '굵기 비율   굵은 : 가는  =  2 : 1', {a:'middle', size:14, b:1}) +
      tx(260, 228, '겹치면 우선순위  외형선 → 숨은선 → 중심선', {a:'middle', size:13, c:C.dim})),
  cap:"선 하나하나가 뜻을 가진다 — 굵기와 끊김 모양이 곧 의미다",
  pts:["<b>굵은 실선</b> = 외형선. 눈에 보이는 모서리.", "<b>가는 파선</b> = 숨은선. 물체 안쪽에 가려 안 보이는 모서리.", "<b>가는 1점쇄선</b> = 중심선 · 기준선. 구멍이나 축의 한가운데.", "<b>가는 2점쇄선</b> = 가상선. 움직인 뒤의 위치, 인접 부품, 가공 전 모양처럼 <b>지금 여기 없는 것</b>.", "한자리에 두 선이 겹치면 <b>외형선 → 숨은선 → 중심선</b> 순서로 굵고 중요한 선을 살린다."],
  ask:"닫힌 문과 함께 열었을 때의 위치도 표시하려면 어떤 선을 쓸까요? 둘 다 굵은 실선이면 무엇이 헷갈릴까요?",
  ansq:"물체 안쪽에 가려서 보이지 않는 모서리를 나타내는 선은?",
  anso:["굵은 실선", "가는 파선", "가는 1점쇄선", "가는 2점쇄선"],
  ansa:1,
  anse:"가려진 모서리는 <b>숨은선(가는 파선)</b>입니다. 2점쇄선은 지금 그 자리에 없는 것 — 움직인 위치나 옆 부품을 나타냅니다.",
  go:["🔍 도면읽기 종합 도구 열기", "https://hongyul67-cpu.github.io/domyeon-master/"],
  reviewReason:"닫힌 문을 본래 위치로 그렸다면 열린 위치는 가는 2점쇄선인 가상선으로 나타냅니다. 두 위치를 모두 굵은 실선으로 그리면 현재 보이는 모서리와 혼동합니다."
},

{
  u:'① 도면의 기초', t:'치수기입 — 한 번만, 보기 좋은 곳에',
  svg: svg(520, 230,
      '<rect x="90" y="60" width="230" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<circle cx="150" cy="100" r="18" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="150" y1="74" x2="150" y2="126" stroke="' + C.red + '" stroke-width="1" stroke-dasharray="10 3 2 3"/>' +
      /* 치수보조선 */
      '<line x1="90" y1="140" x2="90" y2="180" stroke="' + C.ink + '" stroke-width="1"/>' +
      '<line x1="320" y1="140" x2="320" y2="180" stroke="' + C.ink + '" stroke-width="1"/>' +
      dim(90, 172, 320, 172) + tx(205, 166, '120', {a:'middle', size:14, b:1}) +
      '<line x1="320" y1="60" x2="368" y2="60" stroke="' + C.ink + '" stroke-width="1"/>' +
      '<line x1="320" y1="140" x2="368" y2="140" stroke="' + C.ink + '" stroke-width="1"/>' +
      dim(360, 60, 360, 140) + tx(372, 104, '40', {size:14, b:1}) +
      /* 지름 지시선 */
      '<line x1="163" y1="88" x2="215" y2="42" stroke="' + C.ink + '" stroke-width="1" marker-start="url(#arS)"/>' +
      tx(218, 40, '∅20', {size:14, b:1}) +
      tx(260, 210, '치수선(화살표) · 치수보조선(도형에서 뻗은 가는 선) · 지시선', {a:'middle', size:12, c:C.dim})),
  cap:"치수선은 도형 바깥에, 치수보조선은 도형에서 살짝 띄워 뽑는다",
  pts:["치수는 <b>완성된 물체의 크기</b>를 적는다. 가공 도중 크기가 아니다.", "같은 치수를 <b>두 번 적지 않는다.</b> 중복 치수는 도면을 고칠 때 한쪽만 고쳐져 사고가 난다.", "치수는 해당 형상을 가장 명확히 보여 주는 투상도에 읽기 쉽게 배치한다.", "단위는 <b>mm</b>이고 <b>단위 기호는 쓰지 않는다.</b> mm가 아닐 때만 단위를 밝힌다.", "치수보조선은 도형에서 조금 띄워 시작하고 치수선을 조금 넘겨서 끝낸다 — 외형선과 헷갈리지 않게."],
  ask:"가로 120 을 위쪽에도 적고 아래쪽에도 적어 두면 더 친절할까? 실제 현장에서 어떤 문제가 생길까?",
  ansq:"mm를 기본 단위로 정한 완성 부품도에서 치수 기입 원칙에 맞지 않는 것은?",
  anso:["mm 단위 기호는 생략한다", "동일한 제작 치수를 서로 다른 두 곳에 반복한다", "형상이 분명히 보이는 투상도에 적는다", "완성된 물체의 크기를 적는다"],
  ansa:1,
  anse:"<b>중복 치수는 금지</b>입니다. 설계 변경 때 한쪽만 고쳐지면 두 치수가 어긋나 불량이 납니다.",
  go:["📏 치수기입 도구 열기", "https://hongyul67-cpu.github.io/dimensioning-master/"],
  reviewReason:"120을 두 번 쓰면 설계를 바꿀 때 한 곳만 고쳐 서로 다른 치수가 남을 수 있습니다. 가로 길이가 가장 잘 보이는 곳 한 곳에 표시합니다."
},

{
  u:'① 도면의 기초', t:'치수를 적는 네 가지 요소',
  svg: svg(520, 250,
      '<rect x="130" y="60" width="200" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="130" y1="145" x2="130" y2="200" stroke="' + C.ink + '" stroke-width="1"/>' +
      '<line x1="330" y1="145" x2="330" y2="200" stroke="' + C.ink + '" stroke-width="1"/>' +
      dim(130, 188, 330, 188) +
      tx(230, 181, '120', {a:'middle', b:1}) +
      tx(230, 45, '치수 숫자는 도면 아래쪽에서 읽도록 쓴다', {a:'middle', size:12, c:C.dim}) +
      tx(348, 172, '외형선에서 10mm 정도 띄운다', {size:11, c:C.blue}) +
      tx(348, 196, '보조선은 치수선을 2~3mm 넘게', {size:11, c:C.blue}) +
      tx(230, 228, '① 치수선  ② 치수보조선  ③ 화살표  ④ 치수 숫자', {a:'middle', size:12, c:C.dim})),
  cap:"치수선 · 치수보조선 · 화살표 · 치수 숫자 — 이 넷이 치수 기입의 요소다",
  pts:["치수 기입의 요소는 <b>치수선 · 치수보조선 · 화살표 · 치수 숫자</b> 네 가지다.", "이 연습에서는 첫 치수선을 외형선에서 약 10 mm 띄우고, 여러 줄일 때는 일정 간격으로 그린다.", "여기서는 치수보조선을 치수선보다 약 2~3 mm 길게 그려 경계를 구별한다.", "치수선이 여러 줄이면 <b>작은 치수를 안쪽, 큰 치수를 바깥쪽</b>에 둔다.", "한 도면 안에서 화살표는 <b>모양과 크기를 통일</b>한다."],
  ask:"치수선을 세 줄 그어야 한다. 큰 치수를 도형에 가장 가깝게 두면 나머지 치수선은 어떻게 될까?",
  ansq:"치수선을 여러 개 그을 때의 배치 원칙은?",
  anso:["큰 치수를 안쪽, 작은 치수를 바깥쪽에", "작은 치수를 안쪽, 큰 치수를 바깥쪽에", "모두 같은 선 위에 겹쳐서", "순서는 상관없다"],
  ansa:1,
  anse:"짧은 부분 치수를 안쪽에, 전체 치수를 바깥쪽에 배치하면 보조선과 치수선의 교차를 줄일 수 있습니다.",
  go:["📏 치수기입 도구 열기", "https://hongyul67-cpu.github.io/dimensioning-master/"],
  reviewReason:"전체 길이를 안쪽에 두면 부분 치수의 보조선이 전체 치수선을 가로질러 읽기 어렵습니다. 짧은 부분 치수부터 안쪽에 두고 전체 치수는 바깥에 둡니다."
},

{
  u:'② 기본 도법', t:'작도의 뿌리 — 재지 않고 교점을 쓴다',
  svg: svg(520, 262,
      '<circle cx="190" cy="150" r="100" fill="none" stroke="' + C.blue + '" stroke-width="1" stroke-dasharray="5 4"/>' +
      '<circle cx="350" cy="150" r="100" fill="none" stroke="' + C.blue + '" stroke-width="1" stroke-dasharray="5 4"/>' +
      '<line x1="190" y1="150" x2="350" y2="150" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<circle cx="190" cy="150" r="4" fill="' + C.ink + '"/><circle cx="350" cy="150" r="4" fill="' + C.ink + '"/>' +
      tx(184, 172, 'A', {size:13, b:1}) + tx(344, 172, 'B', {size:13, b:1}) +
      '<line x1="270" y1="78" x2="270" y2="222" stroke="' + C.red + '" stroke-width="2.5"/>' +
      '<circle cx="270" cy="90" r="4" fill="' + C.red + '"/><circle cx="270" cy="210" r="4" fill="' + C.red + '"/>' +
      '<rect x="270" y="136" width="14" height="14" fill="none" stroke="' + C.red + '" stroke-width="1.2"/>' +
      tx(270, 72, 'P', {a:'middle', size:13, b:1, c:C.red}) +
      tx(270, 240, 'Q', {a:'middle', size:13, b:1, c:C.red}) +
      tx(30, 40, '같은 반지름으로 두 번 → 만난 두 점을 잇는다', {size:12, c:C.blue, b:1})),
  cap:"A와 B에서 같은 반지름으로 그린 두 호가 만난 점 P·Q — 두 점 모두 A·B에서 같은 거리다",
  pts:["작도의 뿌리는 하나다 — <b>자로 재지 않고, 컴퍼스로 두 번 그려 생긴 교점</b>을 쓴다.", "선분 AB의 수직 2등분 — A와 B에서 <b>같은 반지름</b>으로 호를 그려 만난 두 점을 잇는다.", "반지름은 <b>AB의 절반보다 크게</b> 잡아야 두 호가 만난다.", "P도 Q도 A·B에서 같은 거리이므로 그 선은 AB와 <b>직각</b>으로 만나고 <b>한가운데</b>를 지난다.", "각의 2등분도 원리가 같다 — 두 변 위의 등거리 점에서 호를 그어 <b>합동인 삼각형</b>을 만든다."],
  ask:"반지름을 AB의 절반보다 작게 잡고 두 호를 그리면 어떤 일이 생길까?",
  ansq:"선분의 수직 2등분에서 컴퍼스 반지름을 어떻게 잡아야 하는가?",
  anso:["AB의 절반보다 작게", "AB의 절반보다 크게", "반드시 AB와 같게", "길이에 상관없다"],
  ansa:1,
  anse:"절반보다 <b>커야</b> 두 호가 만납니다. 만난 두 점은 A·B에서 등거리라, 이으면 수직 이등분선이 됩니다.",
  go:["✏️ 기본 도법 작도 트레이너 열기", "https://hongyul67-cpu.github.io/basic-construction-master/"],
  reviewReason:"두 반지름의 합이 AB보다 작아 두 호가 만나지 않습니다. 정확히 절반이면 한 점에서만 만나므로 P와 Q를 얻으려면 절반보다 커야 합니다."
},

{
  u:'② 기본 도법', t:'정육각형 — 한 변이 곧 반지름',
  svg: svg(520, 250,
      '<circle cx="250" cy="130" r="88" fill="none" stroke="' + C.dim + '" stroke-width="1" stroke-dasharray="5 4"/>' +
      '<polygon points="338,130 294,54 206,54 162,130 206,206 294,206" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="250" y1="130" x2="338" y2="130" stroke="' + C.red + '" stroke-width="2.5"/>' +
      '<line x1="338" y1="130" x2="294" y2="54" stroke="' + C.red + '" stroke-width="4"/>' +
      '<circle cx="250" cy="130" r="3.5" fill="' + C.ink + '"/>' +
      tx(290, 124, 'R', {size:13, b:1, c:C.red}) +
      tx(356, 76, '한 변 = 반지름 R', {size:13, b:1, c:C.red}) +
      tx(250, 238, '반지름 그대로 원둘레를 여섯 번 찍으면 제자리로 돌아온다', {a:'middle', size:12, c:C.dim})),
  cap:"육각 볼트머리·너트를 그릴 때 그대로 쓰는 작도",
  pts:["원에 내접하는 정육각형은 <b>한 변의 길이 = 반지름</b>이다.", "그래서 컴퍼스를 반지름 그대로 둔 채 원둘레를 찍어 나가면 <b>정확히 여섯 번</b>에 제자리로 돌아온다.", "도면에서 <b>육각 볼트머리 · 너트</b>를 그릴 때 이 작도를 그대로 쓴다.", "정오각형은 이렇게 되지 않는다 — 한 변이 반지름과 같지 않아 따로 작도해야 한다."],
  ask:"정육각형을 찍어 나갔는데 여섯 번째 점이 시작점과 어긋났다. 무엇부터 확인해야 할까?",
  ansq:"원에 내접하는 정육각형에서 한 변의 길이는?",
  anso:["반지름과 같다", "지름과 같다", "반지름의 절반이다", "반지름의 세 배다"],
  ansa:0,
  anse:"중심과 이웃한 꼭짓점 두 개를 이으면 중심각 60°의 정삼각형이 됩니다. 따라서 변의 길이는 반지름과 같습니다.",
  go:["✏️ 기본 도법 작도 트레이너 열기", "https://hongyul67-cpu.github.io/basic-construction-master/"],
  reviewReason:"컴퍼스 간격이 처음 원의 반지름과 같은지, 이전에 찍은 점에 바늘을 정확히 댔는지 확인합니다. 한 변과 두 반지름이 같은 정삼각형의 중심각은 60°라서 여섯 번이면 360°가 됩니다."
},

{
  u:'② 기본 도법', t:'선분 5등분 — 나눗셈 대신 평행선',
  svg: svg(520, 250,
      '<line x1="80" y1="200" x2="320" y2="200" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<circle cx="80" cy="200" r="4" fill="' + C.ink + '"/><circle cx="320" cy="200" r="4" fill="' + C.ink + '"/>' +
      tx(72, 224, 'A', {size:13, b:1}) + tx(314, 224, 'B', {size:13, b:1}) +
      '<line x1="80" y1="200" x2="285" y2="109" stroke="' + C.blue + '" stroke-width="1.6"/>' +
      '<circle cx="121" cy="182" r="3" fill="' + C.blue + '"/><circle cx="162" cy="164" r="3" fill="' + C.blue + '"/>' +
      '<circle cx="203" cy="146" r="3" fill="' + C.blue + '"/><circle cx="244" cy="127" r="3" fill="' + C.blue + '"/>' +
      '<circle cx="285" cy="109" r="3.5" fill="' + C.blue + '"/>' +
      '<line x1="285" y1="109" x2="320" y2="200" stroke="' + C.red + '" stroke-width="2"/>' +
      '<line x1="244" y1="127" x2="272" y2="200" stroke="' + C.red + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<line x1="203" y1="146" x2="224" y2="200" stroke="' + C.red + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<line x1="162" y1="164" x2="176" y2="200" stroke="' + C.red + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<line x1="121" y1="182" x2="128" y2="200" stroke="' + C.red + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<line x1="128" y1="193" x2="128" y2="207" stroke="' + C.red + '" stroke-width="2"/>' +
      '<line x1="176" y1="193" x2="176" y2="207" stroke="' + C.red + '" stroke-width="2"/>' +
      '<line x1="224" y1="193" x2="224" y2="207" stroke="' + C.red + '" stroke-width="2"/>' +
      '<line x1="272" y1="193" x2="272" y2="207" stroke="' + C.red + '" stroke-width="2"/>' +
      tx(340, 132, 'AB와 겹치지 않게', {size:12, c:C.blue}) +
      tx(340, 152, '간격은 모두 같게', {size:12, c:C.blue}) +
      tx(200, 238, '평행선은 두 직선을 같은 비로 자른다', {a:'middle', size:12, c:C.dim})),
  cap:"보조선에 같은 간격으로 다섯 칸을 찍고, 마지막 점과 B를 이은 선과 나란히 내린다",
  pts:["선분을 5등분할 때 <b>÷5 계산을 하지 않는다.</b> 나눗셈 대신 <b>평행선</b>을 쓴다.", "A에서 AB와 겹치지 않게 보조선을 긋고 같은 간격으로 다섯 칸을 표시한다.", "마지막 점과 B를 이은 뒤, 나머지 점에서 <b>그 선과 나란한 선</b>을 내리면 AB가 5등분된다.", "평행선이 두 선분을 같은 비율로 나누기 때문이다."],
  ask:"보조선을 더 눕히거나 더 세우면 나뉜 다섯 칸의 길이가 달라질까?",
  ansq:"선분의 n등분 작도가 성립하는 근거는?",
  anso:["평행선 비례", "피타고라스 정리", "원주각의 성질", "삼각형의 넓이 공식"],
  ansa:0,
  anse:"보조선의 다섯 칸이 같고 대응하는 연결선이 서로 평행하면 AB도 같은 비로 나뉩니다.",
  go:["✏️ 기본 도법 작도 트레이너 열기", "https://hongyul67-cpu.github.io/basic-construction-master/"],
  reviewReason:"보조선이 AB와 겹치지 않고 다섯 간격이 서로 같으면 바뀌지 않습니다. 평행선이 두 선분을 같은 비율로 나누므로 AB의 각 구간은 언제나 AB의 1/5입니다."
},

{
  u:'③ 투상', t:'정투상의 원리 — 유리 상자에 비친다',
  svg: svg(520, 250,
      '<rect x="70" y="105" width="90" height="70" fill="#f3f4f6" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(115, 146, '물체', {a:'middle', size:13, b:1}) +
      '<rect x="320" y="60" width="150" height="160" fill="none" stroke="' + C.dim + '" stroke-width="1.5"/>' +
      tx(395, 50, '투상면 (유리면)', {a:'middle', size:12, c:C.dim}) +
      '<rect x="350" y="105" width="90" height="70" fill="none" stroke="' + C.blue + '" stroke-width="2.5" stroke-dasharray="6 4"/>' +
      tx(395, 146, '투상도', {a:'middle', size:13, b:1, c:C.blue}) +
      '<line x1="166" y1="105" x2="344" y2="105" stroke="' + C.blue + '" stroke-width="1.5" marker-end="url(#ar)"/>' +
      '<line x1="166" y1="140" x2="344" y2="140" stroke="' + C.blue + '" stroke-width="1.5" marker-end="url(#ar)"/>' +
      '<line x1="166" y1="175" x2="344" y2="175" stroke="' + C.blue + '" stroke-width="1.5" marker-end="url(#ar)"/>' +
      tx(255, 96, '투상선 — 서로 평행 · 투상면과 직각', {a:'middle', size:11, c:C.blue}) +
      tx(255, 238, '투상면과 평행한 면은 실제 모양이 나타난다', {a:'middle', size:12, c:C.dim})),
  cap:"물체를 유리 상자에 넣고 각 점에서 유리면에 직각으로 내린 그림이 정투상도다",
  pts:["물체를 <b>유리 상자</b> 안에 넣었다고 생각한다. 각 꼭짓점에서 유리면에 <b>직각으로</b> 선을 내린다.", "이 시선이 <b>투상선</b>, 유리면이 <b>투상면</b>이다. 이 선들은 서로 <b>평행</b>하고 투상면과 <b>직각</b>이다.", "투상면과 평행한 면은 모양이 그대로 나타난다. 기울어진 선분은 짧아질 수 있고 실제 치수는 기입값으로 확인한다.", "수직으로 놓인 면이 <b>입화면</b>(정면도) · 수평면이 <b>평화면</b>(평면도) · 옆면이 <b>측화면</b>(측면도)이다.", "투시도에는 거리 차이에 따른 원근감이 나타난다. 제작 치수는 도면에 적힌 수치로 읽는다."],
  ask:"사진처럼 원근이 있는 그림을 기계 제작도로 쓰지 않는 까닭은 무엇일까?",
  ansq:"정투상법에서 투상선과 투상면의 관계는?",
  anso:["투상선이 한 점으로 모인다", "투상선이 서로 평행하고 투상면과 직각이다", "투상선이 투상면과 45°를 이룬다", "투상선의 방향은 정해져 있지 않다"],
  ansa:1,
  anse:"정투상선은 서로 평행하고 투상면에 수직입니다. 면이 투상면과 평행할 때 실제 모양이 나타나며 그림의 크기는 척도에 따릅니다.",
  go:["📐 투상도 개념 도구 열기", "https://hongyul67-cpu.github.io/tusang-master/"],
  reviewReason:"투시도는 같은 길이도 멀리 있으면 짧게 보입니다. 제작에 필요한 길이와 형상은 방향별 정투상도와 기입된 치수로 확인합니다."
},

{
  u:'③ 투상', t:'제3각법 — 보는 쪽에 그린다',
  svg: svg(520, 270,
      '<rect x="180" y="110" width="110" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(235, 155, '정면도', {a:'middle', size:13, b:1}) +
      '<rect x="180" y="18" width="110" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(235, 58, '평면도', {a:'middle', size:13, b:1}) +
      '<rect x="312" y="110" width="80" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(352, 155, '우측면도', {a:'middle', size:12, b:1}) +
      '<rect x="78" y="110" width="80" height="80" fill="none" stroke="' + C.dim + '" stroke-width="1.6" stroke-dasharray="5 4"/>' +
      tx(118, 155, '좌측면도', {a:'middle', size:12, c:C.dim}) +
      '<g fill="none" stroke="#2563eb" stroke-width="2"><path d="M405 128L450 139V161L405 172Z"/><circle cx="484" cy="150" r="22"/><circle cx="484" cy="150" r="11"/><path d="M399 150H513M484 120V180" stroke-width="1" stroke-dasharray="12 3 2 3"/></g>' +
      tx(460, 200, '제3각법 기호', {a:'middle', size:12, c:C.blue}) +
      tx(260, 250, '위에서 본 것은 위에 · 오른쪽에서 본 것은 오른쪽에', {a:'middle', size:14, b:1, c:C.green})),
  cap:"제3각법의 배치 — 눈 → 화면 → 물체 순서라 “본 쪽에 그대로” 놓인다",
  pts:["이 수업의 기본 배치는 제3각법이다. 기호의 동심원이 원뿔대의 작은 끝 쪽에 있다.", "배치는 외울 필요가 없다. <b>본 방향에 그대로 놓는다</b>고 기억하면 된다 — 위에서 봤으면 위, 오른쪽에서 봤으면 오른쪽.", "제1각법은 반대로 놓인다(위에서 본 것이 아래). 표제란의 <b>투상법 기호</b>로 어느 쪽인지 밝힌다.", "투상도는 <b>많이 그릴수록 좋은 게 아니다.</b> 물체를 설명할 수 있는 <b>최소한</b>만 그린다. 회전체는 정면도 하나로 끝나기도 한다.", "가장 정보가 많은 면 — 특징이 잘 드러나는 면을 <b>정면도</b>로 고른다."],
  ask:"평면도가 정면도 아래쪽에 그려진 도면을 받았다. 이건 잘못 그린 걸까, 아니면 무엇을 확인해 봐야 할까?",
  ansq:"제3각법에서 우측면도가 놓이는 자리는?",
  anso:["정면도의 왼쪽", "정면도의 오른쪽", "정면도의 위쪽", "정면도의 아래쪽"],
  ansa:1,
  anse:"제3각법은 <b>본 쪽에 그대로</b> 놓습니다. 오른쪽에서 봤으니 정면도의 <b>오른쪽</b>입니다. 제1각법이면 반대인 왼쪽에 놓입니다.",
  go:["📐 투상도 개념 도구 열기", "https://hongyul67-cpu.github.io/tusang-master/"],
  reviewReason:"먼저 표제란의 각법 기호와 보는 방향 표시를 확인합니다. 제1각법의 기본 배치에서는 평면도를 아래에 두고, 제3각법에서는 위에 둡니다."
},

{
  u:'③ 투상', t:'3면도 읽기 — 세 그림은 서로를 증명한다',
  svg: svg(520, 265,
      '<rect x="60" y="120" width="120" height="70" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="60" y1="145" x2="180" y2="145" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      tx(120, 210, '정면도', {a:'middle', size:12, c:C.dim}) +
      '<rect x="60" y="30" width="120" height="60" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="60" y1="55" x2="180" y2="55" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(120, 22, '평면도', {a:'middle', size:12, c:C.dim}) +
      '<path d="M240 190V120H275V145H300V190Z" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(270, 210, '우측면도', {a:'middle', size:12, c:C.dim}) +
      /* 대응 보조선 */
      '<line x1="60" y1="90" x2="60" y2="120" stroke="' + C.blue + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<line x1="180" y1="90" x2="180" y2="120" stroke="' + C.blue + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<line x1="180" y1="120" x2="240" y2="120" stroke="' + C.green + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<line x1="180" y1="190" x2="240" y2="190" stroke="' + C.green + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      tx(120, 108, '너비가 같다', {a:'middle', size:11, c:C.blue}) +
      tx(365, 158, '높이가 같다', {size:11, c:C.green}) +
      tx(260, 248, '뒤쪽 턱은 위에서 보이고 정면에서는 가려진다', {a:'middle', size:13, b:1, c:C.red})),
  cap:"같은 물체를 세 방향에서 본 것이므로 너비·높이·깊이가 반드시 맞아떨어진다",
  pts:["같은 척도라면 정면도와 평면도는 너비가 같고 정면도와 우측면도는 높이가 같다.", "평면도의 세로 길이와 우측면도의 가로 길이는 모두 깊이다.", "한 그림에서 <b>실선</b>인 모서리가 다른 그림에서 <b>파선</b>이면, 그 방향에서는 가려져 있다는 뜻이다. 모순이 아니라 정상이다.", "3면도를 읽는 요령 — 한 그림만 뚫어지게 보지 말고 <b>두 그림을 번갈아</b> 보며 “여기 이 선은 저기 어디냐”를 짚는다."],
  ask:"뒤쪽 윗면에 파인 턱은 왜 정면도에서 파선으로, 평면도에서는 실선으로 보일까요?",
  ansq:"같은 척도에서 정면도와 우측면도의 세로 방향이 함께 나타내는 길이는?",
  anso:["너비", "높이", "깊이", "부피"],
  ansa:1,
  anse:"정면도–우측면도는 <b>높이</b>가 같습니다. 너비는 정면도–평면도, 깊이는 평면도–우측면도가 같습니다.",
  go:["📐 3면도 실습 도구 열기", "https://hongyul67-cpu.github.io/three-view-trainer/"],
  reviewReason:"뒤쪽의 낮은 턱은 정면에서 앞쪽 높은 부분에 가려지지만 위에서는 높이가 달라지는 경계가 보입니다. 우측면도의 계단 모양에서 두 높이를 확인할 수 있습니다."
},

{
  u:'③ 투상', t:'정면도부터 고른다',
  svg: svg(520, 250,
      '<rect x="45" y="55" width="170" height="120" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="45" y1="95" x2="215" y2="95" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      '<line x1="45" y1="120" x2="215" y2="120" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      '<line x1="45" y1="148" x2="215" y2="148" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      tx(130, 45, '숨은선이 많은 쪽', {a:'middle', size:13, b:1, c:C.dim}) +
      tx(130, 200, '✗', {a:'middle', size:30, c:C.red}) +
      '<rect x="305" y="55" width="170" height="120" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="305" y1="120" x2="475" y2="120" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      tx(390, 45, '숨은선이 적은 쪽', {a:'middle', size:13, b:1, c:C.green}) +
      tx(390, 200, '✓', {a:'middle', size:30, c:C.green}) +
      tx(260, 232, '같은 물체라도 보는 방향에 따라 읽기 쉬운 정도가 달라진다', {a:'middle', size:12, c:C.dim})),
  cap:"투상도를 고르는 기준은 취향이 아니라 규칙이다",
  pts:["투상도 선정은 <b>정면도부터</b>다. <b>모양과 특징이 가장 잘 나타나는 면</b>을 정면도로 고른다.", "예를 들어 자동차의 실루엣이 중요하면 옆에서 본 모습을 정면도로 선택할 수 있다.", "모양과 치수를 명확히 전달하는 조건에서 숨은선이 적은 방향을 고른다.", "이 연습에서 위·아래 또는 좌·우의 정보와 숨은선 수까지 같다면 평면도 또는 우측면도를 우선한다.", "좋은 도면은 <b>가능한 한 적은 수</b>의 투상도로 물체를 설명한 도면이다."],
  ask:"숨은선이 많은 쪽을 정면도로 삼으면 도면을 읽는 사람에게 무엇이 불편할까?",
  ansq:"위에서 본 그림과 아래에서 본 그림이 같은 정보를 주고 숨은선 수도 같다. 이 연습에서 우선할 그림은?",
  anso:["저면도", "평면도", "배면도", "어느 것이든 상관없다"],
  ansa:1,
  anse:"같은 정보를 주는 위·아래 두 그림 중 이 연습에서는 평면도를 우선합니다. 아랫면에만 드러나는 특징이 있으면 저면도를 선택할 수 있습니다.",
  go:["📐 투상도 개념 도구 열기", "https://hongyul67-cpu.github.io/tusang-master/"],
  reviewReason:"가려진 모서리가 많으면 겉모양과 안쪽 턱을 구별하기 어렵습니다. 같은 정보를 전달한다면 특징이 직접 드러나고 숨은선이 적은 쪽을 우선합니다."
},

{
  u:'③ 투상', t:'몇 면도로 그릴까',
  svg: svg(520, 250,
      '<rect x="35" y="70" width="60" height="100" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="65" y1="70" x2="65" y2="170" stroke="' + C.ink + '" stroke-width="1" stroke-dasharray="10 3 2 3"/>' +
      tx(65, 192, 'Ø30', {a:'middle', size:13, b:1}) +
      tx(65, 214, '1면도', {a:'middle', size:12, c:C.blue, b:1}) +
      '<rect x="160" y="70" width="80" height="60" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<rect x="160" y="145" width="80" height="35" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(200, 214, '2면도', {a:'middle', size:12, c:C.blue, b:1}) +
      '<rect x="310" y="70" width="80" height="55" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<rect x="310" y="140" width="80" height="45" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<rect x="405" y="140" width="55" height="45" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(385, 214, '3면도', {a:'middle', size:12, c:C.blue, b:1}) +
      tx(260, 45, 'Ø 지름 · □ 정사각형 · t 두께 — 보조기호가 모양을 대신 말해 준다', {a:'middle', size:12, c:C.dim}) +
      tx(260, 240, '설명할 수 있는 최소한만 그린다', {a:'middle', size:12, c:C.dim})),
  cap:"배치 개념도 · 왼쪽은 지름을 읽는 예이며 전체 길이 치수는 생략",
  pts:["단면이 일정한 단순한 봉이나 판은 필요한 치수와 보조기호를 모두 넣으면 1면도로 설명할 수 있다.", "대신 <b>치수 보조기호</b>가 형태를 말해 준다 — <b>Ø</b> 지름 · <b>□</b> 정사각형 · <b>t</b> 두께.", "필요한 모양을 결정할 수 없다면 투상도나 단면도를 추가한다.", "투상도는 많이 그릴수록 좋은 것이 아니다. <b>설명할 수 있는 최소한</b>만 그린다."],
  ask:"1면도 예시에 Ø30만 보입니다. 이 치수 하나로 부품 전체가 곧은 원기둥이라고 확정할 수 있을까요?",
  ansq:"두께가 일정한 얇은 판을 1면도로 나타낼 때 쓰는 치수 보조기호는?",
  anso:["Ø", "□", "t", "R"],
  ansa:2,
  anse:"두께는 <b>t</b> 로 적습니다(t3). Ø 는 지름, □ 는 정사각형 한 변, R 은 반지름입니다.",
  go:["📐 3면도 실습 도구 열기", "https://hongyul67-cpu.github.io/three-view-trainer/"],
  reviewReason:"Ø30은 지름이 30 mm인 원형 부분을 뜻할 뿐입니다. 원기둥으로 정하려면 길이와 단면이 끝까지 일정한지, 다른 구멍이나 턱이 없는지도 확인합니다."
},

{
  u:'④ 단면', t:'단면도 — 잘라서 속을 보여 준다',
  svg: svg(520,250,
      '<g stroke="#182f46" stroke-width="2.5" fill="none"><rect x="50" y="44" width="150" height="130"/><circle cx="125" cy="109" r="35"/><rect x="295" y="44" width="150" height="130"/><path d="M335 44V174M405 44V174"/></g>'+
      '<path d="M28 109H222" stroke="#be3026" stroke-dasharray="15 4 2 4" stroke-width="1.4"/><path d="M28 109H50M200 109H222" stroke="#be3026" stroke-width="3"/>'+
      '<path d="M38 109V140" stroke="#be3026" stroke-width="2" marker-end="url(#ar)"/><path d="M212 109V140" stroke="#be3026" stroke-width="2" marker-end="url(#ar)"/>'+
      hatch(51+245,45,38,128,10)+hatch(406,45,38,128,10)+tx(32,99,'A')+tx(207,99,'A')+
      tx(125,198,'평면도 · 관통 구멍',{a:'middle'})+tx(370,198,'A–A 단면도',{a:'middle'})+
      tx(260,232,'잘린 재료에만 해칭한다',{a:'middle',b:1})),
  cap:"관통 구멍이 있는 부품의 평면도와 축을 지나는 A–A 단면도",
  pts:["단면도는 물체를 가상으로 잘라 내부 형상을 직접 확인할 수 있게 한다.", "자른 자리는 <b>절단선(가는 1점쇄선, 끝은 굵게)</b>으로 표시하고 양끝에 <b>A–A</b> 같은 문자와 보는 방향 화살표를 붙인다.", "절단면이 지난 재료에 일반적으로 45°의 가는 실선으로 해칭한다. 빈 공간에는 넣지 않는다.", "이웃한 부품은 해칭 <b>방향이나 간격을 달리해</b> 서로 다른 부품임을 나타낸다.", "조립 단면도에서 속이 찬 축·볼트 등을 길이 방향으로 통과하면 보통 절단하지 않은 모양으로 나타낸다."],
  ask:"오른쪽 A–A 단면의 양쪽에는 빗금이 있는데 가운데에는 없는 이유는 무엇일까요?",
  ansq:"조립 단면도에서 절단면이 축선을 따라 길이 방향으로 지날 때 일반적으로 단면 표시를 생략하는 조합은?",
  anso:["속이 빈 관의 벽과 하우징 몸체", "속이 찬 축과 볼트", "하우징 몸체와 플랜지 판", "관의 벽과 플랜지 판"],
  ansa:1,
  anse:"길이 방향으로 자르는 속이 찬 축과 볼트는 조립도에서 보통 절단하지 않은 모습으로 나타냅니다. 실제로 자른 하우징 벽이나 관벽은 해칭합니다.",
  go:["🪚 단면도 규칙 도구 열기", "https://hongyul67-cpu.github.io/danmyeon-master/"],
  reviewReason:"오른쪽 A–A에서 빗금이 있는 두 곳은 절단면이 지나간 재료입니다. 가운데는 구멍이라 잘린 재료가 없어 해칭하지 않습니다."
},

{
  u:'④ 단면', t:'단면도의 종류 — 어디를 어떻게 자르나',
  svg: svg(520, 250,
      '<rect x="30" y="55" width="100" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      hatch(31, 56, 98, 78, 13) +
      tx(80, 156, '온단면', {a:'middle', size:13, b:1}) +
      tx(80, 176, '전체를 자른다', {a:'middle', size:11, c:C.dim}) +
      '<rect x="155" y="55" width="100" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      hatch(206, 56, 48, 78, 13) +
      '<line x1="205" y1="55" x2="205" y2="135" stroke="' + C.ink + '" stroke-width="1" stroke-dasharray="10 3 2 3"/>' +
      tx(205, 156, '한쪽단면', {a:'middle', size:13, b:1}) +
      tx(205, 176, '대칭인 것의 1/4', {a:'middle', size:11, c:C.dim}) +
      '<rect x="280" y="55" width="100" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      hatch(281, 96, 60, 38, 13) +
      '<path d="M 281 96 q 12 -10 22 0 q 12 10 22 0 q 12 -10 16 6 L 341 134" fill="none" stroke="' + C.ink + '" stroke-width="1.4"/>' +
      tx(330, 156, '부분단면', {a:'middle', size:13, b:1}) +
      tx(330, 176, '필요한 곳만 · 파단선', {a:'middle', size:11, c:C.dim}) +
      '<rect x="405" y="55" width="100" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      hatch(406, 56, 98, 78, 13) +
      '<polyline points="406,40 440,40 440,25 470,25 470,40 504,40" fill="none" stroke="' + C.red + '" stroke-width="2"/>' +
      tx(455, 156, '계단단면', {a:'middle', size:13, b:1}) +
      tx(455, 176, '두 곳 이상을 계단으로', {a:'middle', size:11, c:C.dim}) +
      tx(260, 215, '리브 · 바퀴살 · 훅처럼 모양을 알기 어려운 것은 90° 돌려 그리는 회전도시단면을 쓴다',
         {a:'middle', size:12, c:C.dim})),
  cap:"무엇을 보여 주려 하느냐에 따라 자르는 방법이 달라진다",
  pts:["온단면은 한 절단면이 물체 전체를 가로지르도록 하여 내부를 나타낸다.", "한쪽단면은 대칭인 물체의 1/4을 떼어 낸 것으로 가정해 외형과 내부를 함께 나타낸다.", "<b>부분단면</b> — 필요한 <b>일부만</b> 잘라 낸 것. 잘린 자리는 <b>파단선</b>으로 끊는다.", "<b>계단단면</b> — 한 평면에 있지 않은 두 곳 이상을 <b>계단 모양</b>으로 잘라 한 그림에 담는다.", "<b>회전도시단면</b> — 리브 · 바퀴살 · 훅처럼 일반 투상으로는 모양을 알기 어려운 것을 <b>90° 돌려</b> 그린다."],
  ask:"대칭인 관 이음쇠의 겉모양과 속을 한 그림에서 같이 보여 주려면 어떻게 자르는 것이 좋을까?",
  ansq:"대칭인 물체의 1/4을 잘라 겉과 속을 함께 보여 주는 단면도는?",
  anso:["온단면도", "한쪽단면도", "부분단면도", "계단단면도"],
  ansa:1,
  anse:"<b>한쪽단면도</b>입니다. 대칭이라야 쓸 수 있고, 한 그림에서 겉모양과 속을 같이 보여 줍니다.",
  go:["🪚 단면도 규칙 도구 열기", "https://hongyul67-cpu.github.io/danmyeon-master/"],
  reviewReason:"한쪽단면도를 씁니다. 대칭인 물체의 1/4을 떼어 낸 것으로 가정하면 중심선 한쪽에는 겉모양이, 다른 쪽에는 내부가 보입니다."
},

{
  u:'④ 단면', t:'해칭 — 잘린 면에만, 45°로',
  svg: svg(520, 250,
      '<rect x="60" y="55" width="180" height="110" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="150" y1="55" x2="150" y2="165" stroke="' + C.ink + '" stroke-width="2"/>' +
      hatch(61, 56, 88, 108, 12) +
      hatch(151, 56, 88, 108, 12, C.ink, -1) +
      tx(150, 188, '부품이 다르면 방향·간격을 바꾼다', {a:'middle', size:12, c:C.dim}) +
      '<rect x="300" y="55" width="170" height="110" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      hatch(301, 56, 168, 44, 12) +
      hatch(301, 122, 168, 42, 12) +
      '<rect x="352" y="98" width="66" height="26" fill="#ffffff"/>' +
      tx(385, 118, 'Ø24', {a:'middle', size:15, b:1}) +
      tx(385, 188, '문자·치수 자리는 해칭을 끊는다', {a:'middle', size:12, c:C.dim}) +
      tx(260, 225, '해칭은 중심선에 대해 45°, 가는 실선, 일정한 간격', {a:'middle', size:13, b:1, c:C.blue})),
  cap:"해칭은 장식이 아니라 “여기가 잘린 면”이라는 표시다",
  pts:["절단한 재료에 가는 실선을 일정 간격으로 긋는다. 보통 45°를 쓰되 외형선과 혼동되면 방향을 조정한다.", "부품이 <b>2개 이상 인접</b>하면 해칭의 <b>방향이나 각도를 바꾸거나 간격을 다르게</b> 해 서로 다른 부품임을 나타낸다.", "<b>같은 부품</b>이면 그림에서 떨어져 보이더라도 방향과 간격을 <b>똑같이</b> 그린다.", "치수나 문자가 놓이는 자리는 해칭을 <b>중단</b>한다.", "개스킷·박판처럼 아주 얇아 45° 빗금을 그을 수 없으면 단면 전체를 <b>굵게 칠한다</b>."],
  ask:"왼쪽 그림에서 서로 맞닿은 두 면의 빗금 방향을 달리한 이유는 무엇일까요?",
  ansq:"인접한 두 부품의 단면을 구별해 나타내는 방법은?",
  anso:["해칭의 방향이나 간격을 다르게 한다", "한쪽만 해칭한다", "해칭을 모두 생략한다", "해칭을 굵은 실선으로 바꾼다"],
  ansa:0,
  anse:"방향·각도를 바꾸거나 간격을 달리합니다. 반대로 <b>같은 부품</b>은 떨어져 있어도 같은 방향·간격으로 긋습니다.",
  go:["🪚 단면도 규칙 도구 열기", "https://hongyul67-cpu.github.io/danmyeon-master/"],
  reviewReason:"왼쪽 그림에서 서로 맞닿은 두 부분은 다른 부품입니다. 방향이나 간격을 달리해 경계를 구별하고 같은 부품에는 일관된 해칭을 씁니다."
},

{
  u:'④ 단면', t:'절단선 — 어디를 자르고 어디서 보나',
  svg: svg(520, 250,
      '<rect x="60" y="45" width="150" height="90" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="40" y1="90" x2="230" y2="90" stroke="' + C.ink + '" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>' +
      '<line x1="40" y1="90" x2="62" y2="90" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<line x1="208" y1="90" x2="230" y2="90" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<line x1="51" y1="90" x2="51" y2="122" stroke="' + C.red + '" stroke-width="2" marker-end="url(#ar)"/>' +
      '<line x1="219" y1="90" x2="219" y2="122" stroke="' + C.red + '" stroke-width="2" marker-end="url(#ar)"/>' +
      '<path d="M108 45V135M162 45V135" stroke="#111827" stroke-width="1.5" stroke-dasharray="6 4"/>' +
      tx(51, 78, 'A', {a:'middle', size:14, b:1, c:C.red}) +
      tx(219, 78, 'A', {a:'middle', size:14, b:1, c:C.red}) +
      tx(145, 158, '절단선 — 가는 1점 쇄선, 끝만 굵게', {a:'middle', size:12, c:C.dim}) +
      '<rect x="320" y="45" width="150" height="90" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      hatch(321, 46, 148, 88, 12) +
      '<rect x="368" y="70" width="54" height="40" fill="#ffffff" stroke="' + C.ink + '" stroke-width="2"/>' +
      tx(395, 158, 'A–A 단면도', {a:'middle', size:13, b:1, c:C.blue}) +
      tx(260, 205, '화살표 꼬리에서 화살촉이 향하는 방향으로 본다', {a:'middle', size:13, b:1, c:C.red}) +
      tx(260, 232, '가는 실선으로만 그으면 치수선과 구별되지 않는다', {a:'middle', size:12, c:C.dim})),
  cap:"절단선 · 화살표 · 문자 세 가지가 있어야 어느 단면인지 알 수 있다",
  pts:["<b>절단선</b>은 어디를 잘랐는지 나타낸다. <b>가는 1점 쇄선</b>으로 긋고 <b>끝부분과 꺾이는 곳만 굵게</b> 한다.", "가는 실선으로만 그으면 <b>치수선</b>이나 다른 가는 선과 구별되지 않기 때문이다.", "화살표 꼬리 쪽에서 화살촉이 향하는 방향으로 본다. 절단면 너머의 형상도 확인한다.", "양 끝에 <b>A · A</b> 같은 문자를 붙이고, 그 단면도에는 <b>A–A</b> 라고 적는다."],
  ask:"같은 자리를 잘랐는데 화살표만 반대로 그리면 단면도는 어떻게 달라질까?",
  ansq:"이 그림의 A–A 절단 위치를 표시한 선의 종류는?",
  anso:["가는 실선", "굵은 실선", "가는 1점 쇄선(끝과 꺾이는 곳만 굵게)", "가는 2점 쇄선"],
  ansa:2,
  anse:"<b>가는 1점 쇄선</b>으로 긋고 끝과 꺾이는 곳만 굵게 합니다. 양 끝 화살표는 보는 방향입니다.",
  go:["🧊 단면도 익스플로러 열기", "https://hongyul67-cpu.github.io/section-view-explorer/"],
  reviewReason:"절단 위치는 그대로지만 보는 방향이 반대가 되어 절단면 뒤에 보이는 모서리가 달라질 수 있습니다. 그림처럼 앞뒤가 대칭인 관은 모양이 같아 보일 수도 있습니다."
},

{
  u:'⑤ 특수 투상 · 전개', t:'특수 투상도 — 한 장으로 입체를 보여 준다',
  svg: svg(520, 240,
      /* 등각 */
      '<path d="M98.04,120 L150,90 L201.96,120 L201.96,180 L150,210 L98.04,180 z" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      '<path d="M98.04,120 L150,150 L201.96,120 M150,150 L150,210" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      tx(150, 70, '등각투상도', {a:'middle', size:13, b:1}) +
      tx(150, 232, '세 모서리가 120°씩', {a:'middle', size:11, c:C.dim}) +
      /* 사투상 */
      '<rect x="290" y="120" width="80" height="60" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      '<path d="M298.04,120 L330,90 L410,90 L410,150 L370,180 M370,120 L410,90" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      '<line x1="370" y1="120" x2="370" y2="180" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      tx(350, 70, '사투상도', {a:'middle', size:13, b:1}) +
      tx(350, 232, '정면은 그대로, 옆면만 비스듬히', {a:'middle', size:11, c:C.dim})),
  cap:"등각투상도는 세 방향을 고르게, 사투상도는 정면 모양을 살려서 보여 준다",
  pts:["<b>등각투상도</b> — 세 축이 서로 <b>120°</b>. 세 면을 고루 보여 주어 조립설명서·부품 카탈로그에 많이 쓴다.", "사투상도는 정면을 투상면에 평행하게 두고 깊이 방향을 비스듬히 그린다.", "<b>투시도</b> — 멀리 있는 것이 작게, 소실점으로 모인다. 실제 눈에 보이는 대로라 <b>건축 조감도</b>에 쓰지만 치수를 잴 수 없어 기계 제작도로는 안 쓴다.", "제작에 필요한 형상과 수치는 정투상도와 기입 치수에서 확인한다."],
  ask:"앞면에 큰 원 구멍이 뚫린 상자를 스케치로 빨리 보여 주려 한다. 등각과 사투상 중 어느 쪽이 그리기 쉬울까?",
  ansq:"세 축이 서로 120°를 이루는 투상도는?",
  anso:["사투상도", "등각투상도", "투시도", "정투상도"],
  ansa:1,
  anse:"<b>등각투상도</b>입니다. 사투상도는 정면을 실제 모양대로 두고 옆면만 기울이며, 투시도는 소실점으로 모입니다.",
  go:["🎭 특수 투상도 도구 열기", "https://hongyul67-cpu.github.io/teuksu-tusang-master/"],
  reviewReason:"정면을 투상면과 평행하게 둔 사투상도가 편합니다. 앞면의 원은 그대로 원으로 보이지만 등각투상도에서는 타원으로 그려야 합니다."
},

{
  u:'⑤ 특수 투상 · 전개', t:'전개도 — 펼쳐서 판재로 만든다',
  svg: svg(520, 235,
      /* 원통 */
      '<ellipse cx="90" cy="55" rx="40" ry="14" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="50" y1="55" x2="50" y2="140" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="130" y1="55" x2="130" y2="140" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<path d="M50,140 A40,14 0 0 0 130,140" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      tx(90, 168, '원통', {a:'middle', size:12, c:C.dim}) +
      tx(160, 100, '➜', {size:24, c:C.dim}) +
      '<rect x="205" y="55" width="180" height="85" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      dim(205, 165, 385, 165) + tx(295, 158, '가로 = π D', {a:'middle', size:14, b:1, c:C.blue}) +
      dim(400, 55, 400, 140) + tx(410, 102, '세로 = 높이', {size:13, b:1}) +
      tx(260, 215, '원통을 펴면 직사각형 — 가로 길이는 둘레 πD 다', {a:'middle', size:13, c:C.dim})),
  cap:"판금 작업은 이 전개도를 그려서 재단 → 굽힘 순서로 만든다",
  pts:["전개도는 입체 표면을 평면에 펼친 그림이다. 여기서는 두께와 이음 여유를 제외한 옆면을 다룬다.", "<b>원통</b>을 펴면 직사각형 — 가로가 <b>둘레 πD</b>, 세로가 높이.", "<b>각기둥</b>은 옆면 사각형이 나란히 붙고, <b>원뿔</b>은 부채꼴, <b>각뿔</b>은 삼각형들이 부챗살처럼 모인다.", "전개 방법은 세 가지 — <b>평행선법</b>(원통·각기둥), <b>방사선법</b>(원뿔·각뿔), <b>삼각형법</b>(윗면과 아랫면이 다른 이음통).", "실제 판재 전개는 두께·굽힘 반지름·중립면·이음 방식을 반영한다. 바깥 치수에 일정량을 무조건 더하지 않는다."],
  ask:"응용 문제입니다. 두께와 이음 여유를 무시한 지름 100 mm 원통의 옆면을 펼치면 가로는 몇 mm일까요? 소수 첫째 자리까지 구하세요.",
  ansq:"원뿔의 전개에 쓰이는 방법은?",
  anso:["평행선법", "방사선법", "삼각형법", "투시법"],
  ansa:1,
  anse:"원뿔·각뿔처럼 <b>한 점(꼭짓점)에서 퍼지는</b> 입체는 <b>방사선법</b>으로 전개합니다. 원통·각기둥은 평행선법입니다.",
  go:["📦 전개도 도구 열기", "https://hongyul67-cpu.github.io/jeongaedo-master/"],
  reviewReason:"두께와 이음 여유를 무시한 원통 옆면의 가로는 원둘레와 같아 π×100≒314.2 mm입니다. 실제 판재 치수는 두께와 이음 방식 등을 다시 반영해 정합니다."
},

{
  u:'⑤ 특수 투상 · 전개', t:'전개 3법과 전개 치수',
  svg: svg(520, 250,
      '<rect x="35" y="60" width="46" height="70" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<ellipse cx="58" cy="60" rx="23" ry="8" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="92" y1="95" x2="112" y2="95" stroke="' + C.dim + '" stroke-width="1.6" marker-end="url(#ar)"/>' +
      '<rect x="118" y="60" width="56" height="70" fill="none" stroke="' + C.blue + '" stroke-width="2.5"/>' +
      dim(118, 148, 174, 148) + tx(146, 142, 'πd', {a:'middle', size:13, b:1, c:C.blue}) +
      tx(104, 180, '평행선법', {a:'middle', size:13, b:1}) +
      tx(104, 200, '원기둥 · 각기둥', {a:'middle', size:11, c:C.dim}) +
      '<polygon points="245,55 268,125 222,125" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<ellipse cx="245" cy="125" rx="23" ry="8" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="282" y1="95" x2="302" y2="95" stroke="' + C.dim + '" stroke-width="1.6" marker-end="url(#ar)"/>' +
      '<path d="M 330 60 L 400 60 A 70 70 0 0 1 295 121 Z" fill="none" stroke="' + C.blue + '" stroke-width="2.5"/>' +
      tx(348, 88, '360°×r/ℓ', {size:12, b:1, c:C.blue}) +
      tx(348, 180, '방사선법', {a:'middle', size:13, b:1}) +
      tx(348, 200, '원뿔 · 각뿔', {a:'middle', size:11, c:C.dim}) +
      '<polygon points="432,60 500,60 486,125 446,125" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="432" y1="60" x2="486" y2="125" stroke="' + C.blue + '" stroke-width="1.4"/>' +
      '<line x1="500" y1="60" x2="446" y2="125" stroke="' + C.blue + '" stroke-width="1.4"/>' +
      tx(466, 180, '삼각형법', {a:'middle', size:13, b:1}) +
      tx(466, 200, '편심 원뿔(깔때기)', {a:'middle', size:11, c:C.dim}) +
      tx(260, 232, '모선이 평행하면 평행선법 · 한 점에 모이면 방사선법 · 어긋나면 삼각형법',
         {a:'middle', size:12, c:C.dim})),
  cap:"전개 방법 비교 개념도 · 도형 크기는 비례하지 않음",
  pts:["<b>평행선법</b> — 원기둥 · 각기둥처럼 모선이 <b>서로 평행</b>한 입체.", "<b>방사선법</b> — 원뿔 · 각뿔처럼 모선이 <b>한 꼭짓점에 모이는</b> 입체.", "<b>삼각형법</b> — 편심 원뿔(깔때기)처럼 위·아래가 어긋난 것. 면을 <b>삼각형으로 쪼개</b> 편다.", "원기둥 옆면을 펴면 <b>가로 πd × 세로 h</b> 인 직사각형이 된다.", "직원뿔의 전개 부채꼴 중심각은 360°×r÷ℓ이다. r은 밑면 반지름, ℓ은 모선 길이다."],
  ask:"응용 문제입니다. 밑면 반지름 30 mm, 모선 길이 90 mm인 직원뿔의 옆면을 펼치면 중심각과 부채꼴 반지름은 얼마인가요?",
  ansq:"직원뿔의 밑면 반지름 r, 모선 길이 ℓ일 때 전개 부채꼴의 중심각은?",
  anso:["360° × r ÷ ℓ", "360° × ℓ ÷ r", "180° × r ÷ ℓ", "360° × r × ℓ"],
  ansa:0,
  anse:"부채꼴의 호 길이 2πℓ×중심각/360°가 밑면 둘레 2πr과 같으므로 중심각은 360°×r÷ℓ입니다.",
  go:["📦 전개도 도구 열기", "https://hongyul67-cpu.github.io/jeongaedo-master/"],
  reviewReason:"부채꼴의 호 길이는 밑면 둘레와 같으므로 중심각은 360°×30÷90=120°입니다. 부채꼴 반지름은 밑면 반지름이 아니라 모선 길이 90 mm입니다."
},

{
  u:'⑥ 기호 · 재료 · 용접', t:'치수 보조기호 — 숫자 앞 한 글자가 모양을 말한다',
  svg: svg(520, 240,
      tx(40, 45, '∅', {size:26, b:1, c:C.blue}) + tx(80, 45, '지름 — ∅20 : 둥근 구멍·축의 지름', {size:14}) +
      tx(40, 82, 'R', {size:24, b:1, c:C.blue}) + tx(80, 82, '반지름 — R5 : 둥글린 모서리', {size:14}) +
      tx(40, 119, '□', {size:24, b:1, c:C.blue}) + tx(80, 119, '정사각형 — □30 : 한 변 30인 사각 단면', {size:14}) +
      tx(40, 156, 'C', {size:24, b:1, c:C.blue}) + tx(80, 156, '모따기 — C2 : 45°로 2mm 깎아냄', {size:14}) +
      tx(40, 193, 't', {size:24, b:1, c:C.blue}) + tx(80, 193, '두께 — t3 : 판 두께 3mm', {size:14}) +
      tx(40, 230, 'SR', {size:22, b:1, c:C.blue}) + tx(80, 230, '구면 반지름 — SR10 : 공처럼 둥근 면', {size:14})),
  cap:"보조기호를 알면 그림을 덜 봐도 모양이 그려진다",
  pts:["Ø는 지름이다. Ø20은 원형 부분의 지름이 20 mm라는 뜻이다.", "<b>R</b>은 반지름. 원의 중심이 도면 밖에 있을 때 특히 유용하다.", "<b>C</b>는 모따기(chamfer). <b>C2 = 45°로 2mm</b>. 45°가 아니면 “2×30°”처럼 각도를 따로 적는다.", "<b>t</b>는 판 두께. 판금 도면은 옆면을 그리는 대신 <b>t3</b> 한 글자로 끝내는 경우가 많다.", "기호는 항상 <b>숫자 앞</b>에 붙는다 — ∅20이지 20∅가 아니다."],
  ask:"직각 모서리의 C1과 R1을 확대하면 윤곽선이 어떻게 다를까요?",
  ansq:"“C2”가 뜻하는 것은?",
  anso:["반지름 2mm 둥글리기", "45°로 2mm 모따기", "두께 2mm", "지름 2mm 구멍"],
  ansa:1,
  anse:"<b>C = 모따기(chamfer)</b>, C2는 45°로 2mm 깎아내라는 뜻입니다. 둥글리기는 R2로 적습니다.",
  go:["⟂ 기계제도 기호 도구 열기", "https://hongyul67-cpu.github.io/mechanical-drawing-symbols/"],
  reviewReason:"직각 모서리의 C1은 두 변에서 각각 1 mm 떨어진 점을 잇는 45° 직선입니다. R1은 반지름 1 mm의 원호이므로 윤곽이 둥글게 이어집니다."
},

{
  u:'⑥ 기호 · 재료 · 용접', t:'표면 거칠기 — 얼마나 매끈해야 하나',
  svg: svg(520, 250,
      '<polyline points="40,120 62,86 84,132 106,74 128,126 150,92 172,138 194,80 216,124 238,96 260,130"' +
      ' fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="34" y1="110" x2="266" y2="110" stroke="' + C.blue + '" stroke-width="1.2" stroke-dasharray="6 4"/>' +
      tx(268, 114, '평균선', {size:11, c:C.blue}) +
      '<line x1="300" y1="74" x2="300" y2="138" stroke="' + C.red + '" stroke-width="2"' +
      ' marker-start="url(#arS)" marker-end="url(#ar)"/>' +
      tx(310, 108, 'Ry', {size:14, b:1, c:C.red}) +
      tx(150, 62, '거칠기 곡선', {a:'middle', size:12, c:C.dim}) +
      tx(360, 74, '가장 높은 산', {size:11, c:C.red}) +
      tx(360, 140, '가장 깊은 골', {size:11, c:C.red}) +
      tx(40, 186, '구식 표기  Ry 최대높이 · Rz 10점 평균', {size:13, b:1}) +
      tx(40, 212, 'ISO 4287:1997의 Rz는 최대높이 · 도면의 규격부터 확인', {size:12, c:C.dim})),
  cap:"과거 도면의 최대높이 Ry 표기와 규격별 Rz 구분",
  pts:["Ra는 평균선에서 벗어난 높이의 절댓값을 평균한 산술평균 거칠기다.", "이 그림은 구식 표기를 쓴다. Ry는 기준 길이 안에서 가장 높은 산과 가장 깊은 골의 높이 차이다.", "구식 Rz는 10점 평균 거칠기다. ISO 4287:1997의 Rz는 프로파일의 최대 높이이므로 적용 규격과 판본을 먼저 확인한다.", "거칠기 수치에는 측정 조건과 단위도 필요하다. 이 연습의 단위는 μm이다."],
  ask:"두 축을 같은 기준으로 측정해 Ra가 각각 0.8 μm와 3.2 μm였습니다. 평균 거칠기가 더 작은 쪽은 어느 축인가요?",
  ansq:"그림처럼 Ry와 10점 평균 Rz를 구분하는 구식 표기에서 산과 골의 최대 높이 차를 나타내는 것은?",
  anso:["Ra (산술평균거칠기)", "Ry (최대높이거칠기)", "Rz (10점평균거칠기)", "Rq (제곱평균거칠기)"],
  ansa:1,
  anse:"이 장의 구식 표기에서는 Ry가 최대높이, Rz가 10점 평균입니다. ISO 4287:1997의 Rz와 혼용하지 않습니다.",
  go:["⟂ 기계제도 기호 도구 열기", "https://hongyul67-cpu.github.io/mechanical-drawing-symbols/"],
  reviewReason:"같은 기준으로 비교할 때 Ra가 작은 쪽이 평균적으로 더 매끈합니다. 실제 필요한 거칠기는 해당 조립면의 기능과 도면에 지정한 값으로 판단합니다."
},

{
  u:'⑥ 기호 · 재료 · 용접', t:'치수 공차와 끼워맞춤 — 대문자는 구멍, 소문자는 축',
  svg: svg(520, 250,
      '<line x1="60" y1="130" x2="460" y2="130" stroke="' + C.ink + '" stroke-width="1.6"/>' +
      tx(470, 134, '0', {size:12, c:C.dim}) +
      tx(60, 40, '기준 치수 φ45', {size:13, b:1}) +
      '<rect x="120" y="80" width="120" height="50" fill="#dbeafe" stroke="' + C.blue + '" stroke-width="2"/>' +
      tx(180, 72, '구멍 φ45H7   +0.025 / 0', {a:'middle', size:12, b:1, c:C.blue}) +
      '<rect x="290" y="148" width="120" height="32" fill="#fee2e2" stroke="' + C.red + '" stroke-width="2"/>' +
      tx(350, 196, '축 φ45g6   −0.009 / −0.025', {a:'middle', size:12, b:1, c:C.red}) +
      tx(260, 226, '구멍이 언제나 축보다 크다 → 헐거운 끼워맞춤', {a:'middle', size:13, b:1, c:C.green})),
  cap:"Ø45 H7/g6 공차역과 틈새 · 단위 mm",
  pts:["공차는 허용되는 최대 치수와 최소 치수의 차이다. 기준 치수에 위·아래 치수 허용차를 더해 한계 치수를 구한다.", "<b>대문자는 구멍, 소문자는 축</b>이다. φ45 <b>H7</b>/<b>g6</b> 은 구멍 H7 · 축 g6 을 뜻한다.", "구멍을 <b>H</b> 로 고정하고 축 기호를 바꾸는 방식이 <b>구멍 기준 끼워맞춤</b>이다.", "끼워맞춤은 세 가지 — <b>헐거운 · 중간 · 억지</b>.", "φ45H7 은 +0.025/0, φ45g6 은 −0.009/−0.025 — 구멍이 늘 크므로 <b>헐거운 끼워맞춤</b>이다."],
  ask:"그림의 Ø45 H7/g6에서 구멍이 가장 작고 축이 가장 클 때도 틈새가 남을까요? 최소값을 계산해 보세요.",
  ansq:"φ45 H7/g6 처럼 구멍을 H 로 고정하고 축 기호를 바꾸는 방식은?",
  anso:["축 기준 끼워맞춤", "구멍 기준 끼워맞춤", "중간 기준 끼워맞춤", "자유 끼워맞춤"],
  ansa:1,
  anse:"구멍 기준 방식은 아래 치수 허용차가 0인 H 구멍을 기준으로 축 공차역을 선택합니다. 이 예의 최소 틈새는 0.009 mm입니다.",
  go:["⟂ 기계제도 기호 도구 열기", "https://hongyul67-cpu.github.io/mechanical-drawing-symbols/"],
  reviewReason:"가장 작은 구멍은 45.000 mm, 가장 큰 축은 44.991 mm이므로 최소 틈새는 0.009 mm입니다. 최소값도 양수여서 항상 틈새가 남는 헐거운 끼워맞춤입니다."
},

{
  u:'⑥ 기호 · 재료 · 용접', t:'재료기호 — SM45C 를 읽어 보자',
  svg: svg(520, 235,
      tx(260, 60, 'S M 45 C', {a:'middle', size:40, b:1}) +
      '<line x1="184" y1="78" x2="150" y2="112" stroke="' + C.dim + '"/>' +
      '<line x1="227" y1="78" x2="250" y2="112" stroke="' + C.dim + '"/>' +
      '<line x1="284" y1="78" x2="340" y2="112" stroke="' + C.dim + '"/>' +
      '<line x1="338" y1="78" x2="430" y2="112" stroke="' + C.dim + '"/>' +
      tx(150, 130, 'S', {a:'middle', size:18, b:1, c:C.blue}) +
      tx(150, 152, '재질', {a:'middle', size:12}) + tx(150, 170, 'Steel(강)', {a:'middle', size:11, c:C.dim}) +
      tx(250, 130, 'M', {a:'middle', size:18, b:1, c:C.blue}) +
      tx(250, 152, '제품명·용도', {a:'middle', size:12}) + tx(250, 170, '기계구조용', {a:'middle', size:11, c:C.dim}) +
      tx(340, 130, '45', {a:'middle', size:18, b:1, c:C.blue}) +
      tx(340, 152, '탄소 함유량', {a:'middle', size:12}) + tx(340, 170, '0.45% 부근', {a:'middle', size:11, c:C.dim}) +
      tx(430, 130, 'C', {a:'middle', size:18, b:1, c:C.blue}) +
      tx(430, 152, '탄소강', {a:'middle', size:12}) + tx(430, 170, 'Carbon', {a:'middle', size:11, c:C.dim}) +
      tx(260, 215, 'JIS SS400 최저 인장강도 400 N/mm² · SM45C 탄소 약 0.45%', {a:'middle', size:13, b:1, c:C.gold})),
  cap:"기계 구조용 탄소강 SM45C와 JIS SS400의 숫자 비교",
  pts:["재료 기호의 숫자는 재질과 적용 규격에 따라 뜻이 달라진다.", "JIS SS400의 400은 최저 인장강도 400 N/mm²를 나타낸다. 실제 측정값이 모두 400이라는 뜻은 아니다.", "SM45C의 45는 탄소 함량 약 0.45%를 뜻한다. 기계 구조용 축 등에 쓰인다.", "다른 재료 기호의 숫자에도 같은 해석을 적용하지 말고 규격의 화학 성분·기계적 성질 표를 확인한다."],
  ask:"열처리 후 경도가 중요한 기계 축을 설계합니다. SS400과 SM45C 중 어느 재료부터 검토하고 그 이유는 무엇인가요?",
  ansq:"SM45C 에서 “45”가 뜻하는 것은?",
  anso:["인장강도 45 N/mm²", "탄소 함유량 약 0.45%", "두께 45mm", "경도 HRC45"],
  ansa:1,
  anse:"SM45C의 45는 대표적인 탄소 함량 약 0.45%를 뜻합니다. JIS SS400의 400은 최저 인장강도와 관련된 숫자입니다.",
  go:["🔩 재료기호 도구 열기", "https://hongyul67-cpu.github.io/material-symbol-master/"],
  reviewReason:"이 사례에서는 탄소 함량이 약 0.45%인 기계 구조용 탄소강 SM45C를 먼저 검토합니다. 일반 구조용 SS400의 숫자는 탄소 함량을 뜻하지 않으며 실제 선정 때는 요구 경도와 적용 규격을 대조합니다."
},

{
  u:'⑥ 기호 · 재료 · 용접', t:'용접기호 — 화살표가 가리키는 쪽이 기준',
  svg: svg(520, 250,
      '<line x1="70" y1="180" x2="160" y2="120" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="160" y1="120" x2="400" y2="120" stroke="' + C.ink + '" stroke-width="2"/>' +
      /* 화살표 머리 */
      '<path d="M70,180 L80,166 L87,176 Z" fill="' + C.ink + '"/>' +
      /* 화살표쪽 기호(기선 아래) */
      '<path d="M200,120 V150 L230,120" fill="none" stroke="' + C.red + '" stroke-width="2.5"/>' +
      tx(175, 142, 'a6') + tx(175, 108, 'a6') + tx(238, 146, '목두께 6 mm 필릿', {size:13, c:C.red}) +
      /* 반대쪽 기호(기선 위) */
      '<path d="M200,120 V90 L230,120" fill="none" stroke="' + C.blue + '" stroke-width="2.5"/>' +
      tx(238, 100, '반대쪽에도 같은 필릿', {size:13, c:C.blue}) +
      tx(90, 210, '화살', {a:'middle', size:12, c:C.dim}) +
      tx(270, 236, '단일 기선 B · 아래는 화살표 쪽, 위는 반대쪽', {a:'middle', size:14, b:1})),
  cap:"ISO 2553 체계 B · 단일 기선의 양쪽 필릿 용접 기호",
  pts:["이 그림은 ISO 2553의 단일 기선 방식인 체계 B를 사용한다.", "기선 아래는 화살표 쪽, 위는 반대쪽이다. 이 구분을 이중 기선 방식에 그대로 적용하지 않는다.", "직각삼각형은 필릿 용접이다. 기선 양쪽에 있으면 양쪽 모두에 해당한다.", "기호 왼쪽의 a6은 목두께 6 mm를 뜻한다. 용접 횟수는 이 기호만으로 정할 수 없다."],
  ask:"그림처럼 단일 기선의 위아래에 필릿 기호가 있으면 어느 쪽에 용접이 필요한가요? 용접 횟수도 알 수 있나요?",
  ansq:"ISO 2553 체계 B의 단일 기선에서 필릿 기호가 기선 아래에만 붙어 있다. 어느 쪽을 뜻하는가?",
  anso:["화살표가 가리키는 쪽을 용접", "화살표 반대쪽을 용접", "온둘레 용접", "현장 용접"],
  ansa:0,
  anse:"체계 B에서는 기선 아래가 화살표 쪽이고 위가 반대쪽입니다. 위아래에 모두 있으면 양쪽입니다.",
  go:["🔥 용접기호 도구 열기", "https://hongyul67-cpu.github.io/weld-symbol-master/"],
  reviewReason:"기선 아래의 직각삼각형은 화살표 쪽, 위의 직각삼각형은 반대쪽 필릿 용접을 뜻합니다. 양쪽이라는 정보만으로 용접 패스 수까지 정할 수는 없습니다."
}
];

/* 단원 묶음 — 수업자료 화면의 단원 버튼이 된다 */
var UNITS = (function(){
  var order = [], map = {};
  LESSON.forEach(function(s, i){
    if(!map[s.u]){ map[s.u] = { name: s.u, idx: [] }; order.push(map[s.u]); }
    map[s.u].idx.push(i);
  });
  return order;
})();

/* board.js 가 window.LESSON / window.UNITS 로 읽는다 */
window.LESSON = LESSON;
window.UNITS  = UNITS;
