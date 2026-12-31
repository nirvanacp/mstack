import { readFileSync } from 'node:fs';

const statuses = ['Complete', 'Partially complete', 'Website handoff', 'Blocked'];
const kinds = ['screens', 'journeys'];
const [input, format, ...extra] = process.argv.slice(2);
if (!input || (format && format !== '--markdown') || extra.length) {
  throw new Error('Usage: node render.mjs inventory.json [--markdown]');
}

function check(ok, message) {
  if (!ok) throw new Error(message);
}

function fields(record, keys, path) {
  for (const key of keys) {
    const value = record?.[key];
    check(typeof value === 'string' && value.trim(), path + '.' + key + ' needs text');
    record[key] = value.trim().replace(/\s+/g, ' ');
  }
}

const report = JSON.parse(readFileSync(input, 'utf8'));
fields(report, ['milestone', 'scope'], 'report');
check(Array.isArray(report.apps) && report.apps.length, 'Include at least one applet');
const names = new Set();
for (const app of report.apps) {
  fields(app, ['name', 'revision'], 'app');
  check(!names.has(app.name), 'Duplicate applet ' + app.name);
  names.add(app.name);
  check(kinds.some(kind => kind in app), app.name + ' needs screens or journeys');
  for (const kind of kinds) {
    if (!(kind in app)) continue;
    const list = app[kind];
    const path = app.name + ' / ' + kind;
    check(Array.isArray(list?.items), path + ' needs items');
    check(list.expected === null || list.expected === list.items.length,
      path + ' expected ' + list.expected + ', found ' + list.items.length);
    const ids = new Set();
    for (const item of list.items) {
      fields(item, ['id', 'area', 'name', 'description', 'evidence'], path);
      const label = path + ' / ' + item.id;
      check(!ids.has(item.id), 'Duplicate ' + label);
      ids.add(item.id);
      check(item.status === null || statuses.includes(item.status), 'Invalid status for ' + label);
      check(!('estimated' in item) || typeof item.estimated === 'boolean', 'Invalid estimate flag for ' + label);
      check(!(item.estimated && item.status === null), 'Unassessed estimate for ' + label);
    }
  }
}

const features = new Set();
if (report.interactions !== undefined) {
  check(Array.isArray(report.interactions), 'Expected an interactions array');
  for (const row of report.interactions) {
    fields(row, ['feature'], 'interaction');
    check(!features.has(row.feature), 'Duplicate interaction ' + row.feature);
    features.add(row.feature);
    check(Array.isArray(row.cells) && row.cells.length === report.apps.length, 'One label per applet for ' + row.feature);
    fields(row.cells, [...row.cells.keys()], row.feature);
  }
}

function markdown() {
  const escape = text => text.replace(/[\\|`*_[\]<>#~]/g, '\\$&');
  const lines = ['# ' + escape(report.milestone), '', escape(report.scope)];
  if (features.size) {
    const tableRow = cells => '| ' + cells.map(escape).join(' | ') + ' |';
    lines.push('', '## Major interactive features', '', tableRow(['Feature', ...names]),
      tableRow(Array(names.size + 1).fill('---')));
    for (const row of report.interactions) lines.push(tableRow([row.feature, ...row.cells]));
  }
  for (const kind of kinds) {
    const apps = report.apps.filter(app => app[kind]);
    if (!apps.length) continue;
    lines.push('', '## ' + (kind === 'screens' ? 'Screens' : 'Journeys'), '',
      '| Applet | ' + statuses.join(' | ') + ' | Unassessed | Total |',
      '| --- | ---: | ---: | ---: | ---: | ---: | ---: |');
    const groups = [...statuses, null];
    function summary(label, rows) {
      const counts = groups.map(s => rows.filter(row => row.status === s).length);
      lines.push('| ' + escape(label) + ' | ' + counts.join(' | ') + ' | ' + rows.length + ' |');
    }
    for (const app of apps) summary(app.name, app[kind].items);
    summary('Total', apps.flatMap(app => app[kind].items));
    for (const app of apps) {
      lines.push('', '### ' + escape(app.name) + ' · ' + escape(app.revision));
      for (const status of groups) {
        const rows = app[kind].items.filter(item => item.status === status);
        if (!rows.length) continue;
        lines.push('', '#### ' + (status ?? 'Unassessed'), '');
        for (const item of rows) {
          const label = [item.area, item.id, item.name].map(escape).join(' · ');
          lines.push('- **' + label + '**' + (item.estimated ? ' (estimated)' : '') +
            ' · ' + escape(item.description) + '  ', '  *Evidence* · ' + escape(item.evidence));
        }
      }
    }
  }
  return lines.join('\n');
}

if (format === '--markdown') {
  console.log(markdown());
} else {
  const template = readFileSync(new URL('report.html', import.meta.url), 'utf8');
  // Keep design text inside JSON, including literal closing script tags and replacement patterns.
  const data = JSON.stringify({ report, statuses, kinds }).replaceAll('<', '\\u003c');
  console.log(template.replace('INVENTORY_DATA', () => data));
}
