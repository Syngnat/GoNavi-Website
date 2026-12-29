import { Marked, type Tokens } from 'marked';

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function unescapeHtmlEntities(value: string): string {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function extractPlainLabel(renderedHtml: string): string {
  const withoutTags = renderedHtml
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return unescapeHtmlEntities(withoutTags);
}

function alignAttr(align: Tokens.TableCell['align']): string {
  return align ? ` align="${escapeAttr(align)}"` : '';
}

/**
 * Render GitHub Release Markdown with accessible, container-query-friendly tables:
 * - wraps every table in a keyboard-scrollable region container
 * - injects plain-text `data-label` attributes onto body cells for narrow stacked layouts
 */
export function renderReleaseMarkdown(markdown: string, tableRegionLabel: string): string {
  const safeRegionLabel = escapeAttr(tableRegionLabel);
  const instance = new Marked({
    renderer: {
      table(token: Tokens.Table): string {
        const labels: string[] = [];
        const headerCells = token.header
          .map((cell) => {
            const content = this.parser.parseInline(cell.tokens);
            labels.push(extractPlainLabel(content));
            return `<th${alignAttr(cell.align)}>${content}</th>`;
          })
          .join('');

        const bodyRows = token.rows
          .map((row) => {
            const cells = row
              .map((cell, index) => {
                const content = this.parser.parseInline(cell.tokens);
                const label = labels[index] ?? '';
                const labelAttr = label ? ` data-label="${escapeAttr(label)}"` : '';
                return `<td${labelAttr}${alignAttr(cell.align)}>${content}</td>`;
              })
              .join('');
            return `<tr>${cells}</tr>`;
          })
          .join('\n');

        const tbody = bodyRows ? `<tbody>\n${bodyRows}\n</tbody>` : '';
        return `<div class="release-table-wrap" tabindex="0" role="region" aria-label="${safeRegionLabel}"><table><thead><tr>${headerCells}</tr></thead>${tbody}</table></div>\n`;
      },
    },
  });

  return instance.parse(markdown, { async: false });
}
