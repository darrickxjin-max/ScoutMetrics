import type { HeadhuntingAnalysis } from '../lib/headhuntingMath.ts';

export const PRESET_ANALYSES: HeadhuntingAnalysis[] = [
  {
    id: 'preset-d1-mlops',
    createdAt: '2026-11-23T09:00:00.000Z',
    companyName: '벡터클라우드 AI (가상 케이스)',
    positionTitle: 'Senior MLOps / LLMOps Platform Lead',
    industry: 'B2B 엔터프라이즈 AI SaaS',
    jobCategory: 'TECH_DEV',
    languageLevel: 'E',
    languageEvidence: 'JD 내 별도 외국어 어학 필수·우대 조건 미기재',
    rawCompanyInput: `벡터클라우드 AI는 시리즈 C 단계(누적 투자 680억 원, 삼성벤처스 및 주요 금융 SI 참여)의 B2B 생성형 AI 인프라 스타트업입니다. 연 매출 약 340억 원으로 전년 대비 140% 성장 중이며, 국내 주요 금융권 및 제조 대기업 18곳의 온프레미스 LLM 서빙 레퍼런스를 보유하고 있습니다. 본사는 판교 테크노밸리에 위치하며 임직원 145명 규모, 블라인드 평점은 3.9점(경영진 기술 이해도와 보상 수준 긍정 평가 우세, 단 B2B 고객 대응에 따른 업무 강도 언급 존재)입니다.`,
    rawJdInput: `[주요 업무]
- 대기업 온프레미스 및 멀티클라우드 환경에서의 대규모 LLM 추론/파인튜닝 플랫폼 아키텍처 설계 및 운영
- Kubernetes 기반 GPU 클러스터 오케스트레이션(vLLM, Triton, Ray) 최적화 및 서빙 비용 30% 이상 절감
- 엔터프라이즈 보안/망분리 환경 트러블슈팅 및 고객사 기술 리더(CTO/팀장급) 대상 아키텍처 리뷰

[자격 요건]
- MLOps, AI 플랫폼 또는 대규모 분산 백엔드 경력 6년 이상
- 프로덕션 환경에서 GPU 클러스터(H100/A100) 스케줄링 및 모델 서빙 파이프라인 구축 경험
- Kubernetes, Go/Python, Terraform 실무 역량 및 기술 문서화/대외 커뮤니케이션 능력

[처우 및 근무 조건]
- 기본급 1.1억~1.4억 원 + 사이닝 보너스 및 스톡옵션 협의 (주 4일 오피스 출근 / 판교 테크노밸리)`,
    company: {
      grade: 'D1',
      rawGradeScore: 76,
      adjustments: [
        {
          label: '대형 전략 투자사 및 엔터프라이즈 레퍼런스',
          delta: 7,
          reason: '삼성벤처스 투자 유치 및 금융·제조 대기업 18곳 레퍼런스 확보로 기술 신뢰도 검증',
        },
        {
          label: '고성장 매출 모멘텀',
          delta: 4,
          reason: '연 매출 340억 원 및 YoY 140% 성장으로 시리즈 D/IPO 스토리 설득력 확보',
        },
        {
          label: '주 4일 출근 및 B2B 현장 대응 강도',
          delta: -3,
          reason: '시니어 개발자 선호도 높은 풀리모트 대비 출근 제약 및 엔터프라이즈 현장 트러블슈팅 부담',
        },
      ],
      adjustedBaseScore: 84,
      blindTier: 'EXCELLENT',
      blindEvidence: '블라인드 평점 3.9점 — 경영진 기술 이해도·보상 긍정 우세, 업무 강도 지적 일부 존재',
      locationTier: 'L2',
      locationDetail: '경기도 성남시 판교 테크노밸리 (2순위)',
      cIndexRationale:
        '후기 스타트업(D1) 조정 기본점(84점)에 블라인드 우수 계수(×1.15)와 판교 테크노밸리(2순위, ×1.00)가 결합되어 C_index 1.29를 기록했습니다. 만약 강남/역삼(1순위)이었다면 ×1.12 가중으로 1.44까지 상승하나, 판교 이하 경기권이었다면 ×0.25로 급락했을 입지 민감도가 높은 직군입니다.',
    },
    diagnosis: {
      coreRequirements: [
        '프로덕션 GPU 클러스터(H100/A100) 및 vLLM·Ray 기반 LLM 서빙 최적화 경험',
        '엔터프라이즈 망분리/온프레미스 Kubernetes 구축 및 트러블슈팅 역량',
        '고객사 CTO·팀장급과 직접 기술 아키텍처를 조율하는 대외 커뮤니케이션력',
      ],
      bottlenecks: [
        '국내에서 실제 H100 대규모 LLM 추론 최적화와 망분리 온프레미스 납품을 모두 경험한 6년차 이상 인력이 극소수',
        '강남권 테크 스타트업 대비 판교 통근 부담이 있는 서울 거주 시니어 설득 및 현금 보상(기본급+RSU) 기대치 조율 필요',
      ],
      sourcingDifficulty: '상',
      sourcingDifficultyReason:
        'Tier 1 직접 일치 풀이 국내 140명 내외로 매우 협소하며, 빅테크/강남권 재직자의 현 보상 및 출퇴근 기대치와의 간극을 좁혀야 합니다.',
      estimatedWeeksToFill: 9,
    },
    scorecard: [
      {
        key: 'jobCompetency',
        title: '직무·역량 적합도',
        maxPoints: 30,
        description: 'GPU 클러스터 운영, LLM 추론 최적화, K8s 기반 플랫폼 설계 깊이 평가',
        evaluationCriteria: [
          'vLLM/Triton/TensorRT-LLM 등 실제 서빙 레이턴시·처리량 개선 정량 지표 보유',
          '멀티노드 GPU 스케줄링 및 장애 복구 아키텍처를 0→1로 설계한 주도적 경험',
        ],
        redFlags: [
          '단순 API 래핑 또는 클라우드 관리형 서비스 클릭 배포 경험만 보유',
          '병목 원인 분석 없이 파라미터 튜닝 수준에 머무른 경력',
        ],
        targetBaselinePoints: 25,
      },
      {
        key: 'executionAndComm',
        title: '커뮤니케이션·실행·현장 적합도',
        maxPoints: 25,
        description: '엔터프라이즈 고객사 기술 리딩, 보안/망분리 현장 대응 및 문서화 역량',
        evaluationCriteria: [
          '고객사 인프라팀·보안팀의 비정형 요구사항을 아키텍처 스펙으로 정리한 경험',
          '주 4일 판교 출근 및 고객사 온사이트 미팅에 대한 심리적 저항 없음',
        ],
        redFlags: [
          '대외 미팅 기피 또는 완전 비대면/내부 R&D만 고집하는 성향',
          '아키텍처 의사결정 근거를 문서로 남기지 않는 습관',
        ],
        targetBaselinePoints: 21,
      },
      {
        key: 'domainProblemSolving',
        title: '도메인·문제해결 역량',
        maxPoints: 15,
        description: '폐쇄망·온프레미스 환경의 제약 돌파력과 서빙 비용 절감 문제 해결력',
        evaluationCriteria: [
          '네트워크 단절 환경에서의 컨테이너/모델 레지스트리 및 모니터링 구축 노하우',
          'GPU 가동률 분석을 통한 비용 20~30% 이상 절감 사례',
        ],
        redFlags: [
          '퍼블릭 클라우드(AWS/GCP) 무한 확장 전제로만 설계하는 경향',
        ],
        targetBaselinePoints: 12,
      },
      {
        key: 'cultureFit',
        title: '조직·문화 적합도',
        maxPoints: 15,
        description: '시리즈 C B2B 스케일업 단계의 빠른 실행 속도 및 오너십 부합도',
        evaluationCriteria: [
          '제품팀과 필드 엔지니어링 사이의 모호한 경계를 스스로 메우는 오너십',
          '대기업식 분업보다 소수 정예 리드 역할에 동기부여를 느끼는 성향',
        ],
        redFlags: [
          '세분화된 R&R과 완벽한 프로세스가 갖춰져야만 일할 수 있는 성향',
        ],
        targetBaselinePoints: 12,
      },
      {
        key: 'compAndMotivation',
        title: '보상·커리어 동기',
        maxPoints: 15,
        description: '기본급 1.1~1.4억 + 스톡옵션 구조 수용성 및 이직 트리거 명확성',
        evaluationCriteria: [
          '단순 연봉 인상이 아닌 "AI 인프라 리드 및 IPO 업사이드"에 대한 명확한 커리어 니즈',
          '사이닝 보너스 + 옵션 패키지로 총보상 기대치(TC) 합의 가능',
        ],
        redFlags: [
          '현금 영끌 1.7억 이상만 고수하며 지분 보상 가치를 0으로 평가하는 경우',
        ],
        targetBaselinePoints: 11,
      },
    ],
    tiers: [
      {
        tier: 'Tier 1',
        subtitle: '최적 / 즉시전력',
        personaDefinition:
          '빅테크 AI Lab·대기업 AI플랫폼·글로벌 클라우드사에서 K8s 기반 GPU 클러스터 및 LLM 서빙(vLLM/Ray) 구축·납품을 직접 리드한 6~10년차',
        candidateSourceGrade: 'A',
        totalPool: 140,
        activeRate: 0.22,
        pContactToChat: 0.015,
        pChatToRecommend: 0.32,
        pDocAndFirstPass: 0.65,
        pFinalPass: 0.55,
        pBaseOfferAccept: 0.58,
      },
      {
        tier: 'Tier 2',
        subtitle: '인접 / 확장풀',
        personaDefinition:
          '후기 스타트업(시리즈C+)·클라우드 MSP에서 대규모 트래픽 K8s/SRE 또는 MLOps를 구축하며 LLM 서빙 파일럿 경험을 갖춘 6~11년차',
        candidateSourceGrade: 'D1',
        totalPool: 520,
        activeRate: 0.28,
        pContactToChat: 0.018,
        pChatToRecommend: 0.33,
        pDocAndFirstPass: 0.48,
        pFinalPass: 0.42,
        pBaseOfferAccept: 0.68,
      },
      {
        tier: 'Tier 3',
        subtitle: '보조 / 전환풀',
        personaDefinition:
          '초·중기 스타트업(시리즈 A~B) 또는 중소 IT기업에서 온프레미스 K8s/MLOps를 주도한 4~6년차 고성장 주니어 리드 후보군',
        candidateSourceGrade: 'D2',
        totalPool: 950,
        activeRate: 0.32,
        pContactToChat: 0.020,
        pChatToRecommend: 0.33,
        pDocAndFirstPass: 0.32,
        pFinalPass: 0.35,
        pBaseOfferAccept: 0.74,
      },
    ],
    strategy: {
      priorityOrder:
        '첫 3주간 Tier 1(140명 중 Active 약 31명)에 100% 집중 타게팅하되, Active Pool이 필요 컨택 수 대비 빠듯하므로 2주차부터 판교/분당/강남 남부 통근권 내 Tier 2 상위 120명을 병행 오픈합니다.',
      sourcingChannels: [
        {
          channel: 'GitHub & 한국 MLOps/K8s 커뮤니티',
          tactic: 'vLLM, Ray, Kubeflow 한국어 기술 블로그 작성자 및 KubeCon/PyCon 발표자 직접 컨택',
        },
        {
          channel: 'LinkedIn & Remember (핵심 키워드 조합)',
          tactic: '("vLLM" OR "Triton" OR "GPU Cluster") AND ("Kubernetes" OR "MLOps") 필터링으로 판교·강남 테크 기업 추출',
        },
        {
          channel: '동종 AI 인프라/SI 레퍼런스 추천',
          tactic: '기존 판교 AI 스타트업 SRE/DevOps 네트워크를 활용한 2촌 지인 레퍼럴 요청',
        },
      ],
      outreachMessageTips: [
        '단순 JD 링크 전달 대신 "금융/제조 대기업 18곳에 실제 납품된 온프레미스 LLM 클러스터의 추론 비용 30% 절감 아키텍처 리드"라는 기술적 임팩트를 첫 문장에 제시하세요.',
        '시리즈 C(삼성벤처스 참여, YoY 140% 성장) 팩트를 명시해 초기 스타트업 리스크에 대한 선입견을 선제적으로 해소하세요.',
      ],
      interviewCoachingTips: [
        '1차 기술 면접 전, 후보자가 과거 겪었던 폐쇄망/인프라 병목 해결 사례를 수치(Latency, GPU Utilization, Cost) 중심으로 정리하도록 사전 코칭하세요.',
        '고객 대면 역량을 검증하는 질문이 비중 높게 출제되므로, 비개발자/고객사 보안팀 설득 경험을 구체화하도록 안내하세요.',
      ],
      offerNegotiationPoints: [
        '대기업 재직 Tier 1 후보자의 현금 보상 격차는 1년차 사이닝 보너스 + 리프레시/IPO 기준 스톡옵션 시뮬레이션 표로 보완 협상하세요.',
        '직책(Lead/Staff) 부여 및 GPU 인프라 예산 결정 권한을 커리어 핵심 동기로 묶어 클로징하세요.',
      ],
    },
  },
  {
    id: 'preset-a-dx',
    createdAt: '2026-11-22T15:30:00.000Z',
    companyName: '한빛글로벌테크 (가상 케이스)',
    positionTitle: '엔터프라이즈 클라우드 아키텍트 총괄 (Pre-sales · 기술지원)',
    industry: '대기업 IT 서비스 / 디지털 전환',
    jobCategory: 'TECH_SUPPORT',
    languageLevel: 'D',
    languageEvidence: '글로벌 클라우드 벤더(AWS/Azure) 기술 스펙 독해 및 이메일 협업 수준',
    rawCompanyInput: `한빛글로벌테크는 매출 2.4조 원 규모의 국내 주요 대기업 그룹사 IT/클라우드 계열사입니다. 근무지는 경기도 수원시 영통구 그룹사 디지털 캠퍼스(판교 외 경기권, 셔틀버스 다수 운행)입니다. 그룹사 전체 ERP 및 제조/물류 시스템의 클라우드 네이티브 전환을 주도하고 있으며, 글로벌 하이퍼스케일러(AWS, Azure)와 전략적 파트너십을 맺고 있습니다. 다만 블라인드 평점은 2.8점(수직적 의사결정, 레거시 SI 문화 잔존, 성과급 변동성 불만)으로 나타납니다.`,
    rawJdInput: `[주요 업무]
- 그룹사 핵심 기간계 시스템(금융/제조/물류)의 멀티클라우드 전환 마스터플랜 수립 및 아키텍처 거버넌스 총괄
- 40명 규모 클라우드 아키텍트 및 엔지니어 조직 리딩, 대내외 기술 표준화
- 글로벌 클라우드 벤더(AWS/Azure)와의 기술 협업 및 대형 프로젝트 수주 기술 제안(Pre-sales)

[자격 요건]
- 클라우드 아키텍처 설계 및 엔터프라이즈 전환 리딩 경력 12년 이상 (조직 관리 3년 이상)
- 대규모 미션크리티컬 시스템(금융/제조/커머스) 클라우드 마이그레이션 성공 사례 보유
- 임원진 보고 및 복수 계열사 이해관계자 조율 역량 (경기도 수원 캠퍼스 근무)`,
    company: {
      grade: 'A',
      rawGradeScore: 93,
      adjustments: [
        {
          label: '매출 2.4조 대기업 안정성 및 글로벌 파트너십',
          delta: 3,
          reason: '그룹사 캡티브 물량과 AWS/Azure 공식 파트너 지위로 커리어 레퍼런스 안정성 최상',
        },
        {
          label: '수직적 SI 조직문화 및 레거시 전환 부담',
          delta: -6,
          reason: '빅테크/네카라쿠배 출신 아키텍트들이 기피하는 보고 중심 문화 및 구형 SI 프로세스 잔존',
        },
      ],
      adjustedBaseScore: 90,
      blindTier: 'CAUTION',
      blindEvidence: '블라인드 평점 2.8점 — 수직적 의사결정, 레거시 SI 문화, 성과급 불만 리뷰 다수',
      locationTier: 'L4',
      locationDetail: '경기도 수원시 영통구 (4순위 · 그룹사 셔틀 운행)',
      cIndexRationale:
        '경기도 수원(4순위) 입지이지만 대기업(A등급) 예외 규칙이 적용되어 위치 계수는 0.95로 높게 유지됩니다. 다만 블라인드 평판 주의 계수(×0.75) 영향으로 최종 C_index는 0.86이며, 입지 자체보다는 조직문화 설득이 클로징의 핵심 변수입니다.',
    },
    diagnosis: {
      coreRequirements: [
        '12년 이상의 대규모 미션크리티컬 시스템 클라우드 전환 설계 및 거버넌스 경험',
        '40명 규모 조직 리딩 및 그룹사 임원·계열사 이해관계자 조율 능력',
        '대외 제안(Pre-sales) 및 하이퍼스케일러 파트너 협업 역량',
      ],
      bottlenecks: [
        '대기업 그룹사 캡티브 IT 특유의 수직적 문화·낮은 블라인드 평점(2.8)으로 빅테크/클라우드 네이티브 리더 유입 장벽 높음',
        '수원 디지털 캠퍼스 출근에 따른 서울 강북/강서권 거주 아키텍트의 통근 시간 고려 필요 (사내 셔틀로 일부 상쇄)',
      ],
      sourcingDifficulty: '극상',
      sourcingDifficultyReason:
        'A등급 대기업 네임밸류와 경기권 예외 선호도(0.95x)로 입지 저항은 크지 않으나, 블라인드 평판(0.75x)으로 인해 최종 오퍼 수락 단계에서 설득이 필요합니다.',
      estimatedWeeksToFill: 8,
    },
    scorecard: [
      {
        key: 'jobCompetency',
        title: '직무·역량 적합도',
        maxPoints: 30,
        description: '엔터프라이즈 클라우드 전환 마스터플랜 수립 및 대규모 시스템 아키텍처 검증',
        evaluationCriteria: [
          '온프레미스 기간계(Oracle/레거시)를 클라우드 네이티브로 무중단 전환한 리드 이력',
          '보안·컴플라이언스·비용 거버넌스 프레임워크 수립 경험',
        ],
        redFlags: [
          '단일 서비스 인프라 운영만 경험하고 대규모 거버넌스/표준화 경험 부재',
        ],
        targetBaselinePoints: 25,
      },
      {
        key: 'executionAndComm',
        title: '커뮤니케이션·실행·현장 적합도',
        maxPoints: 25,
        description: '임원진 보고, 복수 계열사 정치적 조율 및 40명 조직 매니징',
        evaluationCriteria: [
          '비IT 현업 임원을 비즈니스 가치(ROI/안정성) 언어로 설득한 경험',
          '대형 조직 내 갈등 조정 및 아키텍트 육성 경험',
        ],
        redFlags: [
          '대기업 보고 체계와 현업 조율 과정에 극심한 피로감을 호소하는 스타일',
        ],
        targetBaselinePoints: 22,
      },
      {
        key: 'domainProblemSolving',
        title: '도메인·문제해결 역량',
        maxPoints: 15,
        description: '제조/금융/물류 레거시 제약 조건 하에서의 실용적 클라우드 전환 해법',
        evaluationCriteria: [
          '이상적 MSA가 아닌 하이브리드 클라우드 단계적 전환 전략 구사 능력',
        ],
        redFlags: [
          '현실 제약 무시하고 전면 재구축만 주장하는 비현실적 설계 성향',
        ],
        targetBaselinePoints: 13,
      },
      {
        key: 'cultureFit',
        title: '조직·문화 적합도',
        maxPoints: 15,
        description: '그룹사 조직 문화를 이해하고 점진적 변화를 이끌 수 있는 유연함',
        evaluationCriteria: [
          '대기업/컨설팅펌/SI 배경에서 조직 변화를 성공적으로 안착시킨 경험',
        ],
        redFlags: [
          '수평적 스타트업 문화만 고집하며 기존 조직을 부정하는 태도',
        ],
        targetBaselinePoints: 12,
      },
      {
        key: 'compAndMotivation',
        title: '보상·커리어 동기',
        maxPoints: 15,
        description: '임원 승진 트랙·안정적 정년·대형 조직 리딩에 대한 커리어 니즈',
        evaluationCriteria: [
          '40대 중후반 이후 임원(상무보) 도약 또는 안정적 엔터프라이즈 총괄 포지션 선호',
        ],
        redFlags: [
          '단기 고액 연봉 점프만을 목표로 해 1년 내 재이직 가능성이 높은 경우',
        ],
        targetBaselinePoints: 12,
      },
    ],
    tiers: [
      {
        tier: 'Tier 1',
        subtitle: '최적 / 즉시전력',
        personaDefinition:
          '타 대기업 IT 계열사·글로벌 컨설팅(Accenture/Deloitte)·AWS/Azure ProServe 소속 시니어 SA/팀장 (12~18년차)',
        candidateSourceGrade: 'A',
        totalPool: 280,
        activeRate: 0.18,
        pContactToChat: 0.028,
        pChatToRecommend: 0.34,
        pDocAndFirstPass: 0.62,
        pFinalPass: 0.52,
        pBaseOfferAccept: 0.62,
      },
      {
        tier: 'Tier 2',
        subtitle: '인접 / 확장풀',
        personaDefinition:
          '국내 대형 MSP(메가존/베스핀 등)·중견 금융/커머스 클라우드 아키텍처 본부장/팀장',
        candidateSourceGrade: 'B',
        totalPool: 640,
        activeRate: 0.24,
        pContactToChat: 0.030,
        pChatToRecommend: 0.36,
        pDocAndFirstPass: 0.50,
        pFinalPass: 0.44,
        pBaseOfferAccept: 0.70,
      },
      {
        tier: 'Tier 3',
        subtitle: '보조 / 전환풀',
        personaDefinition:
          '중소·중견 레거시 시스템 통합(SI) PM 출신 중 클라우드 전환 프로젝트 2건 이상 총괄 경험자',
        candidateSourceGrade: 'C',
        totalPool: 1100,
        activeRate: 0.25,
        pContactToChat: 0.033,
        pChatToRecommend: 0.38,
        pDocAndFirstPass: 0.34,
        pFinalPass: 0.32,
        pBaseOfferAccept: 0.78,
      },
    ],
    strategy: {
      priorityOrder:
        '대기업 브랜드력과 통근 셔틀 덕분에 수원/용인/분당/강남 남부 거주 Tier 1(Active 약 50명)과 Tier 2(Active 약 154명)를 1주차부터 동시 공략하세요. 특히 프로젝트 수주 압박에서 벗어나 한 그룹사의 아키텍처를 깊이 책임지고 싶은 Tier 2(상향 이동) 리더의 컨택→추천 전환율과 수락률이 가장 높습니다.',
      sourcingChannels: [
        {
          channel: 'LinkedIn Executive Search',
          tactic: 'AWS/Azure/GCP Solution Architect, Principal Architect 타이틀 + 한국 대기업 IT/컨설팅 경력자 타게팅',
        },
        {
          channel: 'MSP 및 글로벌 컨설팅펌 네트워크',
          tactic: '매출/수주 스트레스에 지친 12~16년차 아키텍트 그룹 리드 발굴',
        },
      ],
      outreachMessageTips: [
        '블라인드 평판 이슈를 회피하지 말고, "신규 외부 리더 영입을 통해 레거시 문화를 실질적으로 쇄신하려는 경영진의 의지와 40명 조직의 아키텍처 전권 부여"를 솔직하게 어필하세요.',
        '수원 디지털 캠퍼스 서울 주요 거점 통근 셔틀 및 대기업 복리후생 패키지를 함께 안내하세요.',
      ],
      interviewCoachingTips: [
        '임원 면접에서는 기술적 완벽함보다 "그룹사 현업 부서와의 갈등을 어떻게 비즈니스 언어로 풀어냈는가"에 초점을 맞추어 사례를 준비시키세요.',
      ],
      offerNegotiationPoints: [
        '성과급 변동성에 대한 불안을 낮추기 위해 기본급 비율 상향 또는 1~2년차 보장성 인센티브(Guarantee Bonus) 조건을 인사팀과 사전 협의하세요.',
      ],
    },
  },
  {
    id: 'preset-c-export',
    createdAt: '2026-11-21T11:00:00.000Z',
    companyName: '대성정밀기계 (가상 케이스)',
    positionTitle: '해외영업 및 글로벌 B2B 사업개발 팀장',
    industry: '산업용 정밀부품 제조 (전통 중소·중견)',
    jobCategory: 'SALES',
    languageLevel: 'B',
    languageEvidence: 'JD 자격요건에 "비즈니스 영어 능통 필수" 명시',
    rawCompanyInput: `대성정밀기계는 연 매출 680억 원 규모의 산업용 정밀 밸브 및 자동화 부품 제조기업입니다(경기도 화성시 동탄/향남 인근 본사·공장). 국내 주요 플랜트 및 반도체 장비사에 20년 이상 납품해 온 탄탄한 현금흐름을 보유하고 있으며 무차입 경영 중입니다. 오너 2세 경영 전환기이며 주 5일 출근, 블라인드 리뷰는 10여 건으로 표본이 적으나 평점 3.1점 수준입니다.`,
    rawJdInput: `[주요 업무]
- 북미·유럽·동남아 산업용 밸브/자동화 부품 신규 OEM 고객사 발굴 및 장기 공급계약 체결
- 글로벌 전시회 기획·참가 및 해외 대리점(디스트리뷰터) 네트워크 관리
- 해외 영업팀(4명) 실무 리딩 및 기술영업(본사 R&D팀과 스펙 조율) 총괄

[자격 요건]
- B2B 기계/장비/부품 제조업 해외영업 경력 8년 이상 (비즈니스 영어 능통 필수, 제2외국어 우대)
- 해외 대리점 관리 및 직접 신규 바이어 개척 성공 실적 보유
- 경기도 화성 본사 근무 및 월 1~2회 해외 출장 가능자`,
    company: {
      grade: 'C',
      rawGradeScore: 54,
      adjustments: [
        {
          label: '탄탄한 무차입 재무구조 및 반도체/플랜트 납품 이력',
          delta: 5,
          reason: '20년 업력의 안정적 현금흐름과 검증된 제조 품질로 영업 설득 기반 보유',
        },
        {
          label: '주 5일 전면 오피스 출근 및 오너 2세 전환기 업무 강도',
          delta: -2,
          reason: '유연근무 부재 및 체계 정비 과도기 실무 부담 반영',
        },
      ],
      adjustedBaseScore: 57,
      blindTier: 'AVERAGE',
      blindEvidence: '리뷰 표본 부족(10여 건, 평점 3.1점) — 초기/전통 제조업 표준 계수 적용',
      locationTier: 'L4',
      locationDetail: '경기도 화성시 (4순위 · 경기 남부 산업단지)',
      cIndexRationale:
        '매출 680억 일반 중소기업(C등급, 조정 기본점 57점)에 블라인드 보통 계수(×1.00)와 경기도 화성 입지 계수(4순위, ×0.60)가 곱해져 최종 C_index는 0.46입니다. 서울권 인재 유치는 사실상 어려우므로 경기 남부 거주권 밀착 소싱과 인센티브 보완이 필수입니다.',
    },
    diagnosis: {
      coreRequirements: [
        '기계·부품·장비 B2B 산업재 해외 신규 바이어 개척 및 디스트리뷰터 관리 8년 이상',
        '유창한 비즈니스 영어 협상력 및 R&D 엔지니어와의 기술 스펙 조율 능력',
        '화성 사업장 상주 근무 및 빈번한 해외 출장 수용 가능성',
      ],
      bottlenecks: [
        '중소기업(C등급) + 경기도 화성(L4, ×0.60) 조합으로 C_index가 0.46에 머물러 서울권 인재의 컨택 응답률이 매우 낮음',
        '실제 통근 가능 권역(화성·수원·용인·동탄·안산·평택)으로 지리적 풀이 축소되어 Active Pool 관리가 관건',
      ],
      sourcingDifficulty: '초극상',
      sourcingDifficultyReason:
        '직무 자체 인력 풀은 넓으나 화성(L4) × 중소기업(C) 입지 페널티로 인해 서울권 후보자 이탈이 커 경기 남부 거주자로 범위를 좁혀야 합니다.',
      estimatedWeeksToFill: 9,
    },
    scorecard: [
      {
        key: 'jobCompetency',
        title: '직무·역량 적합도',
        maxPoints: 30,
        description: '산업재 B2B 해외영업, 신규 OEM 개척 및 대리점 관리 실적',
        evaluationCriteria: [
          '직접 개척한 북미/유럽 B2B 신규 거래선 매출 기여도 수치 증명',
          '장기 공급계약(MSA) 및 단가·납기 클레임 협상 경험',
        ],
        redFlags: [
          '기존 고정 거래선 단순 수주/선적 관리(Account Maintenance)만 수행한 경력',
        ],
        targetBaselinePoints: 24,
      },
      {
        key: 'executionAndComm',
        title: '커뮤니케이션·실행·현장 적합도',
        maxPoints: 25,
        description: '영어 비즈니스 협상력, 본사 R&D/생산팀 조율 및 화성 통근·해외 출장 수용성',
        evaluationCriteria: [
          '실제 영문 계약서 검토 및 해외 바이어 대면 프레젠테이션 능숙도',
          '화성 본사 출퇴근 시간(편도 60분 이내) 및 월 1~2회 출장에 가족/생활 여건 부합',
        ],
        redFlags: [
          '출퇴근 거리 과소평가로 입사 3개월 내 조기 이탈 위험',
        ],
        targetBaselinePoints: 21,
      },
      {
        key: 'domainProblemSolving',
        title: '도메인·문제해결 역량',
        maxPoints: 15,
        description: '정밀기계·밸브·자동화 부품 도면/스펙 이해 및 기술영업 문제 해결력',
        evaluationCriteria: [
          '고객사 기술 요구사항을 도면·공차 수준으로 이해하고 R&D와 소통한 경험',
        ],
        redFlags: [
          '소비재(B2C) 위주 영업 경험으로 산업재 기술 스펙 이해가 전혀 없는 경우',
        ],
        targetBaselinePoints: 12,
      },
      {
        key: 'cultureFit',
        title: '조직·문화 적합도',
        maxPoints: 15,
        description: '오너 2세 전환기 전통 제조기업의 실용적·현장 중심 문화 적응력',
        evaluationCriteria: [
          '대기업식 스태프 지원 없이 스스로 견적·물류·개척을 챙기는 실무형 팀장 마인드',
        ],
        redFlags: [
          '전문화된 지원 부서(마케팅·법무·물류)에 전적으로 의존하는 스타일',
        ],
        targetBaselinePoints: 11,
      },
      {
        key: 'compAndMotivation',
        title: '보상·커리어 동기',
        maxPoints: 15,
        description: '매출 연동 인센티브 동기부여 및 경기 남부권 장기 근속 의지',
        evaluationCriteria: [
          '해외 신시장 개척 성과에 따른 인센티브 및 차기 임원/본부장 성장 비전에 반응',
        ],
        redFlags: [
          '서울권 대기업 수준의 고정급과 복리후생을 무조건 요구하는 경우',
        ],
        targetBaselinePoints: 12,
      },
    ],
    tiers: [
      {
        tier: 'Tier 1',
        subtitle: '최적 / 즉시전력',
        personaDefinition:
          '경기 남부(화성·수원·용인·안산) 소재 중견 부품·장비사(매출 1,000억+) 해외영업 팀장·차장급 (8~14년차)',
        candidateSourceGrade: 'B',
        totalPool: 240,
        activeRate: 0.22,
        pContactToChat: 0.045,
        pChatToRecommend: 0.32,
        pDocAndFirstPass: 0.65,
        pFinalPass: 0.55,
        pBaseOfferAccept: 0.72,
      },
      {
        tier: 'Tier 2',
        subtitle: '인접 / 확장풀',
        personaDefinition:
          '경기 남부 통근권 중소 산업재·자동차 부품·소재 제조사 B2B 해외영업 경력자 (동급 이동)',
        candidateSourceGrade: 'C',
        totalPool: 780,
        activeRate: 0.25,
        pContactToChat: 0.050,
        pChatToRecommend: 0.33,
        pDocAndFirstPass: 0.52,
        pFinalPass: 0.48,
        pBaseOfferAccept: 0.75,
      },
      {
        tier: 'Tier 3',
        subtitle: '보조 / 전환풀',
        personaDefinition:
          '중소 무역/기계상사 경력자 또는 5~7년차 선임급 해외영업 에이스 (팀장 승진 및 경기 남부 정착 희망자)',
        candidateSourceGrade: 'C',
        totalPool: 1350,
        activeRate: 0.28,
        pContactToChat: 0.055,
        pChatToRecommend: 0.33,
        pDocAndFirstPass: 0.38,
        pFinalPass: 0.36,
        pBaseOfferAccept: 0.80,
      },
    ],
    strategy: {
      priorityOrder:
        'C_index가 0.46(화성 L4 입지 페널티 반영)이므로 서울권 무작위 컨택은 비효율적입니다. 1주차부터 동탄·수원·용인·안산 거주 Tier 1 + Tier 2를 최우선 공략하고, 팀장 승진에 목마른 경기 남부 거주 5~7년차 에이스(Tier 3)를 전략적으로 병행하세요.',
      sourcingChannels: [
        {
          channel: '잡코리아/사람인/리멤버 지역 필터',
          tactic: '거주지(수원·화성·용인·오산·평택) + 산업재/기계/부품 해외영업 7~14년차 정밀 타게팅',
        },
        {
          channel: '산업단지(반월·시화·화성·평택) 유관 기업 매핑',
          tactic: '동일 벨류체인 내 1차 벤더 해외영업팀 실무 리더 타겟 소싱',
        },
      ],
      outreachMessageTips: [
        '오너 2세 경영 체제에서 "해외 사업 확장의 전권을 쥐고 본인의 성과에 비례하는 인센티브 구조를 직접 설계할 수 있는 핵심 포지션"임을 강조하세요.',
        '무차입 경영 및 20년 흑자 재무 안정성과 동탄/수원 출퇴근 편의성을 명시해 중소기업 재무·입지 우려를 완화하세요.',
      ],
      interviewCoachingTips: [
        '오너/대표 면접에서는 화려한 보고서보다 "내가 직접 해외 전시회와 바이어를 어떻게 뚫고 매출로 연결할지" 6개월 실행 계획을 구체적으로 말하도록 코칭하세요.',
      ],
      offerNegotiationPoints: [
        '고정 기본급 외에 신규 해외 매출 달성 구간별 성과급(Commission/Incentive) 명문화, 차량 유지비·유류비 지원으로 통근 부담을 상쇄하세요.',
      ],
    },
  },
  {
    id: 'preset-b-marketing',
    createdAt: '2026-11-20T14:00:00.000Z',
    companyName: '브릿지페이먼트 (가상 케이스)',
    positionTitle: '브랜드·그로스 마케팅 및 사업운영 총괄 팀장',
    industry: '핀테크 / 결제 플랫폼 (중견·유니콘)',
    jobCategory: 'GENERAL_OPS_MKT',
    languageLevel: 'E',
    languageEvidence: 'JD 내 별도 외국어 어학 필수·우대 조건 미기재',
    rawCompanyInput: `브릿지페이먼트는 연 매출 1,850억 원 규모의 온라인 결제·정산 핀테크 중견기업(기업가치 8,000억 원대)입니다. 본사는 서울시 강남구 역삼동 테헤란로(역삼역 도보 3분)에 위치하며 주 3일 출근·주 2일 재택 하이브리드 근무를 시행 중입니다. 블라인드 평점은 3.8점(유연한 조직문화, 준수한 복지, 안정적 흑자 구조 긍정 평가)입니다.`,
    rawJdInput: `[주요 업무]
- B2B/B2C 통합 브랜드 전략 수립, 퍼포먼스 마케팅 및 가맹점 운영 캠페인 총괄
- 12명 규모 마케팅·운영 파트 조직 매니징 및 분기별 ROI/CAC 지표 관리
- 경영기획·세일즈 조직과 연계한 연간 GTM(Go-To-Market) 플랜 및 프로모션 운영

[자격 요건]
- 핀테크·커머스·플랫폼 분야 마케팅 또는 사업운영 경력 8년 이상 (파트장/팀장 경험 2년 이상)
- 데이터 기반 퍼포먼스 캠페인과 브랜드 캠페인을 모두 리드해 본 경험
- 강남구 역삼동 본사 하이브리드 근무 가능자 (연봉 9,000만~1.15억 원 + 인센티브)`,
    company: {
      grade: 'B',
      rawGradeScore: 82,
      adjustments: [
        {
          label: '테헤란로 역세권 + 하이브리드 근무(주 3일 출근)',
          delta: 4,
          reason: '강남/역삼 핵심 입지와 주 2일 재택 병행으로 마케팅·운영 인재 선호도 최상',
        },
        {
          label: '안정적 흑자 구조 및 핀테크 유니콘 브랜드력',
          delta: 3,
          reason: '매출 1,850억 흑자 핀테크 기업으로 커리어 레퍼런스 및 보상 안정성 확보',
        },
      ],
      adjustedBaseScore: 89,
      blindTier: 'EXCELLENT',
      blindEvidence: '블라인드 평점 3.8점 — 유연한 문화·복지·흑자 기반 안정성 긍정 평가 우세',
      locationTier: 'L1',
      locationDetail: '서울시 강남구 역삼동 (1순위 · 역삼역 도보 3분)',
      cIndexRationale:
        '중견/유니콘(B등급, 조정 기본점 89점)에 블라인드 우수(×1.15)와 강남/역삼 핵심 입지(L1, ×1.08)가 더해져 C_index 1.47을 기록했습니다. 일반 관리·운영/마케팅 직무군 기준(응답률 9% · 추천전환 약 45%)과 결합해 안정적인 소싱 효율이 기대됩니다.',
    },
    diagnosis: {
      coreRequirements: [
        '플랫폼·핀테크 환경에서의 퍼포먼스·브랜드 통합 마케팅 및 GTM 캠페인 총괄 8년 이상',
        '10명 이상 마케팅·운영 파트 리딩 및 경영진과의 KPI/예산 조율 역량',
      ],
      bottlenecks: [
        '일반 마케팅/운영 풀은 넓고 컨택 응답률(9%)도 타 직군 대비 높지만, B2B/B2C 정량 ROI와 조직 리딩을 동시에 검증받은 시니어 선별이 핵심',
      ],
      sourcingDifficulty: '하',
      sourcingDifficultyReason:
        '강남 L1 입지(×1.08)와 우수한 C_index(1.47), 그리고 관리·운영/마케팅 직군의 높은 응답률(9%) 덕분에 약 6주 내 안정적 클로징이 가능합니다.',
      estimatedWeeksToFill: 6,
    },
    scorecard: [
      {
        key: 'jobCompetency',
        title: '직무·역량 적합도',
        maxPoints: 30,
        description: '퍼포먼스/브랜드 통합 마케팅 실행력 및 사업운영 KPI 관리 역량',
        evaluationCriteria: [
          'CAC/LTV/ROAS 개선을 수치로 증명한 GTM 캠페인 리딩 경험',
          '마케팅·운영 실무진 코칭 및 멀티 채널 예산 배분 역량',
        ],
        redFlags: [
          '대행사 핸들링만 수행하고 직접 데이터 분석 및 전략 수립 경험이 부족한 경우',
        ],
        targetBaselinePoints: 25,
      },
      {
        key: 'executionAndComm',
        title: '커뮤니케이션·실행·현장 적합도',
        maxPoints: 25,
        description: '세일즈·경영기획·프로덕트 조직과의 유관 부서 협업 및 조율 능력',
        evaluationCriteria: [
          '세일즈팀 리드 전환율 개선을 위해 마케팅 캠페인과 운영 프로세스를 연동한 경험',
        ],
        redFlags: [
          '타 부서 지표(영업/운영)와 단절된 홍보성 브랜딩만 추구하는 성향',
        ],
        targetBaselinePoints: 21,
      },
      {
        key: 'domainProblemSolving',
        title: '도메인·문제해결 역량',
        maxPoints: 15,
        description: '핀테크/금융 규제 환경에서의 크리에이티브·운영 병목 돌파력',
        evaluationCriteria: [
          '금융·결제 산업 특유의 컴플라이언스 제약을 준수하면서 전환율을 끌어올린 사례',
        ],
        redFlags: [
          '규제 리스크 점검 없이 공격적 바이럴만 시도하는 스타일',
        ],
        targetBaselinePoints: 12,
      },
      {
        key: 'cultureFit',
        title: '조직·문화 적합도',
        maxPoints: 15,
        description: '중견 핀테크 스케일업 환경의 실용적 협업 문화 적응력',
        evaluationCriteria: [
          '체계와 실행 속도의 균형을 맞추며 팀원 12명을 안정적으로 이끄는 리더십',
        ],
        redFlags: [
          '스타트업식 주먹구구 또는 대기업식 과도한 결재 라인 중 한쪽에만 치우친 성향',
        ],
        targetBaselinePoints: 13,
      },
      {
        key: 'compAndMotivation',
        title: '보상·커리어 동기',
        maxPoints: 15,
        description: '연봉 9,000만~1.15억 + 인센티브 수용성 및 본부장급 성장 비전',
        evaluationCriteria: [
          '유니콘 핀테크의 브랜드·운영 총괄 커리어 업사이드에 대한 명확한 동기',
        ],
        redFlags: [
          '연봉 1.4억 이상 대기업 본부장급 처우만 고수하는 경우',
        ],
        targetBaselinePoints: 12,
      },
    ],
    tiers: [
      {
        tier: 'Tier 1',
        subtitle: '최적 / 즉시전력',
        personaDefinition:
          '유니콘·중견 핀테크/커머스 플랫폼에서 그로스·브랜드 마케팅 및 사업운영 팀장을 역임한 8~12년차',
        candidateSourceGrade: 'B',
        totalPool: 320,
        activeRate: 0.25,
        pContactToChat: 0.085,
        pChatToRecommend: 0.42,
        pDocAndFirstPass: 0.62,
        pFinalPass: 0.55,
        pBaseOfferAccept: 0.72,
      },
      {
        tier: 'Tier 2',
        subtitle: '인접 / 확장풀',
        personaDefinition:
          '시리즈 C+ 플랫폼 스타트업 또는 B2B SaaS 마케팅·운영 리드 (6~10년차)',
        candidateSourceGrade: 'D1',
        totalPool: 850,
        activeRate: 0.30,
        pContactToChat: 0.090,
        pChatToRecommend: 0.45,
        pDocAndFirstPass: 0.50,
        pFinalPass: 0.46,
        pBaseOfferAccept: 0.78,
      },
      {
        tier: 'Tier 3',
        subtitle: '보조 / 전환풀',
        personaDefinition:
          '디지털 에이전시 PM 또는 일반 소비재·이커머스 브랜드/운영 파트장 (7~11년차)',
        candidateSourceGrade: 'C',
        totalPool: 1600,
        activeRate: 0.32,
        pContactToChat: 0.095,
        pChatToRecommend: 0.45,
        pDocAndFirstPass: 0.38,
        pFinalPass: 0.38,
        pBaseOfferAccept: 0.82,
      },
    ],
    strategy: {
      priorityOrder:
        '일반 관리·운영/마케팅 직군 특성상 기본 컨택 응답률이 약 9% 수준으로 높고 강남(L1) + C_index 1.47 효과가 결합되어, Tier 1 Active 풀(80명)과 Tier 2 상위 풀을 병행 공략하면 안정적으로 클로징할 수 있습니다.',
      sourcingChannels: [
        {
          channel: '리멤버 · 링크드인 · 원티드 시니어 풀',
          tactic: '핀테크/페이먼트/이커머스 분야 Growth Lead, Marketing Team Lead, Head of Operations 집중 컨택',
        },
        {
          channel: '주요 디지털 마케팅 컨퍼런스 연사/패널 네트워크',
          tactic: '데이터 기반 GTM 성공 사례 발표 경력자 우선 리스트업',
        },
      ],
      outreachMessageTips: [
        '역삼역 도보 3분 + 주 3일 출근 하이브리드 및 흑자 유니콘의 안정성을 첫 문단에 명확히 제시하세요.',
      ],
      interviewCoachingTips: [
        '1차 면접 전 과거 캠페인별 예산 규모, CAC/ROAS 변화율, 12명 이하 팀 매니징 성과를 1페이지 케이스 스터디로 정리하도록 코칭하세요.',
      ],
      offerNegotiationPoints: [
        '고정급 외 성과 인센티브 구조와 향후 마케팅·운영 본부장 승진 트랙을 함께 제시해 클로징하세요.',
      ],
    },
  },
];
