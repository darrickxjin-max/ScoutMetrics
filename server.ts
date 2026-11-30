import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  JOB_CATEGORY_META,
  clamp,
  type BlindRatingTier,
  type CompanyGrade,
  type HeadhuntingAnalysis,
  type JobCategory,
  type LanguageRequirementLevel,
  type LocationTier,
  type ScorecardDimension,
  type SourcingDifficulty,
  type TierFunnelInput,
} from './src/lib/headhuntingMath.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
let hydrogenCooldownUntil = 0;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY 환경변수가 설정되지 않았습니다. Settings > Secrets 패널에서 확인해 주세요.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_INSTRUCTION = `당신은 대한민국 헤드헌팅 및 채용 시장 분석 실무 전문가입니다.
사용자가 제공한 [기업 소개]와 [JD(직무기술서)]를 바탕으로, 아래의 고정 프레임워크를 엄격히 준수하여 정량적·정성적 분석 JSON 데이터를 생성하십시오.

1. 기업 매력도 지수 (C_index) 입력값 산출:
- 기업 분류(grade):
  - 'A' (대기업/빅테크, 매출 1조 이상): 기본 점수 90~100
  - 'B' (중견기업/유니콘, 매출 1,000억~1조 미만): 기본 점수 75~85
  - 'C' (일반 중소기업, 매출 1,000억 미만 전통 기업): 기본 점수 45~60
  - 'D1' (후기 기술스타트업, 시리즈 C 이상/IPO 추진/매출 300억 이상): 기본 점수 70~80
  - 'D2' (초·중기 기술스타트업, 시리즈 A~B/매출 300억 미만): 기본 점수 45~65
- 보정 규칙: 대형 투자사, 글로벌 빅테크 파트너십, 엔터프라이즈 레퍼런스, IPO 모멘텀 등은 가점(+). 현금흐름 악화, 비현실적 스펙, 주 5일 출근/과도한 업무강도 등은 감점(-). adjustedBaseScore는 rawGradeScore + 가감점 합계로 계산하며 반드시 0~100 범위로 산출.
  ※ 중요: 근무 위치(지역)에 따른 선호도 가감점은 별도의 locationTier 보정 계수로 계산되므로, adjustments 항목에 근무 위치(강남/판교/경기/지방 등) 점수를 중복으로 가감하지 마십시오.
- 블라인드 평판 등급(blindTier):
  - 'EXCELLENT' (평점 3.8 이상 / 긍정 우세 → ×1.15)
  - 'AVERAGE' (평점 3.0~3.7 또는 리뷰 부족/표본 부족 → ×1.00)
  - 'CAUTION' (평점 2.5~2.9 / 잦은 퇴사, 운영/보상 불만 → ×0.75)
  - 'DANGER' (평점 2.4 이하 / 임금체불, 갑질, 구조조정 등 치명적 이슈 → ×0.40)
- 근무 위치 등급(locationTier) — 대한민국 채용 시장 입지 선호도 규칙:
  - 'L1' (1순위 · 강남/역삼/선릉/삼성/서초 등 핵심 테크 허브): 최상 선호
  - 'L2' (2순위 · 판교 테크노밸리/분당 IT 클러스터): 우수 선호
  - 'L3' (3순위 · 기타 서울 지역: 성수/여의도/광화문/을지로/마곡/구로/가산 등): 서울권 양호
  - 'L4' (4순위 · 경기도: 판교 제외 수원/용인/화성/안산/평택/이천/일산 등): 대기업(A)은 예외적으로 선호도가 높으나, 스타트업(D1/D2)은 판교 이하로 선호도가 거의 0에 가까움
  - 'L5' (5순위 · 이외 지역 / 비수도권 지방): 전반적으로 선호도가 매우 낮아 소싱 및 입사확률이 극도로 낮음 (스타트업은 사실상 0에 수렴)
  - locationDetail에는 입력 텍스트에서 파악된 구체적 근무지(예: "서울시 강남구 역삼동", "경기도 성남시 판교")를 기재하십시오. (명시되지 않은 경우 문맥상 추정 또는 "근무지 미기재 (서울권 추정)"으로 표기)

2. 후보자 스코어카드 (100점 만점, 5개 영역 고정 배점):
- 1) jobCompetency: 직무·역량 적합도 (maxPoints: 30)
- 2) executionAndComm: 커뮤니케이션·실행·현장 적합도 (maxPoints: 25)
- 3) domainProblemSolving: 도메인·문제해결 역량 (maxPoints: 15)
- 4) cultureFit: 조직·문화 적합도 (maxPoints: 15)
- 5) compAndMotivation: 보상·커리어 동기 (maxPoints: 15)

3. 직무군(jobCategory) 분류 및 Tier별 후보자 풀·전환율 추정 (한국 채용 시장 실무 기준):
- JD의 직무 성격을 분석해 반드시 아래 4개 직무군(jobCategory) 중 하나로 분류하고, 컨택 시 응답률(pContactToChat)을 실무 기준에 맞춰 설정하십시오:
  - 'TECH_DEV' (기술개발: SW/AI/MLOps/데이터/플랫폼/HW 엔지니어링·연구개발): **컨택 응답률 1~2% (0.01 ~ 0.02, 기준 0.015)**, 응답 후 추천 진행률 30~35%
  - 'TECH_SUPPORT' (기술지원: SE/FAE/솔루션 아키텍트/Pre-sales/기술CSM/인프라·필드 기술지원): **컨택 응답률 3% (0.025 ~ 0.035, 기준 0.03)**, 응답 후 추천 진행률 32~38%
  - 'GENERAL_OPS_MKT' (일반 관리·운영·마케팅: HR/재무/법무/경영기획/사업운영/CS/브랜드·퍼포먼스 마케팅 등): **컨택 응답률 9% (0.08 ~ 0.10, 기준 0.09)**, 응답 후 추천 진행률 40~46%
  - 'SALES' (영업: B2B/B2C 세일즈, 해외영업, 사업개발 BD, 어카운트 이그제큐티브): **컨택 응답률 5% (0.045 ~ 0.055, 기준 0.05)**, 응답 후 추천 진행률 30~35%
- 반드시 'Tier 1' (최적/즉시전력), 'Tier 2' (인접/확장풀), 'Tier 3' (보조/전환풀) 3개 항목을 생성.
- candidateSourceGrade: 각 Tier 후보자들이 현재 재직 중인 주력 기업 등급 ('A' 대기업/빅테크, 'B' 중견/유니콘, 'D1' 후기 스타트업, 'D2' 초·중기 스타트업, 'C' 일반 중소기업).
  ※ 참고: 타겟 기업보다 상위 등급 기업에 재직 중인 후보자를 컨택하는 하향 이동일수록 이직의향률과 컨택 응답률(기준 대비 50% 이상 하향)이 모두 크게 떨어지고, 상향 이동일수록 응답률·추천율이 상승합니다(이 보정은 수식 엔진이 자동 적용하므로 activeRate·pContactToChat·pChatToRecommend는 순수 직무군 기본치로 추정하십시오).
- totalPool: 대한민국 내 해당 직무·도메인 조건에 부합하는 유효 현직자 수(정수, 어학 필터링 적용 전 기본 직무 풀 규모).
- activeRate: 이직 의향률 (0.05 ~ 0.60 사이의 소수, 예: 0.22).
- pContactToChat는 반드시 해당 jobCategory의 실무 응답률 기준(기술개발 1~2%, 기술지원 3%, 관리·운영/마케팅 9%, 영업 5%) 범위 내로 설정하십시오.
- pDocAndFirstPass: 서류·1차 통과율 (0.20 ~ 0.85 사이 소수).
- pFinalPass: 최종 면접 합격률 (0.20 ~ 0.80 사이 소수).
- pBaseOfferAccept: 기본 오퍼 수락률 (0.35 ~ 0.90 사이 소수).
- 주의: 근무 위치(특히 스타트업 L4/L5 등) 및 하향 이동에 따른 풀 고갈 위험과 멀티채널/인바운드 병행 전략을 diagnosis 및 strategy에 구체적으로 반영하십시오.

4. JD 어학 조건(languageLevel) 판별 (5단계):
- JD의 자격 요건·우대 사항·주요 업무에서 요구하는 외국어(주로 영어) 어학 수준을 아래 5단계 중 하나로 분류하고 근거(languageEvidence)를 요약하십시오.
  - 'A': 원어민급 (Bilingual, Native 수준 구사, 글로벌 본사/임원 직보 및 네이티브 프레젠테이션)
  - 'B': 유창함 (비즈니스 영어 능통 필수, 영문 계약·대면 협상·글로벌 고객/파트너 리딩)
  - 'C': 영어로 소통이 가능한 수준 (영어 회화·정기 미팅·실무 커뮤니케이션 가능)
  - 'D': 문서 해독 가능 수준 (영문 기술문서·스펙·리포트 독해 및 기본 이메일 작성)
  - 'E': 조건 없음 (별도 외국어 요건 미기재)
  ※ 참고: 어학 조건(A~D) 충족률은 후보자의 현재직사 등급(A 대기업이 B 이상 충족률 최상, 하위 기업일수록 하락) 및 직무군(영업·관리운영/마케팅 높음, 기술개발 중간, 기술지원 낮음)에 따라 수식 엔진이 자동 반영합니다.

모든 텍스트는 실무 헤드헌터가 바로 고객사 브리핑 및 소싱 전략에 활용할 수 있는 구체적이고 전문적인 한국어로 작성하십시오.`;

