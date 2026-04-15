import { NextResponse } from "next/server";
import { NEWS_CATEGORIES } from "@/lib/categories";

type NewsItem = {
  title: string;
  summary: string;
  thumbnail: string;
};

const NEWS_CATEGORY_VALUES = NEWS_CATEGORIES.filter((category) => category !== "All");

const MOCK_NEWS_BY_CATEGORY: Record<(typeof NEWS_CATEGORY_VALUES)[number], NewsItem[]> = {
  세계: [
    {
      title: "미국 기술주 반등에 글로벌 증시 투자심리 회복 조짐",
      summary: "미국 증시 주요 기술주가 동반 강세를 보이면서 유럽과 아시아 시장에도 위험자산 선호 심리가 확산되는 흐름입니다.",
      thumbnail: "https://picsum.photos/seed/world-1/300/500",
    },
    {
      title: "EU, 생성형 AI 규제 세부 가이드라인 초안 공개",
      summary: "유럽연합이 고위험 AI 시스템 분류 기준과 설명 의무를 구체화한 초안을 공개하면서 업계 대응이 본격화되고 있습니다.",
      thumbnail: "https://picsum.photos/seed/world-2/300/500",
    },
    {
      title: "중동 해상 물류 불안에 국제 유가 변동성 확대",
      summary: "주요 해상 운송 경로의 긴장감이 다시 높아지면서 에너지와 해운 업종 전반의 비용 부담 우려가 커지고 있습니다.",
      thumbnail: "https://picsum.photos/seed/world-3/300/500",
    },
    {
      title: "일본 반도체 장비 투자 확대, 공급망 재편 가속",
      summary: "일본 정부와 민간 기업들의 대규모 투자 계획이 발표되며 동아시아 반도체 공급망 경쟁이 다시 치열해지는 분위기입니다.",
      thumbnail: "https://picsum.photos/seed/world-4/300/500",
    },
    {
      title: "중국 전기차 업체들 유럽 진출 속도전, 현지 업계 긴장",
      summary: "가격 경쟁력을 앞세운 중국 전기차 브랜드들의 유럽 확장이 빨라지면서 현지 제조업계의 대응 전략에도 관심이 모입니다.",
      thumbnail: "https://picsum.photos/seed/world-5/300/500",
    },
  ],
  정치: [
    {
      title: "국회, AI 산업 진흥법 후속 시행안 논의 본격화",
      summary: "정책 지원과 규제 균형을 둘러싼 논의가 이어지는 가운데 스타트업 보호 조치 마련도 함께 검토되고 있습니다.",
      thumbnail: "https://picsum.photos/seed/politics-1/300/500",
    },
    {
      title: "여야, 반도체 인재 양성 예산 확대 필요성 공감대",
      summary: "첨단 산업 경쟁력 강화를 위해 대학과 업계 연계 인재 육성 프로그램을 늘려야 한다는 의견이 힘을 얻고 있습니다.",
      thumbnail: "https://picsum.photos/seed/politics-2/300/500",
    },
    {
      title: "정부, 플랫폼 공정경쟁 정책 점검 회의 개최",
      summary: "검색과 이커머스 등 주요 플랫폼 사업자의 시장 지배력과 입점업체 보호 방안을 폭넓게 들여다보는 계획입니다.",
      thumbnail: "https://picsum.photos/seed/politics-3/300/500",
    },
    {
      title: "지자체 디지털 전환 사업 예산 집행 속도 높인다",
      summary: "공공 행정 자동화와 데이터 기반 도시 운영 사업을 중심으로 관련 예산 집행을 앞당기겠다는 방침이 나왔습니다.",
      thumbnail: "https://picsum.photos/seed/politics-4/300/500",
    },
    {
      title: "과기정통부, 차세대 네트워크 연구개발 로드맵 공개",
      summary: "6G와 저궤도 위성통신을 포함한 중장기 기술 투자 방향을 제시하며 통신 업계의 관심이 모이고 있습니다.",
      thumbnail: "https://picsum.photos/seed/politics-5/300/500",
    },
  ],
  경제: [
    {
      title: "원달러 환율 변동성 확대에도 수출 대기업 실적 기대감",
      summary: "환율 급등과 경기 불확실성은 커지고 있지만 반도체와 자동차 수출 강세가 실적 방어에 도움이 될 것이라는 관측입니다.",
      thumbnail: "https://picsum.photos/seed/economy-1/300/500",
    },
    {
      title: "국내 VC 시장, 초기 AI 스타트업 투자 회복 신호",
      summary: "작년 위축됐던 벤처 투자 시장에서 생산성과 기업용 AI 분야를 중심으로 신규 딜이 다시 늘고 있습니다.",
      thumbnail: "https://picsum.photos/seed/economy-2/300/500",
    },
    {
      title: "대형 이커머스, 물류 자동화 투자로 수익성 개선 나서",
      summary: "주문 예측과 재고 최적화 시스템을 고도화하면서 물류비 부담을 줄이고 배송 효율을 끌어올리려는 시도가 이어집니다.",
      thumbnail: "https://picsum.photos/seed/economy-3/300/500",
    },
    {
      title: "HBM 수요 증가에 장비·소재 업계 동반 수혜 기대",
      summary: "고대역폭 메모리 투자 확대가 장비와 패키징 테스트 관련 중소형 기업 실적에도 긍정적으로 작용할 전망입니다.",
      thumbnail: "https://picsum.photos/seed/economy-4/300/500",
    },
    {
      title: "콘텐츠 플랫폼 구독 경쟁 심화, 가격 인상 여부 주목",
      summary: "OTT와 음악 서비스 사업자들이 콘텐츠 투자 부담 속에서 수익성 확보를 위한 가격 정책 조정 가능성을 검토 중입니다.",
      thumbnail: "https://picsum.photos/seed/economy-5/300/500",
    },
  ],
  보안: [
    {
      title: "국내 기업 노린 피싱 메일 급증, 보안 업데이트 권고",
      summary: "회계 문서와 채용 공고로 위장한 악성 메일이 늘어나면서 기업 보안 담당자들의 주의가 더욱 필요해졌습니다.",
      thumbnail: "https://picsum.photos/seed/security-1/300/500",
    },
    {
      title: "오픈소스 패키지 공급망 공격 우려 재점화",
      summary: "개발 의존성을 노린 악성 패키지 유포 시도가 이어지며 패키지 검증 프로세스 강화가 핵심 과제로 떠오르고 있습니다.",
      thumbnail: "https://picsum.photos/seed/security-2/300/500",
    },
    {
      title: "금융권, 이상거래 탐지 고도화 위해 AI 모델 확대 도입",
      summary: "비정상 로그와 계좌 이체 시도를 조기에 잡아내기 위해 실시간 탐지 모델과 행동 분석 시스템 투자가 늘고 있습니다.",
      thumbnail: "https://picsum.photos/seed/security-3/300/500",
    },
    {
      title: "랜섬웨어 조직 전술 변화, 백업 서버까지 동시 노린다",
      summary: "복구를 막기 위해 백업과 인증 체계를 먼저 무력화하는 공격 패턴이 늘면서 단계적 방어의 중요성이 커졌습니다.",
      thumbnail: "https://picsum.photos/seed/security-4/300/500",
    },
    {
      title: "클라우드 권한 오남용 사고 증가, IAM 점검 수요 확대",
      summary: "과도한 관리자 권한 부여와 장기 미사용 계정 문제가 반복되면서 접근통제 정책 재설계 수요가 커지고 있습니다.",
      thumbnail: "https://picsum.photos/seed/security-5/300/500",
    },
  ],
  IT: [
    {
      title: "국내 빅테크, 온디바이스 AI 경쟁 본격화",
      summary: "스마트폰과 PC에서 바로 동작하는 생성형 AI 기능을 앞세운 서비스 차별화 경쟁이 빨라지고 있습니다.",
      thumbnail: "https://picsum.photos/seed/it-1/300/500",
    },
    {
      title: "차세대 GPU 발표 임박에 개발자 커뮤니티 기대감",
      summary: "그래픽스와 AI 연산 성능을 동시에 강화한 신제품 루머가 확산되며 관련 생태계의 관심이 커지는 모습입니다.",
      thumbnail: "https://picsum.photos/seed/it-2/300/500",
    },
    {
      title: "국내 SaaS 기업들, 기업용 협업툴 고도화 경쟁",
      summary: "요약과 검색 자동화 기능을 결합한 협업 도구들이 확산되며 AI 접목이 생산성 시장의 핵심 화두로 떠오르고 있습니다.",
      thumbnail: "https://picsum.photos/seed/it-3/300/500",
    },
    {
      title: "메타버스 이후 공간 컴퓨팅 투자 방향 재정비",
      summary: "하드웨어 판매보다 실제 업무 활용성에 초점을 맞추는 방향으로 업계의 투자 우선순위가 재조정되고 있습니다.",
      thumbnail: "https://picsum.photos/seed/it-4/300/500",
    },
    {
      title: "게임 업계, 실시간 렌더링 최적화 인재 확보 경쟁",
      summary: "엔진과 자체 툴 고도화 수요가 늘며 그래픽스 파이프라인 최적화 경험자를 찾는 채용 공고가 빠르게 증가하고 있습니다.",
      thumbnail: "https://picsum.photos/seed/it-5/300/500",
    },
  ],
  사회: [
    {
      title: "대학가 AI 활용 수업 확산, 과제 평가 기준도 변화",
      summary: "생성형 AI를 활용하는 수업이 늘면서 문제 정의와 검증 과정을 더 엄격하게 보는 평가 방식이 확산되고 있습니다.",
      thumbnail: "https://picsum.photos/seed/society-1/300/500",
    },
    {
      title: "청년 개발자 커뮤니티 활성화, 오프라인 밋업 재개",
      summary: "프로젝트 협업과 취업 네트워킹 수요가 늘며 지역별 개발자 모임과 밋업이 다시 활기를 띠고 있습니다.",
      thumbnail: "https://picsum.photos/seed/society-2/300/500",
    },
    {
      title: "디지털 교과서 도입 앞두고 교육 현장 준비 분주",
      summary: "기기 보급과 교사 연수, 콘텐츠 품질 검증이 동시에 필요해지면서 학교 현장의 업무 부담도 커지고 있습니다.",
      thumbnail: "https://picsum.photos/seed/society-3/300/500",
    },
    {
      title: "원격근무 축소 흐름 속 하이브리드 협업 문화 재정립",
      summary: "출근 일수를 늘리면서도 문서 중심 비동기 커뮤니케이션을 강화하려는 기업들의 실험이 이어지고 있습니다.",
      thumbnail: "https://picsum.photos/seed/society-4/300/500",
    },
    {
      title: "개인정보 보호 인식 높아지며 프라이버시 도구 수요 증가",
      summary: "브라우저 추적 방지와 보호형 메신저, 데이터 삭제 서비스에 대한 일반 사용자들의 관심이 빠르게 높아지고 있습니다.",
      thumbnail: "https://picsum.photos/seed/society-5/300/500",
    },
  ],
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? "All";

  const now = new Date();
  const timeStr = now.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const dateStr = now
    .toLocaleDateString("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" })
    .replace(/\. /g, ".")
    .replace(/\.$/, "");
  const timestamp = `${dateStr} ${timeStr}`;

  const categories =
    category === "All"
      ? [...NEWS_CATEGORY_VALUES]
      : NEWS_CATEGORY_VALUES.includes(category as (typeof NEWS_CATEGORY_VALUES)[number])
        ? [category as (typeof NEWS_CATEGORY_VALUES)[number]]
        : ["IT"];

  const news = categories.flatMap((cat) =>
    MOCK_NEWS_BY_CATEGORY[cat].map((item) => ({
      ...item,
      link: "#",
      tag: cat,
      timestamp,
    })),
  );

  return NextResponse.json(news);
}
