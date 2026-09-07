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
  cap:'A3 도면 한 장의 기본 뼈대 — 어느 학교, 어느 회사에서 그려도 이 세 가지는 같다',
  pts:[
    '<b>{{윤곽선}}</b> — 종이 가장자리에서 안쪽으로 들여 그은 굵은 사각형. 인쇄·복사할 때 도형이 잘리지 않게 지켜 주는 선이다.',
    '<b>중심마크</b> — 네 변의 한가운데 그은 짧은 선. 도면을 접거나 마이크로필름으로 찍을 때 <b>중심을 맞추는 기준</b>이 된다.',
    '<b>{{표제란}}</b> — 항상 <b>오른쪽 아래</b>. 품명 · 척도 · 투상법 · 재질 · 작성자 · 날짜가 들어간다.',
    '표제란이 오른쪽 아래인 이유는 간단하다. 도면을 A4 크기로 접었을 때 <b>맨 위로 올라오는 자리</b>라서, 펴 보지 않고도 무슨 도면인지 알 수 있다.'
  ],
  ask:'도면을 접어서 서류철에 꽂아 두었다. 펴 보지 않고 무슨 부품 도면인지 알려면 어디를 봐야 할까?',
  ansq:'표제란(title block)이 들어가는 위치는?',
  anso:['왼쪽 위','오른쪽 위','왼쪽 아래','오른쪽 아래'],
  ansa:3,
  anse:'표제란은 <b>오른쪽 아래</b>가 원칙입니다. 도면을 규정대로 접으면 표제란이 겉으로 드러나기 때문입니다.',
  go:['📐 도면 양식 · 척도 도구 열기', P + 'paper-scale-master/']
},
{
  u:'① 도면의 기초', t:'척도 — 실물과 그림의 비율',
  svg: svg(520, 220,
      '<rect x="30" y="60" width="90" height="60" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      tx(75, 45, '현척 1 : 1', {a:'middle', b:1}) + tx(75, 140, '그린 크기 = 실물', {a:'middle', size:11, c:C.dim}) +
      '<rect x="200" y="75" width="45" height="30" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      tx(222, 45, '축척 1 : 2', {a:'middle', b:1}) + tx(222, 140, '실물보다 작게', {a:'middle', size:11, c:C.dim}) +
      '<rect x="320" y="30" width="180" height="120" fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      tx(410, 22, '배척 2 : 1', {a:'middle', b:1}) + tx(410, 168, '실물보다 크게', {a:'middle', size:11, c:C.dim}) +
      tx(260, 200, 'A : B  =  도면에 그린 길이  :  실물 길이', {a:'middle', size:14, b:1, c:C.blue})),
  cap:'같은 부품을 세 가지 척도로 그린 모습 — 치수는 세 장 모두 똑같이 적는다',
  pts:[
    '척도는 <b>A : B = {{도면 길이 : 실물 길이}}</b>. 앞이 도면, 뒤가 실물이다.',
    '<b>현척 1:1</b> 실물과 같게 · <b>축척 1:2, 1:5</b> 작게 · <b>배척 2:1, 5:1</b> 크게.',
    '가장 중요한 원칙 — <b>척도를 바꿔도 치수 숫자는 실물 치수 그대로 적는다.</b> 1:2로 줄여 그렸다고 치수를 반으로 적으면 안 된다.',
    '척도가 없거나 그림대로가 아닌 치수는 그 치수 밑에 <b>{{밑줄}}</b>을 긋는다(NS · Not to Scale).'
  ],
  ask:'실물 지름 40mm 인 구멍을 1:2 축척으로 그렸다. 도면에 자를 대면 몇 mm가 나오고, 치수는 몇 이라고 적어야 할까?',
  ansq:'배척 5 : 1 로 그린 도면에 대한 설명으로 옳은 것은?',
  anso:['실물보다 5배 작게 그렸다','실물보다 5배 크게 그렸다','실물과 같은 크기다','치수를 5배로 적는다'],
  ansa:1,
  anse:'앞이 도면, 뒤가 실물이므로 <b>도면 5 : 실물 1</b> — 크게 그린 배척입니다. 작은 부품을 볼 때 씁니다. 치수는 언제나 실물 치수를 적습니다.',
  go:['📐 도면 양식 · 척도 도구 열기', P + 'paper-scale-master/']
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
      tx(330, 52, '━━━  굵은 실선 = 외형선(보이는 모서리)', {size:13}) +
      tx(330, 82, '┅┅┅  가는 파선 = 숨은선(가려진 모서리)', {size:13}) +
      tx(330, 112, '─·─·─  가는 1점쇄선 = 중심선', {size:13, c:C.red}) +
      tx(330, 142, '─··─··  가는 2점쇄선 = 가상선', {size:13, c:C.blue}) +
      tx(260, 200, '굵기 비율   굵은 : 가는  =  2 : 1', {a:'middle', size:14, b:1}) +
      tx(260, 228, '겹치면 우선순위  외형선 → 숨은선 → 중심선', {a:'middle', size:13, c:C.dim})),
  cap:'선 하나하나가 뜻을 가진다 — 굵기와 끊김 모양이 곧 의미다',
  pts:[
    '<b>{{굵은 실선}}</b> = 외형선. 눈에 보이는 모서리.',
    '<b>{{가는 파선}}</b> = 숨은선. 물체 안쪽에 가려 안 보이는 모서리.',
    '<b>가는 1점쇄선</b> = 중심선 · 기준선. 구멍이나 축의 한가운데.',
    '<b>가는 2점쇄선</b> = 가상선. 움직인 뒤의 위치, 인접 부품, 가공 전 모양처럼 <b>지금 여기 없는 것</b>.',
    '한자리에 두 선이 겹치면 <b>외형선 → 숨은선 → 중심선</b> 순서로 굵고 중요한 선을 살린다.'
  ],
  ask:'문이 열린 위치를 같이 표시하고 싶다. 어떤 선으로 그려야 할까? 왜 실선이면 안 될까?',
  ansq:'물체 안쪽에 가려서 보이지 않는 모서리를 나타내는 선은?',
  anso:['굵은 실선','가는 파선','가는 1점쇄선','가는 2점쇄선'],
  ansa:1,
  anse:'가려진 모서리는 <b>숨은선(가는 파선)</b>입니다. 2점쇄선은 지금 그 자리에 없는 것 — 움직인 위치나 옆 부품을 나타냅니다.',
  go:['🔍 도면읽기 종합 도구 열기', P + 'domyeon-master/']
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
  cap:'치수선은 도형 바깥에, 치수보조선은 도형에서 살짝 띄워 뽑는다',
  pts:[
    '치수는 <b>완성된 물체의 크기</b>를 적는다. 가공 도중 크기가 아니다.',
    '같은 치수를 <b>두 번 적지 않는다.</b> 중복 치수는 도면을 고칠 때 한쪽만 고쳐져 사고가 난다.',
    '치수는 되도록 <b>주 투상도(정면도)에 모으고</b>, 도형 <b>{{바깥쪽}}</b>에 적는다.',
    '단위는 <b>{{mm}}</b>이고 <b>단위 기호는 쓰지 않는다.</b> mm가 아닐 때만 단위를 밝힌다.',
    '치수보조선은 도형에서 조금 띄워 시작하고 치수선을 조금 넘겨서 끝낸다 — 외형선과 헷갈리지 않게.'
  ],
  ask:'가로 120 을 위쪽에도 적고 아래쪽에도 적어 두면 더 친절할까? 실제 현장에서 어떤 문제가 생길까?',
  ansq:'치수기입 원칙으로 옳지 않은 것은?',
  anso:['단위는 mm 이며 기호를 붙이지 않는다','같은 치수는 두 곳 이상 중복해 적는다',
        '치수는 주 투상도에 모아서 적는다','치수는 완성된 물체의 크기를 적는다'],
  ansa:1,
  anse:'<b>중복 치수는 금지</b>입니다. 설계 변경 때 한쪽만 고쳐지면 두 치수가 어긋나 불량이 납니다.',
  go:['📏 치수기입 도구 열기', P + 'dimensioning-master/']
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
  cap:'치수선 · 치수보조선 · 화살표 · 치수 숫자 — 이 넷이 치수 기입의 요소다',
  pts:[
    '치수 기입의 요소는 <b>치수선 · 치수보조선 · 화살표 · 치수 숫자</b> 네 가지다.',
    '치수선은 외형선에서 <b>{{10mm 정도}}</b> 띄우고, 여러 개를 그을 때는 <b>같은 간격</b>으로 나란히 긋는다.',
    '치수보조선은 치수선을 <b>{{2~3mm 정도 넘게}}</b> 그어 어디까지의 치수인지 분명히 한다.',
    '치수선이 여러 줄이면 <b>작은 치수를 안쪽, 큰 치수를 바깥쪽</b>에 둔다.',
    '한 도면 안에서 화살표는 <b>모양과 크기를 통일</b>한다.'
  ],
  ask:'치수선을 세 줄 그어야 한다. 큰 치수를 도형에 가장 가깝게 두면 나머지 치수선은 어떻게 될까?',
  ansq:'치수선을 여러 개 그을 때의 배치 원칙은?',
  anso:['큰 치수를 안쪽, 작은 치수를 바깥쪽에','작은 치수를 안쪽, 큰 치수를 바깥쪽에',
        '모두 같은 선 위에 겹쳐서','순서는 상관없다'],
  ansa:1,
  anse:'<b>작은 치수를 안쪽</b>에 두어야 치수선과 치수보조선이 서로 교차하지 않습니다. 치수선은 외형선에서 10mm 정도 띄웁니다.',
  go:['📏 치수기입 도구 열기', P + 'dimensioning-master/']
},

