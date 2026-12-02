import { now } from "@/data/site";
import NotebookCell from "./NotebookCell";

const KEYWORDS = new Set(["SELECT", "FROM", "WHERE"]);

// A tiny highlighter for the one query on the page. It splits out keywords, strings, and punctuation.
function highlight(sql: string) {
  return sql.split(/('[^']*'|[\s,;=])/).map((token, i) => {
    if (KEYWORDS.has(token)) return <span key={i} className="font-semibold text-brand">{token}</span>;
    if (token.startsWith("'")) return <span key={i} className="text-emerald-700 dark:text-emerald-400">{token}</span>;
    if (/^[,;=]$/.test(token)) return <span key={i} className="text-muted">{token}</span>;
    if (token.includes(".")) return <span key={i} className="text-violet-700 dark:text-violet-300">{token}</span>;
    return token;
  });
}

export default function SqlCell() {
  const columns = Object.keys(now.rows[0]) as (keyof (typeof now.rows)[number])[];

  return (
    <NotebookCell cmd={2} label="SQL" status={`${now.rows.length} rows`}>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words border-b border-line px-4 py-4 text-[0.8rem] leading-relaxed">
        <code>{highlight(now.query)}</code>
      </pre>
      <table className="w-full text-left text-[0.8rem]">
        <caption className="sr-only">Query result, what I am focused on now</caption>
        <thead className="text-muted">
          <tr className="border-b border-line">
            {columns.map((c) => (
              <th key={c} scope="col" className="px-4 py-2 font-medium">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {now.rows.map((row) => (
            <tr key={row.focus} className="border-b border-line last:border-0">
              <td className="px-4 py-2.5 text-brand">{row.focus}</td>
              <td className="px-4 py-2.5 text-fg">{row.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </NotebookCell>
  );
}
