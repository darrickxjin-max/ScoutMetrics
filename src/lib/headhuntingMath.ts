export type CompanyGrade = 'A' | 'B' | 'C' | 'D1' | 'D2';

export type BlindRatingTier = 'EXCELLENT' | 'AVERAGE' | 'CAUTION' | 'DANGER';

export type LocationTier = 'L1' | 'L2' | 'L3' | 'L4' | 'L5';

export type MobilityDirection = 'UPGRADE' | 'LATERAL' | 'DOWNGRADE';

export type TierName = 'Tier 1' | 'Tier 2' | 'Tier 3';

export type SourcingDifficulty = '초극상' | '극상' | '상' | '중' | '하';

export type JobCategory = 'TECH_DEV' | 'TECH_SUPPORT' | 'GENERAL_OPS_MKT' | 'SALES';

export interface JobCategoryMeta {
  code: JobCategory;
  label: string;
  shortLabel: string;
  responseRateLabel: string;
  responseRateRange: [number, number];
  recommendPer100Label: string;
  recommendRange: [number, number];
  defaultContactToChat: number;
  defaultChatToRecommend: number;
  examples: string;
}

export const JOB_CATEGORY_META: Record<JobCategory, JobCategoryMeta> = {
  TECH_DEV: {
    code: 'TECH_DEV',
    label: '기술개발 (SW·AI·R&D)',
    shortLabel: '기술개발',
    responseRateLabel: '응답률 1~2%',
    responseRateRange: [0.01, 0.02],
    recommendPer100Label: '응답률 1~2% · 추천전환 약 32%',
    recommendRange: [0.003, 0.007],
    defaultContactToChat: 0.015,
    defaultChatToRecommend: 0.32,
    examples: '백엔드·프론트엔드·AI/MLOps·데이터·HW 연구개발',
  },
  TECH_SUPPORT: {
    code: 'TECH_SUPPORT',
    label: '기술지원 (SE·SA·FAE)',
    shortLabel: '기술지원',
    responseRateLabel: '응답률 3%',
    responseRateRange: [0.025, 0.035],
    recommendPer100Label: '응답률 3% · 추천전환 약 36%',
    recommendRange: [0.008, 0.014],
    defaultContactToChat: 0.03,
    defaultChatToRecommend: 0.36,
    examples: '솔루션 아키텍트(SA)·Pre-sales·FAE·기술지원(SE)',
  },
  GENERAL_OPS_MKT: {
    code: 'GENERAL_OPS_MKT',
    label: '일반 관리·운영 / 마케팅',
    shortLabel: '관리·운영/마케팅',
    responseRateLabel: '응답률 9%',
    responseRateRange: [0.08, 0.1],
    recommendPer100Label: '응답률 9% · 추천전환 약 45%',
    recommendRange: [0.032, 0.048],
    defaultContactToChat: 0.09,
    defaultChatToRecommend: 0.45,
    examples: '경영지원·HR·재무·운영·CS·퍼포먼스/브랜드 마케팅',
  },
  SALES: {
    code: 'SALES',
    label: '영업 / 사업개발 (Sales·BD)',
    shortLabel: '영업',
    responseRateLabel: '응답률 5%',
    responseRateRange: [0.045, 0.055],
    recommendPer100Label: '응답률 5% · 추천전환 약 32%',
    recommendRange: [0.013, 0.02],
    defaultContactToChat: 0.05,
    defaultChatToRecommend: 0.32,
    examples: 'B2B/엔터프라이즈 세일즈·해외영업·사업개발(BD)',
  },
};

export const BENCHMARK_CONTACT_TO_CHAT = 0.015;
export const BENCHMARK_CHAT_TO_RECOMMEND = 0.32;

export type LanguageRequirementLevel = 'A' | 'B' | 'C' | 'D' | 'E';

export interface LanguageRequirementMeta {
  code: LanguageRequirementLevel;
  label: string;
  shortLabel: string;
  description: string;
  examples: string;
}

export const LANGUAGE_REQUIREMENT_META: Record<
  LanguageRequirementLevel,
  LanguageRequirementMeta
> = {
  A: {
    code: 'A',
    label: 'A · 원어민급 (Native)',
    shortLabel: 'A (원어민급)',
    description: '글로벌 본사·임원 직접 보고 및 네이티브 수준 협상·프레젠테이션',
    examples: 'Bilingual, 원어민 수준 영어, 해외 주재/네이티브 리포팅',
  },
  B: {
    code: 'B',
    label: 'B · 유창함 (Fluent)',
    shortLabel: 'B (유창함)',
    description: '비즈니스 회의·계약 협상·대외 영업을 막힘없이 주도하는 수준',
    examples: '비즈니스 영어 능통(Fluent), 영문 계약 협상, 글로벌 고객 대면',
  },
  C: {
    code: 'C',
    label: 'C · 소통 가능 (Working)',
    shortLabel: 'C (소통가능)',
    description: '업무상 영어 이메일·정기 미팅·기술 커뮤니케이션 가능 수준',
    examples: '영어 회화 가능, 해외 벤더/유관부서와 실무 커뮤니케이션',
  },
  D: {
    code: 'D',
    label: 'D · 문서 해독 (Reading)',
    shortLabel: 'D (문서해독)',
    description: '영문 기술문서·스펙·리포트 독해 및 간단한 메일 작성 수준',
    examples: '영문 기술문서 독해, 글로벌 자료 리서치, 기본 이메일 대응',
  },
  E: {
    code: 'E',
    label: 'E · 조건 없음 (None)',
    shortLabel: 'E (조건없음)',
    description: '별도 외국어 어학 요건 없음 (전체 풀 100% 대상)',
    examples: '국내 비즈니스 중심, 어학 우대·필수 조건 미기재',
  },
};

/**
 * 직무군 × JD 어학조건(A~D) × 후보자 현재직사 등급(A~D2/C)별 어학조건 만족 확률
 * - 재직사 등급: A(대기업)에서 B 이상 충족 확률이 가장 높고, 하위 기업(B → D1 → D2/C)으로 갈수록 하락
 * - 직무군 역량: 영업(SALES) ≈ 관리·운영/마케팅(GENERAL_OPS_MKT) 높음 > 기술개발(TECH_DEV) 중간 > 기술지원(TECH_SUPPORT) 낮음
 */
export const LANGUAGE_PASS_RATE_TABLE: Record<
  JobCategory,
  Record<Exclude<LanguageRequirementLevel, 'E'>, Record<CompanyGrade, number>>
