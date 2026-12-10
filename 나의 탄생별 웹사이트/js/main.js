// 12별자리 데이터 (detail-1.html ~ detail-12.html 매핑)
const zodiacData = [
  { id: 1,  name: "물병자리",   eng: "Aquarius",    img: "images/물병자리.png", period: "1월 20일 ~ 2월 18일",   planet: "천왕성", summary: "독창적인 사고와 자유로운 영혼을 지닌 미래 지향적 혁신가입니다." },
  { id: 2,  name: "물고기자리", eng: "Pisces",      img: "images/물고기자리.png", period: "2월 19일 ~ 3월 20일",   planet: "해왕성", summary: "풍부한 감수성과 깊은 공감 능력을 지닌 낭만적인 예술가입니다." },
  { id: 3,  name: "양자리",     eng: "Aries",       img: "images/양자리.png", period: "3월 21일 ~ 4월 19일",   planet: "화성",   summary: "새로운 시작을 두려워하지 않는 열정과 용기의 개척자입니다." },
  { id: 4,  name: "황소자리",   eng: "Taurus",      img: "images/황소자리.png", period: "4월 20일 ~ 5월 20일",   planet: "금성",   summary: "변함없는 성실함과 예술적 안목을 지닌 든든한 수호자입니다." },
  { id: 5,  name: "쌍둥이자리", eng: "Gemini",      img: "images/쌍둥이자리.png", period: "5월 21일 ~ 6월 21일",   planet: "수성",   summary: "넘치는 호기심과 재치 있는 언변으로 세상을 연결하는 소통가입니다." },
  { id: 6,  name: "게자리",     eng: "Cancer",      img: "images/게자리.png", period: "6월 22일 ~ 7월 22일",   planet: "달",     summary: "따뜻한 모성애와 섬세한 배려로 소중한 사람들을 지키는 안식처입니다." },
  { id: 7,  name: "사자자리",   eng: "Leo",         img: "images/사자자리.png", period: "7월 23일 ~ 8월 22일",   planet: "태양",   summary: "당당한 카리스마와 따뜻한 리더십으로 무대의 중심에서 빛납니다." },
  { id: 8,  name: "처녀자리",   eng: "Virgo",       img: "images/처녀자리.png", period: "8월 23일 ~ 9월 22일",   planet: "수성",   summary: "예리한 분석력과 세심한 배려로 완벽을 추구하는 지성인입니다." },
  { id: 9,  name: "천칭자리",   eng: "Libra",       img: "images/천칭자리.png", period: "9월 23일 ~ 10월 22일",  planet: "금성",   summary: "조화와 균형, 세련된 미적 감각으로 평화를 이끄는 외교관입니다." },
  { id: 10, name: "전갈자리",   eng: "Scorpio",     img: "images/전갈자리.png", period: "10월 23일 ~ 11월 22일", planet: "명왕성", summary: "깊은 통찰력과 강인한 의지로 본질을 꿰뚫어 보는 신비로운 탐구자입니다." },
  { id: 11, name: "사수자리",   eng: "Sagittarius", img: "images/사수자리.png", period: "11월 23일 ~ 12월 21일", planet: "목성",   summary: "더 넓은 세상과 진리를 향해 활시위를 당기는 자유로운 모험가입니다." },
  { id: 12, name: "염소자리",   eng: "Capricorn",   img: "images/염소자리.png", period: "12월 22일 ~ 1월 19일",  planet: "토성",   summary: "인내심과 책임감으로 목표를 향해 묵묵히 정상에 오르는 전략가입니다." }
];

// 월 * 100 + 일 정수 변환으로 경계일 정확 분류
function getZodiacByDate(month, day) {
  const md = month * 100 + day;
  if (md >= 120 && md <= 218)   return zodiacData[0];
  if (md >= 219 && md <= 320)   return zodiacData[1];
  if (md >= 321 && md <= 419)   return zodiacData[2];
  if (md >= 420 && md <= 520)   return zodiacData[3];
  if (md >= 521 && md <= 621)   return zodiacData[4];
  if (md >= 622 && md <= 722)   return zodiacData[5];
  if (md >= 723 && md <= 822)   return zodiacData[6];
  if (md >= 823 && md <= 922)   return zodiacData[7];
  if (md >= 923 && md <= 1022)  return zodiacData[8];
  if (md >= 1023 && md <= 1122) return zodiacData[9];
  if (md >= 1123 && md <= 1221) return zodiacData[10];
  return zodiacData[11];
}

// 12별자리 전체 목록 카드 렌더링 (detail-1.html ~ detail-12.html 연결)
const zodiacGrid = document.getElementById('zodiacGrid');
zodiacData.forEach((item) => {
  const col = document.createElement('div');
  col.className = 'col-6 col-md-4 col-lg-3';
  col.innerHTML = `
    <a href="detail-${item.id}.html" class="text-decoration-none text-light">
      <div class="glass-card zodiac-card h-100 p-4 text-center d-flex flex-column justify-content-between">
        <div>
          <div class="zodiac-symbol-circle mb-3"><img src="${item.img}" alt="${item.name}"></div>
          <h3 class="h5 fw-bold mb-1">${item.name}</h3>
          <p class="small text-info mb-2">${item.period}</p>
        </div>
        <span class="small text-warning mt-2">
          상세보기 <i class="bi bi-chevron-right"></i>
        </span>
      </div>
    </a>
  `;
  zodiacGrid.appendChild(col);
});

// 생년월일 폼 제출 이벤트 & 결과 카드 등장 애니메이션
const birthForm = document.getElementById('birthForm');
const birthDateInput = document.getElementById('birthDate');
const resultSection = document.getElementById('result-section');
const resultCard = document.getElementById('resultCard');

birthForm.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!birthDateInput.value) {
    birthDateInput.classList.add('is-invalid');
    return;
  }
  birthDateInput.classList.remove('is-invalid');

  const parts = birthDateInput.value.split('-');
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);

  const zodiac = getZodiacByDate(month, day);

  const resSymbol = document.getElementById('resSymbol');
  resSymbol.innerHTML = `<img src="${zodiac.img}" alt="${zodiac.name}">`;

  document.getElementById('resName').textContent = `${zodiac.name} (${zodiac.eng})`;
  document.getElementById('resPeriod').textContent = `${zodiac.period} · 수호성: ${zodiac.planet}`;
  document.getElementById('resSummary').textContent = zodiac.summary;
  document.getElementById('resDetailLink').href = `detail-${zodiac.id}.html`;

  resultSection.classList.remove('d-none');
  resultCard.classList.remove('result-card-animate');
  void resultCard.offsetWidth;
  resultCard.classList.add('result-card-animate');

  resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.getElementById('resetBtn').addEventListener('click', () => {
  resultSection.classList.add('d-none');
  birthDateInput.value = '';
  document.getElementById('birth-input-section').scrollIntoView({ behavior: 'smooth' });
});