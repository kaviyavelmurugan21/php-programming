import React, {useMemo, useState} from 'react';
import {ArrowLeft, ArrowRight, Check, Copy} from 'lucide-react';
import type {PhpProgram} from '../data/programs';
import {copyTextToClipboard, tokenizePhpLine} from '../utils/phpHighlighter';

interface ProgramDetailProps {
  program: PhpProgram;
  totalPrograms: number;
  hasPrev: boolean;
  hasNext: boolean;
  onBack: () => void;
  onSelectProgram: (id: number) => void;
}

export const ProgramDetail: React.FC<ProgramDetailProps> = ({
  program,
  totalPrograms,
  hasPrev,
  hasNext,
  onBack,
  onSelectProgram,
}) => {
  const [copied, setCopied] = useState(false);

  const lines = useMemo(() => program.code.split('\n'), [program.code]);
  const tokenizedLines = useMemo(() => lines.map((line) => tokenizePhpLine(line)), [lines]);

  const handleCopy = async () => {
    const success = await copyTextToClipboard(program.code);
    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Top Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-700 rounded-lg transition-colors min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
            copied
              ? 'bg-blue-900 text-white'
              : 'bg-blue-700 hover:bg-blue-800 text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Copied to Clipboard</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Program Summary Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 mb-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-blue-700 mb-3">
          <span className="tabular-nums font-semibold">{program.exNo}</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-500 tabular-nums">Date: {program.date}</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-500">{program.categoryLabel}</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-500 tabular-nums">
            Program {program.id} of {totalPrograms}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3 headline-balance">
          {program.title}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          <span className="font-semibold text-slate-800">Aim: </span>
          {program.aim}
        </p>
      </div>

      {/* PHP Source Code Viewer */}
      <div className="rounded-xl overflow-hidden border border-slate-800 shadow-sm">
        <div className="bg-slate-900 px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-sm font-mono font-medium text-blue-300 truncate">
              {program.fileName}
            </span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-mono text-slate-400 tabular-nums whitespace-nowrap shrink-0">
              {lines.length} lines
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white bg-slate-800 hover:bg-blue-700 border border-slate-700 hover:border-blue-600 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-blue-300" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        <div className="php-code-surface overflow-x-auto code-scroll">
          <pre className="py-5 px-4 sm:px-6 text-xs sm:text-sm leading-6 font-mono">
            <code>
              {tokenizedLines.map((tokens, index) => (
                <div key={index} className="flex">
                  <span
                    aria-hidden="true"
                    className="select-none w-9 sm:w-11 pr-4 text-right text-slate-500 tabular-nums shrink-0"
                  >
                    {index + 1}
                  </span>
                  <span className="whitespace-pre">
                    {tokens.length === 0 ? (
                      '\u200B'
                    ) : (
                      tokens.map((token, tIndex) => (
                        <span key={tIndex} className={`tok-${token.type}`}>
                          {token.value}
                        </span>
                      ))
                    )}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>

      {/* Sequential Navigation Footer */}
      <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          {hasPrev ? (
            <button
              type="button"
              onClick={() => onSelectProgram(program.id - 1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-700 rounded-lg transition-colors min-h-[44px] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous (Ex No: {program.id - 1})</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-700 rounded-lg transition-colors min-h-[44px] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Homepage</span>
            </button>
          )}
        </div>

        <div>
          {hasNext && (
            <button
              type="button"
              onClick={() => onSelectProgram(program.id + 1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors min-h-[44px] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>Next (Ex No: {program.id + 1})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
