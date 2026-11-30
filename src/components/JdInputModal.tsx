import React, { useState, useEffect } from 'react';
import { X, ArrowRight, RotateCcw, AlertCircle } from 'lucide-react';
import {
  BLIND_TIER_META,
  COMPANY_GRADE_META,
  JOB_CATEGORY_META,
  LANGUAGE_REQUIREMENT_META,
  LOCATION_TIER_META,
  type BlindRatingTier,
  type CompanyGrade,
  type HeadhuntingAnalysis,
  type JobCategory,
  type LanguageRequirementLevel,
  type LocationTier,
} from '../lib/headhuntingMath.ts';
import { PRESET_ANALYSES } from '../data/presets.ts';

interface JdInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAnalysisComplete: (analysis: HeadhuntingAnalysis) => void;
  initialCompanyInfo?: string;
  initialJdText?: string;
}

export const JdInputModal: React.FC<JdInputModalProps> = ({
  isOpen,
  onClose,
  onAnalysisComplete,
  initialCompanyInfo = '',
  initialJdText = '',
}) => {
  const [companyInfo, setCompanyInfo] = useState(initialCompanyInfo);
  const [jdText, setJdText] = useState(initialJdText);
  const [overrideGrade, setOverrideGrade] = useState<CompanyGrade | 'AUTO'>('AUTO');
  const [overrideBlindTier, setOverrideBlindTier] = useState<BlindRatingTier | 'AUTO'>('AUTO');
  const [overrideLocationTier, setOverrideLocationTier] = useState<LocationTier | 'AUTO'>('AUTO');
  const [overrideJobCategory, setOverrideJobCategory] = useState<JobCategory | 'AUTO'>('AUTO');
  const [overrideLanguageLevel, setOverrideLanguageLevel] = useState<
    LanguageRequirementLevel | 'AUTO'
  >('AUTO');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSlowRetry, setIsSlowRetry] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      setIsSlowRetry(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isSubmitting) {
      setIsSlowRetry(false);
      return;
    }
    const timer = setTimeout(() => setIsSlowRetry(true), 4000);
    return () => clearTimeout(timer);
  }, [isSubmitting]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const loadSample = (preset: HeadhuntingAnalysis) => {
    setCompanyInfo(preset.rawCompanyInput);
    setJdText(preset.rawJdInput);
    setOverrideGrade('AUTO');
    setOverrideBlindTier('AUTO');
    setOverrideLocationTier('AUTO');
    setOverrideJobCategory('AUTO');
    setOverrideLanguageLevel('AUTO');
    setErrorMsg(null);
  };

  const handleClear = () => {
    setCompanyInfo('');
    setJdText('');
    setOverrideGrade('AUTO');
    setOverrideBlindTier('AUTO');
    setOverrideLocationTier('AUTO');
    setOverrideJobCategory('AUTO');
    setOverrideLanguageLevel('AUTO');
    setErrorMsg(null);
  };

  const runAnalysis = async () => {
    setErrorMsg(null);

    if (companyInfo.trim().length < 10) {
      setErrorMsg('기업 소개를 최소 10자 이상 입력해 주세요. (매출, 투자 단계, 근무 위치, 블라인드 평판 등)');
      return;
    }
    if (jdText.trim().length < 20) {
      setErrorMsg('JD(직무기술서) 내용을 최소 20자 이상 입력해 주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyInfo: companyInfo.trim(),
          jdText: jdText.trim(),
          overrideJobCategory: overrideJobCategory === 'AUTO' ? undefined : overrideJobCategory,
          overrideLanguageLevel:
            overrideLanguageLevel === 'AUTO' ? undefined : overrideLanguageLevel,
          overrideGrade: overrideGrade === 'AUTO' ? undefined : overrideGrade,
          overrideBlindTier: overrideBlindTier === 'AUTO' ? undefined : overrideBlindTier,
          overrideLocationTier: overrideLocationTier === 'AUTO' ? undefined : overrideLocationTier,
        }),
      });

      const rawBody = await response.text();
      let data: { analysis?: HeadhuntingAnalysis; error?: string } | null = null;
      if (rawBody.trim()) {
        try {
          data = JSON.parse(rawBody) as { analysis?: HeadhuntingAnalysis; error?: string };
        } catch {
          data = null;
        }
      }

      if (!response.ok || !data?.analysis) {
        if (data?.error) {
          throw new Error(data.error);
        }
        if (response.status === 404 || response.status === 405) {
          throw new Error(
            `분석 API(/api/analyze)를 호출할 수 없습니다(HTTP ${response.status}). Cloudflare Pages 배포 시 Functions 설정과 GEMINI_API_KEY 환경변수를 확인해 주세요.`
          );
        }
        if ([502, 503, 504, 520, 522, 524].includes(response.status)) {
          throw new Error(
            `서버 또는 게이트웨이 응답이 지연되어 중단되었습니다(HTTP ${response.status}). 잠시 후 다시 시도해 주세요.`
          );
        }
        if (!rawBody.trim()) {
          throw new Error(
            `서버에서 빈 응답이 반환되었습니다(HTTP ${response.status}). 백엔드 API 상태와 GEMINI_API_KEY 설정을 확인해 주세요.`
          );
        }
        throw new Error(
          `분석 서버 응답을 해석할 수 없습니다(HTTP ${response.status}). 잠시 후 다시 시도해 주세요.`
        );
      }

      onAnalysisComplete(data.analysis);
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '네트워크 오류가 발생했습니다.';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await runAnalysis();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-jd-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="modal-jd-title" className="text-lg font-semibold text-slate-900">
              새 포지션 시장성 · 입사 확률 분석
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              기업 정보(근무 위치 포함)와 JD를 입력하면 C_index, 100점 스코어카드, Tier별 풀 및 최종 입사 확률을 산출합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="닫기"
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sample Loader Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">샘플 불러오기:</span>
            {PRESET_ANALYSES.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => loadSample(preset)}
                disabled={isSubmitting}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 whitespace-nowrap shrink-0 disabled:opacity-50"
              >
                {preset.companyName.replace(' (가상 케이스)', '')} · {preset.company.grade} ·{' '}
                {LOCATION_TIER_META[preset.company.locationTier].rankLabel}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleClear}
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            입력 초기화
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto px-6 py-5 space-y-5">
          {errorMsg && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{errorMsg}</span>
              </div>
              <button
                type="button"
                onClick={runAnalysis}
                className="rounded-md border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 transition-colors hover:bg-red-100 whitespace-nowrap shrink-0"
              >
                다시 시도
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col">
              <label htmlFor="company-info-input" className="mb-1.5 text-sm font-medium text-slate-800">
                1. 기업 소개 · 근무 위치 · 평판 정보
              </label>
              <p className="mb-2 text-xs text-slate-500">
                매출 규모, 투자 단계(시리즈 A~D/IPO), 근무 위치(강남·역삼 / 판교 / 서울 / 경기 / 지방), 블라인드 평점 등
              </p>
              <textarea
                id="company-info-input"
                value={companyInfo}
                onChange={(e) => setCompanyInfo(e.target.value)}
                disabled={isSubmitting}
                placeholder="예) OO테크는 서울시 강남구 역삼동에 위치한 시리즈 C 단계 B2B SaaS 기업으로 연 매출 350억, 블라인드 평점은 3.8점입니다..."
                rows={9}
                className="w-full flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="jd-text-input" className="mb-1.5 text-sm font-medium text-slate-800">
                2. 채용 JD (직무기술서)
              </label>
              <p className="mb-2 text-xs text-slate-500">
                포지션명, 주요 업무, 자격 요건, 우대 사항, 연봉/보상 밴드, 근무 형태 등을 그대로 붙여넣어 주세요.
              </p>
              <textarea
                id="jd-text-input"
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                disabled={isSubmitting}
                placeholder="[주요 업무] ... [자격 요건] ... [처우 조건] ..."
                rows={9}
                className="w-full flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
              />
            </div>
          </div>

          {/* Optional Overrides */}
          <div className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label htmlFor="override-job-category" className="mb-1.5 block text-xs font-medium text-slate-700">
                직무군 기준 (선택)
              </label>
              <select
                id="override-job-category"
                value={overrideJobCategory}
                onChange={(e) => setOverrideJobCategory(e.target.value as JobCategory | 'AUTO')}
                disabled={isSubmitting}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                <option value="AUTO">자동 판별 (JD 직무)</option>
                {(Object.keys(JOB_CATEGORY_META) as JobCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {JOB_CATEGORY_META[cat].shortLabel} · {JOB_CATEGORY_META[cat].responseRateLabel}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="override-language-level" className="mb-1.5 block text-xs font-medium text-slate-700">
                JD 어학 조건 (선택)
              </label>
              <select
                id="override-language-level"
                value={overrideLanguageLevel}
                onChange={(e) =>
                  setOverrideLanguageLevel(e.target.value as LanguageRequirementLevel | 'AUTO')
                }
                disabled={isSubmitting}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                <option value="AUTO">자동 판별 (JD 어학)</option>
                {(Object.keys(LANGUAGE_REQUIREMENT_META) as LanguageRequirementLevel[]).map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {LANGUAGE_REQUIREMENT_META[lvl].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="override-grade" className="mb-1.5 block text-xs font-medium text-slate-700">
                기업 분류 (선택)
              </label>
              <select
                id="override-grade"
                value={overrideGrade}
                onChange={(e) => setOverrideGrade(e.target.value as CompanyGrade | 'AUTO')}
                disabled={isSubmitting}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                <option value="AUTO">자동 판별 (기업 소개)</option>
                {(Object.keys(COMPANY_GRADE_META) as CompanyGrade[]).map((g) => (
                  <option key={g} value={g}>
                    {COMPANY_GRADE_META[g].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="override-location" className="mb-1.5 block text-xs font-medium text-slate-700">
                근무 위치 (선택)
              </label>
              <select
                id="override-location"
                value={overrideLocationTier}
                onChange={(e) => setOverrideLocationTier(e.target.value as LocationTier | 'AUTO')}
                disabled={isSubmitting}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                <option value="AUTO">자동 판별 (근무지)</option>
                {(Object.keys(LOCATION_TIER_META) as LocationTier[]).map((loc) => (
                  <option key={loc} value={loc}>
                    {LOCATION_TIER_META[loc].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="override-blind" className="mb-1.5 block text-xs font-medium text-slate-700">
                블라인드 평판 (선택)
              </label>
              <select
                id="override-blind"
                value={overrideBlindTier}
                onChange={(e) => setOverrideBlindTier(e.target.value as BlindRatingTier | 'AUTO')}
                disabled={isSubmitting}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              >
                <option value="AUTO">자동 판별 (평판)</option>
                {(Object.keys(BLIND_TIER_META) as BlindRatingTier[]).map((b) => (
                  <option key={b} value={b}>
                    {BLIND_TIER_META[b].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Footer Submit */}
          <div className="flex items-center justify-between border-t border-slate-200 pt-4">
            <span className="text-xs text-slate-500">
              {isSlowRetry
                ? 'AI 서버 트래픽 혼잡 시 자동으로 재시도 및 대체 모델로 전환하여 처리합니다.'
                : '산출 후에도 대시보드에서 근무 위치, C_index 및 Tier 전환율을 실시간 조정할 수 있습니다.'}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 disabled:opacity-50"
              >
                취소
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 disabled:bg-blue-400"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    {isSlowRetry ? '자동 재시도 및 분석 중...' : '정량·정성 분석 중...'}
                  </>
                ) : (
                  <>
                    포지션 분석 실행
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