/* ───────────────── 단원 ② 기본 도법 ───────────────── */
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
  cap:'A와 B에서 같은 반지름으로 그린 두 호가 만난 점 P·Q — 두 점 모두 A·B에서 같은 거리다',
  pts:[
    '작도의 뿌리는 하나다 — <b>자로 재지 않고, 같은 반지름으로 두 번 그려 생긴 교점</b>을 쓴다.',
    '선분 AB의 수직 2등분 — A와 B에서 <b>{{같은 반지름}}</b>으로 호를 그려 만난 두 점을 잇는다.',
    '반지름은 <b>{{AB의 절반보다 크게}}</b> 잡아야 두 호가 만난다.',
    'P도 Q도 A·B에서 같은 거리이므로 그 선은 AB와 <b>직각</b>으로 만나고 <b>한가운데</b>를 지난다.',
    '각의 2등분도 원리가 같다 — 두 변 위의 등거리 점에서 같은 반지름으로 그어 <b>합동인 삼각형</b>을 만든다.'
  ],
  ask:'반지름을 AB의 절반보다 작게 잡고 두 호를 그리면 어떤 일이 생길까?',
  ansq:'선분의 수직 2등분에서 컴퍼스 반지름을 어떻게 잡아야 하는가?',
  anso:['AB의 절반보다 작게','AB의 절반보다 크게','반드시 AB와 같게','길이에 상관없다'],
  ansa:1,
  anse:'절반보다 <b>커야</b> 두 호가 만납니다. 만난 두 점은 A·B에서 등거리라, 이으면 수직 이등분선이 됩니다.',
  go:['✏️ 기본 도법 작도 트레이너 열기', P + 'basic-construction-master/']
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
  cap:'육각 볼트머리·너트를 그릴 때 그대로 쓰는 작도',
  pts:[
    '원에 내접하는 정육각형은 <b>{{한 변의 길이 = 반지름}}</b>이다.',
    '그래서 컴퍼스를 반지름 그대로 둔 채 원둘레를 찍어 나가면 <b>{{정확히 여섯 번}}</b>에 제자리로 돌아온다.',
    '도면에서 <b>육각 볼트머리 · 너트</b>를 그릴 때 이 작도를 그대로 쓴다.',
    '정오각형은 이렇게 되지 않는다 — 한 변이 반지름과 같지 않아 따로 작도해야 한다.'
  ],
  ask:'정육각형을 찍어 나갔는데 여섯 번째 점이 시작점과 어긋났다. 무엇부터 확인해야 할까?',
  ansq:'원에 내접하는 정육각형에서 한 변의 길이는?',
  anso:['반지름과 같다','지름과 같다','반지름의 절반','반지름의 두 배'],
  ansa:0,
  anse:'정육각형은 <b>한 변 = 반지름</b>입니다. 정오각형은 이 성질이 없어 반지름만으로는 찍을 수 없습니다.',
  go:['✏️ 기본 도법 작도 트레이너 열기', P + 'basic-construction-master/']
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
      tx(340, 132, '보조선의 각도도', {size:12, c:C.blue}) +
      tx(340, 152, '간격도 아무 값이나', {size:12, c:C.blue}) +
      tx(200, 238, '평행선은 두 직선을 같은 비로 자른다', {a:'middle', size:12, c:C.dim})),
  cap:'보조선에 같은 간격으로 다섯 칸을 찍고, 마지막 점과 B를 이은 선과 나란히 내린다',
  pts:[
    '선분을 5등분할 때 <b>÷5 계산을 하지 않는다.</b> 나눗셈 대신 <b>{{평행선}}</b>을 쓴다.',
    'A에서 아무 각도로 보조선을 긋고 <b>같은 간격</b>으로 다섯 칸을 찍는다.',
    '마지막 점과 B를 이은 뒤, 나머지 점에서 <b>그 선과 나란한 선</b>을 내리면 AB가 5등분된다.',
    '평행선이 두 직선을 <b>{{같은 비로}}</b> 자르기 때문이다 — 그래서 보조선의 각도·간격은 아무 값이어도 된다.'
  ],
  ask:'보조선을 더 눕히거나 더 세우면 나뉜 다섯 칸의 길이가 달라질까?',
  ansq:'선분의 n등분 작도가 성립하는 근거는?',
  anso:['평행선 비례','피타고라스 정리','원주각의 성질','삼각형의 넓이 공식'],
  ansa:0,
  anse:'평행선은 두 직선을 <b>같은 비</b>로 자릅니다. 그래서 보조선의 각도와 간격은 무엇이든 상관없습니다.',
  go:['✏️ 기본 도법 작도 트레이너 열기', P + 'basic-construction-master/']
},

