import React, { useState, useMemo, useEffect } from 'react';
import { Menu, Plus, Trash2, FileText, X } from 'lucide-react';
import { PRESET_ANALYSES } from './data/presets.ts';
import {
  COMPANY_GRADE_META,
  JOB_CATEGORY_META,
  LANGUAGE_REQUIREMENT_META,
  LOCATION_TIER_META,
  computeCompanyAttractiveness,
  computePositionDiagnosis,
  computeTierFunnel,
  formatCount,
  formatDurationLabel,
  formatPct,
  type BlindRatingTier,
  type CompanyGrade,
  type HeadhuntingAnalysis,
  type JobCategory,
  type LanguageRequirementLevel,
  type LocationTier,
  type TierFunnelInput,
  type TierName,
} from './lib/headhuntingMath.ts';
import { JdInputModal } from './components/JdInputModal.tsx';
import { CompanyIndexSection } from './components/CompanyIndexSection.tsx';
import { TierFunnelSection } from './components/TierFunnelSection.tsx';
import { ScorecardSection } from './components/ScorecardSection.tsx';
import { StrategySection } from './components/StrategySection.tsx';

const STORAGE_KEY = 'scoutmetrics_analyses_v9';

interface OverrideState {
  jobCategory?: JobCategory;
  languageLevel?: LanguageRequirementLevel;
  companyPatch?: {
    grade?: CompanyGrade;
    adjustedBaseScore?: number;
    blindTier?: BlindRatingTier;
    locationTier?: LocationTier;
  };
  tierPatches?: Partial<Record<TierName, Partial<TierFunnelInput>>>;
}