> = {
  SALES: {
    A: { A: 0.30, B: 0.16, D1: 0.11, D2: 0.06, C: 0.05 },
    B: { A: 0.70, B: 0.46, D1: 0.30, D2: 0.19, C: 0.15 },
    C: { A: 0.86, B: 0.70, D1: 0.54, D2: 0.40, C: 0.34 },
    D: { A: 0.96, B: 0.89, D1: 0.82, D2: 0.72, C: 0.65 },
  },
  GENERAL_OPS_MKT: {
    A: { A: 0.27, B: 0.14, D1: 0.10, D2: 0.05, C: 0.04 },
    B: { A: 0.64, B: 0.42, D1: 0.28, D2: 0.17, C: 0.13 },
    C: { A: 0.84, B: 0.66, D1: 0.50, D2: 0.36, C: 0.30 },
    D: { A: 0.95, B: 0.87, D1: 0.80, D2: 0.70, C: 0.62 },
  },
  TECH_DEV: {
    A: { A: 0.14, B: 0.07, D1: 0.05, D2: 0.03, C: 0.02 },
    B: { A: 0.42, B: 0.24, D1: 0.16, D2: 0.10, C: 0.07 },
    C: { A: 0.68, B: 0.48, D1: 0.36, D2: 0.26, C: 0.20 },
    D: { A: 0.93, B: 0.84, D1: 0.76, D2: 0.66, C: 0.56 },
  },
  TECH_SUPPORT: {
    A: { A: 0.09, B: 0.04, D1: 0.03, D2: 0.02, C: 0.015 },
    B: { A: 0.28, B: 0.15, D1: 0.10, D2: 0.06, C: 0.04 },
    C: { A: 0.52, B: 0.34, D1: 0.24, D2: 0.16, C: 0.12 },
    D: { A: 0.85, B: 0.72, D1: 0.60, D2: 0.48, C: 0.40 },
  },
};

export function getLanguagePassRate(
  languageLevel: LanguageRequirementLevel,
  sourceGrade: CompanyGrade,
  jobCategory: JobCategory
): number {
  if (languageLevel === 'E') return 1.0;
  const catTable = LANGUAGE_PASS_RATE_TABLE[jobCategory] ?? LANGUAGE_PASS_RATE_TABLE.TECH_DEV;
  const levelRow = catTable[languageLevel];
  if (!levelRow) return 1.0;
  return levelRow[sourceGrade] ?? 0.5;
}

export function getLanguageFunnelMultiplier(
  languageLevel: LanguageRequirementLevel,
  languagePassRate: number
): number {
  if (languageLevel === 'E') return 1.0;
  return Number(clamp(0.55 + 0.45 * languagePassRate, 0.55, 1.0).toFixed(3));
}

export interface CompanyGradeMeta {
  code: CompanyGrade;
  label: string;
  shortLabel: string;
  criteria: string;
  baseRange: [number, number];
  defaultScore: number;
  rank: number;
}

export const COMPANY_GRADE_META: Record<CompanyGrade, CompanyGradeMeta> = {
  A: {
    code: 'A',
    label: 'A · 대기업 / 빅테크',
    shortLabel: 'A (대기업)',
    criteria: '매출 1조 원 이상',
    baseRange: [90, 100],
    defaultScore: 95,
    rank: 5,
  },
  B: {
    code: 'B',
    label: 'B · 중견기업 / 유니콘',
    shortLabel: 'B (중견/유니콘)',
    criteria: '매출 1,000억 ~ 1조 원 미만',
    baseRange: [75, 85],
    defaultScore: 80,
    rank: 4,
  },
  D1: {
    code: 'D1',
    label: 'D1 · 후기 기술스타트업',
    shortLabel: 'D1 (후기스타트업)',
    criteria: '시리즈 C 이상, IPO 추진, 또는 매출 300억 이상',
    baseRange: [70, 80],
    defaultScore: 75,
    rank: 3,
  },
  D2: {
    code: 'D2',
    label: 'D2 · 초·중기 기술스타트업',
    shortLabel: 'D2 (초중기스타트업)',
    criteria: '시리즈 A~B (매출 300억 원 미만)',
    baseRange: [45, 65],
    defaultScore: 55,
    rank: 2,
  },
  C: {
    code: 'C',
    label: 'C · 일반 중소기업',
    shortLabel: 'C (일반중소)',
    criteria: '매출 1,000억 원 미만 전통 기업',
    baseRange: [45, 60],
    defaultScore: 52,
    rank: 1,
  },
};

export interface GradeMobilityResult {
  targetGrade: CompanyGrade;
  sourceGrade: CompanyGrade;
  rankDiff: number;
  direction: MobilityDirection;
  multiplier: number;
  activeRateMultiplier: number;
  responseRateMultiplier: number;
  chatRecommendMultiplier: number;
  label: string;
  shortLabel: string;
}

/**
 * 현재직사 등급(sourceGrade) 대비 타겟기업 등급(targetGrade) 이동에 따른 보정 계수
 * - 하향 이동(현재직사가 상위, 타겟이 하위): 이직의향률 급감 + 기준 응답률 대비 50% 이상 추가 하향
 * - 상향 이동(현재직사가 하위, 타겟이 상위): 응답률 및 추천 전환율 상승
 */
export function computeGradeMobility(
  targetGrade: CompanyGrade,
  sourceGrade: CompanyGrade
): GradeMobilityResult {
  const targetMeta = COMPANY_GRADE_META[targetGrade] ?? COMPANY_GRADE_META.D1;
  const sourceMeta = COMPANY_GRADE_META[sourceGrade] ?? COMPANY_GRADE_META.D1;
  const rankDiff = targetMeta.rank - sourceMeta.rank;

  if (rankDiff === 0) {
    return {
      targetGrade,
      sourceGrade,
      rankDiff: 0,
      direction: 'LATERAL',
      multiplier: 1.0,
      activeRateMultiplier: 1.0,
      responseRateMultiplier: 1.0,
      chatRecommendMultiplier: 1.0,
      label: '동급 이동 (×1.00)',
      shortLabel: '동급 ×1.00',
    };
  }

  if (rankDiff > 0) {
    const responseRateMultiplier = rankDiff === 1 ? 1.15 : rankDiff === 2 ? 1.25 : 1.35;
    const chatRecommendMultiplier = rankDiff === 1 ? 1.09 : rankDiff === 2 ? 1.16 : 1.22;
    const multiplier = Number((responseRateMultiplier * chatRecommendMultiplier).toFixed(2));
    return {
      targetGrade,
      sourceGrade,
      rankDiff,
      direction: 'UPGRADE',
      multiplier,
      activeRateMultiplier: 1.0,
      responseRateMultiplier,
      chatRecommendMultiplier,
      label: `상향 이동 (+${rankDiff}단계 · 응답 ×${responseRateMultiplier.toFixed(2)})`,
      shortLabel: `상향 +${rankDiff} · ×${multiplier.toFixed(2)}`,
    };
  }

  const dropSteps = Math.abs(rankDiff);
  const activeRateMultiplier = dropSteps === 1 ? 0.55 : dropSteps === 2 ? 0.35 : 0.2;
  const responseRateMultiplier = dropSteps === 1 ? 0.5 : dropSteps === 2 ? 0.35 : 0.25;
  const chatRecommendMultiplier = dropSteps === 1 ? 0.85 : dropSteps === 2 ? 0.8 : 0.75;
  const multiplier = Number((responseRateMultiplier * chatRecommendMultiplier).toFixed(2));
  return {
    targetGrade,
    sourceGrade,
    rankDiff,
    direction: 'DOWNGRADE',
    multiplier,
    activeRateMultiplier,
    responseRateMultiplier,
    chatRecommendMultiplier,
    label: `하향 -${dropSteps}단계 (이직률 ×${activeRateMultiplier.toFixed(2)} · 응답 ×${responseRateMultiplier.toFixed(2)})`,
    shortLabel: `하향 -${dropSteps} · 이직×${activeRateMultiplier.toFixed(2)} · 응답×${responseRateMultiplier.toFixed(2)}`,
  };
}