const ANALYSIS_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    companyName: { type: Type.STRING },
    positionTitle: { type: Type.STRING },
    industry: { type: Type.STRING },
    jobCategory: {
      type: Type.STRING,
      enum: ['TECH_DEV', 'TECH_SUPPORT', 'GENERAL_OPS_MKT', 'SALES'],
    },
    languageLevel: {
      type: Type.STRING,
      enum: ['A', 'B', 'C', 'D', 'E'],
    },
    languageEvidence: { type: Type.STRING },
    company: {
      type: Type.OBJECT,
      properties: {
        grade: { type: Type.STRING, enum: ['A', 'B', 'C', 'D1', 'D2'] },
        rawGradeScore: { type: Type.NUMBER },
        adjustments: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              label: { type: Type.STRING },
              delta: { type: Type.NUMBER },
              reason: { type: Type.STRING },
            },
            required: ['label', 'delta', 'reason'],
          },
        },
        adjustedBaseScore: { type: Type.NUMBER },
        blindTier: { type: Type.STRING, enum: ['EXCELLENT', 'AVERAGE', 'CAUTION', 'DANGER'] },
        blindEvidence: { type: Type.STRING },
        locationTier: { type: Type.STRING, enum: ['L1', 'L2', 'L3', 'L4', 'L5'] },
        locationDetail: { type: Type.STRING },
        cIndexRationale: { type: Type.STRING },
      },
      required: [
        'grade',
        'rawGradeScore',
        'adjustments',
        'adjustedBaseScore',
        'blindTier',
        'blindEvidence',
        'locationTier',
        'locationDetail',
        'cIndexRationale',
      ],
    },
    diagnosis: {
      type: Type.OBJECT,
      properties: {
        coreRequirements: { type: Type.ARRAY, items: { type: Type.STRING } },
        bottlenecks: { type: Type.ARRAY, items: { type: Type.STRING } },
        sourcingDifficulty: { type: Type.STRING, enum: ['초극상', '극상', '상', '중', '하'] },
        sourcingDifficultyReason: { type: Type.STRING },
        estimatedWeeksToFill: { type: Type.NUMBER },
      },
      required: [
        'coreRequirements',
        'bottlenecks',
        'sourcingDifficulty',
        'sourcingDifficultyReason',
        'estimatedWeeksToFill',
      ],
    },
    scorecard: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          key: {
            type: Type.STRING,
            enum: [
              'jobCompetency',
              'executionAndComm',
              'domainProblemSolving',
              'cultureFit',
              'compAndMotivation',
            ],
          },
          title: { type: Type.STRING },
          maxPoints: { type: Type.NUMBER },
          description: { type: Type.STRING },
          evaluationCriteria: { type: Type.ARRAY, items: { type: Type.STRING } },
          redFlags: { type: Type.ARRAY, items: { type: Type.STRING } },
          targetBaselinePoints: { type: Type.NUMBER },
        },
        required: [
          'key',
          'title',
          'maxPoints',
          'description',
          'evaluationCriteria',
          'redFlags',
          'targetBaselinePoints',
        ],
      },
    },
    tiers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          tier: { type: Type.STRING, enum: ['Tier 1', 'Tier 2', 'Tier 3'] },
          subtitle: { type: Type.STRING },
          personaDefinition: { type: Type.STRING },
          candidateSourceGrade: { type: Type.STRING, enum: ['A', 'B', 'C', 'D1', 'D2'] },
          totalPool: { type: Type.NUMBER },
          activeRate: { type: Type.NUMBER },
          pContactToChat: { type: Type.NUMBER },
          pChatToRecommend: { type: Type.NUMBER },
          pDocAndFirstPass: { type: Type.NUMBER },
          pFinalPass: { type: Type.NUMBER },
          pBaseOfferAccept: { type: Type.NUMBER },
        },
        required: [
          'tier',
          'subtitle',
          'personaDefinition',
          'candidateSourceGrade',
          'totalPool',
          'activeRate',
          'pContactToChat',
          'pChatToRecommend',
          'pDocAndFirstPass',
          'pFinalPass',
          'pBaseOfferAccept',
        ],
      },
    },
    strategy: {
      type: Type.OBJECT,
      properties: {
        priorityOrder: { type: Type.STRING },
        sourcingChannels: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              channel: { type: Type.STRING },
              tactic: { type: Type.STRING },
            },
            required: ['channel', 'tactic'],
          },
        },
        outreachMessageTips: { type: Type.ARRAY, items: { type: Type.STRING } },
        interviewCoachingTips: { type: Type.ARRAY, items: { type: Type.STRING } },
        offerNegotiationPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: [
        'priorityOrder',
        'sourcingChannels',
        'outreachMessageTips',
        'interviewCoachingTips',
        'offerNegotiationPoints',
      ],
    },
  },
  required: [
    'companyName',
    'positionTitle',
    'industry',
    'jobCategory',
    'languageLevel',
    'languageEvidence',
    'company',
    'diagnosis',
    'scorecard',
    'tiers',
    'strategy',
  ],
};

