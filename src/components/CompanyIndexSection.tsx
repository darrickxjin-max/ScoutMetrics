import React, { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import {
  BLIND_TIER_META,
  COMPANY_GRADE_META,
  LOCATION_COEFFICIENT_MATRIX,
  LOCATION_TIER_META,
  formatDurationLabel,
  type BlindRatingTier,
  type CompanyAttractivenessComputed,
  type CompanyGrade,
  type ComputedDiagnosis,
  type LocationTier,
} from '../lib/headhuntingMath.ts';

interface CompanyIndexSectionProps {
  company: CompanyAttractivenessComputed;
  diagnosis: ComputedDiagnosis;
  isModified: boolean;
  onUpdateCompany: (patch: {
    grade?: CompanyGrade;
    adjustedBaseScore?: number;
    blindTier?: BlindRatingTier;
    locationTier?: LocationTier;
  }) => void;
  onResetCompany: () => void;
}

const GRADE_KEYS: CompanyGrade[] = ['A', 'B', 'C', 'D1', 'D2'];
const LOCATION_KEYS: LocationTier[] = ['L1', 'L2', 'L3', 'L4', 'L5'];

export const CompanyIndexSection: React.FC<CompanyIndexSectionProps> = ({
  company,
  diagnosis,
  isModified,
  onUpdateCompany,
  onResetCompany,
}) => {
  const [showLocationMatrix, setShowLocationMatrix] = useState(false);

  const gradeMeta = COMPANY_GRADE_META[company.grade];
  const blindMeta = BLIND_TIER_META[company.blindTier];
  const locationMeta = LOCATION_TIER_META[company.locationTier];

  const cIndexColor =
    company.cIndex >= 1.15
      ? 'text-emerald-700'
      : company.cIndex >= 0.9
        ? 'text-slate-900'
        : company.cIndex >= 0.65
          ? 'text-amber-700'
          : 'text-red-700';

  const difficultyColor =
    diagnosis.sourcingDifficulty === '초극상'
      ? 'text-red-800'
      : diagnosis.sourcingDifficulty === '극상'
        ? 'text-red-700'
        : diagnosis.sourcingDifficulty === '상'
          ? 'text-amber-700'
          : diagnosis.sourcingDifficulty === '중'
            ? 'text-blue-700'
            : 'text-emerald-700';

  const locationCoeffColor =
    company.locationCoefficient >= 1.0
      ? 'text-emerald-700'
      : company.locationCoefficient >= 0.85
        ? 'text-slate-800'
        : company.locationCoefficient >= 0.5
          ? 'text-amber-700'
          : 'text-red-700';

  return (
    <section id="section-cindex" className="scroll-mt-20 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            01. 기업 매력도 (C_index) 산출 및 포지션 핵심 진단
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            중견/시리즈 C 기준(75점=1.00)에 블라인드 평판 및 기업유형×근무위치 보정계수를 반영해 소싱 경쟁력을 산출합니다.
          </p>
        </div>
        {isModified && (
          <button
            type="button"
            onClick={onResetCompany}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            초기 산출값 복원
          </button>
        )}
      </div>

      {/* Main 2-column split: Left C_index Math & Interactive Simulator | Right Position Diagnosis */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* Left: C_index Breakdown & Live Controls */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-7">
          {/* Formula Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-5">
            <div>
              <div className="text-xs font-medium text-slate-500">최종 기업 매력도 지수 (C_index)</div>
              <div className="mt-1 flex items-baseline gap-3">
                <span className={`font-mono text-3xl font-semibold tabular-nums ${cIndexColor}`}>
                  {company.cIndex.toFixed(2)}
                </span>
                <span className="text-sm font-medium text-slate-600">{company.cIndexTierLabel}</span>
              </div>
            </div>
            <div className="text-right font-mono text-xs text-slate-500 tabular-nums">
              <div>
                ({company.adjustedBaseScore} / 75) × {company.blindCoefficient.toFixed(2)} ×{' '}
                {company.locationCoefficient.toFixed(2)}
              </div>
              <div className="mt-0.5 text-slate-400">기본점 정규화 × 블라인드 계수 × 위치 계수</div>
            </div>
          </div>

          {/* Interactive Parameter Controls */}
          <div className="grid grid-cols-1 gap-5 border-b border-slate-200 px-6 py-5 sm:grid-cols-3">
            <div>
              <label htmlFor="sim-grade-select" className="block text-xs font-medium text-slate-600">
                기업 분류 등급
              </label>
              <select
                id="sim-grade-select"
                value={company.grade}
                onChange={(e) => {
                  const nextGrade = e.target.value as CompanyGrade;
                  onUpdateCompany({
                    grade: nextGrade,
                    adjustedBaseScore: COMPANY_GRADE_META[nextGrade].defaultScore,
                  });
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                {GRADE_KEYS.map((g) => (
                  <option key={g} value={g}>
                    {COMPANY_GRADE_META[g].label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-slate-500">
                {gradeMeta.criteria} · {gradeMeta.baseRange[0]}~{gradeMeta.baseRange[1]}점
              </p>
            </div>

            <div>
              <label htmlFor="sim-location-select" className="block text-xs font-medium text-slate-600">
                근무 위치 순위
              </label>
              <select
                id="sim-location-select"
                value={company.locationTier}
                onChange={(e) => onUpdateCompany({ locationTier: e.target.value as LocationTier })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                {LOCATION_KEYS.map((loc) => (
                  <option key={loc} value={loc}>
                    {LOCATION_TIER_META[loc].label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-slate-500">
                적용 위치 계수{' '}
                <span className={`font-mono font-semibold tabular-nums ${locationCoeffColor}`}>
                  ×{company.locationCoefficient.toFixed(2)}
                </span>{' '}
                · {company.locationDetail}
              </p>
            </div>

            <div>
              <label htmlFor="sim-blind-select" className="block text-xs font-medium text-slate-600">
                블라인드 평판 계수
              </label>
              <select
                id="sim-blind-select"
                value={company.blindTier}
                onChange={(e) => onUpdateCompany({ blindTier: e.target.value as BlindRatingTier })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                {(Object.keys(BLIND_TIER_META) as BlindRatingTier[]).map((b) => (
                  <option key={b} value={b}>
                    {BLIND_TIER_META[b].label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-slate-500">{blindMeta.description}</p>
            </div>

            <div className="sm:col-span-3">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-base-score" className="font-medium text-slate-600">
                  조정된 기본 매력도 점수 (가감점 반영 후)
                </label>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {company.adjustedBaseScore} / 100점
                </span>
              </div>
              <input
                id="sim-base-score"
                type="range"
                min={0}
                max={100}
                step={1}
                value={company.adjustedBaseScore}
                onChange={(e) => onUpdateCompany({ adjustedBaseScore: Number(e.target.value) })}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                <span>0점</span>
                <span>기본 등급 추정: {company.rawGradeScore}점</span>
                <span>100점</span>
              </div>
            </div>
          </div>

          {/* Location Rule Evaluation & Toggleable Matrix */}
          <div className="border-b border-slate-200 px-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-medium text-slate-500">
                근무 위치 평가 ({locationMeta.rankLabel} · {locationMeta.examples})
              </div>
              <button
                type="button"
                onClick={() => setShowLocationMatrix((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
              >
                기업유형 × 위치 계수표 {showLocationMatrix ? '접기' : '보기'}
                {showLocationMatrix ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
            <p className={`mt-1.5 text-sm leading-relaxed ${locationCoeffColor}`}>
              {company.locationPreferenceNote}
            </p>

            {showLocationMatrix && (
              <div className="mt-3 overflow-x-auto border-t border-slate-100 pt-3">
                <table className="w-full min-w-[520px] border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-1.5 pr-3 text-left font-medium">기업 분류 \ 위치</th>
                      {LOCATION_KEYS.map((loc) => (
                        <th key={loc} className="px-2 py-1.5 text-right font-medium">
                          {LOCATION_TIER_META[loc].rankLabel}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {GRADE_KEYS.map((g) => (
                      <tr key={g}>
                        <td className="py-1.5 pr-3 font-medium text-slate-700">
                          {COMPANY_GRADE_META[g].shortLabel}
                        </td>
                        {LOCATION_KEYS.map((loc) => {
                          const coeff = LOCATION_COEFFICIENT_MATRIX[g][loc];
                          const isCurrent = company.grade === g && company.locationTier === loc;
                          return (
                            <td key={loc} className="px-2 py-1.5 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCompany({
                                    grade: g,
                                    locationTier: loc,
                                  })
                                }
                                className={`rounded px-1.5 py-0.5 font-mono tabular-nums transition-colors ${
                                  isCurrent
                                    ? 'bg-blue-600 font-semibold text-white'
                                    : coeff < 0.4
                                      ? 'text-red-700 hover:bg-red-50'
                                      : coeff >= 1.0
                                        ? 'text-emerald-700 hover:bg-emerald-50'
                                        : 'text-slate-700 hover:bg-slate-100'
                                }`}
                              >
                                ×{coeff.toFixed(2)}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-2 text-[11px] text-slate-500">
                  * 셀을 클릭하면 해당 기업 분류 × 근무 위치 조합을 즉시 시뮬레이션합니다. 대기업(A)은 4순위 경기권도 0.95x를 유지하며, 스타트업(D1/D2)은 판교 이하에서 선호도가 0.15~0.25x로 급감합니다.
                </p>
              </div>
            )}
          </div>

          {/* Adjustments & Rationale Table */}
          <div className="flex-1 divide-y divide-slate-100 px-6 py-4">
            <div className="pb-3">
              <div className="text-xs font-medium text-slate-500">가감점 보정 내역 및 평판 근거</div>
              <div className="mt-2 space-y-2">
                {company.adjustments.length === 0 ? (
                  <p className="text-sm text-slate-500">별도 가감점 보정 항목이 없습니다.</p>
                ) : (
                  company.adjustments.map((adj, idx) => (
                    <div key={idx} className="flex items-start justify-between gap-4 text-sm">
                      <div>
                        <span className="font-medium text-slate-800">{adj.label}</span>
                        <p className="text-xs text-slate-500">{adj.reason}</p>
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                          adj.delta >= 0 ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {adj.delta >= 0 ? `+${adj.delta}점` : `${adj.delta}점`}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="pt-3 text-xs leading-relaxed text-slate-600">
              <span className="font-medium text-slate-800">블라인드 평판 근거: </span>
              {company.blindEvidence}
            </div>

            <div className="pt-3 text-sm leading-relaxed text-slate-700">{company.cIndexRationale}</div>
          </div>
        </div>

        {/* Right: Position Core Diagnosis */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-5">
            <div>
              <div className="text-xs font-medium text-slate-500">종합 포지션 소싱 난이도 (Tier 1~3 합산)</div>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className={`text-2xl font-semibold ${difficultyColor}`}>
                  난이도 {diagnosis.sourcingDifficulty}
                </span>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  예상 충원 기간 {formatDurationLabel(diagnosis)}
                </span>
              </div>
            </div>
            <div className="text-right font-mono tabular-nums">
              <div className="text-xs text-slate-500">3개 범위 합산 점수</div>
              <div className="mt-0.5 text-lg font-semibold text-slate-900">
                {diagnosis.expansion.compositeScore.toFixed(1)}{' '}
                <span className="text-xs font-normal text-slate-400">/ 300점</span>
              </div>
            </div>
          </div>

          <div className="flex-1 divide-y divide-slate-100 px-6 py-5">
            {diagnosis.tier1RuleNote && (
              <div className="pb-4">
                <div
                  className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                    diagnosis.tier1RuleApplied === 'COMPOSITE_CRITICAL'
                      ? 'border-red-200 bg-red-50 text-red-800'
                      : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  <span className="font-semibold">
                    {diagnosis.tier1RuleApplied === 'COMPOSITE_CRITICAL'
                      ? '[초극상 · 전면 확장 충원 한계] '
                      : '[극상 · 전면 확장 장기전] '}
                  </span>
                  {diagnosis.tier1RuleNote}
                </div>
              </div>
            )}

            <div className={diagnosis.tier1RuleNote ? 'py-4' : 'pb-4'}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800">
                  Tier 1 단독 · Tier 1+2 · Tier 1+2+3 합산 평가
                </span>
                <span className="text-[11px] text-slate-400">범위별 기여점수 / Active 1명+ 확률</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {diagnosis.expansion.headlineSummary}
              </p>
              <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
                {diagnosis.expansion.scenarios.map((sc) => {
                  const verdictColor =
                    sc.possibilityLevel === 'HIGH'
                      ? 'text-emerald-700'
                      : sc.possibilityLevel === 'MODERATE'
                        ? 'text-blue-700'
                        : sc.possibilityLevel === 'LOW'
                          ? 'text-amber-700'
                          : 'text-red-700';
                  return (
                    <div key={sc.scope} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-medium text-slate-900">{sc.label}</span>
                          <span className="font-mono text-[11px] font-semibold text-slate-700 tabular-nums">
                            {sc.scopeScore.toFixed(1)}/100점
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                          Active {sc.combinedActivePool.toLocaleString('ko-KR')}명 · 기대{' '}
                          {sc.expectedActiveHires.toFixed(2)}명
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="flex items-baseline justify-end gap-2">
                          <span className={`font-mono text-sm font-semibold tabular-nums ${verdictColor}`}>
                            {(sc.activeHireProbability * 100).toFixed(1)}%
                          </span>
                          <span className={`text-[11px] font-semibold ${verdictColor}`}>
                            {sc.possibilityLabel}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-slate-400 tabular-nums">
                          {sc.estimatedWeeksLabel}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 font-mono text-[10px] text-slate-400 tabular-nums">
                분류 기준 (300점): 초극상 &lt;30 · 극상 30~79 · 상 80~164 · 중 165~239 · 하 240+
              </div>
            </div>

            <div className="py-4">
              <div className="text-xs font-medium text-slate-500">난이도 진단 요약</div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {diagnosis.sourcingDifficultyReason}
              </p>
            </div>

            <div className="py-4">
              <div className="text-xs font-medium text-slate-500">핵심 요구역량</div>
              <ul className="mt-2 space-y-2">
                {diagnosis.coreRequirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <span className="font-mono text-xs font-semibold text-blue-600 tabular-nums mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <div className="text-xs font-medium text-slate-500">채용 병목 지점</div>
              <ul className="mt-2 space-y-2">
                {diagnosis.bottlenecks.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums mt-0.5">
                      !
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