export interface BlindTierMeta {
  code: BlindRatingTier;
  label: string;
  description: string;
  coefficient: number;
}

export const BLIND_TIER_META: Record<BlindRatingTier, BlindTierMeta> = {
  EXCELLENT: {
    code: 'EXCELLENT',
    label: '우수 (×1.15)',
    description: '평점 3.8 이상 · 경영진 신뢰·성장성·복지 긍정 우세',
    coefficient: 1.15,
  },
  AVERAGE: {
    code: 'AVERAGE',
    label: '보통 / 표본 부족 (×1.00)',
    description: '평점 3.0~3.7 또는 초기 기업·소규모 인력으로 리뷰 부족',
    coefficient: 1.0,
  },
  CAUTION: {
    code: 'CAUTION',
    label: '주의 (×0.75)',
    description: '평점 2.5~2.9 · 잦은 퇴사, 주먹구구식 운영, 보상 불만 다수',
    coefficient: 0.75,
  },
  DANGER: {
    code: 'DANGER',
    label: '위험 (×0.40)',
    description: '평점 2.4 이하 · 임금 체불, 갑질, 구조조정 등 치명적 이슈',
    coefficient: 0.4,
  },
};

export interface LocationTierMeta {
  code: LocationTier;
  rankLabel: string;
  label: string;
  examples: string;
  ruleSummary: string;
}

export const LOCATION_TIER_META: Record<LocationTier, LocationTierMeta> = {
  L1: {
    code: 'L1',
    rankLabel: '1순위',
    label: '1순위 · 강남 / 역삼 등 테크 허브',
    examples: '강남·역삼·선릉·삼성·서초 테헤란로 권역',
    ruleSummary: '테크 인재 최선호 핵심 입지 (전 기업군 우대)',
  },
  L2: {
    code: 'L2',
    rankLabel: '2순위',
    label: '2순위 · 판교 테크노밸리',
    examples: '판교·분당 정자/수내 IT·AI 클러스터',
    ruleSummary: 'IT·스타트업 표준 선호 권역 (기준 1.00x)',
  },
  L3: {
    code: 'L3',
    rankLabel: '3순위',
    label: '3순위 · 기타 서울 지역',
    examples: '성수·여의도·광화문·을지로·마곡·구로·가산 등',
    ruleSummary: '서울권 접근성 양호, 스타트업은 강남·판교 대비 소폭 감소',
  },
  L4: {
    code: 'L4',
    rankLabel: '4순위',
    label: '4순위 · 경기도 (판교 제외)',
    examples: '수원·용인·화성·안산·평택·이천·일산 등',
    ruleSummary: '대기업은 높은 선호 유지(0.95x), 스타트업은 선호도 극저(0.15~0.25x)',
  },
  L5: {
    code: 'L5',
    rankLabel: '5순위',
    label: '5순위 · 이외 지역 (비수도권)',
    examples: '충청·영남·호남·강원·제주 등 지방 사업장',
    ruleSummary: '대기업 외 소싱·입사확률 매우 낮음 (스타트업 사실상 0에 수렴)',
  },
};

export const LOCATION_COEFFICIENT_MATRIX: Record<CompanyGrade, Record<LocationTier, number>> = {
  A: {
    L1: 1.05,
    L2: 1.02,
    L3: 1.0,
    L4: 0.95,
    L5: 0.65,
  },
  B: {
    L1: 1.08,
    L2: 1.02,
    L3: 0.95,
    L4: 0.65,
    L5: 0.35,
  },
  C: {
    L1: 1.08,
    L2: 1.0,
    L3: 0.92,
    L4: 0.6,
    L5: 0.3,
  },
  D1: {
    L1: 1.12,
    L2: 1.0,
    L3: 0.85,
    L4: 0.25,
    L5: 0.1,
  },
  D2: {
    L1: 1.12,
    L2: 1.0,
    L3: 0.78,
    L4: 0.15,
    L5: 0.05,
  },
};

export function getLocationCoefficient(grade: CompanyGrade, locationTier: LocationTier): number {
  const gradeRow = LOCATION_COEFFICIENT_MATRIX[grade] ?? LOCATION_COEFFICIENT_MATRIX.D1;
  return gradeRow[locationTier] ?? 1.0;
}

export function getLocationPreferenceNote(
  grade: CompanyGrade,
  locationTier: LocationTier,
  coeff: number
): string {
  const isStartup = grade === 'D1' || grade === 'D2';
  const isConglomerate = grade === 'A';

  if (locationTier === 'L1') {
    return `강남·역삼 테크 허브(1순위) 입지로 전 기업군 중 최고 수준의 후보자 접근성과 선호도(×${coeff.toFixed(2)})를 확보했습니다.`;
  }
  if (locationTier === 'L2') {
    return `판교 테크노밸리(2순위) 입지로 IT·테크 인력풀 접근이 원활하며 표준 이상 선호도(×${coeff.toFixed(2)})를 유지합니다.`;
  }
  if (locationTier === 'L3') {
    if (isStartup) {
      return `기타 서울 지역(3순위)으로 대기업/중견 대비 스타트업 인재의 강남·판교 선호 쏠림 때문에 위치 계수 ×${coeff.toFixed(2)}가 적용됩니다.`;
    }
    return `기타 서울 지역(3순위)으로 대중교통 접근성이 양호해 안정적인 소싱(×${coeff.toFixed(2)})이 가능합니다.`;
  }
  if (locationTier === 'L4') {
    if (isConglomerate) {
      return `경기도(4순위) 입지이나 대기업(A등급) 예외 규칙이 적용되어 높은 선호도(×${coeff.toFixed(2)})와 안정적 소싱 경쟁력을 유지합니다.`;
    }
    if (isStartup) {
      return `스타트업(D1/D2)이 판교 이하 경기권(4순위)에 위치해 후보자 선호도가 사실상 0에 가깝게 급락(×${coeff.toFixed(2)})합니다. 풀리모트 또는 파격 보상이 필수입니다.`;
    }
    return `경기도(4순위) 입지로 서울권 핵심 인재 유입 장벽이 높아 위치 계수 ×${coeff.toFixed(2)}가 적용됩니다.`;
  }
  if (isConglomerate) {
    return `수도권 외 지역(5순위)이나 대기업 브랜드력으로 일정 풀 확보가 가능합니다(×${coeff.toFixed(2)}). 이주 지원 패키지 협상이 권장됩니다.`;
  }
  if (isStartup) {
    return `스타트업이 비수도권(5순위)에 위치해 오피스 출근 기준 입사 성공 확률이 극도로 낮습니다(×${coeff.toFixed(2)}). 원격근무 전환 검토가 필요합니다.`;
  }
  return `수도권 외 지역(5순위)으로 통근/이주 장벽이 매우 높아 소싱 및 입사 확률이 급격히 하락(×${coeff.toFixed(2)})합니다.`;
}