/* ───────────────── 단원 ③ 투상 ───────────────── */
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
      tx(255, 238, '평행하게 내리므로 크기가 줄지 않는다 — 실제 크기 그대로', {a:'middle', size:12, c:C.dim})),
  cap:'물체를 유리 상자에 넣고 각 점에서 유리면에 직각으로 내린 그림이 정투상도다',
  pts:[
    '물체를 <b>유리 상자</b> 안에 넣었다고 생각한다. 각 꼭짓점에서 유리면에 <b>직각으로</b> 선을 내린다.',
    '이 시선이 <b>{{투상선}}</b>, 유리면이 <b>투상면</b>이다. 투상선은 서로 <b>평행</b>하고 투상면과 <b>직각</b>이다.',
    '평행하게 내리므로 그려진 크기가 <b>실제 크기 그대로</b>다 — 그래서 도면에서 치수를 잴 수 있다.',
    '수직으로 놓인 면이 <b>{{입화면}}</b>(정면도) · 수평면이 <b>평화면</b>(평면도) · 옆면이 <b>측화면</b>(측면도)이다.',
    '투시 투상은 투상선이 <b>한 점으로 모여</b> 원근이 생긴다 — 크기를 잴 수 없어 제작도로 쓰지 않는다.'
  ],
  ask:'사진처럼 원근이 있는 그림을 기계 제작도로 쓰지 않는 까닭은 무엇일까?',
  ansq:'정투상법에서 투상선과 투상면의 관계는?',
  anso:['투상선이 한 점으로 모인다','투상선이 서로 평행하고 투상면과 직각이다',
        '투상선이 투상면과 45°를 이룬다','투상선의 방향은 정해져 있지 않다'],
  ansa:1,
  anse:'투상선이 <b>평행</b>하고 투상면과 <b>직각</b>이라 크기가 줄지 않습니다. 한 점으로 모이는 것은 투시 투상입니다.',
  go:['📐 투상도 개념 도구 열기', P + 'tusang-master/']
},

{
  u:'③ 투상', t:'제3각법 — 보는 쪽에 그린다',
  svg: svg(520, 270,
      '<rect x="180" y="110" width="110" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(235, 155, '정면도', {a:'middle', size:13, b:1}) +
      '<rect x="180" y="18" width="110" height="70" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(235, 58, '평면도', {a:'middle', size:13, b:1}) +
      '<rect x="312" y="110" width="80" height="80" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(352, 155, '우측면도', {a:'middle', size:12, b:1}) +
      '<rect x="78" y="110" width="80" height="80" fill="none" stroke="' + C.dim + '" stroke-width="1.6" stroke-dasharray="5 4"/>' +
      tx(118, 155, '좌측면도', {a:'middle', size:12, c:C.dim}) +
      /* 제3각법 기호 */
      '<ellipse cx="450" cy="150" rx="16" ry="26" fill="none" stroke="' + C.blue + '" stroke-width="2"/>' +
      '<ellipse cx="470" cy="150" rx="7" ry="26" fill="none" stroke="' + C.blue + '" stroke-width="2"/>' +
      '<line x1="425" y1="150" x2="495" y2="150" stroke="' + C.blue + '" stroke-width="1"/>' +
      tx(460, 200, '제3각법 기호', {a:'middle', size:12, c:C.blue}) +
      tx(260, 250, '위에서 본 것은 위에 · 오른쪽에서 본 것은 오른쪽에', {a:'middle', size:14, b:1, c:C.green})),
  cap:'제3각법의 배치 — 눈 → 화면 → 물체 순서라 “본 쪽에 그대로” 놓인다',
  pts:[
    '우리나라 기계제도의 기본은 <b>{{제3각법}}</b>이다(KS B 0001).',
    '배치는 외울 필요가 없다. <b>본 방향에 그대로 놓는다</b>고 기억하면 된다 — 위에서 봤으면 위, 오른쪽에서 봤으면 오른쪽.',
    '제1각법은 반대로 놓인다(위에서 본 것이 아래). 표제란의 <b>투상법 기호</b>로 어느 쪽인지 밝힌다.',
    '투상도는 <b>많이 그릴수록 좋은 게 아니다.</b> 물체를 설명할 수 있는 <b>{{최소한}}</b>만 그린다. 회전체는 정면도 하나로 끝나기도 한다.',
    '가장 정보가 많은 면 — 특징이 잘 드러나는 면을 <b>정면도</b>로 고른다.'
  ],
  ask:'평면도가 정면도 아래쪽에 그려진 도면을 받았다. 이건 잘못 그린 걸까, 아니면 무엇을 확인해 봐야 할까?',
  ansq:'제3각법에서 우측면도가 놓이는 자리는?',
  anso:['정면도의 왼쪽','정면도의 오른쪽','정면도의 위쪽','정면도의 아래쪽'],
  ansa:1,
  anse:'제3각법은 <b>본 쪽에 그대로</b> 놓습니다. 오른쪽에서 봤으니 정면도의 <b>오른쪽</b>입니다. 제1각법이면 반대인 왼쪽에 놓입니다.',
  go:['📐 투상도 개념 도구 열기', P + 'tusang-master/']
},
{
  u:'③ 투상', t:'3면도 읽기 — 세 그림은 서로를 증명한다',
  svg: svg(520, 265,
      '<rect x="60" y="120" width="120" height="70" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="110" y1="120" x2="110" y2="190" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      tx(120, 210, '정면도', {a:'middle', size:12, c:C.dim}) +
      '<rect x="60" y="30" width="120" height="60" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="110" y1="30" x2="110" y2="90" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(120, 22, '평면도', {a:'middle', size:12, c:C.dim}) +
      '<rect x="240" y="120" width="60" height="70" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      tx(270, 210, '우측면도', {a:'middle', size:12, c:C.dim}) +
      /* 대응 보조선 */
      '<line x1="60" y1="90" x2="60" y2="120" stroke="' + C.blue + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<line x1="180" y1="90" x2="180" y2="120" stroke="' + C.blue + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<line x1="110" y1="90" x2="110" y2="120" stroke="' + C.blue + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<line x1="180" y1="120" x2="240" y2="120" stroke="' + C.green + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<line x1="180" y1="190" x2="240" y2="190" stroke="' + C.green + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      tx(120, 108, '너비가 같다', {a:'middle', size:11, c:C.blue}) +
      tx(365, 158, '높이가 같다', {size:11, c:C.green}) +
      tx(260, 248, '평면도의 굵은 실선 = 정면도에서는 숨은선(파선)', {a:'middle', size:13, b:1, c:C.red})),
  cap:'같은 물체를 세 방향에서 본 것이므로 너비·높이·깊이가 반드시 맞아떨어진다',
  pts:[
    '정면도와 평면도는 <b>너비(가로)</b>가 같다. 정면도와 우측면도는 <b>높이(세로)</b>가 같다.',
    '평면도와 우측면도는 <b>{{깊이}}</b>가 같다 — 45° 보조선으로 옮겨 확인한다.',
    '한 그림에서 <b>실선</b>인 모서리가 다른 그림에서 <b>파선</b>이면, 그 방향에서는 가려져 있다는 뜻이다. 모순이 아니라 정상이다.',
    '3면도를 읽는 요령 — 한 그림만 뚫어지게 보지 말고 <b>두 그림을 번갈아</b> 보며 “여기 이 선은 저기 어디냐”를 짚는다.'
  ],
  ask:'정면도에는 파선이 있는데 평면도 같은 자리에는 굵은 실선이 있다. 이 부분은 어떤 모양일까?',
  ansq:'정면도와 우측면도 사이에서 반드시 일치하는 것은?',
  anso:['너비','높이','깊이','부피'],
  ansa:1,
  anse:'정면도–우측면도는 <b>높이</b>가 같습니다. 너비는 정면도–평면도, 깊이는 평면도–우측면도가 같습니다.',
  go:['📐 3면도 실습 도구 열기', P + 'three-view-trainer/']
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
  cap:'투상도를 고르는 기준은 취향이 아니라 규칙이다',
  pts:[
    '투상도 선정은 <b>정면도부터</b>다. <b>모양과 특징이 가장 잘 나타나는 면</b>을 정면도로 고른다.',
    '자동차라면 <b>{{옆면}}</b>이 그 면이다 — 앞에서 본 모습만으로는 무슨 차인지 알기 어렵다.',
    '나머지 투상도는 <b>숨은선이 적은 쪽</b>을 고른다.',
    '숨은선 수가 같다면 저면도보다 <b>{{평면도}}</b>, 좌측면도보다 <b>우측면도</b>가 원칙이다.',
    '좋은 도면은 <b>가능한 한 적은 수</b>의 투상도로 물체를 설명한 도면이다.'
  ],
  ask:'숨은선이 많은 쪽을 정면도로 삼으면 도면을 읽는 사람에게 무엇이 불편할까?',
  ansq:'숨은선의 수가 같을 때 고르는 투상도는?',
  anso:['저면도','평면도','배면도','어느 것이든 상관없다'],
  ansa:1,
  anse:'저면도보다 <b>평면도</b>, 좌측면도보다 <b>우측면도</b>가 원칙입니다. 조건이 같으면 저면도는 생략합니다.',
  go:['📐 투상도 개념 도구 열기', P + 'tusang-master/']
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
  cap:'투상도는 많이 그릴수록 좋은 것이 아니다',
  pts:[
    '원기둥·각기둥처럼 단면이 일정하거나 얇은 판은 <b>{{1면도}}</b>로 끝낸다.',
    '대신 <b>치수 보조기호</b>가 형태를 말해 준다 — <b>Ø</b> 지름 · <b>□</b> 정사각형 · <b>t</b> 두께.',
    '정면도 외에 한 장만 더 있으면 되는 것은 <b>2면도</b>, 모양이 복잡하면 <b>{{3면도}}</b>로 그린다.',
    '투상도는 많이 그릴수록 좋은 것이 아니다. <b>설명할 수 있는 최소한</b>만 그린다.'
  ],
  ask:'그림 한 장에 Ø30 이라고만 적혀 있다. 이 한 장으로 원기둥임을 어떻게 알 수 있을까?',
  ansq:'두께가 일정한 얇은 판을 1면도로 나타낼 때 쓰는 치수 보조기호는?',
  anso:['Ø','□','t','R'],
  ansa:2,
  anse:'두께는 <b>t</b> 로 적습니다(t3). Ø 는 지름, □ 는 정사각형 한 변, R 은 반지름입니다.',
  go:['📐 3면도 실습 도구 열기', P + 'three-view-trainer/']
},

