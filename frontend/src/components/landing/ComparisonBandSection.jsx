const ROWS = [
  {
    criterion: 'Synonym handling',
    boolean: 'Exact literal substring only',
    llm: 'Uncontrolled prompt paraphrase',
    smartats: 'Canonical skill alias map',
  },
  {
    criterion: 'Repeatability',
    boolean: 'Deterministic match or miss',
    llm: 'Output drifts across runs',
    smartats: 'Identical shortlist on every rerun',
  },
  {
    criterion: 'Score evidence',
    boolean: 'Binary filter without weight',
    llm: 'Free-text prose without math',
    smartats: 'Four stored pillar scores per row',
  },
  {
    criterion: 'Duplicate files',
    boolean: 'Re-parses renamed uploads',
    llm: 'Consumes API tokens twice',
    smartats: 'Skipped cleanly by SHA-256 hash',
  },
  {
    criterion: 'Data boundary',
    boolean: 'External SaaS upload queue',
    llm: 'Routes resumes to remote APIs',
    smartats: 'Self-hosted FastAPI and PostgreSQL',
  },
];

export function ComparisonBandSection() {
  return (
    <section
      className="section ground-surface"
      id="comparison"
      style={{ '--hm': 2 }}
      aria-labelledby="compare-h"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="compare-h">Compare resume screening across three approaches</h2>
          <p className="measure">
            Evaluate deterministic four-pillar math alongside boolean filters and prompt-based scorers.
          </p>
        </div>

        <div
          className="ui ui-panel fill"
          style={{
            padding: '24px',
            background: '#ffffff',
            borderRadius: 'var(--r-lg, 16px)',
            border: '1px solid #e4e4e7',
            boxShadow: '0 1px 3px rgba(24, 24, 27, 0.04)',
          }}
        >
          <table className="table smartats-compare-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr>
                <th scope="col" style={{ padding: '12px 12px 14px 0', fontWeight: 500, color: '#52525b' }}>
                  Criterion
                </th>
                <th scope="col" style={{ padding: '12px', fontWeight: 500, color: '#52525b' }}>
                  Boolean filter
                </th>
                <th scope="col" style={{ padding: '12px', fontWeight: 500, color: '#52525b' }}>
                  Opaque prompt scorer
                </th>
                <th scope="col" className="smartats-col-win" style={{ padding: '12px 14px 14px', fontWeight: 600, color: '#6e5644', borderRadius: '10px 10px 0 0' }}>
                  SmartATS
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, idx) => (
                <tr key={row.criterion} style={{ borderTop: '1px solid #e4e4e7' }}>
                  <th scope="row" style={{ padding: '16px 12px 16px 0', fontWeight: 500, color: '#18181b' }}>
                    {row.criterion}
                  </th>
                  <td data-col="Boolean filter" style={{ padding: '16px 12px', color: '#52525b' }}>
                    {row.boolean}
                  </td>
                  <td data-col="Opaque prompt scorer" style={{ padding: '16px 12px', color: '#52525b' }}>
                    {row.llm}
                  </td>
                  <td
                    data-col="SmartATS"
                    className="smartats-col-win"
                    style={{
                      padding: '16px 14px',
                      color: '#18181b',
                      fontWeight: 500,
                      borderRadius: idx === ROWS.length - 1 ? '0 0 10px 10px' : undefined,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ flexShrink: 0, color: '#6e5644' }}>
                        <path d="m3.5 8.5 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{row.smartats}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