export default function App() {
  const [analyses, setAnalyses] = useState<HeadhuntingAnalysis[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as HeadhuntingAnalysis[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return PRESET_ANALYSES;
  });

  const [selectedId, setSelectedId] = useState<string>(() => analyses[0]?.id ?? PRESET_ANALYSES[0].id);
  const [overridesById, setOverridesById] = useState<Record<string, OverrideState>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showRawSource, setShowRawSource] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(analyses));
    } catch {
      // Ignore storage write errors
    }
  }, [analyses]);

  const activeAnalysis = useMemo(() => {
    return analyses.find((a) => a.id === selectedId) ?? analyses[0] ?? PRESET_ANALYSES[0];
  }, [analyses, selectedId]);

  const currentOverride = overridesById[activeAnalysis.id] ?? {};

  const computedCompany = useMemo(() => {
    const mergedCompany = {
      ...activeAnalysis.company,
      ...currentOverride.companyPatch,
    };
    return computeCompanyAttractiveness(mergedCompany);
  }, [activeAnalysis.company, currentOverride.companyPatch]);

  const activeJobCategory: JobCategory =
    currentOverride.jobCategory ?? activeAnalysis.jobCategory ?? 'TECH_DEV';
  const activeLanguageLevel: LanguageRequirementLevel =
    currentOverride.languageLevel ?? activeAnalysis.languageLevel ?? 'E';

  const computedTiers = useMemo(() => {
    return activeAnalysis.tiers.map((t) => {
      const patch = currentOverride.tierPatches?.[t.tier];
      const mergedTier = patch ? { ...t, ...patch } : t;
      return computeTierFunnel(
        mergedTier,
        computedCompany.cIndex,
        computedCompany.grade,
        activeJobCategory,
        activeLanguageLevel
      );
    });
  }, [
    activeAnalysis.tiers,
    currentOverride.tierPatches,
    computedCompany.cIndex,
    computedCompany.grade,
    activeJobCategory,
    activeLanguageLevel,
  ]);

  const tier1 = computedTiers[0];
  const computedDiagnosis = useMemo(
    () => computePositionDiagnosis(activeAnalysis.diagnosis, computedTiers),
    [activeAnalysis.diagnosis, computedTiers]
  );

  const isCompanyModified = Boolean(
    currentOverride.companyPatch && Object.keys(currentOverride.companyPatch).length > 0
  );
  const isTiersModified = Boolean(
    currentOverride.jobCategory ||
      currentOverride.languageLevel ||
      (currentOverride.tierPatches && Object.keys(currentOverride.tierPatches).length > 0)
  );

  const handleUpdateCompany = (patch: {
    grade?: CompanyGrade;
    adjustedBaseScore?: number;
    blindTier?: BlindRatingTier;
    locationTier?: LocationTier;
  }) => {
    setOverridesById((prev) => ({
      ...prev,
      [activeAnalysis.id]: {
        ...prev[activeAnalysis.id],
        companyPatch: {
          ...prev[activeAnalysis.id]?.companyPatch,
          ...patch,
        },
      },
    }));
  };

  const handleResetCompany = () => {
    setOverridesById((prev) => ({
      ...prev,
      [activeAnalysis.id]: {
        ...prev[activeAnalysis.id],
        companyPatch: undefined,
      },
    }));
  };

  const handleUpdateTier = (tierName: TierName, patch: Partial<TierFunnelInput>) => {
    setOverridesById((prev) => ({
      ...prev,
      [activeAnalysis.id]: {
        ...prev[activeAnalysis.id],
        tierPatches: {
          ...prev[activeAnalysis.id]?.tierPatches,
          [tierName]: {
            ...prev[activeAnalysis.id]?.tierPatches?.[tierName],
            ...patch,
          },
        },
      },
    }));
  };

  const handleChangeJobCategory = (category: JobCategory) => {
    const meta = JOB_CATEGORY_META[category];
    setOverridesById((prev) => {
      const existing = prev[activeAnalysis.id];
      const nextTierPatches: Partial<Record<TierName, Partial<TierFunnelInput>>> = {
        ...existing?.tierPatches,
      };
      for (const tier of activeAnalysis.tiers) {
        nextTierPatches[tier.tier] = {
          ...nextTierPatches[tier.tier],
          pContactToChat: meta.defaultContactToChat,
          pChatToRecommend: meta.defaultChatToRecommend,
        };
      }
      return {
        ...prev,
        [activeAnalysis.id]: {
          ...existing,
          jobCategory: category,
          tierPatches: nextTierPatches,
        },
      };
    });
  };

  const handleChangeLanguageLevel = (level: LanguageRequirementLevel) => {
    setOverridesById((prev) => ({
      ...prev,
      [activeAnalysis.id]: {
        ...prev[activeAnalysis.id],
        languageLevel: level,
      },
    }));
  };

  const handleResetTiers = () => {
    setOverridesById((prev) => ({
      ...prev,
      [activeAnalysis.id]: {
        ...prev[activeAnalysis.id],
        jobCategory: undefined,
        languageLevel: undefined,
        tierPatches: undefined,
      },
    }));
  };

  const handleAnalysisComplete = (newAnalysis: HeadhuntingAnalysis) => {
    setAnalyses((prev) => [newAnalysis, ...prev]);
    setSelectedId(newAnalysis.id);
    setShowRawSource(false);
    setIsMobileSidebarOpen(false);
  };

  const handleDeleteAnalysis = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAnalyses((prev) => {
      const next = prev.filter((item) => item.id !== id);
      const fallback = next.length > 0 ? next : PRESET_ANALYSES;
      if (selectedId === id) {
        setSelectedId(fallback[0].id);
      }
      return fallback;
    });
  };

  const gradeMeta = COMPANY_GRADE_META[computedCompany.grade];
  const locationMeta = LOCATION_TIER_META[computedCompany.locationTier];
  const jobMeta = JOB_CATEGORY_META[activeJobCategory];
  const langMeta = LANGUAGE_REQUIREMENT_META[activeLanguageLevel];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single text element wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label="분석 목록 열기"
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <a
              href="#top"
              className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            >
              ScoutMetrics
            </a>
          </div>

          {/* Zone 2: Concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#section-cindex"
              className="transition-colors hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              C_index
            </a>
            <a
              href="#section-pool"
              className="transition-colors hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              후보자 풀
            </a>
            <a
              href="#section-simulator"
              className="transition-colors hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              전환 시뮬레이터
            </a>
            <a
              href="#section-scorecard"
              className="transition-colors hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              스코어카드
            </a>
            <a
              href="#section-strategy"
              className="transition-colors hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              실행 전략
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" />
              새 JD 분석
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Body: Sidebar + Main Viewport */}
      <div id="top" className="mx-auto flex max-w-[1440px]">
        {/* Desktop Sidebar (264px) */}
        <aside className="hidden w-[264px] shrink-0 border-r border-slate-200 bg-white lg:block">
          <div className="sticky top-[57px] flex h-[calc(100vh-57px)] flex-col justify-between overflow-y-auto px-4 py-5">
            <div>
              <div className="px-2 text-xs font-semibold text-slate-500">분석 포지션 목록</div>
              <div className="mt-3 space-y-1">
                {analyses.map((item) => {
                  const isSelected = item.id === activeAnalysis.id;
                  const itemState = overridesById[item.id];
                  const itemOverride = itemState?.companyPatch;
                  const itemCompany = computeCompanyAttractiveness({
                    ...item.company,
                    ...itemOverride,
                  });
                  const itemJobCat = itemState?.jobCategory ?? item.jobCategory ?? 'TECH_DEV';
                  const itemLangLevel = itemState?.languageLevel ?? item.languageLevel ?? 'E';
                  const itemTierPatches = itemState?.tierPatches;
                  const itemTiers = item.tiers.map((t) => {
                    const patch = itemTierPatches?.[t.tier];
                    return computeTierFunnel(
                      patch ? { ...t, ...patch } : t,
                      itemCompany.cIndex,
                      itemCompany.grade,
                      itemJobCat,
                      itemLangLevel
                    );
                  });
                  const itemDiagnosis = computePositionDiagnosis(item.diagnosis, itemTiers);
                  const itemLocMeta = LOCATION_TIER_META[itemCompany.locationTier];
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        setSelectedId(item.id);
                        setShowRawSource(false);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          setSelectedId(item.id);
                          setShowRawSource(false);
                        }
                      }}
                      className={`group flex cursor-pointer items-start justify-between gap-2 rounded-lg px-3 py-2.5 transition-colors ${
                        isSelected
                          ? 'bg-slate-100 text-slate-900'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium text-slate-900">
                          {item.companyName.replace(' (가상 케이스)', '')}
                        </div>
                        <div className="mt-0.5 truncate text-xs text-slate-500">
                          {item.positionTitle}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-slate-500 tabular-nums">
                          <span>{itemCompany.grade}</span>
                          <span aria-hidden="true">·</span>
                          <span>{itemLocMeta.rankLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>C {itemCompany.cIndex.toFixed(2)}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              itemDiagnosis.sourcingDifficulty === '초극상'
                                ? 'font-semibold text-red-800'
                                : itemDiagnosis.sourcingDifficulty === '극상'
                                  ? 'font-semibold text-red-700'
                                  : itemDiagnosis.sourcingDifficulty === '상'
                                    ? 'font-semibold text-amber-700'
                                    : ''
                            }
                          >
                            {itemDiagnosis.sourcingDifficulty}
                          </span>
                        </div>
                      </div>
                      {analyses.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => handleDeleteAnalysis(item.id, e)}
                          aria-label={`${item.companyName} 삭제`}
                          className="mt-0.5 rounded p-1 text-slate-400 opacity-0 transition-opacity hover:bg-slate-200 hover:text-red-600 group-hover:opacity-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 px-2 text-xs text-slate-500 leading-relaxed">
              <div className="font-medium text-slate-700">산출 기준 안내</div>
              <p className="mt-1">
                C_index는 기본점 정규화(75점=1.0), 블라인드 평판 계수, 기업유형×근무위치 계수를 곱해 산출합니다.
              </p>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer Sidebar */}
        {isMobileSidebarOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/40"
              onClick={() => setIsMobileSidebarOpen(false)}
            />
            <div className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white p-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-sm font-semibold text-slate-900">분석 포지션 목록</span>
                <button
                  type="button"
                  onClick={() => setIsMobileSidebarOpen(false)}
                  aria-label="목록 닫기"
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-3 flex-1 space-y-1 overflow-y-auto">
                {analyses.map((item) => {
                  const isSelected = item.id === activeAnalysis.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setIsMobileSidebarOpen(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isSelected ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div className="truncate text-sm font-medium">{item.companyName}</div>
                      <div className="truncate text-xs text-slate-500">{item.positionTitle}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Viewport */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 space-y-10">
          {/* Position Title Header & Source Drawer Toggle */}
          <div className="border-b border-slate-200 pb-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{activeAnalysis.companyName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeAnalysis.industry}</span>
                  <span aria-hidden="true">·</span>
                  <span>{jobMeta.shortLabel} ({jobMeta.responseRateLabel})</span>
                  <span aria-hidden="true">·</span>
                  <span>어학 {langMeta.shortLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{gradeMeta.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {locationMeta.rankLabel} ({computedCompany.locationDetail})
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {new Date(activeAnalysis.createdAt).toLocaleDateString('ko-KR')}
                  </span>
                </div>
                <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                  {activeAnalysis.positionTitle}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => setShowRawSource((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <FileText className="h-3.5 w-3.5" />
                {showRawSource ? '입력 원문 닫기' : '입력 기업정보 · JD 보기'}
              </button>
            </div>

            {showRawSource && (
              <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 lg:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold text-slate-500">입력된 기업 소개</div>
                  <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-slate-700">
                    {activeAnalysis.rawCompanyInput}
                  </p>
                </div>
                <div className="border-t border-slate-100 pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                  <div className="text-xs font-semibold text-slate-500">입력된 JD (직무기술서)</div>
                  <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-slate-700">
                    {activeAnalysis.rawJdInput}
                  </p>
                </div>
              </div>
            )}

            {/* 4-Column Executive KPI Strip */}
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
                <div className="text-xs font-medium text-slate-500">기업 매력도 지수 (C_index)</div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                    {computedCompany.cIndex.toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-500">
                    위치 ×{computedCompany.locationCoefficient.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
                <div className="text-xs font-medium text-slate-500">Tier 1 컨택 입사 확률 (P_hire)</div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-semibold text-blue-700 tabular-nums">
                    {formatPct(tier1.pHirePerContact, 2)}
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    추천 시 {formatPct(tier1.pHireGivenRecommend, 1)}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
                <div className="text-xs font-medium text-slate-500">Tier 1 필요 컨택 / Active 풀</div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                    {formatCount(tier1.requiredContacts)}
                  </span>
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      tier1.poolStatus === 'SUFFICIENT'
                        ? 'text-emerald-700'
                        : tier1.poolStatus === 'TIGHT'
                          ? 'text-amber-700'
                          : 'text-red-700'
                    }`}
                  >
                    / 가용 {tier1.activePool.toLocaleString('ko-KR')}명
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
                <div className="text-xs font-medium text-slate-500">예상 충원 기간 · 종합 난이도 (T1~T3 합산)</div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span
                    className={`font-mono text-2xl font-semibold tabular-nums ${
                      computedDiagnosis.isInfiniteDuration ? 'text-red-700' : 'text-slate-900'
                    }`}
                  >
                    {formatDurationLabel(computedDiagnosis)}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      computedDiagnosis.sourcingDifficulty === '초극상'
                        ? 'text-red-800'
                        : computedDiagnosis.sourcingDifficulty === '극상'
                          ? 'text-red-700'
                          : computedDiagnosis.sourcingDifficulty === '상'
                            ? 'text-amber-700'
                            : computedDiagnosis.sourcingDifficulty === '중'
                              ? 'text-blue-700'
                              : 'text-emerald-700'
                    }`}
                  >
                    난이도 {computedDiagnosis.sourcingDifficulty}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-500 tabular-nums">
                  합산 {computedDiagnosis.expansion.compositeScore.toFixed(0)}/300점 · T2{' '}
                  {(computedDiagnosis.expansion.scenarios[1].activeHireProbability * 100).toFixed(0)}% · T3{' '}
                  {(computedDiagnosis.expansion.scenarios[2].activeHireProbability * 100).toFixed(0)}%
                </div>
              </div>
            </div>
          </div>

          {/* Section 1: C_index & Diagnosis */}
          <CompanyIndexSection
            company={computedCompany}
            diagnosis={computedDiagnosis}
            isModified={isCompanyModified}
            onUpdateCompany={handleUpdateCompany}
            onResetCompany={handleResetCompany}
          />

          {/* Section 2 & 3: Pool Size, Conversion Matrix & Interactive Funnel Simulator */}
          <TierFunnelSection
            tiers={computedTiers}
            cIndex={computedCompany.cIndex}
            targetGrade={computedCompany.grade}
            jobCategory={activeJobCategory}
            languageLevel={activeLanguageLevel}
            languageEvidence={activeAnalysis.languageEvidence}
            isModified={isTiersModified}
            onUpdateTier={handleUpdateTier}
            onChangeJobCategory={handleChangeJobCategory}
            onChangeLanguageLevel={handleChangeLanguageLevel}
            onResetTiers={handleResetTiers}
          />

          {/* Section 4: 100-Point Candidate Scorecard */}
          <ScorecardSection scorecard={activeAnalysis.scorecard} />

          {/* Section 5: Practical Execution Strategy & Export */}
          <StrategySection
            analysis={{
              ...activeAnalysis,
              jobCategory: activeJobCategory,
              languageLevel: activeLanguageLevel,
              company: {
                ...activeAnalysis.company,
                ...currentOverride.companyPatch,
              },
              tiers: activeAnalysis.tiers.map((t) => {
                const patch = currentOverride.tierPatches?.[t.tier];
                return patch ? { ...t, ...patch } : t;
              }),
            }}
          />
        </main>
      </div>

      {/* New JD Analysis Modal */}
      <JdInputModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAnalysisComplete={handleAnalysisComplete}
      />
    </div>
  );
}