/* ───────────────── 단원 ④ 단면 ───────────────── */
{
  u:'④ 단면', t:'단면도 — 잘라서 속을 보여 준다',
  svg: svg(520, 250,
      '<rect x="60" y="50" width="150" height="130" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="100" y1="50" x2="100" y2="180" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      '<line x1="170" y1="50" x2="170" y2="180" stroke="' + C.ink + '" stroke-width="1.4" stroke-dasharray="7 4"/>' +
      tx(135, 202, '숨은선투성이', {a:'middle', size:12, c:C.dim}) +
      /* 절단선 */
      '<line x1="45" y1="115" x2="225" y2="115" stroke="' + C.red + '" stroke-width="1.4" stroke-dasharray="16 4 3 4"/>' +
      '<line x1="45" y1="108" x2="45" y2="122" stroke="' + C.red + '" stroke-width="3"/>' +
      '<line x1="225" y1="108" x2="225" y2="122" stroke="' + C.red + '" stroke-width="3"/>' +
      tx(38, 104, 'A', {size:12, c:C.red, b:1}) + tx(228, 104, 'A', {size:12, c:C.red, b:1}) +
      tx(240, 120, '➜', {size:24, c:C.dim}) +
      /* 단면 결과 */
      '<rect x="290" y="50" width="150" height="130" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<rect x="290" y="50" width="40" height="130" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<rect x="400" y="50" width="40" height="130" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<path d="M290,50 L330,50 L330,180 L290,180 z" fill="url(#h)" opacity="0"/>' +
      /* 해칭 직접 그리기 */
      (function(){ var s=''; for(var y=-130; y<140; y+=11){
          s += '<line x1="290" y1="' + (180+y) + '" x2="330" y2="' + (140+y) + '" stroke="' + C.ink + '" stroke-width="0.8"/>';
          s += '<line x1="400" y1="' + (180+y) + '" x2="440" y2="' + (140+y) + '" stroke="' + C.ink + '" stroke-width="0.8"/>'; }
        return s; })() +
      tx(365, 202, 'A–A 단면도', {a:'middle', size:13, b:1}) +
      tx(260, 238, '잘린 면에는 45° 가는 실선으로 해칭', {a:'middle', size:13, c:C.dim})),
  cap:'왼쪽처럼 숨은선이 많아 읽기 어려우면, 잘라서 실선으로 보여 주는 것이 단면도다',
  pts:[
    '단면도를 그리는 이유는 하나 — <b>숨은선을 실선으로 바꿔 읽기 쉽게</b> 하기 위해서다.',
    '자른 자리는 <b>절단선(가는 1점쇄선, 끝은 굵게)</b>으로 표시하고 양끝에 <b>A–A</b> 같은 문자와 보는 방향 화살표를 붙인다.',
    '잘린 <b>면</b>에만 <b>{{45° 가는 실선 해칭}}</b>을 넣는다. 잘리지 않고 뒤에 보이는 부분에는 넣지 않는다.',
    '이웃한 부품은 해칭 <b>방향이나 간격을 달리해</b> 서로 다른 부품임을 나타낸다.',
    '<b>잘라도 해칭하지 않는 것</b> — 축, 볼트, 너트, 리벳, 키, 핀, 리브, 바퀴의 암(arm). 길이 방향으로 자르면 오히려 알아보기 어렵기 때문이다.'
  ],
  ask:'축과 축에 끼운 기어를 함께 자른 단면도다. 둘 중 해칭하지 않는 쪽은 어디이고 왜 그럴까?',
  ansq:'길이 방향으로 절단해도 해칭하지 않는 것은?',
  anso:['기어의 이','축과 볼트','하우징 몸체','플랜지 판'],
  ansa:1,
  anse:'<b>축 · 볼트 · 너트 · 키 · 핀 · 리브</b> 등은 길이 방향으로 자르지 않고 해칭도 하지 않습니다. 잘라 봐야 속이 꽉 찬 것이라 알아보기만 어려워집니다.',
  go:['🪚 단면도 규칙 도구 열기', P + 'danmyeon-master/']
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
  cap:'무엇을 보여 주려 하느냐에 따라 자르는 방법이 달라진다',
  pts:[
    '<b>{{온단면}}</b> — 기본 중심선을 지나게 전체를 잘라 낸 것. 가장 흔하다.',
    '<b>{{한쪽단면}}</b> — 상하나 좌우가 <b>대칭</b>인 물체의 <b>1/4</b>만 잘라 낸 것. 겉과 속을 한 그림에서 같이 보여 준다.',
    '<b>부분단면</b> — 필요한 <b>일부만</b> 잘라 낸 것. 잘린 자리는 <b>파단선</b>으로 끊는다.',
    '<b>계단단면</b> — 한 평면에 있지 않은 두 곳 이상을 <b>계단 모양</b>으로 잘라 한 그림에 담는다.',
    '<b>회전도시단면</b> — 리브 · 바퀴살 · 훅처럼 일반 투상으로는 모양을 알기 어려운 것을 <b>90° 돌려</b> 그린다.'
  ],
  ask:'대칭인 관 이음쇠의 겉모양과 속을 한 그림에서 같이 보여 주려면 어떻게 자르는 것이 좋을까?',
  ansq:'대칭인 물체의 1/4을 잘라 겉과 속을 함께 보여 주는 단면도는?',
  anso:['온단면도','한쪽단면도','부분단면도','계단단면도'],
  ansa:1,
  anse:'<b>한쪽단면도</b>입니다. 대칭이라야 쓸 수 있고, 한 그림에서 겉모양과 속을 같이 보여 줍니다.',
  go:['🪚 단면도 규칙 도구 열기', P + 'danmyeon-master/']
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
  cap:'해칭은 장식이 아니라 “여기가 잘린 면”이라는 표시다',
  pts:[
    '해칭은 <b>잘린 면에만</b> 넣는다. 중심선에 대해 <b>{{45°}}</b>의 <b>가는 실선</b>으로 일정 간격으로 긋는다.',
    '부품이 <b>2개 이상 인접</b>하면 해칭의 <b>방향이나 각도를 바꾸거나 간격을 다르게</b> 해 서로 다른 부품임을 나타낸다.',
    '<b>{{같은 부품}}</b>이면 그림에서 떨어져 보이더라도 방향과 간격을 <b>똑같이</b> 그린다.',
    '치수나 문자가 놓이는 자리는 해칭을 <b>중단</b>한다.',
    '개스킷·박판처럼 아주 얇아 45° 빗금을 그을 수 없으면 단면 전체를 <b>굵게 칠한다</b>.'
  ],
  ask:'한 단면도 안에 해칭 방향이 서로 다른 두 부분이 있다. 이것은 무엇을 말하고 있을까?',
  ansq:'인접한 두 부품의 단면을 구별해 나타내는 방법은?',
  anso:['해칭의 방향이나 간격을 다르게 한다','한쪽만 해칭한다','해칭을 모두 생략한다','해칭을 굵은 실선으로 바꾼다'],
  ansa:0,
  anse:'방향·각도를 바꾸거나 간격을 달리합니다. 반대로 <b>같은 부품</b>은 떨어져 있어도 같은 방향·간격으로 긋습니다.',
  go:['🪚 단면도 규칙 도구 열기', P + 'danmyeon-master/']
},
{
  u:'④ 단면', t:'절단선 — 어디를 자르고 어디서 보나',
  svg: svg(520, 250,
      '<rect x="60" y="45" width="170" height="90" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      '<line x1="40" y1="90" x2="250" y2="90" stroke="' + C.ink + '" stroke-width="1.2" stroke-dasharray="14 3 3 3"/>' +
      '<line x1="40" y1="90" x2="62" y2="90" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<line x1="228" y1="90" x2="250" y2="90" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<line x1="51" y1="90" x2="51" y2="122" stroke="' + C.red + '" stroke-width="2" marker-end="url(#ar)"/>' +
      '<line x1="239" y1="90" x2="239" y2="122" stroke="' + C.red + '" stroke-width="2" marker-end="url(#ar)"/>' +
      tx(51, 78, 'A', {a:'middle', size:14, b:1, c:C.red}) +
      tx(239, 78, 'A', {a:'middle', size:14, b:1, c:C.red}) +
      tx(145, 158, '절단선 — 가는 1점 쇄선, 끝만 굵게', {a:'middle', size:12, c:C.dim}) +
      '<rect x="320" y="45" width="150" height="90" fill="none" stroke="' + C.ink + '" stroke-width="2.5"/>' +
      hatch(321, 46, 148, 88, 12) +
      '<rect x="368" y="70" width="54" height="40" fill="#ffffff" stroke="' + C.ink + '" stroke-width="2"/>' +
      tx(395, 158, 'A–A 단면도', {a:'middle', size:13, b:1, c:C.blue}) +
      tx(260, 205, '화살표가 향한 쪽에서 본 그림이 단면도가 된다', {a:'middle', size:13, b:1, c:C.red}) +
      tx(260, 232, '가는 실선으로만 그으면 치수선과 구별되지 않는다', {a:'middle', size:12, c:C.dim})),
  cap:'절단선 · 화살표 · 문자 세 가지가 있어야 어느 단면인지 알 수 있다',
  pts:[
    '<b>절단선</b>은 어디를 잘랐는지 나타낸다. <b>{{가는 1점 쇄선}}</b>으로 긋고 <b>끝부분과 꺾이는 곳만 굵게</b> 한다.',
    '가는 실선으로만 그으면 <b>치수선</b>이나 다른 가는 선과 구별되지 않기 때문이다.',
    '절단선 양 끝의 <b>{{화살표는 보는 방향}}</b>이다 — 화살표가 향한 쪽에서 본 그림이 단면도가 된다.',
    '양 끝에 <b>A · A</b> 같은 문자를 붙이고, 그 단면도에는 <b>A–A</b> 라고 적는다.'
  ],
  ask:'같은 자리를 잘랐는데 화살표만 반대로 그리면 단면도는 어떻게 달라질까?',
  ansq:'절단선을 그리는 선은?',
  anso:['가는 실선','굵은 실선','가는 1점 쇄선(끝과 꺾이는 곳만 굵게)','가는 2점 쇄선'],
  ansa:2,
  anse:'<b>가는 1점 쇄선</b>으로 긋고 끝과 꺾이는 곳만 굵게 합니다. 양 끝 화살표는 보는 방향입니다.',
  go:['🧊 단면도 익스플로러 열기', P + 'section-view-explorer/']
},