export interface ScoreAdjustment {
  label: string;
  delta: number;
  reason: string;
}

export interface CompanyAttractivenessInput {
  grade: CompanyGrade;
  rawGradeScore: number;
  adjustments: ScoreAdjustment[];
  adjustedBaseScore: number;
  blindTier: BlindRatingTier;
  blindEvidence: string;
  locationTier: LocationTier;
  locationDetail: string;
  cIndexRationale: string;
}

export interface CompanyAttractivenessComputed extends CompanyAttractivenessInput {
  blindCoefficient: number;
  locationCoefficient: number;
  locationPreferenceNote: string;
  cIndex: number;
  cIndexTierLabel: '최상위 매력도' | '시장 표준 이상' | '보통/설득 필요' | '고난이도 설득 필요';
}

export interface ScorecardDimension {
  key:
    | 'jobCompetency'
    | 'executionAndComm'
    | 'domainProblemSolving'
    | 'cultureFit'
    | 'compAndMotivation';
  title: string;
  maxPoints: number;
  description: string;
  evaluationCriteria: string[];
  redFlags: string[];
  targetBaselinePoints: number;
}

export interface TierFunnelInput {
  tier: TierName;
  subtitle: string;
  personaDefinition: string;
  candidateSourceGrade: CompanyGrade;
  totalPool: number;
  activeRate: number;
  pContactToChat: number;
  pChatToRecommend: number;
  pDocAndFirstPass: number;
  pFinalPass: number;
  pBaseOfferAccept: number;
}

export type PoolStatus = 'SUFFICIENT' | 'TIGHT' | 'DEPLETION_RISK';

export interface TierFunnelComputed extends TierFunnelInput {
  languageLevel: LanguageRequirementLevel;
  languagePassRate: number;
  languageQualifiedPool: number;
  languageFunnelMultiplier: number;
  effectiveActiveRate: number;
  activeRateMultiplier: number;
  activePool: number;
  effectiveContactToChat: number;
  responseRateMultiplier: number;
  chatRecommendMultiplier: number;
  gradeMobilityMultiplier: number;
  gradeMobilityDirection: MobilityDirection;
  gradeMobilityLabel: string;
  gradeMobilityShortLabel: string;
  gradeRankDiff: number;
  pBaseRecommendPerContact: number;
  pRecommendPerContact: number;
  pAcceptAdjusted: number;
  pPass: number;
  pHireGivenRecommend: number;
  pHirePerContact: number;
  requiredContacts: number;
  requiredRecommends: number;
  poolCoverageRatio: number;
  poolStatus: PoolStatus;
}

export interface PositionDiagnosis {
  coreRequirements: string[];
  bottlenecks: string[];
  sourcingDifficulty: SourcingDifficulty;
  sourcingDifficultyReason: string;
  estimatedWeeksToFill: number;
}

export type ExpansionPossibilityLevel = 'HIGH' | 'MODERATE' | 'LOW' | 'CRITICAL';

export interface TierExpansionScenario {
  scope: 'TIER_1' | 'TIER_1_2' | 'TIER_1_2_3';
  label: string;
  tierSummary: string;
  combinedTotalPool: number;
  combinedActivePool: number;
  expectedActiveHires: number;
  activeHireProbability: number;
  weightedRequiredContacts: number;
  scopeScore: number;
  possibilityLevel: ExpansionPossibilityLevel;
  possibilityLabel: '충원 유력' | '조건부 가능' | '장기전 (보완 필요)' | '아웃바운드 한계';
  estimatedWeeksLabel: string;
}

export interface TierExpansionAssessment {
  scenarios: [TierExpansionScenario, TierExpansionScenario, TierExpansionScenario];
  compositeScore: number;
  difficultyLevel: SourcingDifficulty;
  recommendedScope: 'TIER_1' | 'TIER_1_2' | 'TIER_1_2_3' | 'EXTERNAL_REQUIRED';
  headlineSummary: string;
}

export interface ComputedDiagnosis extends PositionDiagnosis {
  isInfiniteDuration: boolean;
  tier1RuleApplied: 'COMPOSITE_CRITICAL' | 'COMPOSITE_EXTREME' | 'STANDARD';
  tier1RuleNote: string | null;
  expansion: TierExpansionAssessment;
}