const SCORECARD_DEFAULTS: Array<{
  key: ScorecardDimension['key'];
  title: string;
  maxPoints: number;
}> = [
  { key: 'jobCompetency', title: '직무·역량 적합도', maxPoints: 30 },
  { key: 'executionAndComm', title: '커뮤니케이션·실행·현장 적합도', maxPoints: 25 },
  { key: 'domainProblemSolving', title: '도메인·문제해결 역량', maxPoints: 15 },
  { key: 'cultureFit', title: '조직·문화 적합도', maxPoints: 15 },
  { key: 'compAndMotivation', title: '보상·커리어 동기', maxPoints: 15 },
];

const VALID_GRADES = new Set<CompanyGrade>(['A', 'B', 'C', 'D1', 'D2']);
const VALID_BLIND = new Set<BlindRatingTier>(['EXCELLENT', 'AVERAGE', 'CAUTION', 'DANGER']);
const VALID_LOCATION = new Set<LocationTier>(['L1', 'L2', 'L3', 'L4', 'L5']);
const VALID_JOB_CATEGORIES = new Set<JobCategory>([
  'TECH_DEV',
  'TECH_SUPPORT',
  'GENERAL_OPS_MKT',
  'SALES',
]);
const VALID_LANGUAGE_LEVELS = new Set<LanguageRequirementLevel>(['A', 'B', 'C', 'D', 'E']);
const VALID_DIFF = new Set<SourcingDifficulty>(['초극상', '극상', '상', '중', '하']);

