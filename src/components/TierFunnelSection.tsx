import React, { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import {
  COMPANY_GRADE_META,
  JOB_CATEGORY_META,
  LANGUAGE_PASS_RATE_TABLE,
  LANGUAGE_REQUIREMENT_META,
  formatCount,
  formatPct,
  getLanguagePassRate,
  type CompanyGrade,
  type JobCategory,
  type LanguageRequirementLevel,
  type TierFunnelComputed,
  type TierFunnelInput,
  type TierName,
} from '../lib/headhuntingMath.ts';

interface TierFunnelSectionProps {
  tiers: TierFunnelComputed[];
  cIndex: number;
  targetGrade: CompanyGrade;
  jobCategory: JobCategory;
  languageLevel: LanguageRequirementLevel;
  languageEvidence?: string;
  isModified: boolean;
  onUpdateTier: (tierName: TierName, patch: Partial<TierFunnelInput>) => void;
  onChangeJobCategory: (category: JobCategory) => void;
  onChangeLanguageLevel: (level: LanguageRequirementLevel) => void;
  onResetTiers: () => void;
}

const GRADE_OPTIONS: CompanyGrade[] = ['A', 'B', 'D1', 'D2', 'C'];
const JOB_CATEGORY_OPTIONS: JobCategory[] = ['TECH_DEV', 'TECH_SUPPORT', 'GENERAL_OPS_MKT', 'SALES'];
const LANGUAGE_OPTIONS: LanguageRequirementLevel[] = ['A', 'B', 'C', 'D', 'E'];

export const TierFunnelSection: React.FC<TierFunnelSectionProps> = ({
  tiers,
  cIndex,
  targetGrade,
  jobCategory,
  languageLevel,
  languageEvidence,
  isModified,
  onUpdateTier,
  onChangeJobCategory,
  onChangeLanguageLevel,
  onResetTiers,
}) => {
  const [selectedTierName, setSelectedTierName] = useState<TierName>('Tier 1');
  const [showLangMatrix, setShowLangMatrix] = useState(false);
  const activeTier = tiers.find((t) => t.tier === selectedTierName) ?? tiers[0];
  const jobMeta = JOB_CATEGORY_META[jobCategory] ?? JOB_CATEGORY_META.TECH_DEV;
  const langMeta = LANGUAGE_REQUIREMENT_META[languageLevel] ?? LANGUAGE_REQUIREMENT_META.E;

  const totalPoolSum = tiers.reduce((acc, t) => acc + t.totalPool, 0);
  const qualifiedPoolSum = tiers.reduce((acc, t) => acc + t.languageQualifiedPool, 0);
  const activePoolSum = tiers.reduce((acc, t) => acc + t.activePool, 0);

  const getPoolStatusLabel = (tier: TierFunnelComputed) => {
    if (tier.poolStatus === 'SUFFICIENT') {
      return { text: '풀 충분', cls: 'text-emerald-700' };
    }
    if (tier.poolStatus === 'TIGHT') {
      return { text: '여유 부족', cls: 'text-amber-700' };
    }
    return { text: '고갈 위험', cls: 'text-red-700' };
  };

  const getMobilityColor = (direction: TierFunnelComputed['gradeMobilityDirection']) => {
    if (direction === 'UPGRADE') return 'text-emerald-700';
    if (direction === 'DOWNGRADE') return 'text-red-700';
    return 'text-slate-600';
  };

  // Funnel stages simulation on selected tier
  const sampleContacts = Number.isFinite(activeTier.requiredContacts)
    ? Math.max(20, Math.ceil(activeTier.requiredContacts))
    : 100;
  const simChats = sampleContacts * activeTier.effectiveContactToChat;
  const simRecommends = sampleContacts * activeTier.pRecommendPerContact;
  const simDocPass = simRecommends * activeTier.pDocAndFirstPass;
  const simFinalPass = simDocPass * activeTier.pFinalPass;
  const simHires = simFinalPass * activeTier.pAcceptAdjusted;

  return (
    <div className="space-y-10">
      {/* Section 2: Pool Size & Conversion Matrix */}
      <section id="section-pool" className="scroll-mt-20 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              02. Tier별 후보자 풀 규모 및 최종 입사 확률
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              직무군({jobMeta.shortLabel} · {jobMeta.responseRateLabel}), 어학({langMeta.shortLabel}), C_index({cIndex.toFixed(2)}) 및 현재직사({COMPANY_GRADE_META[targetGrade].shortLabel} 대비) 이동 계수가 반영됩니다.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="tabular-nums">
              전체 풀 <strong className="font-mono text-slate-900">{totalPoolSum.toLocaleString('ko-KR')}명</strong>
            </span>
            {languageLevel !== 'E' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  어학 충족 풀{' '}
                  <strong className="font-mono text-slate-900">{qualifiedPoolSum.toLocaleString('ko-KR')}명</strong>
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              합산 Active Pool{' '}
              <strong className="font-mono text-slate-900">{activePoolSum.toLocaleString('ko-KR')}명</strong>
            </span>
          </div>
        </div>

        {/* Tier Pool Cards Row (3-column structured strip) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {tiers.map((tier) => {
            const status = getPoolStatusLabel(tier);
            const mobilityCls = getMobilityColor(tier.gradeMobilityDirection);
            const coveragePct = Math.min(100, Math.round((tier.poolCoverageRatio / 2.5) * 100));
            return (
              <div
                key={tier.tier}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-base font-semibold text-slate-900">{tier.tier}</h3>
                      <span className="text-xs text-slate-500">{tier.subtitle}</span>
                    </div>
                    <span className={`text-xs font-semibold ${status.cls}`}>
                      {status.text} ({tier.poolCoverageRatio.toFixed(1)}x)
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="text-slate-500">
                      현재직사 {COMPANY_GRADE_META[tier.candidateSourceGrade].shortLabel}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className={`font-mono font-medium tabular-nums ${mobilityCls}`}>
                      {tier.gradeMobilityLabel}
                    </span>
                    {languageLevel !== 'E' && (
                      <>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="font-mono font-medium text-slate-700 tabular-nums">
                          어학 충족 {formatPct(tier.languagePassRate, 0)}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{tier.personaDefinition}</p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-4">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div className="text-slate-500">
                        {languageLevel !== 'E' ? '어학 충족 풀' : '유효 풀'}
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {tier.languageQualifiedPool.toLocaleString('ko-KR')}명
                      </div>
                      {languageLevel !== 'E' && (
                        <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                          전체 {tier.totalPool.toLocaleString('ko-KR')} × {formatPct(tier.languagePassRate, 0)}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-slate-500">실질 이직의향률</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {formatPct(tier.effectiveActiveRate, 1)}
                      </div>
                      {tier.activeRateMultiplier !== 1 && (
                        <div className="font-mono text-[10px] text-red-700 tabular-nums">
                          기본 {formatPct(tier.activeRate, 0)} ×{tier.activeRateMultiplier.toFixed(2)}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-slate-500">Active 풀</div>
                      <div className="mt-0.5 font-mono text-sm font-semibold text-blue-700 tabular-nums">
                        {tier.activePool.toLocaleString('ko-KR')}명
                      </div>
                    </div>
                  </div>

                  {/* Pool Sufficiency Bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                      <span>1명 채용 필요 컨택: {formatCount(tier.requiredContacts)}</span>
                      <span>Active 대비 충족도</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          tier.poolStatus === 'SUFFICIENT'
                            ? 'bg-emerald-600'
                            : tier.poolStatus === 'TIGHT'
                              ? 'bg-amber-500'
                              : 'bg-red-600'
                        }`}
                        style={{ width: `${coveragePct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Quantitative Conversion Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-6 py-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Tier별 단계별 전환율 및 최종 입사 확률 표
            </h3>
            <span className="text-xs text-slate-500">
              현재직사 상위→타겟 하위(하향) 시 컨택→추천 확률 하락 · 반대(상향) 시 상승
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                  <th className="px-5 py-3">구분</th>
                  <th className="px-4 py-3">현재직사 → 이동 보정</th>
                  <th className="px-4 py-3 text-right">컨택→추천 (보정)</th>
                  <th className="px-4 py-3 text-right">서류·면접 합격률</th>
                  <th className="px-4 py-3 text-right">오퍼 수락 (보정)</th>
                  <th className="px-4 py-3 text-right">추천 1명당 입사확률</th>
                  <th className="px-4 py-3 text-right">컨택 1명당 입사확률</th>
                  <th className="px-4 py-3 text-right">필요 추천 수</th>
                  <th className="px-5 py-3 text-right">필요 컨택 수</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tiers.map((tier) => {
                  const mobilityCls = getMobilityColor(tier.gradeMobilityDirection);
                  return (
                    <tr
                      key={tier.tier}
                      onClick={() => setSelectedTierName(tier.tier)}
                      className={`cursor-pointer transition-colors hover:bg-slate-50 ${
                        selectedTierName === tier.tier ? 'bg-blue-50/40' : ''
                      }`}
                    >
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-slate-900">{tier.tier}</div>
                        <div className="text-xs text-slate-500">{tier.subtitle}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="text-xs font-medium text-slate-800">
                          {COMPANY_GRADE_META[tier.candidateSourceGrade].shortLabel}
                        </div>
                        <div className={`font-mono text-xs font-medium tabular-nums ${mobilityCls}`}>
                          {tier.gradeMobilityShortLabel}
                        </div>
                        {languageLevel !== 'E' && (
                          <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                            어학 {formatPct(tier.languagePassRate, 0)} (통과 ×{tier.languageFunnelMultiplier.toFixed(2)})
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-slate-800 tabular-nums">
                        <div>{formatPct(tier.pRecommendPerContact, 2)}</div>
                        <div className="text-[11px] text-slate-400">
                          보정 응답 {formatPct(tier.effectiveContactToChat, 2)} · 기본 {(tier.pBaseRecommendPerContact * 100).toFixed(1)}명/100명
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-slate-800 tabular-nums">
                        {formatPct(tier.pPass, 1)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-slate-800 tabular-nums">
                        {formatPct(tier.pAcceptAdjusted, 1)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-medium text-slate-900 tabular-nums">
                        {formatPct(tier.pHireGivenRecommend, 2)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-semibold text-blue-700 tabular-nums">
                        {formatPct(tier.pHirePerContact, 2)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-medium text-slate-900 tabular-nums">
                        {formatCount(tier.requiredRecommends)}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-semibold text-slate-900 tabular-nums">
                        {formatCount(tier.requiredContacts)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Funnel Simulator */}
      <section id="section-simulator" className="scroll-mt-20 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              03. 단계별 전환율 시뮬레이터 (What-If 조정)
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              각 Tier의 후보자 현재직사 등급·풀 규모·전환율을 조정해 1명 클로징에 필요한 컨택·추천 볼륨 변화를 확인합니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdateTier(activeTier.tier, {
                  pContactToChat: jobMeta.defaultContactToChat,
                  pChatToRecommend: jobMeta.defaultChatToRecommend,
                })
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {jobMeta.shortLabel} 기준 적용 (응답 {Number((jobMeta.defaultContactToChat * 100).toFixed(1))}% · 추천 {Math.round(jobMeta.defaultChatToRecommend * 100)}%)
            </button>
            {isModified && (
              <button
                type="button"
                onClick={onResetTiers}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                전환율 초기화
              </button>
            )}
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {tiers.map((t) => (
                <button
                  key={t.tier}
                  type="button"
                  onClick={() => setSelectedTierName(t.tier)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedTierName === t.tier
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.tier}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Job Category Benchmark Strip (4 Categories) */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {JOB_CATEGORY_OPTIONS.map((catKey) => {
            const meta = JOB_CATEGORY_META[catKey];
            const isActive = jobCategory === catKey;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() => onChangeJobCategory(catKey)}
                className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                  isActive
                    ? 'border-blue-600 bg-blue-50/50'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className={`text-xs font-semibold ${isActive ? 'text-blue-700' : 'text-slate-900'}`}>
                    {meta.shortLabel}
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                    {meta.responseRateLabel}
                  </span>
                </div>
                <p className="mt-1 truncate text-[11px] text-slate-500">{meta.examples}</p>
              </button>
            );
          })}
        </div>

        {/* JD Language Requirement Selector & Matrix */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-slate-800">
                JD 어학 조건 (재직사 등급 × 직무군별 충족 확률 반영)
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                {langMeta.description}
                {languageEvidence ? ` — 근거: ${languageEvidence}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowLangMatrix((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
            >
              기업등급 × 직무군 어학 충족률표 {showLangMatrix ? '접기' : '보기'}
              {showLangMatrix ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {LANGUAGE_OPTIONS.map((lvl) => {
              const meta = LANGUAGE_REQUIREMENT_META[lvl];
              const isActive = languageLevel === lvl;
              const activePass = getLanguagePassRate(
                lvl,
                activeTier.candidateSourceGrade,
                jobCategory
              );
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChangeLanguageLevel(lvl)}
                  className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    isActive
                      ? 'border-blue-600 bg-blue-50/50'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span
                      className={`text-xs font-semibold whitespace-nowrap ${
                        isActive ? 'text-blue-700' : 'text-slate-900'
                      }`}
                    >
                      {meta.shortLabel}
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums">
                      {Math.round(activePass * 100)}%
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[11px] text-slate-500">
                    {activeTier.tier} ({COMPANY_GRADE_META[activeTier.candidateSourceGrade].code}) 기준
                  </p>
                </button>
              );
            })}
          </div>

          {showLangMatrix && (
            <div className="border-t border-slate-100 pt-4 space-y-4 overflow-x-auto">
              <div>
                <div className="mb-2 text-xs font-medium text-slate-600">
                  1) {jobMeta.label} 직무군 · 재직사 등급 × JD 어학 조건별 충족 확률
                </div>
                <table className="w-full min-w-[540px] border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-1.5 pr-3 text-left font-medium">JD 어학 수준 \ 현재직사</th>
                      {GRADE_OPTIONS.map((g) => (
                        <th key={g} className="px-2 py-1.5 text-right font-medium">
                          {COMPANY_GRADE_META[g].shortLabel}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(['A', 'B', 'C', 'D'] as const).map((lvl) => (
                      <tr key={lvl} className={languageLevel === lvl ? 'bg-blue-50/40' : ''}>
                        <td className="py-1.5 pr-3 font-medium text-slate-800">
                          {LANGUAGE_REQUIREMENT_META[lvl].label}
                        </td>
                        {GRADE_OPTIONS.map((g) => {
                          const rate = LANGUAGE_PASS_RATE_TABLE[jobCategory][lvl][g];
                          const isCellActive =
                            languageLevel === lvl && activeTier.candidateSourceGrade === g;
                          return (
                            <td
                              key={g}
                              className={`px-2 py-1.5 text-right font-mono tabular-nums ${
                                isCellActive
                                  ? 'font-semibold text-blue-700'
                                  : rate >= 0.65
                                    ? 'text-emerald-700'
                                    : rate < 0.2
                                      ? 'text-red-700'
                                      : 'text-slate-700'
                              }`}
                            >
                              {Math.round(rate * 100)}%
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {languageLevel !== 'E' && (
                <div>
                  <div className="mb-2 text-xs font-medium text-slate-600">
                    2) 선택된 어학 조건({langMeta.shortLabel}) · 직무군별 충족 확률 비교
                  </div>
                  <table className="w-full min-w-[540px] border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-1.5 pr-3 text-left font-medium">직무군 (어학역량 순)</th>
                        {GRADE_OPTIONS.map((g) => (
                          <th key={g} className="px-2 py-1.5 text-right font-medium">
                            {COMPANY_GRADE_META[g].shortLabel}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(['SALES', 'GENERAL_OPS_MKT', 'TECH_DEV', 'TECH_SUPPORT'] as JobCategory[]).map(
                        (cat) => (
                          <tr key={cat} className={jobCategory === cat ? 'bg-blue-50/40' : ''}>
                            <td className="py-1.5 pr-3 font-medium text-slate-800">
                              {JOB_CATEGORY_META[cat].shortLabel}
                            </td>
                            {GRADE_OPTIONS.map((g) => {
                              const rate = getLanguagePassRate(languageLevel, g, cat);
                              return (
                                <td
                                  key={g}
                                  className="px-2 py-1.5 text-right font-mono text-slate-700 tabular-nums"
                                >
                                  {Math.round(rate * 100)}%
                                </td>
                              );
                            })}
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              <p className="text-[11px] text-slate-500">
                * A(대기업) 재직자는 B(유창함) 이상 충족 확률이 높으며 하위 기업(B→D1→D2/C)으로 갈수록 낮아집니다. 직무군별로는 영업·관리운영/마케팅이 높고 기술개발은 중간, 기술지원은 낮게 반영됩니다.
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
          {/* Left: Sliders for selected Tier */}
          <div className="space-y-4 lg:col-span-7">
            {/* Candidate Current Company Grade Selector */}
            <div className="border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label htmlFor="tier-source-grade" className="text-xs font-medium text-slate-700">
                  후보자 주력 현재직사 등급 (타겟: {COMPANY_GRADE_META[targetGrade].shortLabel})
                </label>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${getMobilityColor(
                    activeTier.gradeMobilityDirection
                  )}`}
                >
                  {activeTier.gradeMobilityLabel}
                </span>
              </div>
              <select
                id="tier-source-grade"
                value={activeTier.candidateSourceGrade}
                onChange={(e) =>
                  onUpdateTier(activeTier.tier, {
                    candidateSourceGrade: e.target.value as CompanyGrade,
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                {GRADE_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {COMPANY_GRADE_META[g].label} (서열 {COMPANY_GRADE_META[g].rank}등급)
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-slate-500">
                하향 이동 시 이직의향률(×0.20~0.55)과 컨택 응답률(기준 대비 50% 이상 하향 · ×0.25~0.50)이 동시에 하락하며, 상향 이동 시 응답·추천율이 상승합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="tier-total-pool" className="font-medium text-slate-700">
                    국내 유효 풀 규모
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {activeTier.totalPool.toLocaleString('ko-KR')}명
                  </span>
                </div>
                <input
                  id="tier-total-pool"
                  type="range"
                  min={20}
                  max={2500}
                  step={10}
                  value={activeTier.totalPool}
                  onChange={(e) =>
                    onUpdateTier(activeTier.tier, { totalPool: Number(e.target.value) })
                  }
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="tier-active-rate" className="font-medium text-slate-700">
                    기본 이직 의향률
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatPct(activeTier.activeRate, 0)}
                    {activeTier.activeRateMultiplier !== 1 && (
                      <span className="text-red-700"> → {formatPct(activeTier.effectiveActiveRate, 1)}</span>
                    )}
                  </span>
                </div>
                <input
                  id="tier-active-rate"
                  type="range"
                  min={5}
                  max={60}
                  step={1}
                  value={Math.round(activeTier.activeRate * 100)}
                  onChange={(e) =>
                    onUpdateTier(activeTier.tier, { activeRate: Number(e.target.value) / 100 })
                  }
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="tier-c2c" className="font-medium text-slate-700">
                    P(컨택 → 응답률)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatPct(activeTier.pContactToChat, 1)}
                    {activeTier.responseRateMultiplier !== 1 && (
                      <span className={activeTier.responseRateMultiplier < 1 ? 'text-red-700' : 'text-emerald-700'}>
                        {' '}→ {formatPct(activeTier.effectiveContactToChat, 2)}
                      </span>
                    )}
                  </span>
                </div>
                <input
                  id="tier-c2c"
                  type="range"
                  min={0.5}
                  max={25}
                  step={0.5}
                  value={Number((activeTier.pContactToChat * 100).toFixed(1))}
                  onChange={(e) =>
                    onUpdateTier(activeTier.tier, { pContactToChat: Number(e.target.value) / 100 })
                  }
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
                  <span>0.5%</span>
                  <span>
                    {jobMeta.shortLabel} 기준 {Number((jobMeta.defaultContactToChat * 100).toFixed(1))}%
                  </span>
                  <span>25%</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="tier-c2r" className="font-medium text-slate-700">
                    P(응답 → 추천 진행률)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatPct(activeTier.pChatToRecommend, 0)}
                  </span>
                </div>
                <input
                  id="tier-c2r"
                  type="range"
                  min={5}
                  max={80}
                  step={1}
                  value={Math.round(activeTier.pChatToRecommend * 100)}
                  onChange={(e) =>
                    onUpdateTier(activeTier.tier, { pChatToRecommend: Number(e.target.value) / 100 })
                  }
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
                  <span>5%</span>
                  <span>
                    {jobMeta.shortLabel} 기준 {Math.round(jobMeta.defaultChatToRecommend * 100)}%
                  </span>
                  <span>80%</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="tier-doc" className="font-medium text-slate-700">
                    P(서류 · 1차 통과)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatPct(activeTier.pDocAndFirstPass, 0)}
                  </span>
                </div>
                <input
                  id="tier-doc"
                  type="range"
                  min={10}
                  max={90}
                  step={1}
                  value={Math.round(activeTier.pDocAndFirstPass * 100)}
                  onChange={(e) =>
                    onUpdateTier(activeTier.tier, { pDocAndFirstPass: Number(e.target.value) / 100 })
                  }
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <label htmlFor="tier-final" className="font-medium text-slate-700">
                    P(최종 면접 합격)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatPct(activeTier.pFinalPass, 0)}
                  </span>
                </div>
                <input
                  id="tier-final"
                  type="range"
                  min={10}
                  max={90}
                  step={1}
                  value={Math.round(activeTier.pFinalPass * 100)}
                  onChange={(e) =>
                    onUpdateTier(activeTier.tier, { pFinalPass: Number(e.target.value) / 100 })
                  }
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex justify-between text-xs">
                  <label htmlFor="tier-offer" className="font-medium text-slate-700">
                    P(기본 오퍼 수락률) — C_index 보정 전 기본치
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatPct(activeTier.pBaseOfferAccept, 0)} → 보정 후{' '}
                    <span className="text-blue-700">{formatPct(activeTier.pAcceptAdjusted, 1)}</span>
                  </span>
                </div>
                <input
                  id="tier-offer"
                  type="range"
                  min={20}
                  max={95}
                  step={1}
                  value={Math.round(activeTier.pBaseOfferAccept * 100)}
                  onChange={(e) =>
                    onUpdateTier(activeTier.tier, { pBaseOfferAccept: Number(e.target.value) / 100 })
                  }
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Right: 1-Hire Pipeline Funnel Waterfall */}
          <div className="flex flex-col justify-between border-t border-slate-200 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div>
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  {activeTier.tier} 1명 입사 목표 퍼널 시뮬레이션
                </h3>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  C {cIndex.toFixed(2)} · 이동 ×{activeTier.gradeMobilityMultiplier.toFixed(2)}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  { label: '1. 아웃바운드 컨택', count: sampleContacts, width: 100, note: '목표 최소 볼륨' },
                  {
                    label: '2. 컨택 응답 · 대화 시작 (이동 보정)',
                    count: simChats,
                    width: (simChats / sampleContacts) * 100,
                    note:
                      activeTier.responseRateMultiplier !== 1
                        ? `${formatPct(activeTier.effectiveContactToChat, 2)} (기준×${activeTier.responseRateMultiplier.toFixed(2)})`
                        : formatPct(activeTier.effectiveContactToChat, 1),
                  },
                  {
                    label:
                      languageLevel !== 'E'
                        ? '3. 추천 진행 (C_index × 이동 × 어학 보정)'
                        : '3. 추천 진행 (C_index × 이동계수 보정)',
                    count: simRecommends,
                    width: (simRecommends / sampleContacts) * 100,
                    note:
                      languageLevel !== 'E'
                        ? `${formatPct(activeTier.pRecommendPerContact, 2)} (어학×${activeTier.languageFunnelMultiplier.toFixed(2)})`
                        : formatPct(activeTier.pRecommendPerContact, 2),
                  },
                  {
                    label: '4. 서류·1차 면접 통과',
                    count: simDocPass,
                    width: (simDocPass / sampleContacts) * 100,
                    note: formatPct(activeTier.pDocAndFirstPass, 0),
                  },
                  {
                    label: '5. 최종 면접 합격',
                    count: simFinalPass,
                    width: (simFinalPass / sampleContacts) * 100,
                    note: formatPct(activeTier.pFinalPass, 0),
                  },
                  {
                    label: '6. 최종 오퍼 수락 (입사)',
                    count: simHires,
                    width: Math.max(4, (simHires / sampleContacts) * 100),
                    note: formatPct(activeTier.pAcceptAdjusted, 1),
                  },
                ].map((step) => (
                  <div key={step.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-700">{step.label}</span>
                      <span className="font-mono text-slate-900 tabular-nums">
                        {step.count >= 100
                          ? Math.round(step.count).toLocaleString('ko-KR')
                          : step.count.toFixed(1)}
                        명 <span className="text-slate-400">({step.note})</span>
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded bg-slate-100">
                      <div
                        className="h-full rounded bg-blue-600 transition-all duration-200"
                        style={{ width: `${Math.min(100, Math.max(3, step.width))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600 tabular-nums space-y-1">
              <div className="flex justify-between">
                <span>100명 컨택당 추천 수 (기본 → 보정)</span>
                <span className="font-mono font-semibold text-slate-900">
                  {(activeTier.pBaseRecommendPerContact * 100).toFixed(1)}명 →{' '}
                  <span className="text-blue-700">{(activeTier.pRecommendPerContact * 100).toFixed(1)}명</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span>추천 1명당 입사 확률</span>
                <span className="font-mono font-semibold text-slate-900">
                  {formatPct(activeTier.pHireGivenRecommend, 2)} (필요 추천 {formatCount(activeTier.requiredRecommends)})
                </span>
              </div>
              <div className="flex justify-between">
                <span>컨택 1명당 입사 확률</span>
                <span className="font-mono font-semibold text-blue-700">
                  {formatPct(activeTier.pHirePerContact, 2)} (필요 컨택 {formatCount(activeTier.requiredContacts)})
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
