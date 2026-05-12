import type { KnowledgeTreeNode } from "@/components/ui/KnowledgeTreeGroup";

export type PointerProfile = {
  name: string;
  goal: string;
  quote: string;
  img: string;
  rank: string;
  streak: number;
  knowledgeNodes: KnowledgeTreeNode[];
};

export type CourseRecord = {
  id: string;
  title: string;
  owner: string;
  semester: string;
  schedule: string;
  credits: number;
  subject: string;
  status: KnowledgeTreeNode["status"];
  description: string;
};

export type AssignmentRecord = {
  id: string;
  courseId: string;
  title: string;
  detail: string;
  submission: string;
  dDay: string;
  due: string;
  subject: string;
  requirements: string[];
};

export const getCourseId = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const node = (
  title: string,
  date: string,
  status: KnowledgeTreeNode["status"],
  children: KnowledgeTreeNode[] = [],
): KnowledgeTreeNode => ({ title, date, status, children });

export const pointerProfiles: Record<string, PointerProfile> = {
  "steve-jobs": {
    name: "Steve Jobs",
    goal: "Integrated Product Visionary",
    quote: "기술과 인문학의 교차점에서 사람들이 사랑하는 제품을 만든다.",
    img: "https://picsum.photos/seed/steve-jobs-pointer/200/200",
    rank: "Legend",
    streak: 12684,
    knowledgeNodes: [
      node("FOUNDATIONAL TASTE AND CURIOSITY", "1955-1974", "completed", [
        node("ELECTRONICS GARAGE CULTURE", "Cupertino", "completed"),
        node("REED CALLIGRAPHY STUDIO", "1972", "completed"),
        node("TYPOGRAPHY AND VISUAL RHYTHM", "1973", "completed"),
        node("ZEN BUDDHISM AND SIMPLICITY", "1974", "completed"),
        node("ATARI PRODUCT CONSTRAINTS", "1974", "completed"),
      ]),
      node("PERSONAL COMPUTER REVOLUTION", "1975-1985", "completed", [
        node("HOMEBREW COMPUTER CLUB", "1975", "completed"),
        node("APPLE I MARKET EXPERIMENT", "1976", "completed"),
        node("APPLE II CONSUMER COMPUTING", "1977", "completed"),
        node("LISA GUI RESEARCH TRANSFER", "1979-1983", "completed"),
        node("MACINTOSH HUMAN INTERFACE", "1984", "completed"),
      ]),
      node("PRODUCT STORYTELLING AND BRAND", "1977-1985", "completed", [
        node("RADICAL PRODUCT POSITIONING", "Apple II", "completed"),
        node("1984 LAUNCH NARRATIVE", "Mac", "completed"),
        node("DEMO AS THEATER", "Keynote DNA", "completed"),
        node("PACKAGING AS FIRST INTERFACE", "Apple", "completed"),
        node("TASTE LED TEAM STANDARDS", "Pirate Flag", "completed"),
      ]),
      node("FAILURE RESET AND CREATIVE SYSTEMS", "1985-1997", "completed", [
        node("NEXT OBJECT ORIENTED SYSTEMS", "1985-1996", "completed"),
        node("HIGHER EDUCATION WORKSTATIONS", "NeXT", "completed"),
        node("PIXAR STORY TECHNOLOGY FUSION", "1986-1995", "completed"),
        node("TOY STORY PRODUCTION MODEL", "1995", "completed"),
        node("LEADERSHIP AFTER PUBLIC FAILURE", "1985-1997", "completed"),
      ]),
      node("APPLE RETURN AND ECOSYSTEM DESIGN", "1997-2007", "completed", [
        node("PRODUCT LINE SIMPLIFICATION", "1997", "completed"),
        node("IMAC CONSUMER EMOTION", "1998", "completed"),
        node("IPOD MUSIC VALUE CHAIN", "2001", "completed"),
        node("ITUNES STORE NEGOTIATION", "2003", "completed"),
        node("RETAIL EXPERIENCE CONTROL", "2001-2007", "completed"),
      ]),
      node("MOBILE COMPUTING PLATFORM", "2007-2011", "completed", [
        node("IPHONE MULTI TOUCH PARADIGM", "2007", "completed"),
        node("APP STORE DEVELOPER ECONOMY", "2008", "completed"),
        node("IPAD POST PC COMPUTING", "2010", "completed"),
        node("END TO END EXPERIENCE CONTROL", "Apple", "completed"),
        node("STAY HUNGRY OPERATING PHILOSOPHY", "Legacy", "completed"),
      ]),
    ],
  },
  "elon-musk": {
    name: "Elon Musk",
    goal: "First-Principles Industrial Builder",
    quote: "물리학적 사고로 인류 규모의 문제를 회사로 해결한다.",
    img: "https://picsum.photos/seed/elon-musk-pointer/200/200",
    rank: "Diamond",
    streak: 11342,
    knowledgeNodes: [
      node("EARLY COMPUTING AND SELF LEARNING", "1971-1995", "completed", [
        node("BASIC PROGRAMMING AND BLASTAR", "Age 12", "completed"),
        node("SCI FI SYSTEM IMAGINATION", "Childhood", "completed"),
        node("CANADA TO US OPPORTUNITY PATH", "1989-1992", "completed"),
        node("PHYSICS DEGREE FOUNDATION", "Penn", "completed"),
        node("ECONOMICS AND CAPITAL MARKETS", "Wharton", "completed"),
      ]),
      node("INTERNET COMPANY FORMATION", "1995-2002", "completed", [
        node("ZIP2 LOCAL BUSINESS SOFTWARE", "1995-1999", "completed"),
        node("MAPS DIRECTIONS MEDIA SALES", "Zip2", "completed"),
        node("X COM ONLINE BANKING", "1999", "completed"),
        node("PAYPAL DIGITAL TRUST SYSTEMS", "2000-2002", "completed"),
        node("EXIT CAPITAL ALLOCATION", "2002", "completed"),
      ]),
      node("SPACE TRANSPORTATION ECONOMICS", "2002-Present", "current", [
        node("ROCKET EQUATION SELF STUDY", "SpaceX Start", "completed"),
        node("FALCON 1 FAILURE LOOPS", "2006-2008", "completed"),
        node("REUSABLE BOOSTER ARCHITECTURE", "Falcon 9", "completed"),
        node("DRAGON NASA OPERATIONS", "Cargo and Crew", "completed"),
        node("STARSHIP MARS TRANSPORT SYSTEM", "Current", "current"),
      ]),
      node("ELECTRIC VEHICLE INDUSTRIALIZATION", "2004-Present", "current", [
        node("ROADSTER BATTERY PROOF", "2008", "completed"),
        node("MODEL S PRODUCT SYSTEM", "2012", "completed"),
        node("SUPERCHARGER NETWORK STRATEGY", "2012-Present", "completed"),
        node("GIGAFACTORY SCALE MANUFACTURING", "2014-Present", "current"),
        node("AUTONOMY AND ROBOTICS STACK", "Current", "current"),
      ]),
      node("MULTI COMPANY HARD TECH OPERATING SYSTEM", "2015-Present", "current", [
        node("OPENAI AND AI SAFETY DEBATE", "2015", "completed"),
        node("NEURALINK BRAIN MACHINE INTERFACES", "2016", "current"),
        node("BORING COMPANY INFRASTRUCTURE", "2017", "current"),
        node("X PLATFORM AND INFORMATION NETWORKS", "2022", "current"),
        node("XAI MODEL BUILDING", "2023-Present", "current"),
      ]),
      node("FIRST PRINCIPLES EXECUTION METHOD", "Career Pattern", "current", [
        node("COST CURVE DECOMPOSITION", "Every Venture", "current"),
        node("VERTICAL INTEGRATION DECISIONS", "Tesla SpaceX", "current"),
        node("EXTREME TALENT DENSITY", "Operating Culture", "current"),
        node("RISK CONCENTRATION AND RESILIENCE", "2008 Crisis", "completed"),
        node("MISSION AS RECRUITING ENGINE", "Mars Energy AI", "current"),
      ]),
    ],
  },
  "jensen-huang": {
    name: "Jensen Huang",
    goal: "Accelerated Computing Architect",
    quote: "컴퓨팅의 병목을 발견하고 하드웨어와 소프트웨어 플랫폼으로 새 산업을 연다.",
    img: "https://picsum.photos/seed/jensen-huang-pointer/200/200",
    rank: "Diamond",
    streak: 12045,
    knowledgeNodes: [
      node("ELECTRICAL ENGINEERING CORE", "1963-1992", "completed", [
        node("OREGON STATE BSEE", "1984", "completed"),
        node("AMD MICROPROCESSOR PRACTICE", "1984-1985", "completed"),
        node("LSI LOGIC CHIP DESIGN", "1985-1993", "completed"),
        node("STANFORD MSEE SYSTEMS DEPTH", "1992", "completed"),
        node("SILICON VALLEY CUSTOMER EMPATHY", "Early Career", "completed"),
      ]),
      node("NVIDIA FOUNDATION AND PC GRAPHICS", "1993-1999", "completed", [
        node("DENNYS FOUNDER PROBLEM SELECTION", "1993", "completed"),
        node("PC GAMING MARKET CREATION", "1993-1998", "completed"),
        node("GRAPHICS PIPELINE ARCHITECTURE", "Early NVIDIA", "completed"),
        node("GPU INVENTION", "1999", "completed"),
        node("PROGRAMMABLE SHADING INFLECTION", "1999", "completed"),
      ]),
      node("PARALLEL COMPUTING PLATFORM BET", "2000-2012", "completed", [
        node("MANY CORE PROCESSING MODEL", "GPU Compute", "completed"),
        node("CUDA DEVELOPER ECOSYSTEM", "2006", "completed"),
        node("SCIENTIFIC COMPUTING WORKLOADS", "HPC", "completed"),
        node("NON CONSENSUS PLATFORM PATIENCE", "CUDA Era", "completed"),
        node("DATA CENTER ACCELERATION", "Pre AI Boom", "completed"),
      ]),
      node("DEEP LEARNING INFRASTRUCTURE", "2012-Present", "current", [
        node("ALEXNET GPU MOMENT", "2012", "completed"),
        node("AI TRAINING HARDWARE STACK", "Kepler to Hopper", "current"),
        node("TENSOR CORE COMPUTING", "Volta", "completed"),
        node("H100 AI DATA CENTER PLATFORM", "2022", "completed"),
        node("BLACKWELL GENERATIVE AI SYSTEMS", "Current", "current"),
      ]),
      node("FULL STACK ACCELERATED COMPUTING", "2016-Present", "current", [
        node("CUDA LIBRARIES AND SDK STRATEGY", "Platform", "current"),
        node("NETWORKING AND SYSTEMS INTEGRATION", "Mellanox", "completed"),
        node("OMNIVERSE SIMULATION PLATFORM", "Digital Twins", "current"),
        node("ROBOTICS AND EMBODIED AI", "Jetson Isaac", "current"),
        node("AI FACTORY REFERENCE ARCHITECTURE", "Current", "current"),
      ]),
      node("FOUNDER CEO ORGANIZATION DESIGN", "1993-Present", "current", [
        node("ONE COMPANY MULTIPLE ERAS", "Graphics AI Robotics", "current"),
        node("ARCHITECTURE OF LIFE WORK", "Leadership", "current"),
        node("DEVELOPER CONFERENCE STORYTELLING", "GTC", "current"),
        node("SUPPLY CHAIN AND PARTNER TRUST", "TSMC Cloud OEMs", "current"),
        node("RUN TOWARD THE NEXT WAVE", "AI Era", "current"),
      ]),
    ],
  },
};

