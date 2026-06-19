interface DataTableProps<T> {
  columns: { key: string; label: string; render?: (item: T) => React.ReactNode }[];
  data: T[];
  onRowClick?: (item: T) => void;
  actions?: (item: T) => React.ReactNode;
}

export default function DataTable<T extends { id: string }>({
  columns,
  data,
  onRowClick,
  actions,
}: DataTableProps<T>) {
  const getCellValue = (item: T, col: { key: string; render?: (item: T) => React.ReactNode }) => {
    if (col.render) return col.render(item);
    return String((item as Record<string, unknown>)[col.key] ?? '');
  };

  if (data.length === 0) {
    return (
      <div className="empty-state">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200/50 shadow-inner">
          <svg className="h-7 w-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        </div>
        <p className="text-sm font-semibold text-slate-700">No data available</p>
        <p className="mt-1 text-xs text-slate-400">Records will appear here once added</p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile & tablet card view */}
      <div className="space-y-3 lg:hidden">
        {data.map((item, rowIndex) => (
          <div
            key={item.id}
            className={`card-hover p-4 ${onRowClick ? 'cursor-pointer' : ''}`}
            style={{ animationDelay: `${rowIndex * 40}ms` }}
            onClick={() => onRowClick?.(item)}
          >
            {columns.map((col) => (
              <div key={col.key} className="mobile-card-row">
                <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-slate-400">
                  {col.label}
                </span>
                <span className="min-w-0 text-right text-sm font-medium text-slate-800">
                  {getCellValue(item, col)}
                </span>
              </div>
            ))}
            {actions && (
              <div
                className="mt-3 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-3"
                onClick={(e) => e.stopPropagation()}
              >
                {actions(item)}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Desktop table view */}
      <div className="scrollbar-thin hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card lg:block">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-slate-100/50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="whitespace-nowrap px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  {col.label}
                </th>
              ))}
              {actions && (
                <th className="whitespace-nowrap px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((item, rowIndex) => (
              <tr
                key={item.id}
                className={`transition-colors duration-150 hover:bg-primary-50/30 ${rowIndex % 2 === 1 ? 'bg-slate-50/40' : ''} ${onRowClick ? 'cursor-pointer' : ''}`}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col) => (
                  <td key={col.key} className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                    {getCellValue(item, col)}
                  </td>
                ))}
                {actions && (
                  <td className="whitespace-nowrap px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                    {actions(item)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