/* ───────────────── 단원 ⑤ 특수 투상 · 전개 ───────────────── */
{
  u:'⑤ 특수 투상 · 전개', t:'특수 투상도 — 한 장으로 입체를 보여 준다',
  svg: svg(520, 240,
      /* 등각 */
      '<path d="M90,120 L150,90 L210,120 L210,180 L150,210 L90,180 z" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      '<path d="M90,120 L150,150 L210,120 M150,150 L150,210" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      tx(150, 70, '등각투상도', {a:'middle', size:13, b:1}) +
      tx(150, 232, '세 모서리가 120°씩', {a:'middle', size:11, c:C.dim}) +
      /* 사투상 */
      '<rect x="290" y="120" width="80" height="60" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      '<path d="M290,120 L330,90 L410,90 L410,150 L370,180 M370,120 L410,90" fill="none" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      '<line x1="370" y1="120" x2="370" y2="180" stroke="' + C.ink + '" stroke-width="2.2"/>' +
      tx(350, 70, '사투상도', {a:'middle', size:13, b:1}) +
      tx(350, 232, '정면은 그대로, 옆면만 비스듬히', {a:'middle', size:11, c:C.dim})),
  cap:'등각투상도는 세 방향을 고르게, 사투상도는 정면 모양을 살려서 보여 준다',
  pts:[
    '<b>{{등각투상도}}</b> — 세 축이 서로 <b>120°</b>. 세 면을 고루 보여 주어 조립설명서·부품 카탈로그에 많이 쓴다.',
    '<b>{{사투상도}}</b> — <b>정면은 실제 모양 그대로</b> 두고 옆면만 45° 정도로 밀어 그린다. 정면에 원·곡선이 많을 때 유리하다.',
    '<b>투시도</b> — 멀리 있는 것이 작게, 소실점으로 모인다. 실제 눈에 보이는 대로라 <b>건축 조감도</b>에 쓰지만 치수를 잴 수 없어 기계 제작도로는 안 쓴다.',
    '제작도는 여전히 <b>정투상(3면도)</b>이다. 특수 투상도는 <b>이해를 돕는 보조</b>다.'
  ],
  ask:'앞면에 큰 원 구멍이 뚫린 상자를 스케치로 빨리 보여 주려 한다. 등각과 사투상 중 어느 쪽이 그리기 쉬울까?',
  ansq:'세 축이 서로 120°를 이루는 투상도는?',
  anso:['사투상도','등각투상도','투시도','정투상도'],
  ansa:1,
  anse:'<b>등각투상도</b>입니다. 사투상도는 정면을 실제 모양대로 두고 옆면만 기울이며, 투시도는 소실점으로 모입니다.',
  go:['🎭 특수 투상도 도구 열기', P + 'teuksu-tusang-master/']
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
  cap:'판금 작업은 이 전개도를 그려서 재단 → 굽힘 순서로 만든다',
  pts:[
    '<b>전개도</b>는 입체의 겉면을 펴서 <b>한 장의 평면</b>으로 그린 그림이다. 덕트·물받이·깔때기 같은 판금 부품은 전부 이렇게 만든다.',
    '<b>원통</b>을 펴면 직사각형 — 가로가 <b>둘레 πD</b>, 세로가 높이.',
    '<b>각기둥</b>은 옆면 사각형이 나란히 붙고, <b>원뿔</b>은 부채꼴, <b>각뿔</b>은 삼각형들이 부챗살처럼 모인다.',
    '전개 방법은 세 가지 — <b>평행선법</b>(원통·각기둥), <b>{{방사선법}}</b>(원뿔·각뿔), <b>삼각형법</b>(윗면과 아랫면이 다른 이음통).',
    '실제 제작에서는 굽힐 때 늘어나는 만큼을 더한 <b>굽힘 여유</b>를 계산해서 붙인다.'
  ],
  ask:'지름 100mm 원통 물받이를 만들려고 한다. 철판을 몇 mm 폭으로 잘라야 할까?',
  ansq:'원뿔의 전개에 쓰이는 방법은?',
  anso:['평행선법','방사선법','삼각형법','투시법'],
  ansa:1,
  anse:'원뿔·각뿔처럼 <b>한 점(꼭짓점)에서 퍼지는</b> 입체는 <b>방사선법</b>으로 전개합니다. 원통·각기둥은 평행선법입니다.',
  go:['📦 전개도 도구 열기', P + 'jeongaedo-master/']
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
  cap:'입체의 모선이 어떻게 놓여 있느냐가 전개 방법을 정한다',
  pts:[
    '<b>{{평행선법}}</b> — 원기둥 · 각기둥처럼 모선이 <b>서로 평행</b>한 입체.',
    '<b>{{방사선법}}</b> — 원뿔 · 각뿔처럼 모선이 <b>한 꼭짓점에 모이는</b> 입체.',
    '<b>삼각형법</b> — 편심 원뿔(깔때기)처럼 위·아래가 어긋난 것. 면을 <b>삼각형으로 쪼개</b> 편다.',
    '원기둥 옆면을 펴면 <b>가로 πd × 세로 h</b> 인 직사각형이 된다.',
    '원뿔은 부채꼴이 되고 <b>중심각 = 360° × r ÷ ℓ</b> 이다(r 밑면 반지름, ℓ 모선 길이).'
  ],
  ask:'지름 100mm 원통을 만들려면 철판을 몇 mm 폭으로 잘라야 할까? 무엇을 계산해야 하나?',
  ansq:'원뿔의 전개도에서 부채꼴의 중심각을 구하는 식은?',
  anso:['360° × r ÷ ℓ','360° × ℓ ÷ r','180° × r ÷ ℓ','360° × r × ℓ'],
  ansa:0,
  anse:'중심각 = <b>360° × 밑면 반지름 r ÷ 모선 길이 ℓ</b> 입니다. 원기둥 옆면은 가로가 πd 인 직사각형이 됩니다.',
  go:['📦 전개도 도구 열기', P + 'jeongaedo-master/']
},