function buildExpansionScenario(
  scope: TierExpansionScenario['scope'],
  label: string,
  tierSummary: string,
  subset: TierFunnelComputed[],
  baseWeeks: number
): TierExpansionScenario {
  const combinedTotalPool = subset.reduce((s, t) => s + t.languageQualifiedPool, 0);
  const combinedActivePool = subset.reduce((s, t) => s + t.activePool, 0);
  const expectedActiveHires = subset.reduce((s, t) => s + t.activePool * t.pHirePerContact, 0);

  // P(Active Pool 내 1명 이상 최종 입사) = 1 - Π (1 - p_t)^(active_t)
  let logNoHire = 0;
  for (const t of subset) {
    if (t.activePool > 0 && t.pHirePerContact > 0) {
      logNoHire += t.activePool * Math.log(Math.max(1e-9, 1 - t.pHirePerContact));
    }
  }
  const activeHireProbability = clamp(1 - Math.exp(logNoHire), 0, 0.999);

  const weightedPHire =
    combinedActivePool > 0
      ? expectedActiveHires / combinedActivePool
      : combinedTotalPool > 0
        ? subset.reduce((s, t) => s + t.languageQualifiedPool * t.pHirePerContact, 0) / combinedTotalPool
        : 0;

  const weightedRequiredContacts = weightedPHire > 0 ? 1 / weightedPHire : Infinity;

  // 범위별 충원 여력 점수 (0~100점): Active 입사확률(70점) + 전체 유효풀 여유도(30점)
  const validPoolRatio =
    Number.isFinite(weightedRequiredContacts) && weightedRequiredContacts > 0
      ? combinedTotalPool / weightedRequiredContacts
      : 0;
  const activeProbScore = activeHireProbability * 70;
  const poolHeadroomScore =
    validPoolRatio >= 1.0
      ? 18 + 12 * clamp((validPoolRatio - 1.0) / 2.0, 0, 1)
      : 18 * clamp(validPoolRatio, 0, 1);
  const scopeScore = Number(clamp(activeProbScore + poolHeadroomScore, 0, 100).toFixed(1));

  let possibilityLevel: ExpansionPossibilityLevel = 'CRITICAL';
  let possibilityLabel: TierExpansionScenario['possibilityLabel'] = '아웃바운드 한계';
  let estimatedWeeksLabel = '단독 불가 (조건완화·병행 필수)';

  if (expectedActiveHires >= 1.2) {
    possibilityLevel = 'HIGH';
    possibilityLabel = '충원 유력';
    const weeks = clamp(
      Math.round(baseWeeks / Math.min(1.4, Math.max(0.85, expectedActiveHires * 0.75))),
      4,
      14
    );
    estimatedWeeksLabel = `약 ${weeks}주`;
  } else if (expectedActiveHires >= 0.6) {
    possibilityLevel = 'MODERATE';
    possibilityLabel = '조건부 가능';
    const weeks = clamp(Math.round(Math.max(10, baseWeeks * 1.25)), 10, 15);
    estimatedWeeksLabel = `약 ${weeks}주`;
  } else if (
    expectedActiveHires >= 0.25 ||
    (Number.isFinite(weightedRequiredContacts) && weightedRequiredContacts <= combinedTotalPool)
  ) {
    possibilityLevel = 'LOW';
    possibilityLabel = '장기전 (보완 필요)';
    estimatedWeeksLabel = `최소 ${Math.max(16, baseWeeks)}주+`;
  }

  return {
    scope,
    label,
    tierSummary,
    combinedTotalPool,
    combinedActivePool,
    expectedActiveHires,
    activeHireProbability,
    weightedRequiredContacts,
    scopeScore,
    possibilityLevel,
    possibilityLabel,
    estimatedWeeksLabel,
  };
}

export function classifyCompositeDifficulty(compositeScore: number): SourcingDifficulty {
  if (compositeScore >= 240) return '하';
  if (compositeScore >= 165) return '중';
  if (compositeScore >= 80) return '상';
  if (compositeScore >= 30) return '극상';
  return '초극상';
}

export function computeTierExpansionAssessment(
  tiers: TierFunnelComputed[],
  baseWeeks: number
): TierExpansionAssessment {
  const t1 = tiers.slice(0, 1);
  const t12 = tiers.slice(0, 2);
  const t123 = tiers.slice(0, 3);

  const s1 = buildExpansionScenario('TIER_1', 'Tier 1 단독', '최적/즉시전력', t1, baseWeeks);
  const s12 = buildExpansionScenario(
    'TIER_1_2',
    'Tier 1 + Tier 2 확장',
    '인접/확장풀 병행',
    t12,
    baseWeeks
  );
  const s123 = buildExpansionScenario(
    'TIER_1_2_3',
    'Tier 1 + 2 + 3 확장',
    '전환풀까지 전면 확장',
    t123,
    baseWeeks
  );

  // Tier 1 단독 + Tier 1+2 확장 + Tier 1+2+3 확장 모두 합산 (총 300점 만점)
  const compositeScore = Number((s1.scopeScore + s12.scopeScore + s123.scopeScore).toFixed(1));
  const difficultyLevel = classifyCompositeDifficulty(compositeScore);

  let recommendedScope: TierExpansionAssessment['recommendedScope'] = 'EXTERNAL_REQUIRED';
  if (s1.possibilityLevel === 'HIGH') {
    recommendedScope = 'TIER_1';
  } else if (s12.possibilityLevel === 'HIGH' || s12.possibilityLevel === 'MODERATE') {
    recommendedScope = 'TIER_1_2';
  } else if (s123.possibilityLevel === 'HIGH' || s123.possibilityLevel === 'MODERATE') {
    recommendedScope = 'TIER_1_2_3';
  }

  const p1 = (s1.activeHireProbability * 100).toFixed(1);
  const p12 = (s12.activeHireProbability * 100).toFixed(1);
  const p123 = (s123.activeHireProbability * 100).toFixed(1);

  let headlineSummary = '';
  if (difficultyLevel === '하') {
    headlineSummary = `Tier 1 단독(${s1.scopeScore.toFixed(1)}점·${p1}%), Tier 1+2(${s12.scopeScore.toFixed(1)}점·${p12}%), Tier 1+2+3(${s123.scopeScore.toFixed(1)}점·${p123}%) 합산 ${compositeScore.toFixed(1)}/300점으로 Tier 1 중심의 안정적 단기 충원이 가능합니다.`;
  } else if (difficultyLevel === '중') {
    headlineSummary = `Tier 1 단독(${s1.scopeScore.toFixed(1)}점·${p1}%)은 다소 타이트하나 Tier 1+2(${s12.scopeScore.toFixed(1)}점·${p12}%) 및 Tier 3(${s123.scopeScore.toFixed(1)}점·${p123}%) 합산 ${compositeScore.toFixed(1)}/300점으로 확장 병행 시 안정권입니다.`;
  } else if (difficultyLevel === '상') {
    headlineSummary = `Tier 1 단독(${s1.scopeScore.toFixed(1)}점·${p1}%)은 협소하지만 Tier 1+2(${s12.scopeScore.toFixed(1)}점·${p12}%) → Tier 1+2+3(${s123.scopeScore.toFixed(1)}점·${p123}%) 합산 ${compositeScore.toFixed(1)}/300점으로 전 범위 확장 시 충원권에 진입합니다.`;
  } else if (difficultyLevel === '극상') {
    headlineSummary = `Tier 1(${s1.scopeScore.toFixed(1)}점·${p1}%), Tier 1+2(${s12.scopeScore.toFixed(1)}점·${p12}%), Tier 1+2+3(${s123.scopeScore.toFixed(1)}점·${p123}%) 합산 ${compositeScore.toFixed(1)}/300점으로 전면 확장해도 장기전(최소 16주+) 및 비활성 인재 설득이 필수입니다.`;
  } else {
    headlineSummary = `Tier 1(${s1.scopeScore.toFixed(1)}점·${p1}%), Tier 1+2(${s12.scopeScore.toFixed(1)}점·${p12}%), Tier 1+2+3(${s123.scopeScore.toFixed(1)}점·${p123}%) 합산 ${compositeScore.toFixed(1)}/300점으로 유효 풀 대비 필요 컨택이 과도해 스펙·어학·입지·처우 조건 재설계가 필수입니다.`;
  }

  return {
    scenarios: [s1, s12, s123],
    compositeScore,
    difficultyLevel,
    recommendedScope,
    headlineSummary,
  };
}

