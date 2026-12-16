import React, {useState} from 'react';
import {ArrowRight, Check, Copy} from 'lucide-react';
import type {PhpProgram} from '../data/programs';
import {copyTextToClipboard} from '../utils/phpHighlighter';

interface ProgramCardProps {
  program: PhpProgram;
  onSelect: (id: number) => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({program, onSelect}) => {
  const [copied, setCopied] = useState(false);
  const lineCount = program.code.split('\n').length;

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const success = await copyTextToClipboard(program.code);
    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article
      onClick={() => onSelect(program.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(program.id);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open Program ${program.id}: ${program.title}`}
      className="group bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-6 shadow-xs hover:shadow-md transition-all duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    >
      <div>
        {/* Unboxed Metadata Line */}
        <div className="flex items-center gap-2 text-xs font-medium text-blue-700 mb-3">
          <span className="tabular-nums font-semibold">{program.exNo}</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-500 tabular-nums">{program.date}</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-500">{program.categoryLabel}</span>
        </div>

        <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-2 headline-balance">
          {program.title}
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-5">
          {program.aim}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="text-xs font-mono text-slate-500 truncate">
          <span>{program.fileName}</span>
          <span className="mx-1.5 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums">{lineCount} lines</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy PHP code for ${program.exNo} ${program.title}`}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors min-h-[40px] sm:min-h-[36px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              copied
                ? 'bg-blue-50 border-blue-300 text-blue-800'
                : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Code</span>
              </>
            )}
          </button>

          <span className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 group-hover:bg-blue-700 group-hover:text-white rounded-lg transition-colors min-h-[40px] sm:min-h-[36px] whitespace-nowrap shrink-0">
            <span>View</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
};