export const similarPointerProfiles = [
  {
    id: "steve-jobs",
    name: pointerProfiles["steve-jobs"].name,
    goal: pointerProfiles["steve-jobs"].goal,
    img: pointerProfiles["steve-jobs"].img,
  },
  {
    id: "elon-musk",
    name: pointerProfiles["elon-musk"].name,
    goal: pointerProfiles["elon-musk"].goal,
    img: pointerProfiles["elon-musk"].img,
  },
  {
    id: "jensen-huang",
    name: pointerProfiles["jensen-huang"].name,
    goal: pointerProfiles["jensen-huang"].goal,
    img: pointerProfiles["jensen-huang"].img,
  },
];

const courseDescriptions = [
  "이 코스는 실제 경력의 한 국면을 따라가며 핵심 의사결정, 기술 스택, 시장 판단을 과제 단위로 재현합니다.",
  "전기적 사실과 공개된 경력 흐름을 학습 커리큘럼으로 재구성해, 한 인물의 성장을 따라 할 수 있는 훈련 단위로 바꿉니다.",
  "단순 전기 읽기가 아니라 산출물을 남기는 방식으로 설계되어, 매주 분석 문서와 데모를 통해 이해도를 검증합니다.",
];

const flattenNodes = (profile: PointerProfile) =>
  profile.knowledgeNodes.flatMap((root) => [root, ...(root.children ?? [])]);