function normalizeAnalysisResponse(
  raw: Record<string, unknown>,
  rawCompanyInput: string,
  rawJdInput: string,
  overrideGrade?: CompanyGrade,
  overrideBlindTier?: BlindRatingTier,
  overrideLocationTier?: LocationTier,
  overrideJobCategory?: JobCategory,
  overrideLanguageLevel?: LanguageRequirementLevel
): HeadhuntingAnalysis {
  const jobCandidate = overrideJobCategory || (raw.jobCategory as JobCategory);
  const jobCategory: JobCategory = VALID_JOB_CATEGORIES.has(jobCandidate) ? jobCandidate : 'TECH_DEV';
  const langCandidate = overrideLanguageLevel || (raw.languageLevel as LanguageRequirementLevel);
  const languageLevel: LanguageRequirementLevel = VALID_LANGUAGE_LEVELS.has(langCandidate)
    ? langCandidate
    : 'E';
  const languageEvidence = String(
    raw.languageEvidence ??
      (languageLevel === 'E' ? 'JD 내 별도 외국어 어학 조건 미기재' : 'JD 내 외국어 역량 요구사항 반영')
  );
  const jobMeta = JOB_CATEGORY_META[jobCategory];
  const companyRaw = (raw.company ?? {}) as Record<string, unknown>;
  const gradeCandidate = overrideGrade || (companyRaw.grade as CompanyGrade);
  const grade: CompanyGrade = VALID_GRADES.has(gradeCandidate) ? gradeCandidate : 'D1';

  const blindCandidate = overrideBlindTier || (companyRaw.blindTier as BlindRatingTier);
  const blindTier: BlindRatingTier = VALID_BLIND.has(blindCandidate) ? blindCandidate : 'AVERAGE';

  const locCandidate = overrideLocationTier || (companyRaw.locationTier as LocationTier);
  const locationTier: LocationTier = VALID_LOCATION.has(locCandidate) ? locCandidate : 'L3';

  const rawGradeScore = clamp(Number(companyRaw.rawGradeScore ?? 75), 0, 100);
  const adjustments = Array.isArray(companyRaw.adjustments)
    ? companyRaw.adjustments.slice(0, 6).map((item) => {
        const obj = (item ?? {}) as Record<string, unknown>;
        return {
          label: String(obj.label ?? '보정 항목'),
          delta: clamp(Math.round(Number(obj.delta ?? 0)), -30, 30),
          reason: String(obj.reason ?? ''),
        };
      })
    : [];

  const computedAdjusted = clamp(
    Math.round(
      Number(companyRaw.adjustedBaseScore ?? rawGradeScore + adjustments.reduce((s, a) => s + a.delta, 0))
    ),
    0,
    100
  );

  const rawScorecard = Array.isArray(raw.scorecard) ? raw.scorecard : [];
  const scorecard: ScorecardDimension[] = SCORECARD_DEFAULTS.map((def) => {
    const matched = rawScorecard.find(
      (item) => item && typeof item === 'object' && (item as Record<string, unknown>).key === def.key
    ) as Record<string, unknown> | undefined;

    return {
      key: def.key,
      title: def.title,
      maxPoints: def.maxPoints,
      description: String(matched?.description ?? `${def.title} 핵심 평가 영역`),
      evaluationCriteria: Array.isArray(matched?.evaluationCriteria)
        ? matched.evaluationCriteria.map(String).slice(0, 4)
        : ['JD 필수 역량 및 실무 검증 항목 확인'],
      redFlags: Array.isArray(matched?.redFlags)
        ? matched.redFlags.map(String).slice(0, 3)
        : ['핵심 요구 역량 근거 부족'],
      targetBaselinePoints: clamp(
        Math.round(Number(matched?.targetBaselinePoints ?? Math.round(def.maxPoints * 0.8))),
        0,
        def.maxPoints
      ),
    };
  });

  const tierOrder: Array<{ tier: TierFunnelInput['tier']; subtitle: string }> = [
    { tier: 'Tier 1', subtitle: '최적 / 즉시전력' },
    { tier: 'Tier 2', subtitle: '인접 / 확장풀' },
    { tier: 'Tier 3', subtitle: '보조 / 전환풀' },
  ];

  const rawTiers = Array.isArray(raw.tiers) ? raw.tiers : [];
  const tiers: TierFunnelInput[] = tierOrder.map((def, index) => {
    const matched =
      (rawTiers.find(
        (t) => t && typeof t === 'object' && (t as Record<string, unknown>).tier === def.tier
      ) as Record<string, unknown> | undefined) ??
      (rawTiers[index] as Record<string, unknown> | undefined);

    const sourceGradeRaw = matched?.candidateSourceGrade as CompanyGrade;
    const candidateSourceGrade: CompanyGrade = VALID_GRADES.has(sourceGradeRaw)
      ? sourceGradeRaw
      : index === 0
        ? grade
        : index === 1
          ? grade === 'A'
            ? 'B'
            : grade === 'D1'
              ? 'D2'
              : grade
          : 'C';

    const [minResp, maxResp] = jobMeta.responseRateRange;
    const pContactToChat = Number(
      clamp(
        Number(matched?.pContactToChat ?? jobMeta.defaultContactToChat),
        minResp * 0.85,
        maxResp * 1.15
      ).toFixed(4)
    );
    const pChatToRecommend = clamp(
      Number(matched?.pChatToRecommend ?? jobMeta.defaultChatToRecommend),
      0.15,
      0.6
    );

    return {
      tier: def.tier,
      subtitle: String(matched?.subtitle ?? def.subtitle),
      personaDefinition: String(matched?.personaDefinition ?? `${def.tier} 후보자 그룹`),
      candidateSourceGrade,
      totalPool: Math.max(10, Math.round(Number(matched?.totalPool ?? (index + 1) * 200))),
      activeRate: clamp(Number(matched?.activeRate ?? 0.22), 0.02, 0.9),
      pContactToChat,
      pChatToRecommend,
      pDocAndFirstPass: clamp(Number(matched?.pDocAndFirstPass ?? 0.5), 0.02, 0.95),
      pFinalPass: clamp(Number(matched?.pFinalPass ?? 0.45), 0.02, 0.95),
      pBaseOfferAccept: clamp(Number(matched?.pBaseOfferAccept ?? 0.65), 0.05, 0.95),
    };
  });

  const diagRaw = (raw.diagnosis ?? {}) as Record<string, unknown>;
  const diffCandidate = diagRaw.sourcingDifficulty as SourcingDifficulty;
  const sourcingDifficulty: SourcingDifficulty = VALID_DIFF.has(diffCandidate) ? diffCandidate : '상';

  const stratRaw = (raw.strategy ?? {}) as Record<string, unknown>;

  return {
    id: `analysis-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    companyName: String(raw.companyName ?? '분석 대상 기업'),
    positionTitle: String(raw.positionTitle ?? '채용 포지션'),
    industry: String(raw.industry ?? '산업군 미지정'),
    jobCategory,
    languageLevel,
    languageEvidence,
    rawCompanyInput,
    rawJdInput,
    company: {
      grade,
      rawGradeScore,
      adjustments,
      adjustedBaseScore: computedAdjusted,
      blindTier,
      blindEvidence: String(companyRaw.blindEvidence ?? '제공된 정보 기반 평판 추정'),
      locationTier,
      locationDetail: String(companyRaw.locationDetail ?? '근무지 정보'),
      cIndexRationale: String(companyRaw.cIndexRationale ?? ''),
    },
    diagnosis: {
      coreRequirements: Array.isArray(diagRaw.coreRequirements)
        ? diagRaw.coreRequirements.map(String).slice(0, 6)
        : [],
      bottlenecks: Array.isArray(diagRaw.bottlenecks)
        ? diagRaw.bottlenecks.map(String).slice(0, 5)
        : [],
      sourcingDifficulty,
      sourcingDifficultyReason: String(diagRaw.sourcingDifficultyReason ?? ''),
      estimatedWeeksToFill: clamp(Math.round(Number(diagRaw.estimatedWeeksToFill ?? 8)), 2, 36),
    },
    scorecard,
    tiers,
    strategy: {
      priorityOrder: String(stratRaw.priorityOrder ?? ''),
      sourcingChannels: Array.isArray(stratRaw.sourcingChannels)
        ? stratRaw.sourcingChannels.slice(0, 5).map((item) => {
            const obj = (item ?? {}) as Record<string, unknown>;
            return {
              channel: String(obj.channel ?? '채널'),
              tactic: String(obj.tactic ?? ''),
            };
          })
        : [],
      outreachMessageTips: Array.isArray(stratRaw.outreachMessageTips)
        ? stratRaw.outreachMessageTips.map(String).slice(0, 5)
        : [],
      interviewCoachingTips: Array.isArray(stratRaw.interviewCoachingTips)
        ? stratRaw.interviewCoachingTips.map(String).slice(0, 5)
        : [],
      offerNegotiationPoints: Array.isArray(stratRaw.offerNegotiationPoints)
        ? stratRaw.offerNegotiationPoints.map(String).slice(0, 5)
        : [],
    },
  };
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.post('/api/analyze', async (req, res) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const companyInfo = typeof body.companyInfo === 'string' ? body.companyInfo.trim() : '';
      const jdText = typeof body.jdText === 'string' ? body.jdText.trim() : '';
      const overrideGrade =
        typeof body.overrideGrade === 'string' && VALID_GRADES.has(body.overrideGrade as CompanyGrade)
          ? (body.overrideGrade as CompanyGrade)
          : undefined;
      const overrideBlindTier =
        typeof body.overrideBlindTier === 'string' &&
        VALID_BLIND.has(body.overrideBlindTier as BlindRatingTier)
          ? (body.overrideBlindTier as BlindRatingTier)
          : undefined;
      const overrideLocationTier =
        typeof body.overrideLocationTier === 'string' &&
        VALID_LOCATION.has(body.overrideLocationTier as LocationTier)
          ? (body.overrideLocationTier as LocationTier)
          : undefined;
      const overrideJobCategory =
        typeof body.overrideJobCategory === 'string' &&
        VALID_JOB_CATEGORIES.has(body.overrideJobCategory as JobCategory)
          ? (body.overrideJobCategory as JobCategory)
          : undefined;
      const overrideLanguageLevel =
        typeof body.overrideLanguageLevel === 'string' &&
        VALID_LANGUAGE_LEVELS.has(body.overrideLanguageLevel as LanguageRequirementLevel)
          ? (body.overrideLanguageLevel as LanguageRequirementLevel)
          : undefined;

      if (!companyInfo || companyInfo.length < 10) {
        res.status(400).json({
          error: '기업 소개 정보를 최소 10자 이상 입력해 주세요. (매출, 투자 단계, 근무 위치, 블라인드 평판 등)',
        });
        return;
      }
      if (!jdText || jdText.length < 20) {
        res.status(400).json({
          error: 'JD(직무기술서) 내용을 최소 20자 이상 입력해 주세요.',
        });
        return;
      }
      if (companyInfo.length > 15000 || jdText.length > 25000) {
        res.status(400).json({
          error: '입력 텍스트가 너무 깁니다. 15,000자(기업 소개) / 25,000자(JD) 이내로 줄여 주세요.',
        });
        return;
      }

      const ai = getGeminiClient();

      const userPrompt = [
        '다음 [기업 소개]와 [JD(직무기술서)]를 헤드헌팅 분석 엔진 로직(근무 위치, 직무군별 전환율 및 어학 조건 기준 포함)에 따라 정밀 분석해 주세요.',
        overrideJobCategory ? `- 사용자 지정 직무군 우선 적용: ${overrideJobCategory}` : '',
        overrideLanguageLevel ? `- 사용자 지정 JD 어학 조건 우선 적용: ${overrideLanguageLevel}` : '',
        overrideGrade ? `- 사용자 지정 기업 등급 우선 적용: ${overrideGrade}` : '',
        overrideBlindTier ? `- 사용자 지정 블라인드 평판 등급 우선 적용: ${overrideBlindTier}` : '',
        overrideLocationTier ? `- 사용자 지정 근무 위치 등급 우선 적용: ${overrideLocationTier}` : '',
        '',
        '=== [기업 소개] ===',
        companyInfo,
        '',
        '=== [JD (직무기술서)] ===',
        jdText,
      ]
        .filter(Boolean)
        .join('\n');

      const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

      const parseApiError = (err: unknown): { statusCode: number; rawMessage: string; isTransient: boolean } => {
        const rawMessage = err instanceof Error ? err.message : String(err ?? '');
        let statusCode = 500;

        if (typeof err === 'object' && err !== null) {
          const rec = err as Record<string, unknown>;
          if (typeof rec.status === 'number') statusCode = rec.status;
          else if (typeof rec.code === 'number') statusCode = rec.code;
        }

        // Parse JSON payload embedded in SDK error message if present
        if (rawMessage.includes('{')) {
          try {
            const jsonStart = rawMessage.indexOf('{');
            const parsedErr = JSON.parse(rawMessage.slice(jsonStart)) as {
              error?: { code?: number; status?: string; message?: string };
            };
            if (typeof parsedErr?.error?.code === 'number') {
              statusCode = parsedErr.error.code;
            }
          } catch {
            // Ignore non-JSON braces
          }
        }

        const upper = rawMessage.toUpperCase();
        const isTransient =
          statusCode === 503 ||
          statusCode === 429 ||
          statusCode === 500 ||
          statusCode === 502 ||
          statusCode === 504 ||
          upper.includes('UNAVAILABLE') ||
          upper.includes('HIGH DEMAND') ||
          upper.includes('OVERLOADED') ||
          upper.includes('DEADLINE_EXCEEDED') ||
          upper.includes('ECONNRESET') ||
          upper.includes('ETIMEDOUT') ||
          upper.includes('FETCH FAILED');

        return { statusCode, rawMessage, isTransient };
      };

      const callModelWithRetry = async () => {
        const now = Date.now();
        const hydrogenReady = now >= hydrogenCooldownUntil;

        const attempts: Array<{
          model: string;
          useThinking: boolean;
          delayAfterMs: number;
        }> = hydrogenReady
          ? [
              { model: 'gemini-4-hydrogen', useThinking: true, delayAfterMs: 150 },
              { model: 'gemini-3.1-flash-lite', useThinking: false, delayAfterMs: 900 },
              { model: 'gemini-3.1-flash-lite', useThinking: false, delayAfterMs: 1600 },
              { model: 'gemini-4-hydrogen', useThinking: true, delayAfterMs: 1200 },
              { model: 'gemini-3.1-flash-lite', useThinking: false, delayAfterMs: 0 },
            ]
          : [
              { model: 'gemini-3.1-flash-lite', useThinking: false, delayAfterMs: 700 },
              { model: 'gemini-3.1-flash-lite', useThinking: false, delayAfterMs: 1500 },
              { model: 'gemini-4-hydrogen', useThinking: true, delayAfterMs: 1200 },
              { model: 'gemini-3.1-flash-lite', useThinking: false, delayAfterMs: 0 },
            ];

        let lastError: unknown;

        for (let i = 0; i < attempts.length; i++) {
          const step = attempts[i];
          try {
            const resModel = await ai.models.generateContent({
              model: step.model,
              contents: userPrompt,
              config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                responseMimeType: 'application/json',
                responseSchema: ANALYSIS_RESPONSE_SCHEMA,
                ...(step.useThinking
                  ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                  : {}),
              },
            });
            return resModel;
          } catch (err) {
            lastError = err;
            const info = parseApiError(err);

            if (step.model === 'gemini-4-hydrogen' && (info.statusCode === 503 || info.statusCode === 429)) {
              hydrogenCooldownUntil = Date.now() + 90_000;
            }

            const nextStep = attempts[i + 1];
            const canSwitchModel = Boolean(nextStep && nextStep.model !== step.model && info.statusCode === 404);

            if ((!info.isTransient && !canSwitchModel) || i === attempts.length - 1) {
              throw err;
            }
            const jitter = Math.floor(Math.random() * 200);
            await sleep(step.delayAfterMs + jitter);
          }
        }

        throw lastError;
      };

      const response = await callModelWithRetry();

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({
          error: '분석 모델에서 빈 응답이 반환되었습니다. 잠시 후 다시 시도해 주세요.',
        });
        return;
      }

      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(rawText) as Record<string, unknown>;
      } catch {
        res.status(502).json({
          error: '분석 결과 JSON 파싱에 실패했습니다. 다시 시도해 주세요.',
        });
        return;
      }

      const normalized = normalizeAnalysisResponse(
        parsed,
        companyInfo,
        jdText,
        overrideGrade,
        overrideBlindTier,
        overrideLocationTier,
        overrideJobCategory,
        overrideLanguageLevel
      );

      res.json({ analysis: normalized });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : '알 수 없는 서버 오류가 발생했습니다.';
      const upper = message.toUpperCase();
      console.error('[/api/analyze error]', message);

      if (message.includes('GEMINI_API_KEY')) {
        res.status(500).json({ error: message });
        return;
      }
      if (upper.includes('PERMISSION_DENIED') || upper.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error: 'API 키 인증에 실패했습니다. Settings > Secrets 패널에서 GEMINI_API_KEY를 확인해 주세요.',
        });
        return;
      }
      if (upper.includes('UNAVAILABLE') || upper.includes('HIGH DEMAND') || message.includes('"code":503')) {
        res.status(503).json({
          error:
            '현재 AI 분석 서버에 일시적인 트래픽이 집중되어 있습니다. 자동 재시도 후에도 응답이 지연되어, 10~20초 후 다시 시도해 주세요.',
        });
        return;
      }
      if (upper.includes('RESOURCE_EXHAUSTED') || message.includes('"code":429')) {
        res.status(429).json({
          error: 'API 호출 한도를 일시 초과했습니다. 잠시 후 다시 시도해 주세요.',
        });
        return;
      }
      if (upper.includes('NOT_FOUND') || message.includes('"code":404')) {
        res.status(502).json({
          error: '요청한 분석 모델을 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도해 주세요.',
        });
        return;
      }

      res.status(500).json({
        error: '분석 요청 처리 중 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