export function computePositionDiagnosis(
  diagnosis: PositionDiagnosis,
  tiers: TierFunnelComputed[]
): ComputedDiagnosis {
  const expansion = computeTierExpansionAssessment(tiers, diagnosis.estimatedWeeksToFill);
  const difficulty = expansion.difficultyLevel;
  const baseWeeks = Number.isFinite(diagnosis.estimatedWeeksToFill)
    ? diagnosis.estimatedWeeksToFill
    : 8;
  const [s1, s12, s123] = expansion.scenarios;

  if (difficulty === '초극상') {
    return {
      ...diagnosis,
      sourcingDifficulty: '초극상',
      estimatedWeeksToFill: Infinity,
      isInfiniteDuration: true,
      tier1RuleApplied: 'COMPOSITE_CRITICAL',
      tier1RuleNote: `Tier 1 단독(${s1.scopeScore.toFixed(1)}점) + Tier 1+2(${s12.scopeScore.toFixed(1)}점) + Tier 1+2+3(${s123.scopeScore.toFixed(1)}점) 합산 ${expansion.compositeScore.toFixed(1)}/300점(<30점)으로 전면 확장 시에도 유효 풀(${s123.combinedTotalPool.toLocaleString('ko-KR')}명) 대비 필요 컨택(${formatCount(s123.weightedRequiredContacts)})이 과도합니다.`,
      expansion,
    };
  }

  if (difficulty === '극상') {
    const minWeeks = Math.max(16, baseWeeks);
    return {
      ...diagnosis,
      sourcingDifficulty: '극상',
      estimatedWeeksToFill: minWeeks,
      isInfiniteDuration: false,
      tier1RuleApplied: 'COMPOSITE_EXTREME',
      tier1RuleNote: `Tier 1 단독(${s1.scopeScore.toFixed(1)}점) + Tier 1+2(${s12.scopeScore.toFixed(1)}점) + Tier 1+2+3(${s123.scopeScore.toFixed(1)}점) 합산 ${expansion.compositeScore.toFixed(1)}/300점(30~79점)으로 Tier 3까지 전면 확장해도 장기전(최소 ${minWeeks}주+)이 예상됩니다.`,
      expansion,
    };
  }

  const adjustedWeeks =
    difficulty === '상'
      ? clamp(Math.round(Math.max(10, baseWeeks * 1.2)), 10, 15)
      : difficulty === '중'
        ? clamp(Math.round(baseWeeks), 6, 11)
        : clamp(Math.round(baseWeeks * 0.8), 3, 7);

  return {
    ...diagnosis,
    sourcingDifficulty: difficulty,
    estimatedWeeksToFill: adjustedWeeks,
    isInfiniteDuration: false,
    tier1RuleApplied: 'STANDARD',
    tier1RuleNote: null,
    expansion,
  };
}

export function formatDurationLabel(diagnosis: ComputedDiagnosis): string {
  if (diagnosis.isInfiniteDuration || !Number.isFinite(diagnosis.estimatedWeeksToFill)) {
    return 'Infinite';
  }
  if (diagnosis.sourcingDifficulty === '극상' || diagnosis.tier1RuleApplied === 'COMPOSITE_EXTREME') {
    return `최소 ${diagnosis.estimatedWeeksToFill}주+`;
  }
  return `약 ${diagnosis.estimatedWeeksToFill}주`;
}

export interface SourcingChannelTip {
  channel: string;
  tactic: string;
}

export interface ExecutionStrategy {
  priorityOrder: string;
  sourcingChannels: SourcingChannelTip[];
  outreachMessageTips: string[];
  interviewCoachingTips: string[];
  offerNegotiationPoints: string[];
}

export interface HeadhuntingAnalysis {
  id: string;
  createdAt: string;
  companyName: string;
  positionTitle: string;
  industry: string;
  jobCategory: JobCategory;
  languageLevel: LanguageRequirementLevel;
  languageEvidence?: string;
  rawCompanyInput: string;
  rawJdInput: string;
  company: CompanyAttractivenessInput;
  diagnosis: PositionDiagnosis;
  scorecard: ScorecardDimension[];
  tiers: TierFunnelInput[];
  strategy: ExecutionStrategy;
}

export function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

export function computeCompanyAttractiveness(
  input: CompanyAttractivenessInput
): CompanyAttractivenessComputed {
  const adjustedBaseScore = clamp(Math.round(input.adjustedBaseScore), 0, 100);
  const blindMeta = BLIND_TIER_META[input.blindTier] ?? BLIND_TIER_META.AVERAGE;
  const blindCoefficient = blindMeta.coefficient;

  const locationTier: LocationTier = LOCATION_TIER_META[input.locationTier]
    ? input.locationTier
    : 'L3';
  const locationCoefficient = getLocationCoefficient(input.grade, locationTier);
  const locationPreferenceNote = getLocationPreferenceNote(
    input.grade,
    locationTier,
    locationCoefficient
  );

  const cIndex = Number(
    ((adjustedBaseScore / 75) * blindCoefficient * locationCoefficient).toFixed(3)
  );

  let cIndexTierLabel: CompanyAttractivenessComputed['cIndexTierLabel'] = '보통/설득 필요';
  if (cIndex >= 1.25) {
    cIndexTierLabel = '최상위 매력도';
  } else if (cIndex >= 1.0) {
    cIndexTierLabel = '시장 표준 이상';
  } else if (cIndex >= 0.75) {
    cIndexTierLabel = '보통/설득 필요';
  } else {
    cIndexTierLabel = '고난이도 설득 필요';
  }

  return {
    ...input,
    locationTier,
    locationDetail: input.locationDetail || LOCATION_TIER_META[locationTier].examples,
    adjustedBaseScore,
    blindCoefficient,
    locationCoefficient,
    locationPreferenceNote,
    cIndex,
    cIndexTierLabel,
  };
}