export const courseCatalog: Record<string, CourseRecord> = Object.entries(pointerProfiles).reduce(
  (catalog, [, profile]) => {
    flattenNodes(profile).forEach((item, index) => {
      const id = getCourseId(item.title);
      catalog[id] = {
        id,
        title: item.title,
        owner: profile.name,
        semester: item.date,
        schedule: index % 2 === 0 ? "Mon/Wed 20:00 - 21:30" : "Tue/Thu 07:30 - 08:40",
        credits: item.children?.length ? 4 : 3,
        subject: profile.goal,
        status: item.status,
        description: courseDescriptions[index % courseDescriptions.length],
      };
    });

    return catalog;
  },
  {} as Record<string, CourseRecord>,
);

const assignmentBlueprints = [
  {
    title: "Timeline Reconstruction",
    detail: "해당 코스의 실제 사건을 연표로 정리하고, 각 사건이 다음 의사결정에 어떤 제약과 기회를 만들었는지 분석합니다.",
    submission: "One-page timeline map and 600-word analysis.",
  },
  {
    title: "First Principles Breakdown",
    detail: "겉으로 보이는 성과를 기술, 시장, 팀, 자본, 사용자 경험의 하위 문제로 분해합니다.",
    submission: "Problem decomposition table and decision memo.",
  },
  {
    title: "Artifact Reverse Engineering",
    detail: "대표 제품, 발표, 플랫폼, 조직 구조 중 하나를 골라 작동 원리를 역설계합니다.",
    submission: "Annotated artifact review with screenshots or diagrams.",
  },
  {
    title: "Mini Prototype Sprint",
    detail: "코스의 핵심 원리를 작은 웹 데모, 계산 노트, UI 목업, 시뮬레이션 중 하나로 구현합니다.",
    submission: "Demo link or local build notes with source summary.",
  },
  {
    title: "Contrarian Bet Memo",
    detail: "당시에는 비상식적으로 보였지만 나중에 맞았던 선택을 찾아, 왜 그 선택이 가능했는지 논증합니다.",
    submission: "800-word memo with three evidence points.",
  },
  {
    title: "Personal Transfer Plan",
    detail: "이 인물의 경력 원리를 내 프로젝트와 루틴에 적용할 수 있는 일주일 과제표로 바꿉니다.",
    submission: "Seven-day assignment plan with measurable checkpoints.",
  },
];

