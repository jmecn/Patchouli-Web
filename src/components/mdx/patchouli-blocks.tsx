'use client';

export function PatchouliTable({
  data,
  size,
}: {
  data: Record<string, unknown>;
  size?: 'small';
}) {
  const columns = Number(data.columns ?? 1);
  const rows = (data.rows as unknown[][]) ?? [];
  return (
    <table className={`fg-table${size === 'small' ? ' fg-table-small' : ''}`} data-columns={columns}>
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri}>
            {row.map((cell, ci) => (
              <td key={ci}>{formatCell(cell)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function formatCell(cell: unknown): string {
  if (cell == null) {
    return '';
  }
  if (typeof cell === 'string') {
    return cell;
  }
  if (typeof cell === 'object' && cell !== null && 'text' in cell) {
    return String((cell as { text: string }).text);
  }
  return JSON.stringify(cell);
}

export function PatchouliRelations({
  title,
  entries,
}: {
  title?: string;
  entries?: string[];
}) {
  return (
    <div className="fg-relations">
      {title ? <h3>{title}</h3> : null}
      {entries?.length ? (
        <ul>
          {entries.map((e) => (
            <li key={e}>
              <code>{e}</code>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function PatchouliQuest({ title, trigger }: { title?: string; trigger?: string }) {
  return (
    <div className="fg-quest">
      {title ? <h3>{title}</h3> : null}
      {trigger ? <p className="fg-quest-trigger">Requires: {trigger}</p> : null}
    </div>
  );
}