export function computeTierFunnel(
  input: TierFunnelInput,
  cIndex: number,
  targetGrade: CompanyGrade,
  jobCategory: JobCategory = 'TECH_DEV',
  languageLevel: LanguageRequirementLevel = 'E'
): TierFunnelComputed {
  const totalPool = Math.max(0, Math.round(input.totalPool));
  const activeRate = clamp(input.activeRate, 0, 1);
  const pContactToChat = clamp(input.pContactToChat, 0, 1);
  const pChatToRecommend = clamp(input.pChatToRecommend, 0, 1);
  const pDocAndFirstPass = clamp(input.pDocAndFirstPass, 0, 1);
  const pFinalPass = clamp(input.pFinalPass, 0, 1);
  const pBaseOfferAccept = clamp(input.pBaseOfferAccept, 0, 1);

  const sourceGrade: CompanyGrade = COMPANY_GRADE_META[input.candidateSourceGrade]
    ? input.candidateSourceGrade
    : targetGrade;
  const mobility = computeGradeMobility(targetGrade, sourceGrade);

  const validLangLevel: LanguageRequirementLevel = LANGUAGE_REQUIREMENT_META[languageLevel]
    ? languageLevel
    : 'E';
  const languagePassRate = getLanguagePassRate(validLangLevel, sourceGrade, jobCategory);
  const languageFunnelMultiplier = getLanguageFunnelMultiplier(validLangLevel, languagePassRate);
  const languageQualifiedPool =
    validLangLevel === 'E'
      ? totalPool
      : totalPool > 0
        ? Math.max(1, Math.round(totalPool * languagePassRate))
        : 0;

  const effectiveActiveRate = clamp(activeRate * mobility.activeRateMultiplier, 0.005, 0.95);
  const activePool = Math.max(0, Math.round(languageQualifiedPool * effectiveActiveRate));

  const effectiveContactToChat = clamp(
    pContactToChat * mobility.responseRateMultiplier,
    0.0005,
    0.95
  );

  const pBaseRecommendPerContact = clamp(pContactToChat * pChatToRecommend, 0, 1);

  // Formula 3.1 + 현재직사 대비 타겟기업 등급 이동 보정 + 어학 조건 스크리닝 보정
  const pRecommendPerContact = Math.min(
    0.95,
    clamp(
      effectiveContactToChat *
        pChatToRecommend *
        mobility.chatRecommendMultiplier *
        languageFunnelMultiplier *
        cIndex,
      0,
      1
    )
  );

  // P_수락,보정 = min(0.95, P(기본 오퍼 수락) × C_index)
  const pAcceptAdjusted = Math.min(0.95, clamp(pBaseOfferAccept * cIndex, 0, 1));

  // P_합격 = P(서류·1차 통과) × P(최종 면접 합격)
  const pPass = clamp(pDocAndFirstPass * pFinalPass, 0, 1);

  // Formula 3.2:
  // P(입사 | 추천) = P_합격 × P_수락,보정
  const pHireGivenRecommend = clamp(pPass * pAcceptAdjusted, 0, 1);

  // P_hire (컨택 1명당 최종 입사 확률) = P_추천/컨택 × P_합격 × P_수락,보정
  const pHirePerContact = clamp(pRecommendPerContact * pPass * pAcceptAdjusted, 0, 1);

  const requiredContacts = pHirePerContact > 0 ? 1 / pHirePerContact : Infinity;
  const requiredRecommends = pHireGivenRecommend > 0 ? 1 / pHireGivenRecommend : Infinity;

  const poolCoverageRatio =
    Number.isFinite(requiredContacts) && requiredContacts > 0
      ? activePool / requiredContacts
      : 0;

  let poolStatus: PoolStatus = 'DEPLETION_RISK';
  if (poolCoverageRatio >= 1.5) {
    poolStatus = 'SUFFICIENT';
  } else if (poolCoverageRatio >= 0.95) {
    poolStatus = 'TIGHT';
  }

  return {
    ...input,
    candidateSourceGrade: sourceGrade,
    languageLevel: validLangLevel,
    languagePassRate,
    languageQualifiedPool,
    languageFunnelMultiplier,
    totalPool,
    activeRate,
    effectiveActiveRate,
    activeRateMultiplier: mobility.activeRateMultiplier,
    pContactToChat,
    effectiveContactToChat,
    responseRateMultiplier: mobility.responseRateMultiplier,
    chatRecommendMultiplier: mobility.chatRecommendMultiplier,
    pChatToRecommend,
    pDocAndFirstPass,
    pFinalPass,
    pBaseOfferAccept,
    activePool,
    gradeMobilityMultiplier: mobility.multiplier,
    gradeMobilityDirection: mobility.direction,
    gradeMobilityLabel: mobility.label,
    gradeMobilityShortLabel: mobility.shortLabel,
    gradeRankDiff: mobility.rankDiff,
    pBaseRecommendPerContact,
    pRecommendPerContact,
    pAcceptAdjusted,
    pPass,
    pHireGivenRecommend,
    pHirePerContact,
    requiredContacts,
    requiredRecommends,
    poolCoverageRatio,
    poolStatus,
  };
}

export function formatPct(val: number, decimals = 1): string {
  if (!Number.isFinite(val)) return '0.0%';
  const pct = val * 100;
  if (pct > 0 && pct < 0.05) {
    return `${pct.toFixed(3)}%`;
  }
  if (pct > 0 && pct < 1 && decimals < 2) {
    return `${pct.toFixed(2)}%`;
  }
  return `${pct.toFixed(decimals)}%`;
}

export function formatCount(val: number): string {
  if (!Number.isFinite(val)) return '∞';
  return `${Math.ceil(val).toLocaleString('ko-KR')}명`;
}

