import { cn } from "@/lib/utils";

export type AdminTableColumn<T> = {
  key: string;
  label: string;
  align?: "left" | "center" | "right";
  headerClassName?: string;
  cellClassName?: string;
  render: (row: T) => React.ReactNode;
};

const alignments = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function AdminTable<T>({
  columns,
  rows,
  rowKey,
  empty = "No records found.",
  caption,
  className,
}: {
  columns: AdminTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  empty?: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full min-w-[640px] border-collapse text-left text-[0.8125rem]">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="h-12 bg-brand-soft/75 text-brand-strong">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  "h-12 whitespace-nowrap px-3 text-[0.6875rem] font-bold uppercase tracking-[0.08em]",
                  alignments[column.align ?? "left"],
                  column.headerClassName,
                )}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-12 text-center text-muted">
                {empty}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={rowKey(row)} className="transition-colors hover:bg-brand-soft/35">
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn("px-3 py-2.5 align-middle text-muted", alignments[column.align ?? "left"], column.cellClassName)}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
