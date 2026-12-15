// MINATELIER — Portfolio Framework 1:1 Data (Design in 2023–2027)
// Based on: 포트폴리오_기본골격.pdf + 01_포트폴리오_초안.pdf + 02_포트폴리오_기본골격.pdf

window.MINATELIER_DATA = {
  framework: {
    base: "디지털(3D 렌더링)은 기본이 된다. 요즘은 모형을 더 중요시 본다.",
    difference: "나의 포트폴리오 차별성은 [모형]에 둔다.",
    controlNote:
      "완성도 조절이란? 모든 평면도가 다 완성도가 완벽할 필요는 없다. 어느 곳에는 힘을 빼야 단면도 혹은 모형 등에 힘을 줄 수 있는 에너지와 시간이 생기기 때문.",
  },

  // Official Index from 02_포트폴리오_기본골격.pdf (Design in 2023-2027)
  works: [
    {
      code: "01",
      tier: "MAIN · 약 10p (IN PROGRESS)",
      category: "graduation",
      typology: "5TH GRADE PROJECT",
      year: "2027",
      title: "Graduation Thesis — Mega Archive Library",
      subtitleKo: "5학년 졸업전시 프로젝트 · 충청권 대학 연합 메가 서재 도서관 (구상·디벨롭 중)",
      summary: "대학 도서관의 서고 한계와 학생 라운지 수요 사이의 충돌을 풀어내는 광역 연합 수장형 메가 서재 & 커뮤니티 도서관.",
      coverImg: "./assets/plate-light.jpg",
      inDev: true,
      info: {
        Location: "Chungcheong Region (Site Research Ongoing)",
        Year: "2027 (5th Grade Graduation)",
        Studio: "Graduation Exhibition Project",
        Type: "Mega Archive Library + Regional Community",
        Role: "Individual Project",
      },
      spread1: {
        mainImage: { src: "./assets/plate-light.jpg", caption: "CONCEPT STUDY PLATE · 빛과 수장 서재의 공간 분위기 스터디 (최종 메인샷 교체 예정)" },
        intent: [
          "최근 대학과 공공 도서관이 학생 라운지·복합 공간으로 변모하면서 기존 전문 서재가 축소되고 장서가 폐기되는 갈등이 커지고 있습니다.",
          "본 5학년 졸업전시 프로젝트는 충청권 대학들의 전문 서재를 하나의 개방형 메가 수장고로 집적하고 상호 대차 네트워크로 연결함으로써, 책의 역사적 축적과 지역사회 커뮤니티가 공존하는 새로운 도서관 유형을 제안하고자 구상 중입니다.",
        ],
      },
      spread2: {
        conceptStatus: "develop",
        conceptText: "수장고(Archive)와 열람·커뮤니티(Lounge)의 공간적 분리와 시각적 공존을 보여주는 컨셉 다이어그램 디벨롭 예정.",
        contextStatus: "develop",
        contextText: "충청권 주요 대학(공주대·충남대 등)과 KTX 교통 결절점을 연결하는 광역 사이트 선정 및 Context Diagram 작업 예정.",
        researchItems: [
          { title: "문제의식: 사라지는 서재", body: "개별 캠퍼스 도서관의 서고 면적 한계와 장서 폐기 이슈 분석." },
          { title: "대안: 개방형 수장고 + 상호 대차", body: "미술관 수장고처럼 장서의 축적 자체가 공간적 장관이 되는 광역 아카이브 라이브러리 리서치." },
        ],
      },
      spread3: {
        renderStatus: "develop",
        renderNote: "포인트 색상을 활용해 수장 서재와 개방 열람 공간의 대비가 드러나는 메인/내부 렌더링 작업 예정.",
        planSectionStatus: "develop",
        planSectionNote: "거대 수장고의 단면 구조와 동선 위계를 중심으로 단면 투시도에 집중해 완성도 조절 예정.",
        modelStatus: "develop",
        modelNote: "★ MY DIFFERENCE: 서재 수장 코어와 커뮤니티 보이드의 빛 유입을 검증하는 물리적 최종 모형 제작 및 촬영 예정.",
      },
      related: [
        { label: "EX-04 · 2027 졸업전시 도서관 리서치 노트", href: "#/extrawork/EX-04" },
        { label: "02 · Continuity of Context (2025)", href: "#/works/02" },
      ],
    },
    {
      code: "02",
      tier: "MAIN · 약 10p",
      category: "urban",
      typology: "URBAN DEVELOPMENT",
      year: "2025",
      title: "Continuity of Context (2025)",
      subtitleKo: "와촌동·천안역 서부 창업 플랫폼 (Tracing of Context → Continuity)",
      summary: "옛 산업의 형태가 아닌 활기를 따라가고(tracing), 이를 창업으로 이어 기억이 아닌 연속(continuity)의 장소를 만드는 도시개발 프로젝트.",
      coverImg: "./assets/work-01-cheonan.jpg",
      info: {
        Location: "West Site of Cheonan Station (Wachon-dong)",
        Year: "Spring 2025 (Refined 2026)",
        Studio: "Academic Project, Design Studio 7",
        Instructor: "Eun Jin-pyo Professor Studio",
        Type: "Mixed Use (Startup Center + Public Programs)",
        Role: "Individual Project",
      },
      spread1: {
        mainImage: { src: "./assets/work-01-cheonan.jpg", caption: "MAIN IMAGE · 2번 건물 천안천 Open View — 다이아그리드 구조와 보행 전망 회랑" },
        intent: [
          "산업의 변화와 도시의 발전은 신도시를 만들고, 그만큼 구도심을 만들어낸다. 와촌동 일대의 공장 부지 역시 흔적 없이 사라졌고, 지금은 달라진 산업의 형태인 창업센터만이 남아 있다.",
          "그러나 흔적을 지우는 일도, 그대로 보존하는 일도 그 장소가 실제로 가졌던 산업의 활기를 이어주지는 못한다. 이 프로젝트는 그러한 통념에 질문을 던지며, 옛 산업의 형태가 아닌 활기를 따라가고(tracing), 이를 창업으로 이어 기억이 아닌 연속(continuity)의 장소를 만드는 데서 출발했다.",
        ],
      },
      spread2: {
        conceptStatus: "ready",
        conceptImages: [
          { src: "./assets/work-02-continuity.jpg", caption: "CONCEPT SKETCH · 연속성(Continuity) 파형 다이어그램 — 옛 산업의 형태가 아닌 활기를 따라가는 연속의 장소", contain: true },
        ],
        conceptText: "와촌동의 옛 산업 형태를 단순 복제하거나 지우지 않고, 산업의 활기를 따라가고(Tracing) 창업으로 이어 기억이 아닌 연속(Continuity)의 장소를 만든다. 단단한 매스와 투과적 보이드(Interstitial Space)의 대비로 도시의 흐름을 건물 내부로 끌어들인다.",
        contextStatus: "develop",
        contextText: "천안역 서부 광장·철도·천안천·와촌동 구도심의 단절과 보행 흐름을 읽는 Context Diagram 디벨롭 중.",
        researchItems: [
          { title: "Support vs Derived Program", body: "기존 창업 업무시설을 단순 복제하지 않고, 지원시설(도서관·휴게)과 분화시설(제작 스튜디오·주거·정보 재조직) 생태계 리서치." },
          { title: "중앙 Nave 12m × 50m & 3개 매스 변주", body: "북측 매스(4-12-4) · 중앙 매스(6-12-4) · 남측 매스(6-12-6)의 단면·1F·2F 비교와 교차 통로 10m 위 2F 브리지로 공간 위계 구축." },
        ],
      },
      spread3: {
        renderStatus: "ready",
        renders: [
          { src: "./assets/work-01-cheonan.jpg", caption: "RENDER 01 · 천안천 조망 다이아그리드 보행 프롬나드 (2번 건물 Open View)" },
          { src: "./assets/work-01-promenade.jpg", caption: "RENDER 02 · 내부 프롬나드 공간 비례 및 천창 스터디" },
        ],
        planSectionStatus: "ready",
        planSectionImage: { src: "./assets/work-02-program.jpg", caption: "SPACE PROGRAM V3 · 북–중앙–남 매스 비교 (짧은 방향 단면 · 1F · 2F, 1:400 @ A3)", contain: true },
        planSectionNote: "초안 반영 완료: 북(4-12-4)·중앙(6-12-4)·남(6-12-6) 3개 매스의 단면과 1·2층 스페이스 프로그램 비교도. 추후 Two-Point Perspective Section 추가 디벨롭 예정.",
        modelStatus: "develop",
        modelNote: "★ MY DIFFERENCE: 천안역 서부 도시 맥락과 다이아그리드 프롬나드 구조를 드러내는 물리적 최종 모형 촬영물 배치 슬롯.",
      },
      related: [
        { label: "EXP-03 · 세종 EUNA 재발전 스토리", href: "#/experience/EXP-03" },
        { label: "EX-02 · 2026.10.25 천안역 크리틱 로그", href: "#/extrawork/EX-02" },
      ],
    },
    {
      code: "03",
      tier: "MAIN · 약 10p",
      category: "cultural",
      typology: "CULTURAL COMPLEX",
      year: "2024",
      title: "Interstitial Threshold in Urban (2024)",
      subtitleKo: "천안 신부동 복합문화 아트 플랫폼 (URBAN THRESHOLD)",
      summary: "하나의 볼륨을 네 개의 매스로 나누고 그 사이(間)를 도시 동선에 내어주어, 흩어진 흐름이 중앙 아트리움으로 모이는 문화 플랫폼.",
      coverImg: "./assets/work-02-exterior.jpg",
      info: {
        Location: "Sinbu Culture Street & Bus Terminal Area, Cheonan",
        Year: "Fall 2024",
        Studio: "Academic Project, Design Studio 6",
        Instructor: "Choi Soon-gon Professor Studio",
        Type: "Cultural Complex (Art Platform)",
        Role: "Individual Project",
      },
      spread1: {
        mainImage: { src: "./assets/work-02-exterior.jpg", caption: "MAIN IMAGE · URBAN THRESHOLD 외부 대표 투시도" },
        subImage: { src: "./assets/work-03-montage.jpg", caption: "CONCEPT MONTAGE · 도시 가로와 건물 틈새가 만나는 포토몽타주" },
        intent: [
          "현대 도시는 견고한 건축적 경계와 사람들의 유동적인 움직임이 끊임없이 교차하며 공존하는 무대이다. 단단한 매스와 열린 보이드, 닫힌 사적 영역과 열린 공공의 흐름 사이의 뚜렷한 대비는 이러한 도시의 역동성을 가시화한다.",
          "본 프로젝트는 하나의 볼륨을 네 개의 매스로 나누고 그 사이를 도시의 동선에 내어주어, 흩어진 흐름이 중앙 아트리움으로 모이는 문화 플랫폼을 제안한다. 매스 사이의 틈은 건물과 도시 사이의 경계를 허물어 누구나 막힘없이 드나드는 열린 입구가 된다.",
        ],
      },
      spread2: {
        conceptStatus: "ready",
        conceptImages: [
          { src: "./assets/work-03-iso.jpg", caption: "CONCEPT AXONOMETRIC · How Urban Conditions Open and Close the Boundary and Create Gaps for Staying", contain: true },
          { src: "./assets/work-03-massmodel.jpg", caption: "MASSING STUDY · 4개 매스 분절과 중앙 레드 코어 아트리움 스터디 모형 프로세스", contain: true },
        ],
        conceptText: "네 개의 매스로 나뉜 건물은 하나의 덩어리가 아니라 매스 사이의 간격(間)을 따라 도시가 스며드는 구조로 다시 읽힌다. 매스들은 서로 어긋나고 높이를 달리해 배치되며, 그 틈은 막힌 경계가 아니라 흐름이 모이고 갈라지는 문턱(Threshold)으로 작동하고 아트리움은 흘러든 도시의 움직임이 머무는 중심으로 드러난다.",
        contextStatus: "ready",
        contextImages: [
          { src: "./assets/work-03-nolli.jpg", caption: "SITE CONTEXT · 천안 신부동 도시 블록 및 대지 현황 아이소메트릭", contain: true },
          { src: "./assets/work-03-site.jpg", caption: "SITE ANALYSIS (6 LAYERS) · 01 보행 · 02 시선 · 03 일조 · 04 바람 · 05 활동 · 06 차량/소음", contain: true },
        ],
        researchItems: [
          { title: "01. Watch and Archive", body: "주차·하역 동선과 접한 매스: 시청각실 → 미디어 전시 → 예술도서 열람실 → 세미나실로 이어지는 감상이 기록과 토론이 되는 수직 흐름." },
          { title: "02. Make and Rest", body: "지역 주민이 일상에서 드나드는 1층 요가·명상실·티 라운지에서 설치미술 전시 → 시민참여 창작공간·공예/디지털 워크숍으로 이어지는 흐름." },
          { title: "03. Explore and Start", body: "1층 갤러리샵과 계단형 야외 광장에서 테마전시 → VR·AR O.T. 체험 → 4층 취·창업 네트워킹 존으로 이어지는 이해에서 진로로의 흐름." },
          { title: "04. Curate & Show", body: "1층 세미나실·학예연구실에서 기획전시장 → 시민 열린 전시실 → 디자인 워크숍·튜터링 → 쇼케이스 라운지로 이어지는 기획·발표 흐름." },
        ],
      },
      spread3: {
        renderStatus: "ready",
        renders: [
          { src: "./assets/work-02-atrium.jpg", caption: "RENDER 01 · 중앙 원형 반옥외 아트리움 — The Threshold Where Visitors and Neighbors Meet" },
          { src: "./assets/work-03-interior.jpg", caption: "RENDER 02 · 1층 개방 로비 & 커뮤니티 라운지 — The Threshold Where Visitors and Neighbors Meet" },
        ],
        planSectionStatus: "ready",
        planSectionImage: { src: "./assets/work-02-section.jpg", caption: "SECTION PERSPECTIVE · 지하 주차·광장·입체 계단·상부 곡면 중정 종단면 투시도", contain: true },
        planSectionNote: "완성도 조절: 모든 층 평면을 동일 밀도로 채우기보다, 4개 매스와 원형 아트리움의 입체 관계를 한 번에 증명하는 종단면 투시도에 집중.",
        modelStatus: "ready",
        modelImage: { src: "./assets/work-03-massmodel.jpg", caption: "★ MY DIFFERENCE (MODEL) · 4-매스 분절과 중앙 아트리움 물리적 모형 스터디", contain: true },
      },
      related: [
        { label: "EXP-01 · 리가온 정밀 3D 구현", href: "#/experience/EXP-01" },
        { label: "EX-01 · 루이스 칸 공동성 노트", href: "#/extrawork/EX-01" },
      ],
    },
    {
      code: "04",
      tier: "SUB · 6~8p",
      category: "housing",
      typology: "HOUSING PROJECT",
      year: "2023",
      title: "Contour Sequence (2023)",
      subtitleKo: "옥인동 경사지 주택 · STAY : 잠시, 머물러 있어도 괜찮아",
      summary: "서울 종로구 옥인동 경사지(EL+52.4m~+55.8m)의 등고선을 따라 북악산 조망과 중정 마당, 툇마루·누마루·회랑이 펼쳐지는 단독주택.",
      coverImg: "./assets/work-04-stay.jpg",
      coverFitTop: true,
      info: {
        Location: "47-483 Ogin-dong, Jongno-gu, Seoul",
        Year: "Spring 2023",
        Studio: "Academic Project, 2-1 Housing Studio",
        Type: "Residential House (420㎡ Site / 400㎡ Floor Area / B1F–2F)",
        Role: "Individual Project",
      },
      spread1: {
        mainImage: { src: "./assets/work-04-stay.jpg", caption: "MAIN PANEL · STAY 옥인동 주택 전체 설계 보드 (클릭 시 전체 도면 확대)", contain: true },
        intent: [
          "각자의 삶을 살아가며 지치고 힘들 때 서로의 곁을 내어줄 수 있는 집. 서울 종로구 옥인동의 경사 대지 위에 북악산과 중정 마당을 바라보며 잠시 머물 수 있는 공간을 구상했습니다.",
          "대문마당(EL+52.4m)에서 주차장(+52.8m), 중정 마당(+55.4m), 1층(+55.8m)으로 이어지는 등고 시퀀스(Contour Sequence)를 따라 가족과 반려견의 동선이 자연스럽게 교차하도록 구성했습니다.",
        ],
      },
      spread2: {
        conceptStatus: "ready",
        conceptText: "어머니의 부엌과 중정 마당을 중심에 두고, 400mm 단차의 툇마루·북악산 조망 누마루·공적/사적 영역을 분리하는 회랑을 매스 프로세스로 전개.",
        contextStatus: "develop",
        contextText: "옥인동 골목 조직과 경사지 등고 매핑(Okin-dong Contour Mapping) Context Diagram 개별 시트 정리 예정.",
        researchItems: [
          { title: "가족·반려견 생활 시나리오", body: "4인 가족의 시간대별 재실 패턴과 반려견을 매개로 한 가족 간 접점 분석." },
          { title: "전통 건축요소의 현대적 번역", body: "툇마루(마당 단차 데크), 누마루(2층 북악산 조망 발코니), 회랑(시선·동선 산책로) 적용." },
        ],
      },
      spread3: {
        renderStatus: "ready",
        renders: [
          { src: "./assets/work-04-stay.jpg", caption: "FULL BOARD · 평면도(B1/1F/2F) · 단면도(A/A') · 중정 투시도 통합 판넬", contain: true },
        ],
        planSectionStatus: "ready",
        planSectionNote: "지하 1층~지상 2층 평면도 및 경사지 레벨 변화를 보여주는 종·횡단면도(A/A') 수록 (포트폴리오 편집 시 단면 확대 분리 예정).",
        modelStatus: "develop",
        modelNote: "★ MY DIFFERENCE: 옥인동 경사지 콘타(등고)와 중정·지붕 레벨이 드러나는 물리적 모형 사진 추가 예정 슬롯.",
      },
      related: [
        { label: "01 ABOUT · 나의 건축관", href: "#/about" },
        { label: "EX-01 · 알바 알토 겸손한 건축 노트", href: "#/extrawork/EX-01" },
      ],
    },
  ],

  experiences: [
    {
      code: "EXP-01",
      step: "STEP 01 · 정확한 구현",
      period: "2024.06 — 2024.07",
      office: "광주 리가온건축사사무소",
      role: "인턴 · 학교 리모델링 현상설계 3D 구현",
      summary: "드론 사진과 평·단면도만으로 주변지형(콘타) 위 주변 건물의 치수·외벽·개구부·재료를 3주간 단독 정밀 모델링하고 마지막 1주 투시도 구도를 지원.",
      result: "투시도·Isometric·동선/조닝 다이어그램까지 현상설계 보고서 전반의 바탕 모델로 활용. 정확한 3D 기초 작업이 팀 전체의 설계 시간을 줄임을 체득.",
      story: [
        "2024년 6~7월, 광주 리가온건축사사무소에서 학교 리모델링 현상설계를 지원했습니다. 설계안을 새로 내기보다 도면과 드론 사진만으로 실제 건물의 치수·외벽·개구부·재료를 최대한 정확히 옮기는 것이 핵심 과제였습니다.",
        "SketchUp으로 기존 주변지형(콘타) 파일 위에 본건물을 제외한 주변 건물을 3주 동안 혼자 정밀 모델링했고, 마지막 1주에는 투시도 각도를 잡고 사람·가로등·벤치 등 주변 스토리 요소를 배치해 구도를 지원했습니다.",
        "부장님·소장님·대표님께 정확히 잘 만들었다는 평가를 받았고, 이 모델은 투시도·Isometric·평면 동선/조닝 다이어그램까지 현상설계 보고서 전반에 쓰였습니다. 도면과 실제 사이에는 늘 허용오차가 존재한다는 인식을 처음 갖게 된 출발점이었습니다.",
      ],
      related: [
        { label: "EXP-02 · 해안건축 협업으로 확장", href: "#/experience/EXP-02" },
        { label: "03 · Interstitial Threshold 작품", href: "#/works/03" },
      ],
    },
    {
      code: "EXP-02",
      step: "STEP 02 · 협업과 피드백",
      period: "2026.06 — 2026.08",
      office: "서울 해안건축사사무소",
      role: "인턴 · 고양창릉 S16블록 공동주택 설계 공모",
      summary: "후배 인턴과 강점에 맞춰 역할(지형 복원 CAD / 열선 모형)을 주도 분담하고, 3D 삽도·2D 다이어그램 3종·단위세대 인테리어 렌더링까지 빠르게 구현해 피드백으로 발전.",
      result: "해안이 설계를 맡은 대우건설 컨소시엄이 고양창릉 S16블록 민간참여 공공주택건설사업 우선협상대상자로 선정되는 과정에 기초 작업으로 기여.",
      story: [
        "2025년 1학기 도시재생과 2학기 eVolo 공모전에서 구현 지연과 피드백 부재로 겪은 아쉬움을 발판 삼아, 해안건축에서는 '고민한 부분을 가장 먼저 눈에 보이게 구현해 피드백받기'를 원칙으로 세웠습니다.",
        "리가온에서 익힌 3차원 구현 감각을 살려 제가 주변 지형 레벨 파악·복원 CAD를 맡고, 손이 빠르고 섬세한 후배가 열선 커팅·모형을 맡도록 세부 분담을 정해 2개월간 스터디 모형을 완성했습니다.",
        "그 외에도 집합계획·등각 투시도 3D 삽도, 배치도 컨셉 2D 다이어그램 3개, 평면도 기반 단위세대 인테리어 3D 모델링·렌더링, 공동시설 입면 사례조사·개선안 3D 다이어그램을 수행하며 '협업은 재능이 아니라 빠른 피드백 태도'임을 배웠습니다.",
      ],
      related: [
        { label: "EX-03 · 동아리 & eVolo 회고", href: "#/extrawork/EX-03" },
        { label: "EXP-03 · 세종 EUNA 구현 훈련", href: "#/experience/EXP-03" },
      ],
    },
    {
      code: "EXP-03",
      step: "STEP 03 · 구현 문제해결",
      period: "2026.09.12 — NOW",
      office: "세종 EUNA 건축사사무소",
      role: "실무(금·토) · 매스/벽체 모형 & 인테리어 보수",
      summary: "교수님과 2인 사무소에서 대지분석→1/500·1/50 모형→평단면·3D 구현 과정을 훈련하고, 창문 페인트·바닥/천장 보수로 재료와 치수 감각을 체득. 주중 5일은 4-1 작품 자발적 재발전.",
      result: "피드백이 말로 사라지지 않고 모형·스케치·도면·투시도의 흔적으로 축적됨을 증명. '컨셉은 단어가 아니라 구현하는 행위'라는 실무 기준 확립.",
      story: [
        "4-1 도시재생 프로젝트에서 부족했던 도면·공간 구현력을 정면으로 보완하기 위해 2026년 9월 12일부터 교수님과 단둘이 일하는 세종 EUNA 건축사사무소에서 매주 금·토요일 실무를 이어가고 있습니다.",
        "50m×10m 두 동을 1/500 스케일로 배치 변주하며 건축 어휘가 만드는 공간감을 익혔고, 펜션 프로젝트 1/50 벽체 모형과 창문 도장·바닥/천장 보수 인테리어 실무를 통해 현장 재료와 개구부·벽체 치수의 실제 감각을 몸으로 체득했습니다.",
        "출근하지 않는 주중 5일 동안에는 회사에서 배운 프로세스를 4-1 천안역 도시재생 프로젝트에 직접 적용하고, 출근 전과 점심시간에 교수님 피드백을 받아 결과물을 끌어올렸습니다.",
      ],
      related: [
        { label: "02 · Continuity of Context (천안역)", href: "#/works/02" },
        { label: "EX-02 · 2026.10.25 천안역 크리틱", href: "#/extrawork/EX-02" },
      ],
    },
    {
      code: "EXP-04",
      step: "STEP 04 · 시공 현장 체감",
      period: "2023.07 & 2024.12",
      office: "아파트 건설현장 (총 2개월)",
      role: "현장 아르바이트 · 전기 업무 보조",
      summary: "실제 1:1 아파트 신축 현장에서 전기 업무를 보조하며 설계 도면이 구조·기계·전기 등 여러 공종과 맞물려 시공되는 물리적 과정을 체감.",
      result: "도면 위의 선이 현장에서 타 공종·자재·허용오차와 어떻게 만나는지 이해하는 현실적 설계 감각 확보.",
      story: [
        "2023년 7월과 2024년 12월 각 1개월씩 아파트 건설현장에서 전기 업무를 지원했습니다.",
        "설계 도면이 현장에서 실제로 시공되는 과정과 구조·기계·전기 공종 간의 협업을 가까이서 보며, 이후 설계와 모형·인테리어 작업에서 시공성과 자재를 함께 고려하는 태도를 길렀습니다.",
      ],
      related: [
        { label: "EXP-03 · EUNA 재료·인테리어 감각", href: "#/experience/EXP-03" },
        { label: "01 ABOUT · 나의 건축관", href: "#/about" },
      ],
    },
  ],

  // Extra Works matching 02_포트폴리오_기본골격.pdf: Competition / Drawing / Physical Study / Intern
  extraworks: [
    {
      code: "EX-01",
      tag: "COMPETITION · CALL OF THE SEA",
      linkTag: "EXTRAWORK · COMPETITION",
      date: "2025 — 2026 · TOROSIAJE, INDONESIA",
      title: "CALL OF THE SEA — 토로시아제 수상마을 공간 위계 & 공유 군집",
      excerpt: "인도네시아 바자우족 수상마을의 조수 간만과 공적-사적 위계를 분석해, 주민 일상과 관광이 공존하는 Shared Cluster 숙박·코리빙 유닛 제안.",
      keywords: ["Torosiaje Floating Village", "Spatial Hierarchy", "Tide Time", "Shared Cluster"],
      image: "./assets/work-03-sea.jpg",
      quote: "“독립 리조트가 아니라 주민의 일상과 연결된 공유 플랫폼(Shared Cluster)을 통해, 관광이 지역의 일상을 지키는 힘이 되게 한다.”",
      sections: [
        {
          heading: "01. 수상마을 공간 위계 & 조수(Tide Time) 분석",
          body: "선착장 → 메인 보행 스파인 → 집 앞 데크 → 주거 내부로 이어지는 공적-사적 위계와 생활 수면 코어, 공동체 노드 10개소, 청소년·성인 동선을 위성 지도와 현장 사진으로 분석했다.",
        },
        {
          heading: "02. Edge / Shared / Buffered Cluster 대안 비교",
          body: "공동 주방·어업/수공예 체험·공용 데크·소규모 숙박 유닛(6~8인)이 만조·간조와 자연 환기·차양에 대응하도록 목조 스틸트(Stilt) 구조로 계획했다.",
        },
      ],
      related: [
        { label: "02 WORKS · 전체 스튜디오 작품", href: "#/works" },
        { label: "EX-03 · 동아리 & eVolo 회고", href: "#/extrawork/EX-03" },
      ],
    },
    {
      code: "EX-02",
      tag: "PHYSICAL STUDY & CRITIQUE LOG",
      linkTag: "LINKED TO: 02 CHEONAN · EUNA",
      date: "2026.10.25 · MODELING & CRITIQUE",
      title: "컨셉을 건축 언어와 빠른 모형으로 번역하는 훈련 로그",
      excerpt: "천안역 프로젝트 멘토링 기록 — 지원(Support) vs 분화(Derived) 프로그램, 12m 구조 베이, 100~200개 모듈 매스 모형 스터디, 완성도 조절 전략.",
      keywords: ["Physical Model", "Support vs Derived", "12m Bay", "Section Structure", "A1 Panel"],
      image: "./assets/plate-model.jpg",
      quote: "“컨셉은 말이 아니라 프로그램·매스·평면이라는 건축 용어로 번역되어야 설득된다. 나의 포트폴리오 차별성은 모형에 둔다.”",
      sections: [
        {
          heading: "01. 추상적 단어를 프로그램과 치수로 번역하기",
          body: "‘문화시설’이라는 추상적 표현을 버리고, 기존 창업시설을 돕는 지원시설(Support)과 창업 생태계를 재조직하는 분화시설(Derived)로 구체화했다. 12m 베이(Bay)와 복도 폭 등 실제 치수로 평면 성립 가능성을 초반에 검증한다.",
        },
        {
          heading: "02. 빠른 모형 검증 & 완성도 조절",
          body: "열선 커터와 두꺼운 종이 가이드를 활용해 다수의 모듈 매스 모형을 빠르게 배치·수정하며 공간 감각을 훈련하고, 평면도에 과도하게 매몰되지 않고 단면 투시도와 최종 모형에 에너지를 집중한다.",
        },
      ],
      related: [
        { label: "02 · Continuity of Context (천안역)", href: "#/works/02" },
        { label: "EXP-03 · 세종 EUNA 실무 스토리", href: "#/experience/EXP-03" },
      ],
    },
    {
      code: "EX-03",
      tag: "THEORY & DRAWING · LOUIS KAHN",
      linkTag: "LINKED TO: 01 ABOUT · EUNA",
      date: "2026 · 10P HANDWRITTEN NOTE",
      title: "루이스 칸 · 알바 알토 · 헤르츠버거 건축 이론 노트",
      excerpt: "빛과 침묵(Light & Silence), 시설(Institution)의 재정의, 공동성(Commonness), Function < Desire, Room vs Space, 그리고 겸손한 건축까지.",
      keywords: ["Commonness", "Function < Desire", "Institution", "Room vs Space", "Alvar Aalto"],
      quote: "“사람 마음에 무언가 와닿는 것, 그것을 붙잡아 낼 수 있는 것이 건축의 밑바탕이다. 그것은 ‘공동성(Commonness)’이다.”",
      sections: [
        {
          heading: "01. Form & Design / Silence & Light",
          body: "루이스 칸의 건물 ‘모습’보다 ‘말’과 동기에 집중할 때 진정성이 보인다. Silence(Form)가 보이지 않는 땅이라면, Light(Design)는 씨앗이 자라 드러난 나무와 같다.",
        },
        {
          heading: "02. 공동성(Commonness) · 바람(Desire) · 겸손함",
          body: "배우는 장소 ≠ 학교, 일하는 장소 ≠ 오피스. 단순한 기능(Function)이 아니라 같은 바람(Desire)을 가진 사람들이 우연히 만나 스스로 선택할 수 있는 가능성을 열어두는 것이 건축가의 역할이다.",
        },
      ],
      related: [
        { label: "01 ABOUT · 나의 건축관", href: "#/about" },
        { label: "03 · Interstitial Threshold 작품", href: "#/works/03" },
      ],
    },
    {
      code: "EX-04",
      tag: "CLUB & GRADUATION RESEARCH",
      linkTag: "NOLBO & TOPOI · 2027 THESIS",
      date: "2024 — 2027 · ONGOING",
      title: "NOLBO & TOPOI 동아리 · eVolo 회고 · 2027 도서관 리서치",
      excerpt: "교내 동아리 중간 크리틱, eVolo 공모전에서의 협업 회고, 그리고 5학년 졸업전시(충청권 대학 연합 메가 서재 도서관) 사전 리서치 아카이브.",
      keywords: ["NOLBO & TOPOI", "eVolo 2025", "Graduation 2027", "Mega Archive Library"],
      quote: "“독서를 하더라도 ‘낭독’하라. ‘질문’하라. ‘생각’하라. 이론과 마음·결과물이 무장되어 있어야 한다.”",
      sections: [
        {
          heading: "01. 동아리 크리틱 & eVolo 협업 회고",
          body: "NOLBO & TOPOI 동아리 중간 크리틱으로 동료들과 프로젝트를 비평했고, 2025 eVolo 공모전에서의 피드백 부재 경험을 교훈 삼아 해안건축 인턴십에서 빠른 구현과 역할 분담 협업으로 전환했다.",
        },
        {
          heading: "02. 2027 졸업전시 도서관 리서치 시드",
          body: "사라지는 대학 서재와 커지는 학생 라운지 수요 사이의 갈등을 해결하기 위해, 충청권 대학 연합 개방형 수장고 & 지역 커뮤니티 도서관을 01번 메인 졸업작으로 디벨롭 중이다.",
        },
      ],
      related: [
        { label: "01 · 2027 Graduation Project 골격", href: "#/works/01" },
        { label: "EXP-02 · 해안건축 협업 성장기", href: "#/experience/EXP-02" },
      ],
    },
  ],
};
