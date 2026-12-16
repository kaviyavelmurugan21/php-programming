import {useEffect, useMemo, useState} from 'react';
import {Header, type FilterValue} from './components/Header';
import {ProgramCard} from './components/ProgramCard';
import {ProgramDetail} from './components/ProgramDetail';
import {PHP_PROGRAMS} from './data/programs';

const FILTER_TABS: {label: string; value: FilterValue}[] = [
  {label: 'All (10)', value: 'all'},
  {label: 'Core PHP', value: 'basics'},
  {label: 'OOP & Files', value: 'oop-files'},
  {label: 'Web & Database', value: 'web-db'},
];

function getProgramIdFromHash(): number | null {
  const match = window.location.hash.match(/^#program-(\d+)$/);
  if (!match) return null;
  const id = Number(match[1]);
  return PHP_PROGRAMS.some((p) => p.id === id) ? id : null;
}

export default function App() {
  const [selectedProgramId, setSelectedProgramId] = useState<number | null>(() =>
    getProgramIdFromHash(),
  );
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedProgramId(getProgramIdFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openProgram = (id: number) => {
    setSelectedProgramId(id);
    window.location.hash = `program-${id}`;
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const backHome = () => {
    setSelectedProgramId(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSelectFilter = (filter: FilterValue) => {
    setActiveFilter(filter);
    if (selectedProgramId !== null) {
      backHome();
    }
  };

  const selectedProgram = useMemo(
    () => PHP_PROGRAMS.find((p) => p.id === selectedProgramId) ?? null,
    [selectedProgramId],
  );

  const visiblePrograms = useMemo(() => {
    if (activeFilter === 'all') return PHP_PROGRAMS;
    return PHP_PROGRAMS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeFilter={activeFilter}
        onSelectFilter={handleSelectFilter}
        selectedProgramId={selectedProgramId}
        onBackHome={backHome}
        onOpenFirstProgram={() => openProgram(1)}
      />

      <main className="flex-1">
        {selectedProgram ? (
          <ProgramDetail
            program={selectedProgram}
            totalPrograms={PHP_PROGRAMS.length}
            hasPrev={selectedProgram.id > 1}
            hasNext={selectedProgram.id < PHP_PROGRAMS.length}
            onBack={backHome}
            onSelectProgram={openProgram}
          />
        ) : (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            {/* Hero Header */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 mb-8 shadow-xs">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold text-blue-700 mb-2">
                  PHP Laboratory Record · {PHP_PROGRAMS.length} Programs
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3 headline-balance">
                  Complete PHP Lab Programs Archive
                </h1>
                <p className="text-base text-slate-600 leading-relaxed">
                  Browse all {PHP_PROGRAMS.length} original PHP lab exercises from Ex No: 1 to Ex
                  No: 10. Select any program card to inspect its complete source code with syntax
                  highlighting, or copy the code directly.
                </p>
              </div>

              {/* Interactive Category Filter Controls */}
              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Filter programs by topic"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
                >
                  {FILTER_TABS.map((tab) => {
                    const isActive = activeFilter === tab.value;
                    return (
                      <button
                        key={tab.value}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFilter(tab.value)}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          isActive
                            ? 'bg-white text-blue-700 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
                  Showing {visiblePrograms.length} of {PHP_PROGRAMS.length} programs
                </p>
              </div>
            </section>

            {/* Separate Cards Grid */}
            <section aria-label="PHP Lab Program Cards">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visiblePrograms.map((program) => (
                  <ProgramCard
                    key={program.id}
                    program={program}
                    onSelect={openProgram}
                  />
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500">
          <p>PHP Lab Programs · Ex No: 1 – Ex No: {PHP_PROGRAMS.length}</p>
          <p>Static source viewer ready for local XAMPP/PHP execution</p>
        </div>
      </footer>
    </div>
  );
}
