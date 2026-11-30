import React, { useState, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import type { ScorecardDimension } from '../lib/headhuntingMath.ts';

interface ScorecardSectionProps {
  scorecard: ScorecardDimension[];
}

export const ScorecardSection: React.FC<ScorecardSectionProps> = ({ scorecard }) => {
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    scorecard.forEach((dim) => {
      initial[dim.key] = dim.targetBaselinePoints;
    });
    return initial;
  });

  useEffect(() => {
    const next: Record<string, number> = {};
    scorecard.forEach((dim) => {
      next[dim.key] = dim.targetBaselinePoints;
    });
    setScores(next);
  }, [scorecard]);

  const totalScore = scorecard.reduce((sum, dim) => sum + (scores[dim.key] ?? 0), 0);

  const verdict =
    totalScore >= 85
      ? { label: '즉시 추천 권장 (Strong Fit)', cls: 'text-emerald-700' }
      : totalScore >= 70
        ? { label: '조건부 추천 · 보완 검증 필요', cls: 'text-amber-700' }
        : { label: '추천 보류 · 핵심 역량 재검토', cls: 'text-red-700' };

  const handleReset = () => {
    const next: Record<string, number> = {};
    scorecard.forEach((dim) => {
      next[dim.key] = dim.targetBaselinePoints;
    });
    setScores(next);
  };

  return (
    <section id="section-scorecard" className="scroll-mt-20 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            04. 후보자 스코어카드 (100점 만점 평가 루브릭 &amp; 채점기)
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            5개 고정 배점 영역(30·25·15·15·15점) 기준으로 개별 후보자 추천 전 적합도를 정량 검증합니다.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-slate-500">시뮬레이션 합산 점수</div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                {totalScore}
              </span>
              <span className="font-mono text-xs text-slate-400">/ 100점</span>
              <span className={`text-xs font-semibold ${verdict.cls}`}>{verdict.label}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            기준점 복원
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white divide-y divide-slate-200">
        {scorecard.map((dim, idx) => {
          const val = scores[dim.key] ?? dim.targetBaselinePoints;
          const pct = Math.round((val / dim.maxPoints) * 100);
          return (
            <div key={dim.key} className="grid grid-cols-1 gap-6 px-6 py-5 lg:grid-cols-12">
              {/* Left: Title & Description */}
              <div className="lg:col-span-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-900">
                    {idx + 1}. {dim.title}
                  </h3>
                  <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                    배점 {dim.maxPoints}점
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{dim.description}</p>

                {/* Interactive Score Slider */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor={`score-${dim.key}`} className="font-medium text-slate-700">
                      후보자 평가 점수
                    </label>
                    <span className="font-mono font-semibold text-blue-700 tabular-nums">
                      {val} / {dim.maxPoints}점 ({pct}%)
                    </span>
                  </div>
                  <input
                    id={`score-${dim.key}`}
                    type="range"
                    min={0}
                    max={dim.maxPoints}
                    step={1}
                    value={val}
                    onChange={(e) =>
                      setScores((prev) => ({ ...prev, [dim.key]: Number(e.target.value) }))
                    }
                    className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                  />
                </div>
              </div>

              {/* Middle: Criteria */}
              <div className="lg:col-span-5">
                <div className="text-xs font-medium text-slate-500">고득점 검증 기준</div>
                <ul className="mt-2 space-y-1.5">
                  {dim.evaluationCriteria.map((c, i) => (
                    <li key={i} className="text-sm leading-relaxed text-slate-700">
                      · {c}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: Red Flags */}
              <div className="lg:col-span-3">
                <div className="text-xs font-medium text-red-700">감점 / 주의 시그널</div>
                <ul className="mt-2 space-y-1.5">
                  {dim.redFlags.map((rf, i) => (
                    <li key={i} className="text-xs leading-relaxed text-slate-600">
                      - {rf}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
