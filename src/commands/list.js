import { supportsColor } from '../utils/terminal.js';

export function listCommand(projects) {
  const color = supportsColor(process.stdout);
  const paint = (code, text) => color ? `\x1b[${code}m${text}\x1b[0m` : text;
  const dim = (text) => paint('2', text);

  if (!projects.length) {
    console.log(paint('1;33', 'Geen projecten opgeslagen.'));
    console.log(dim('Gebruik: projecten add'));
    return;
  }

  console.log(paint('1;36', 'PROJECTEN'));
  console.log(paint('2;36', '─'.repeat(50)));
  for (const project of projects) {
    const favorite = project.favorite ? paint('1;33', '★ ') : '';
    const name = paint('1;37', safeText(project.name));
    const category = project.category ? paint('1;36', ` [${safeText(project.category)}]`) : '';
    const description = project.description ? ` — ${safeText(project.description)}` : '';
    console.log(`${favorite}${name}${category}${dim(description)}`);
    console.log(`  ${dim(safeText(project.path))}`);
    const meta = [];
    if (project.lastOpenedAt) meta.push(`recent ${relativeDate(project.lastOpenedAt)}`);
    if (meta.length) console.log(`  ${dim(meta.join(' · '))}`);
  }
  console.log(paint('2;36', '─'.repeat(50)));
  console.log(dim(`Totaal: ${projects.length} project${projects.length === 1 ? '' : 'en'}`));
}

function safeText(value) { return value.replace(/[\u0000-\u001f\u007f]/g, ' '); }

function relativeDate(value) {
  const time = Date.parse(value);
  if (!time) return 'nooit';
  const minutes = Math.max(0, Math.floor((Date.now() - time) / 60000));
  if (minutes < 1) return 'zojuist';
  if (minutes < 60) return `${minutes} min geleden`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} uur geleden`;
  const days = Math.floor(hours / 24);
  return days === 1 ? 'gisteren' : `${days} dagen geleden`;
}
