import { Fragment, type ReactNode } from 'react';
// Fills {name} placeholders of a translated string with React nodes (keeps the words in UI_COPY.md, the markup here).
export function tpl(s: string, nodes: Record<string, ReactNode>): ReactNode {
  return s.split(/(\{\w+\})/g).map((p, i) => {
    const m = p.match(/^\{(\w+)\}$/);
    return <Fragment key={i}>{m && m[1] in nodes ? nodes[m[1]] : p}</Fragment>;
  });
}
