/* ============================================================
   청첩장 내용은 전부 이 파일에서 고치면 됩니다.
   - 글자는 " " 따옴표 안의 내용만 바꾸세요.
   - 사진은 images 폴더에 넣고, 아래 경로를 그 파일 이름으로 바꾸세요.
   ============================================================ */
window.WEDDING = {
  // 예식 날짜와 시간 (연-월-일T시:분)
  date: "2027-02-20T16:00:00",

  groom: {
    name: "황영운",          // 신랑 이름
    eng: "Youngun",           // 영문 이름 (중간 사진에 표시)
    order: "장남",            // 장남 / 차남 / 아들 등
    father: "황현석",
    mother: "손해정",
  },

  bride: {
    name: "이현진",
    eng: "Hyunjin",
    order: "장녀",
    father: "이영계",
    mother: "이경희",
  },
  // 전화번호와 계좌번호는 구글 시트 '연락처계좌' 탭에 입력하세요. (이 파일과 GitHub에는 넣지 않아요)

  venue: {
    name: "판교W스퀘어웨딩홀",
    hall: "그레이스홀 1층",
    address: "경기 성남시 분당구 판교역로226번길 16",
    tel: "031-703-0116",
    lat: 37.4005008,
    lng: 127.1114555,
  },

  // 카카오맵 JavaScript 키 (공개용 키예요. 카카오 개발자 사이트에 등록한 주소에서만 동작해요)
  // 비워두면 기본 지도(OpenStreetMap)가 나와요
  kakaoMapKey: "5f585ad8169cbd6a7bb1e505e8e56e01",

  // 오시는 길 맨 위에 강조해서 보여주는 셔틀버스 안내 (빈칸 "" 으로 두면 안 보여요)
  shuttle: {
    title: "셔틀버스",
    text: "**판교역 1번 출구** 앞에서 운행합니다",  // ** ** 로 감싼 부분은 굵게 보여요
  },

  transport: [
    { title: "지하철", lines: [
      "신분당선·경강선 **판교역 1번 출구** 직진 도보 6분 (SK주유소 뒤 건물)",
      "**판교역 1번 출구**에서 셔틀버스 운행",
      "**야탑역** 출발 시: **330번** 버스 → 차그룹컨소시엄 정류장 하차 후 도보 3분",
    ] },
    // ** ** 로 감싼 부분은 굵게 보여요
    { title: "버스", lines: [
      "동안교 정류장 하차 후 도보 2분: **390**",
      "한국무역정보통신 하차 후 도보 2분: **4000** (수원-성남)",
      "차그룹컨소시엄 하차 후 도보 3분: **101, 330, 350, 390**",
    ] },
    { title: "자가용", lines: [
      "**경부고속도로**: 판교IC(톨게이트) 차출 후 좌회전 → 약 700m 직진 → 사거리에서 우회전 (SK주유소 뒤)",
      "**분당·수서간 도시고속도로**: 성남아트센터 방면 지하차도 옆길 → 벌말사거리에서 우회전 → 삼성테크원 삼거리에서 판교역 방면 좌회전",
      "**네비게이션**: \"더블유스퀘어\" 또는 \"판교역로226번길 16\"",
    ] },
    { title: "주차", lines: ["건물 내 주차장, 하객 **2시간 자동 무료** (초과 시 15분당 1,000원)"] },
  ],

  greeting: {
    title: "소중한 분들을 초대합니다",
    text:
      "서로 다른 길을 걷던 두 사람이\n" +
      "같은 곳을 바라보며 걸어가려 합니다.\n\n" +
      "저희의 새로운 시작을\n" +
      "가까이에서 축복해 주시면\n" +
      "더없는 기쁨으로 간직하겠습니다.",
  },

  // 디자인 시안: 1 = 아이보리 + 메인 사진 1장 / 2 = 흑백 필름 스트립(인생네컷 느낌)
  design: 2,

  // 메인 화면에 눈 내리는 효과 (true = 켜기, false = 끄기)
  snow: true,

  // 배경음악: music 폴더에 mp3 파일을 넣고 경로를 적으세요 (예: "music/bgm.mp3")
  // 비워두면 음악 버튼이 안 보여요. 하객이 오른쪽 위 버튼을 눌러야 재생돼요.
  bgm: "music/wedding_invi_background.mp3",  // Pixabay Music (무료 사용 가능)

  // 사진 (images 폴더 기준)
  cover: "images/main_film.jpg",     // 시안 1 메인 사진 (이전: images/main.jpg)
  // 시안 2 메인 필름 스트립 사진 4장 (위에서부터 순서대로, 흑백으로 자동 변환)
  strip: ["images/6-2.jpg", "images/6.jpg", "images/7.jpg", "images/7-1.jpg"],
  middle: "images/middle_sky.jpg",   // 이전 중간: images/middle.jpg
  gallery: [
"images/1.jpg",
"images/1-2.jpg",
"images/2.jpg",
"images/3.jpg",
"images/5.jpg",
"images/6-2.jpg",
"images/6.jpg",
"images/7.jpg",
"images/7-1.jpg",
"images/8.jpg",
"images/9.jpg",
"images/10-1.jpg"
  ],

  timeline: [
    { year: "2023", title: "처음 만난 날", text: "친구의 소개로\n어색하게 인사를 나눴습니다.", image: "images/ph-3.svg" },
    { year: "2024", title: "함께한 계절들", text: "평범한 하루가\n둘이라서 특별해졌습니다.", image: "images/ph-1.svg" },
    { year: "2026", title: "약속", text: "앞으로의 모든 날을\n함께하기로 했습니다.", image: "images/ph-2.svg" },
  ],

  // 구글 시트 연결 주소 (Apps Script 웹 앱 URL): 방명록 + 연락처·계좌. 비워두면 테스트 모드
  guestbookUrl: "https://script.google.com/macros/s/AKfycbxbV1xlgOwZ6pBZ6lP0-6qi7QF8BTX8sCa-eGu2S8wNAiEn5p7j6JFO7JfWkqxn1qnv/exec",

  // 비워두면 "준비 중"으로 표시됩니다
  snapUrl: "",    // (구글 시트 연결 시에는 안 씀: 청첩장에서 바로 드라이브 폴더로 올라가요)
  // 스냅 사진 받는 기간 (한국 시간). google/guestbook.gs 의 SNAP_OPEN / SNAP_CLOSE 와 같게 맞춰 주세요.
  snapOpen: "2027-02-20T00:00:00+09:00",
  snapClose: "2027-03-06T23:59:59+09:00",
  flowerUrl: "",  // 축하 화환 주문 링크
};