/* ───────────────── 단원 ⑥ 기호 · 재료 · 용접 ───────────────── */
{
  u:'⑥ 기호 · 재료 · 용접', t:'치수 보조기호 — 숫자 앞 한 글자가 모양을 말한다',
  svg: svg(520, 240,
      tx(40, 45, '∅', {size:26, b:1, c:C.blue}) + tx(80, 45, '지름 — ∅20 : 둥근 구멍·축의 지름', {size:14}) +
      tx(40, 82, 'R', {size:24, b:1, c:C.blue}) + tx(80, 82, '반지름 — R5 : 둥글린 모서리', {size:14}) +
      tx(40, 119, '□', {size:24, b:1, c:C.blue}) + tx(80, 119, '정사각형 — □30 : 한 변 30인 사각 단면', {size:14}) +
      tx(40, 156, 'C', {size:24, b:1, c:C.blue}) + tx(80, 156, '모따기 — C2 : 45°로 2mm 깎아냄', {size:14}) +
      tx(40, 193, 't', {size:24, b:1, c:C.blue}) + tx(80, 193, '두께 — t3 : 판 두께 3mm', {size:14}) +
      tx(40, 230, 'SR', {size:22, b:1, c:C.blue}) + tx(80, 230, '구면 반지름 — SR10 : 공처럼 둥근 면', {size:14})),
  cap:'보조기호를 알면 그림을 덜 봐도 모양이 그려진다',
  pts:[
    '<b>∅(파이)</b>는 지름. 원 전체가 보이는 그림에서는 <b>∅를 생략</b>할 수 있지만, 원이 안 보이는 뷰에서는 반드시 붙인다.',
    '<b>R</b>은 반지름. 원의 중심이 도면 밖에 있을 때 특히 유용하다.',
    '<b>C</b>는 모따기(chamfer). <b>C2 = 45°로 2mm</b>. 45°가 아니면 “2×30°”처럼 각도를 따로 적는다.',
    '<b>t</b>는 판 두께. 판금 도면은 옆면을 그리는 대신 <b>t3</b> 한 글자로 끝내는 경우가 많다.',
    '기호는 항상 <b>{{숫자 앞}}</b>에 붙는다 — ∅20이지 20∅가 아니다.'
  ],
  ask:'“C1”이라고 적힌 모서리를 실제로 어떻게 가공해야 할까? “R1”과는 손끝 느낌이 어떻게 다를까?',
  ansq:'“C2”가 뜻하는 것은?',
  anso:['반지름 2mm 둥글리기','45°로 2mm 모따기','두께 2mm','지름 2mm 구멍'],
  ansa:1,
  anse:'<b>C = 모따기(chamfer)</b>, C2는 45°로 2mm 깎아내라는 뜻입니다. 둥글리기는 R2로 적습니다.',
  go:['⟂ 기계제도 기호 도구 열기', P + 'mechanical-drawing-symbols/']
},
{
  u:'⑥ 기호 · 재료 · 용접', t:'표면 거칠기 — 얼마나 매끈해야 하나',
  svg: svg(520, 250,
      '<polyline points="40,120 62,86 84,132 106,74 128,126 150,92 172,138 194,80 216,124 238,96 260,130"' +
      ' fill="none" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="34" y1="110" x2="266" y2="110" stroke="' + C.blue + '" stroke-width="1.2" stroke-dasharray="6 4"/>' +
      tx(272, 114, '중심선', {size:11, c:C.blue}) +
      '<line x1="300" y1="74" x2="300" y2="138" stroke="' + C.red + '" stroke-width="2"' +
      ' marker-start="url(#arS)" marker-end="url(#ar)"/>' +
      tx(310, 108, 'Ry', {size:14, b:1, c:C.red}) +
      tx(150, 62, '거칠기 곡선', {a:'middle', size:12, c:C.dim}) +
      tx(360, 74, '가장 높은 산', {size:11, c:C.red}) +
      tx(360, 140, '가장 깊은 골', {size:11, c:C.red}) +
      tx(40, 186, '∇ 거친 다듬질 → ∇∇ 중 다듬질 → ∇∇∇ 상 다듬질 → ∇∇∇∇ 정밀 다듬질', {size:13, b:1}) +
      tx(40, 212, '기호가 없는 면(∼)은 주조·단조 표면 그대로 — 가공하지 않는다', {size:12, c:C.dim})),
  cap:'같은 치수라도 표면이 얼마나 다듬어졌느냐에 따라 쓰임이 달라진다',
  pts:[
    '표면 거칠기는 <b>{{다듬질 정도}}</b>를 숫자로 나타낸 것이다. 치수가 맞아도 표면이 거칠면 제 기능을 못 한다.',
    '<b>Ra</b> 산술평균 거칠기 · <b>Ry</b> 최대높이(가장 높은 산과 가장 깊은 골의 차) · <b>Rz</b> 봉우리 5개와 골 5개의 평균값 차.',
    '삼각 다듬질 기호는 <b>가공하지 않음 → 거친 → 중 → 상 → 정밀</b> 순으로 촘촘해진다.',
    '<b>{{가공하지 않음}}</b>은 주조·단조 표면 그대로, <b>상 다듬질</b>은 기어 맞물림 면·미끄럼 베어링 안지름에 쓴다.'
  ],
  ask:'같은 지름의 축인데 하나는 반질반질하고 하나는 까칠하다. 어디에 쓸 축을 더 곱게 다듬어야 할까?',
  ansq:'가장 높은 산과 가장 깊은 골의 높이 차로 나타내는 거칠기 값은?',
  anso:['Ra (산술평균거칠기)','Ry (최대높이거칠기)','Rz (10점평균거칠기)','Rq (제곱평균거칠기)'],
  ansa:1,
  anse:'<b>Ry(최대높이거칠기)</b>입니다. Ra 는 산술평균, Rz 는 봉우리 5개와 골 5개의 평균값 차입니다.',
  go:['⟂ 기계제도 기호 도구 열기', P + 'mechanical-drawing-symbols/']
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
  cap:'공차 영역이 기준선의 어느 쪽에 놓이느냐가 끼워맞춤의 성격을 정한다',
  pts:[
    '똑같은 치수로는 만들 수 없으니 <b>{{허용 범위}}</b>를 함께 적는다 — 이것이 치수 공차다.',
    '<b>대문자는 구멍, 소문자는 축</b>이다. φ45 <b>H7</b>/<b>g6</b> 은 구멍 H7 · 축 g6 을 뜻한다.',
    '구멍을 <b>H</b> 로 고정하고 축 기호를 바꾸는 방식이 <b>구멍 기준 끼워맞춤</b>이다.',
    '끼워맞춤은 세 가지 — <b>헐거운 · 중간 · 억지</b>.',
    'φ45H7 은 +0.025/0, φ45g6 은 −0.009/−0.025 — 구멍이 늘 크므로 <b>{{헐거운 끼워맞춤}}</b>이다.'
  ],
  ask:'축이 구멍보다 크게 만들어지면 어떻게 조립해야 할까? 그렇게 끼운 부품은 왜 잘 빠지지 않을까?',
  ansq:'φ45 H7/g6 처럼 구멍을 H 로 고정하고 축 기호를 바꾸는 방식은?',
  anso:['축 기준 끼워맞춤','구멍 기준 끼워맞춤','중간 기준 끼워맞춤','자유 끼워맞춤'],
  ansa:1,
  anse:'<b>구멍 기준 끼워맞춤</b>입니다. 구멍이 가공·검사가 더 까다로워 H 로 고정하고 축을 바꿔 맞춥니다. 대문자=구멍, 소문자=축.',
  go:['⟂ 기계제도 기호 도구 열기', P + 'mechanical-drawing-symbols/']
},

