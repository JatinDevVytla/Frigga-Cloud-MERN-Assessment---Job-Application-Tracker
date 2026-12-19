import { useMemo, useState } from 'react';
import ApplicationForm from '../components/ApplicationForm.jsx';
import ApplicationRow from '../components/ApplicationRow.jsx';
import DeleteDialog from '../components/DeleteDialog.jsx';
import Drawer from '../components/Drawer.jsx';
import { CampusToggle, StageList } from '../components/Filters.jsx';
import { BottomNav, FilterSheet } from '../components/MobileNav.jsx';
import Summary from '../components/Summary.jsx';
import TopBar from '../components/TopBar.jsx';
import { ErrorBox, btnGhost, btnPrimary } from '../components/ui.jsx';
import { useApplications } from '../hooks/useApplications.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { formatError } from '../services/api.js';

const NO_FILTERS = { stage: '', mode: '', q: '' };

function Skeleton() {
  return (
    <div aria-label="Loading applications" className="flex flex-col gap-gutter-md">
      {[40, 48, 36, 44, 52].map((w) => (
        <div key={w} className="bg-surface border border-divider p-gutter-lg flex items-center gap-gutter-md animate-skeleton-step">
          <div className="w-12 h-12 bg-surface-elevated border border-border shrink-0" />
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-4 bg-surface-elevated" style={{ width: `${w * 3}px`, maxWidth: '70%' }} />
            <div className="h-3 bg-surface-elevated w-3/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TrackerPage({ email, onSignOut }) {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [showSheet, setShowSheet] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [actionError, setActionError] = useState('');

  const q = useDebounce(filters.q, 300);
  const query = useMemo(() => ({ stage: filters.stage, mode: filters.mode, q, page }), [filters.stage, filters.mode, q, page]);
  const { items, total, limit, counts, loading, error, reload, create, update, remove } = useApplications(query);

  const filtersActive = Boolean(filters.stage || filters.mode || filters.q);
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const nothingTracked = counts && Object.values(counts).every((n) => n === 0);

  const changeFilters = (patch) => {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(1);
  };
  const openAdd = () => { setShowForm(true); setEditingId(null); };

  // Runs an action and shows its error instead of failing silently.
  async function run(action) {
    setActionError('');
    try {
      await action();
    } catch (err) {
      setActionError(formatError(err));
    }
  }

  const confirmDelete = async () => {
    await run(() => remove(deleting.id));
    setDeleting(null);
  };

  return (
    <>
      <TopBar
        email={email} search={filters.q} onSearch={(v) => changeFilters({ q: v })}
        onAdd={openAdd} onSignOut={onSignOut}
        counts={counts} stage={filters.stage} onStage={(stage) => changeFilters({ stage })}
      />

      <div className="max-w-[1280px] mx-auto pt-[104px] lg:pt-[76px] pb-[84px] lg:pb-section px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)_280px] gap-gutter-xl items-start">
        <aside aria-label="Filters" className="hidden lg:flex flex-col gap-gutter-xl lg:sticky lg:top-[76px]">
          <div>
            <h2 className="font-label text-section-label uppercase text-surface-muted mb-gutter-md">STAGE</h2>
            <StageList counts={counts} active={filters.stage} onSelect={(stage) => changeFilters({ stage })} />
          </div>
          <div className="border-t border-divider pt-gutter-lg">
            <h2 className="font-label text-section-label uppercase text-surface-muted mb-gutter-md">CAMPUS</h2>
            <CampusToggle value={filters.mode} onChange={(mode) => changeFilters({ mode })} />
          </div>
          {filtersActive && (
            <button type="button" onClick={() => changeFilters(NO_FILTERS)} className={`${btnGhost} w-full py-gutter-xs px-gutter-md`}>
              CLEAR FILTERS
            </button>
          )}
        </aside>

        <main id="main-content" className="min-w-0 flex flex-col gap-gutter-lg">
          <header className="flex items-end justify-between border-b border-divider pb-gutter-md">
            <div>
              <p className="font-label text-section-label uppercase text-surface-muted mb-gutter-xs">YOUR PIPELINE</p>
              <h1 className="font-headline text-headline-lg text-on-surface">Applications</h1>
            </div>
            <span className="font-body text-body-sm text-surface-secondary tabular-nums">{total} shown</span>
          </header>

          {(error || actionError) && (
            <div role="alert" className="bg-surface-elevated border border-danger p-gutter-md flex items-center justify-between gap-gutter-md glow-danger">
              <span className="font-body text-body-md text-on-surface">{error || actionError}</span>
              <button
                type="button" onClick={() => { setActionError(''); reload(); }}
                className="px-gutter-md py-1 border border-danger text-danger font-label text-label-sm uppercase hover:bg-danger hover:text-on-danger transition-colors duration-hover-snap shrink-0"
              >
                RETRY
              </button>
            </div>
          )}

          {loading && items.length === 0 ? (
            <Skeleton />
          ) : items.length === 0 && !error ? (
            nothingTracked ? (
              <section className="bg-surface border border-border p-section text-center flex flex-col items-center gap-gutter-lg">
                <pre className="font-body text-body-sm text-surface-muted leading-tight select-none m-0" aria-hidden="true">{`·  ·  ·  ·  ·  ·  ·
·  ·  ·  ·  ·  ·  ·
·  ·  ·  +  ·  ·  ·
·  ·  ·  ·  ·  ·  ·
·  ·  ·  ·  ·  ·  ·`}</pre>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-lg text-on-surface">nothing tracked yet.</h2>
                  <p className="font-body text-body-md text-surface-secondary">add your first application and the company logo shows up here.</p>
                </div>
                <button type="button" onClick={openAdd} className={`${btnPrimary} px-gutter-xl py-gutter-md glow-primary`}>+ ADD APPLICATION</button>
              </section>
            ) : (
              <section className="bg-surface border border-border p-section text-center flex flex-col items-center gap-gutter-md">
                <h2 className="font-headline text-headline-lg text-on-surface">[ ] no matches.</h2>
                <p className="font-body text-body-md text-surface-secondary">no applications match these filters.</p>
                {filtersActive && (
                  <button
                    type="button" onClick={() => changeFilters(NO_FILTERS)}
                    className="mt-gutter-sm px-gutter-lg py-gutter-sm border border-primary text-primary font-label text-label-sm uppercase hover:bg-primary hover:text-on-primary transition-colors duration-hover-snap"
                  >
                    CLEAR FILTERS
                  </button>
                )}
              </section>
            )
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {items.map((item) =>
                editingId === item.id ? (
                  <article key={item.id} className="bg-surface-elevated border border-primary p-gutter-lg animate-panel-enter">
                    <h2 className="font-headline text-headline-sm uppercase text-on-surface border-b border-divider pb-gutter-sm mb-gutter-lg">EDIT APPLICATION</h2>
                    <ApplicationForm
                      layout="inline" idPrefix={`edit-${item.id}`} initial={item} submitLabel="SAVE CHANGES"
                      onCancel={() => setEditingId(null)}
                      onSubmit={async (form) => { await update(item.id, form); setEditingId(null); }}
                    />
                  </article>
                ) : (
                  <ApplicationRow
                    key={item.id} item={item}
                    onStageChange={(id, stage) => run(() => update(id, { stage }))}
                    onEdit={(id) => { setEditingId(id); setShowForm(false); }}
                    onDelete={setDeleting}
                  />
                )
              )}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="pt-gutter-md border-t border-divider flex items-center justify-between">
              <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)} className={`${btnGhost} px-gutter-md py-gutter-xs`}>◄ PREV</button>
              <span className="font-body text-body-sm text-surface-secondary tabular-nums">PAGE {page} OF {totalPages}</span>
              <button type="button" disabled={page >= totalPages} onClick={() => setPage(page + 1)} className={`${btnGhost} px-gutter-md py-gutter-xs`}>NEXT ►</button>
            </nav>
          )}
        </main>

        <Summary counts={counts} />
      </div>

      {showForm && (
        <Drawer title="NEW APPLICATION" onClose={() => setShowForm(false)}>
          <ApplicationForm
            submitLabel="ADD APPLICATION" onCancel={() => setShowForm(false)}
            onSubmit={async (form) => { await create(form); setShowForm(false); }}
          />
        </Drawer>
      )}

      {deleting && <DeleteDialog item={deleting} onCancel={() => setDeleting(null)} onConfirm={confirmDelete} />}

      {showSheet && (
        <FilterSheet
          counts={counts} stage={filters.stage} mode={filters.mode}
          onStage={(stage) => changeFilters({ stage })} onMode={(mode) => changeFilters({ mode })}
          onClose={() => setShowSheet(false)}
        />
      )}

      <BottomNav onAdd={openAdd} onFilters={() => setShowSheet(true)} onSignOut={onSignOut} />
    </>
  );
}
