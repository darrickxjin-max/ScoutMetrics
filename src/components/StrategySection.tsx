import React, { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import {
  generateMarkdownReport,
  type HeadhuntingAnalysis,
} from '../lib/headhuntingMath.ts';

interface StrategySectionProps {
  analysis: HeadhuntingAnalysis;
}

export const StrategySection: React.FC<StrategySectionProps> = ({ analysis }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyMarkdown = async () => {
    try {
      const md = generateMarkdownReport(analysis);
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadMarkdown = () => {
    const md = generateMarkdownReport(analysis);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${analysis.companyName}_${analysis.positionTitle}_채용분석.md`.replace(/\s+/g, '_');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const { strategy } = analysis;

  return (
    <section id="section-strategy" className="scroll-mt-20 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            05. 실무 실행 전략 및 리포트 내보내기
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            공략 우선순위, 채널별 소싱 전술, 아웃바운드 후킹 및 오퍼 클로징 전략을 실행합니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? '마크다운 복사됨' : '리포트 마크다운 복사'}
          </button>
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            .MD 저장
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white divide-y divide-slate-200">
        {/* Priority */}
        <div className="px-6 py-5">
          <div className="text-xs font-medium text-slate-500">공략 우선순위 및 풀 운영 로드맵</div>
          <p className="mt-2 text-sm leading-relaxed text-slate-800">{strategy.priorityOrder}</p>
        </div>

        {/* Sourcing Channels & Outreach */}
        <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="px-6 py-5">
            <div className="text-xs font-medium text-slate-500">핵심 소싱 채널 및 검색 전술</div>
            <div className="mt-3 space-y-3">
              {strategy.sourcingChannels.map((item, idx) => (
                <div key={idx}>
                  <div className="text-sm font-semibold text-slate-900">{item.channel}</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.tactic}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 py-5">
            <div className="text-xs font-medium text-slate-500">아웃바운드 메시지 후킹 포인트</div>
            <ul className="mt-3 space-y-2.5">
              {strategy.outreachMessageTips.map((tip, idx) => (
                <li key={idx} className="text-sm leading-relaxed text-slate-700">
                  {idx + 1}. {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interview Coaching & Offer Negotiation */}
        <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="px-6 py-5">
            <div className="text-xs font-medium text-slate-500">후보자 면접 코칭 가이드</div>
            <ul className="mt-3 space-y-2.5">
              {strategy.interviewCoachingTips.map((tip, idx) => (
                <li key={idx} className="text-sm leading-relaxed text-slate-700">
                  · {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="px-6 py-5">
            <div className="text-xs font-medium text-slate-500">오퍼 협상 및 클로징 전략</div>
            <ul className="mt-3 space-y-2.5">
              {strategy.offerNegotiationPoints.map((tip, idx) => (
                <li key={idx} className="text-sm leading-relaxed text-slate-700">
                  · {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