export const getAssignmentsForCourse = (courseId: string): AssignmentRecord[] => {
  const course = courseCatalog[courseId];
  const fallbackCourse = course ?? {
    id: courseId,
    title: courseId.replace(/-/g, " ").toUpperCase(),
    subject: "POINTER",
    owner: "Victory Lap VII",
  };

  return assignmentBlueprints.map((assignment, index) => ({
    id: `${fallbackCourse.id}-${index + 1}`,
    courseId: fallbackCourse.id,
    title: `${assignment.title}: ${fallbackCourse.title}`,
    detail: assignment.detail,
    submission: assignment.submission,
    dDay: `D-${(index + 1) * 3 + 2}`,
    due: `2026.${String(5 + Math.floor(index / 2)).padStart(2, "0")}.${String(12 + index * 2).padStart(2, "0")} 23:59`,
    subject: fallbackCourse.subject,
    requirements: [
      `Connect the work directly to ${fallbackCourse.owner}'s ${fallbackCourse.title} phase.`,
      "Include at least three concrete facts, decisions, products, or technical constraints.",
      "End with one measurable routine you can repeat this week.",
      "Keep the final submission concise enough to review in under five minutes.",
    ],
  }));
};

export const getAssignmentById = (assignmentId?: string) => {
  if (!assignmentId) return getAssignmentsForCourse("graphics")[0];

  const courseId = assignmentId.replace(/-\d+$/, "");
  const assignments = getAssignmentsForCourse(courseId);
  return assignments.find((assignment) => assignment.id === assignmentId) ?? assignments[0];
};
