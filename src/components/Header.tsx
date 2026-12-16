import React from 'react';
import {ArrowLeft, BookOpen} from 'lucide-react';
import type {ProgramCategory} from '../data/programs';

export type FilterValue = 'all' | ProgramCategory;

interface HeaderProps {
  activeFilter: FilterValue;
  onSelectFilter: (filter: FilterValue) => void;
  selectedProgramId: number | null;
  onBackHome: () => void;
  onOpenFirstProgram: () => void;
}

const NAV_ITEMS: {label: string; value: FilterValue}[] = [
  {label: 'All Programs', value: 'all'},
  {label: 'Core PHP', value: 'basics'},
  {label: 'OOP & Files', value: 'oop-files'},
  {label: 'Web & Database', value: 'web-db'},
];

export const Header: React.FC<HeaderProps> = ({
  activeFilter,
  onSelectFilter,
  selectedProgramId,
  onBackHome,
  onOpenFirstProgram,
}) => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onBackHome}
          className="text-lg sm:text-xl font-bold tracking-tight text-blue-950 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
        >
          PHP Lab Programs
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Program categories" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = selectedProgramId === null && activeFilter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => onSelectFilter(item.value)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                  isActive
                    ? 'text-blue-700 border-blue-700'
                    : 'text-slate-600 border-transparent hover:text-blue-700 hover:border-blue-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {selectedProgramId !== null ? (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Programs</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenFirstProgram}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Open Ex No: 1</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
