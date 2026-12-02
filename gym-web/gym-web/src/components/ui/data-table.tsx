import { Card } from "./card";

interface Column<T> { header: string; cell: (row: T) => React.ReactNode }
interface Props<T> { rows: T[]; columns: Column<T>[]; rowKey: (row: T) => string }

export function DataTable<T>({ rows, columns, rowKey }: Props<T>) {
  return (
    <Card className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-muted">
          <tr>{columns.map((c) => <th key={c.header} className="px-5 py-3 font-medium">{c.header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-b border-line last:border-0">
              {columns.map((c) => <td key={c.header} className="px-5 py-3.5 text-muted">{c.cell(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