export function generateMarkdownReport(analysis: HeadhuntingAnalysis): string {
  const company = computeCompanyAttractiveness(analysis.company);
  const jobCategory: JobCategory = analysis.jobCategory ?? 'TECH_DEV';
  const languageLevel: LanguageRequirementLevel = analysis.languageLevel ?? 'E';
  const tiers = analysis.tiers.map((t) =>
    computeTierFunnel(t, company.cIndex, company.grade, jobCategory, languageLevel)
  );
  const computedDiagnosis = computePositionDiagnosis(analysis.diagnosis, tiers);
  const gradeMeta = COMPANY_GRADE_META[company.grade];
  const blindMeta = BLIND_TIER_META[company.blindTier];
  const locationMeta = LOCATION_TIER_META[company.locationTier];
  const jobMeta = JOB_CATEGORY_META[jobCategory];
  const langMeta = LANGUAGE_REQUIREMENT_META[languageLevel];

  const totalPoolSum = tiers.reduce((acc, t) => acc + t.totalPool, 0);
  const qualifiedPoolSum = tiers.reduce((acc, t) => acc + t.languageQualifiedPool, 0);
  const activePoolSum = tiers.reduce((acc, t) => acc + t.activePool, 0);

  const lines: string[] = [];
  lines.push(`# [${analysis.companyName}] ${analysis.positionTitle} — 채용 시장성 및 입사 확률 분석 리포트`);
  lines.push(`- 산업군: ${analysis.industry}`);
  lines.push(`- 직무군 기준: ${jobMeta.label} (${jobMeta.recommendPer100Label})`);
  lines.push(
    `- JD 어학 조건: ${langMeta.label}${analysis.languageEvidence ? ` (${analysis.languageEvidence})` : ''}`
  );
  lines.push(`- 근무 위치: ${locationMeta.label} (${company.locationDetail})`);
  lines.push(`- 분석 일시: ${new Date(analysis.createdAt).toLocaleString('ko-KR')}`);
  lines.push('');
  lines.push('## 1. 기업 매력도 (C_index) 산출 내역');
  lines.push(`- **기업 분류:** ${gradeMeta.label} (${gradeMeta.criteria})`);
  lines.push(`- **기본 등급 점수:** ${company.rawGradeScore}점 → **조정된 기본 매력도 점수:** ${company.adjustedBaseScore}점 / 100점`);
  if (company.adjustments.length > 0) {
    lines.push('- **가감점 보정 항목:**');
    for (const adj of company.adjustments) {
      const sign = adj.delta >= 0 ? `+${adj.delta}` : `${adj.delta}`;
      lines.push(`  - ${adj.label} (${sign}점): ${adj.reason}`);
    }
  }
  lines.push(`- **블라인드 평판 계수:** ${blindMeta.label} — ${company.blindEvidence}`);
  lines.push(
    `- **근무 위치 보정 계수:** ${locationMeta.label} (×${company.locationCoefficient.toFixed(2)}) — ${company.locationPreferenceNote}`
  );
  lines.push(
    `- **최종 C_index:** (${company.adjustedBaseScore} / 75) × ${company.blindCoefficient.toFixed(2)} × ${company.locationCoefficient.toFixed(2)} = **${company.cIndex.toFixed(2)}** (${company.cIndexTierLabel})`
  );
  lines.push(`- **종합 해석:** ${company.cIndexRationale}`);
  lines.push('');
  lines.push('## 2. 포지션 핵심 진단');
  lines.push(
    `- **종합 소싱 난이도:** ${computedDiagnosis.sourcingDifficulty} (Tier 1~3 합산 ${computedDiagnosis.expansion.compositeScore.toFixed(1)}/300점 · 예상 소요 기간: ${formatDurationLabel(computedDiagnosis)})`
  );
  if (computedDiagnosis.tier1RuleNote) {
    lines.push(`- **합산 임계 판정:** ${computedDiagnosis.tier1RuleNote}`);
  }
  lines.push(`- **Tier 1 단독 + Tier 1+2 + Tier 1+2+3 합산 평가:** ${computedDiagnosis.expansion.headlineSummary}`);
  computedDiagnosis.expansion.scenarios.forEach((sc) => {
    lines.push(
      `  - ${sc.label}: 점수 ${sc.scopeScore.toFixed(1)}/100점 · Active ${sc.combinedActivePool.toLocaleString('ko-KR')}명 · 기대 채용 ${sc.expectedActiveHires.toFixed(2)}명 · 성공 확률 ${(sc.activeHireProbability * 100).toFixed(1)}% (${sc.possibilityLabel} / ${sc.estimatedWeeksLabel})`
    );
  });
  lines.push(`- **난이도 근거:** ${computedDiagnosis.sourcingDifficultyReason}`);
  lines.push('- **핵심 요구역량:**');
  computedDiagnosis.coreRequirements.forEach((req) => lines.push(`  - ${req}`));
  lines.push('- **주요 병목 지점:**');
  computedDiagnosis.bottlenecks.forEach((b) => lines.push(`  - ${b}`));
  lines.push('');
  lines.push('## 3. Tier별 후보자 풀 규모 및 Active Pool');
  lines.push(`| Tier | 주요 현재직사 | 이동 방향 | 어학 충족률 | 어학 충족 풀 (전체) | 실질 이직의향률 | 실질 Active Pool | 풀 충족 상태 |`);
  lines.push(`|---|---|---|---:|---:|---:|---:|---|`);
  tiers.forEach((t) => {
    const statusText =
      t.poolStatus === 'SUFFICIENT'
        ? '충분'
        : t.poolStatus === 'TIGHT'
          ? '여유 부족(타이트)'
          : '풀 고갈 위험';
    lines.push(
      `| ${t.tier} (${t.subtitle}) | ${COMPANY_GRADE_META[t.candidateSourceGrade].shortLabel} | ${t.gradeMobilityLabel} | ${formatPct(t.languagePassRate, 0)} | ${t.languageQualifiedPool.toLocaleString('ko-KR')}명 (${t.totalPool.toLocaleString('ko-KR')}명) | ${formatPct(t.effectiveActiveRate, 1)} | ${t.activePool.toLocaleString('ko-KR')}명 | ${statusText} (${t.poolCoverageRatio.toFixed(1)}x) |`
    );
  });
  lines.push(
    `- **합계:** 전체 유효 풀 ${totalPoolSum.toLocaleString('ko-KR')}명 / 어학 충족 풀 ${qualifiedPoolSum.toLocaleString('ko-KR')}명 / 실질 Active Pool ${activePoolSum.toLocaleString('ko-KR')}명`
  );
  lines.push('');
  lines.push('## 4. Tier별 단계별 전환율 및 최종 입사 확률 표');
  lines.push(
    `| Tier | 현재직사→타겟 보정 | 보정 응답률 | 컨택→추천 (보정) | 서류·면접 합격률 | 오퍼 수락률 (보정) | 추천 1명당 입사확률 | 컨택 1명당 입사확률 | 필요 추천 수 | 필요 컨택 수 |`
  );
  lines.push(`|---|---|---:|---:|---:|---:|---:|---:|---:|---:|`);
  tiers.forEach((t) => {
    lines.push(
      `| ${t.tier} | ${t.gradeMobilityShortLabel} | ${formatPct(t.effectiveContactToChat, 2)} | ${formatPct(t.pRecommendPerContact, 2)} | ${formatPct(t.pPass, 1)} | ${formatPct(t.pAcceptAdjusted, 1)} | ${formatPct(t.pHireGivenRecommend, 2)} | ${formatPct(t.pHirePerContact, 2)} | ${formatCount(t.requiredRecommends)} | ${formatCount(t.requiredContacts)} |`
    );
  });
  lines.push('');
  lines.push('## 5. 후보자 스코어카드 (100점 만점 기준)');
  analysis.scorecard.forEach((dim, idx) => {
    lines.push(`### ${idx + 1}. ${dim.title} (${dim.maxPoints}점)`);
    lines.push(`- ${dim.description}`);
    lines.push(`- 평가 기준: ${dim.evaluationCriteria.join(' / ')}`);
    lines.push(`- 주의 시그널: ${dim.redFlags.join(' / ')}`);
  });
  lines.push('');
  lines.push('## 6. 실무 실행 전략');
  lines.push(`- **공략 우선순위:** ${analysis.strategy.priorityOrder}`);
  lines.push('- **핵심 소싱 채널 및 전술:**');
  analysis.strategy.sourcingChannels.forEach((ch) => lines.push(`  - **${ch.channel}:** ${ch.tactic}`));
  lines.push('- **아웃바운드 메시지 팁:**');
  analysis.strategy.outreachMessageTips.forEach((tip) => lines.push(`  - ${tip}`));
  lines.push('- **면접 코칭 포인트:**');
  analysis.strategy.interviewCoachingTips.forEach((tip) => lines.push(`  - ${tip}`));
  lines.push('- **오퍼 협상 및 클로징 포인트:**');
  analysis.strategy.offerNegotiationPoints.forEach((tip) => lines.push(`  - ${tip}`));

  return lines.join('\n');
}