{
  u:'⑥ 기호 · 재료 · 용접', t:'재료기호 — SM45C 를 읽어 보자',
  svg: svg(520, 235,
      tx(260, 60, 'S M 45 C', {a:'middle', size:40, b:1}) +
      '<line x1="150" y1="78" x2="180" y2="112" stroke="' + C.dim + '"/>' +
      '<line x1="212" y1="78" x2="255" y2="112" stroke="' + C.dim + '"/>' +
      '<line x1="285" y1="78" x2="330" y2="112" stroke="' + C.dim + '"/>' +
      '<line x1="345" y1="78" x2="410" y2="112" stroke="' + C.dim + '"/>' +
      tx(150, 130, 'S', {a:'middle', size:18, b:1, c:C.blue}) +
      tx(150, 152, '재질', {a:'middle', size:12}) + tx(150, 170, 'Steel(강)', {a:'middle', size:11, c:C.dim}) +
      tx(250, 130, 'M', {a:'middle', size:18, b:1, c:C.blue}) +
      tx(250, 152, '제품명·용도', {a:'middle', size:12}) + tx(250, 170, '기계구조용', {a:'middle', size:11, c:C.dim}) +
      tx(340, 130, '45', {a:'middle', size:18, b:1, c:C.blue}) +
      tx(340, 152, '탄소 함유량', {a:'middle', size:12}) + tx(340, 170, '0.45% 부근', {a:'middle', size:11, c:C.dim}) +
      tx(430, 130, 'C', {a:'middle', size:18, b:1, c:C.blue}) +
      tx(430, 152, '탄소강', {a:'middle', size:12}) + tx(430, 170, 'Carbon', {a:'middle', size:11, c:C.dim}) +
      tx(260, 215, 'SS400 은 인장강도 400 N/mm² · SM45C 는 탄소 0.45%', {a:'middle', size:13, b:1, c:C.gold})),
  cap:'재료기호는 앞자리가 재질, 가운데가 용도, 뒷자리가 숫자로 성질을 말한다',
  pts:[
    '재료기호는 보통 <b>{{세 부분}}</b>이다 — ① 재질(S=강, A=알루미늄 등) ② 규격·용도 ③ 숫자.',
    '<b>SS400</b> — 일반구조용 압연강재. 뒤 숫자 400은 <b>인장강도 400 N/mm²</b>. 값싸고 흔해서 구조물·베이스에 쓴다.',
    '<b>SM45C</b> — 기계구조용 탄소강. 45는 <b>탄소 0.45%</b>. 탄소가 많아 <b>열처리로 단단해진다</b> → 축·기어에 쓴다.',
    '<b>SCM440</b> — 크롬·몰리브덴을 넣은 합금강. 더 굵은 부품도 속까지 단단해진다. <b>GC200</b>(회주철) · <b>STS304</b>(스테인리스) · <b>AL</b> 계열도 같은 방식으로 읽는다.',
    '읽는 요령 — <b>숫자가 강도인지 탄소량인지</b>는 앞의 기호로 가른다. SS면 강도, SM…C면 탄소량.'
  ],
  ask:'열처리해서 단단하게 만들 축을 만들려 한다. SS400과 SM45C 중 어느 쪽을 골라야 하고 그 이유는?',
  ansq:'SM45C 에서 “45”가 뜻하는 것은?',
  anso:['인장강도 45 N/mm²','탄소 함유량 약 0.45%','두께 45mm','경도 HRC45'],
  ansa:1,
  anse:'SM○○C 의 숫자는 <b>탄소 함유량(×100)</b>입니다. SS400처럼 SS 계열의 숫자가 <b>인장강도</b>인 것과 구별해야 합니다.',
  go:['🔩 재료기호 도구 열기', P + 'material-symbol-master/']
},
{
  u:'⑥ 기호 · 재료 · 용접', t:'용접기호 — 화살표가 가리키는 쪽이 기준',
  svg: svg(520, 250,
      '<line x1="70" y1="180" x2="160" y2="120" stroke="' + C.ink + '" stroke-width="2"/>' +
      '<line x1="160" y1="120" x2="400" y2="120" stroke="' + C.ink + '" stroke-width="2"/>' +
      /* 화살표 머리 */
      '<path d="M70,180 L84,172 L80,186 z" fill="' + C.ink + '"/>' +
      /* 화살표쪽 기호(기선 아래) */
      '<path d="M200,120 L215,146 L230,120" fill="none" stroke="' + C.red + '" stroke-width="2.5"/>' +
      tx(238, 146, 'a6  ▷ 목두께 6mm 필릿', {size:13, c:C.red}) +
      /* 반대쪽 기호(기선 위) */
      '<path d="M200,120 L215,94 L230,120" fill="none" stroke="' + C.blue + '" stroke-width="2.5"/>' +
      tx(238, 100, '반대쪽에도 같은 용접', {size:13, c:C.blue}) +
      tx(90, 210, '화살', {a:'middle', size:12, c:C.dim}) +
      tx(270, 236, '기선 아래 = 화살표 쪽 · 기선 위 = 반대쪽', {a:'middle', size:14, b:1})),
  cap:'용접기호는 화살 · 기선 · 기호 세 부분으로 이루어진다',
  pts:[
    '용접기호는 <b>화살(어디를)</b> + <b>기선(가로선)</b> + <b>기호(어떻게)</b>로 읽는다.',
    '가장 중요한 규칙 — <b>기선 아래에 붙은 기호는 화살표가 가리키는 쪽</b>, <b>기선 위에 붙으면 반대쪽</b> 용접이다.',
    '기호 모양이 곧 용접 모양이다. <b>△(직각삼각형) = 필릿</b>, <b>V = V형 맞대기</b>, <b>│ = I형 맞대기</b>.',
    '<b>a6</b>처럼 기호 앞의 숫자는 <b>{{목두께}}</b>, 뒤의 숫자는 <b>길이·개수</b>를 뜻한다.',
    '기선 꺾인 자리의 <b>{{동그라미}}</b>는 <b>온둘레 용접</b>, 깃발은 <b>현장 용접</b>이다.'
  ],
  ask:'기선 위와 아래에 삼각형이 모두 붙어 있다. 용접공은 몇 번, 어디를 용접해야 할까?',
  ansq:'용접기호에서 기선 <b>아래쪽</b>에 기호가 붙어 있으면?',
  anso:['화살표가 가리키는 쪽을 용접','화살표 반대쪽을 용접','온둘레 용접','현장 용접'],
  ansa:0,
  anse:'<b>기선 아래 = 화살표 쪽</b>입니다. 위에 붙으면 반대쪽입니다. 온둘레는 기선 꺾인 곳의 동그라미, 현장 용접은 깃발 표시입니다.',
  go:['🔥 용접기호 도구 열기', P + 'weld-symbol-master/']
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
