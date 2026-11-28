// The five views of Japan in Numbers. Each function returns an HTML string
// for its route; interactive controls are wired by bindView() after the HTML
// is placed on the page. All figures come from data.js.

import {
  AGE_GROUPS, AGING_RATE, BIRTHS, DEATHS, GDP, GDP_PER_CAPITA, HEADLINES,
  INDICATORS, LIFE_EXPECTANCY, MEDIAN_AGE, META, POPULATION_TREND, PREFECTURES,
  SECTORS, SOCIETY, TRADE, TFR, UNEMPLOYMENT, agePyramidTotals, fmt,
  prefectureTotalPopulation,
} from './data.js';
import { INDIGO, VERMILION, donut, groupedBars, hbars, lineChart, pyramid } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function card(label, value, unit, year, note) {
  return `<article class="stat-card">
    <div class="stat-label">${esc(label)}</div>
    <div class="stat-value">${esc(value)} <span class="stat-unit">${esc(unit)}</span></div>
    <div class="stat-year">${year}</div>
    <div class="stat-note">${esc(note)}</div>
  </article>`;
}

function sectionHead(title, sub) {
  return `<div class="section-head"><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>`;
}

function sourceLine() {
  return `<p class="source">Sources: ${META.sources.join(' · ')}. Figures rounded; totals may differ slightly.</p>`;
}

function density(p) {
  return (p.population * 1000) / p.area;
}

// ---------------------------------------------------------------- Overview
export function overview() {
  const cards = HEADLINES.map((h) => card(h.label, fmt(h.value, h.value % 1 ? 1 : 0), h.unit, h.year, h.note)).join('');
  const peak = POPULATION_TREND.reduce((m, p) => (p[1] > m[1] ? p : m));
  return `
  <section class="hero">
    <p class="kicker">National statistics · ${esc(META.updated)}</p>
    <h1>Japan in Numbers</h1>
    <p class="lede">One country, measured: how many people live here, how old they are,
    what the economy makes, and how the numbers have moved over a century.</p>
  </section>
  <div class="stat-grid">${cards}</div>
  <section class="panel">
    ${sectionHead('A century of population', 'Total population, 1920–2024 (millions). Japan peaked in 2008 and has shrunk every year since.')}
    ${lineChart(POPULATION_TREND, { area: true, yLabel: 'million people', markers: [{ x: 2008, label: 'Peak 2008' }, { x: 2011, label: '2011 quake' }] })}
    <p class="fact">Peak: <strong>${peak[1].toFixed(1)} million in ${peak[0]}</strong> — the population has fallen by about 3.5 million since then.</p>
  </section>
  <section class="panel">
    ${sectionHead('About the data', 'How to read this site.')}
    <ul class="highlights">
      <li>Every figure carries its year. A 2023 GDP number and a 2024 population number are not from the same moment — that is normal for national statistics, and the year is always shown.</li>
      <li>Prefecture and age-group figures are rounded to the nearest 10,000 people, so small totals may differ slightly from the national figure.</li>
      <li>Sources are the Statistics Bureau of Japan, the Ministry of Health, Labour and Welfare, the World Bank, the Ministry of Finance, the IMF and the OECD.</li>
    </ul>
  </section>
  <section class="panel">
    ${sectionHead('The headline story', 'Three numbers that explain modern Japan.')}
    <ul class="highlights">
      <li><strong>Births hit a record low of 721,000 in 2024</strong>, while deaths reached a record high of 1.62 million — a natural decrease of about 898,000 people in one year.</li>
      <li><strong>29.1% of the population is 65 or older</strong> — the highest share of any large country. The median age is 49.2.</li>
      <li><strong>GDP was $4.21 trillion in 2023</strong>, the world's 4th largest economy, with unemployment at just 2.5% in 2024.</li>
    </ul>
  </section>
  <section class="panel">
    ${sectionHead('Where to look next', 'Every figure on this site is labelled with its year and source.')}
    <div class="link-cards">
      <a class="link-card" href="#/population"><strong>Population</strong><span>Age pyramid, births vs deaths, all 47 prefectures</span></a>
      <a class="link-card" href="#/economy"><strong>Economy</strong><span>GDP, jobs, sectors and trade</span></a>
      <a class="link-card" href="#/society"><strong>Society</strong><span>Longevity, ageing, households and health</span></a>
      <a class="link-card" href="#/explore"><strong>Explore</strong><span>Pick any indicator, pick any years, compare prefectures</span></a>
    </div>
  </section>
  ${sourceLine()}`;
}

// -------------------------------------------------------------- Population
let popSort = { key: 'population', dir: -1 };
let popFilter = '';
let popDetail = null;

const REGIONS = [
  { name: 'Hokkaido', members: ['Hokkaido'] },
  { name: 'Tohoku', members: ['Aomori', 'Iwate', 'Miyagi', 'Akita', 'Yamagata', 'Fukushima'] },
  { name: 'Kanto', members: ['Ibaraki', 'Tochigi', 'Gunma', 'Saitama', 'Chiba', 'Tokyo', 'Kanagawa'] },
  { name: 'Chubu', members: ['Niigata', 'Toyama', 'Ishikawa', 'Fukui', 'Yamanashi', 'Nagano', 'Gifu', 'Shizuoka', 'Aichi'] },
  { name: 'Kinki', members: ['Mie', 'Shiga', 'Kyoto', 'Osaka', 'Hyogo', 'Nara', 'Wakayama'] },
  { name: 'Chugoku', members: ['Tottori', 'Shimane', 'Okayama', 'Hiroshima', 'Yamaguchi'] },
  { name: 'Shikoku', members: ['Tokushima', 'Kagawa', 'Ehime', 'Kochi'] },
  { name: 'Kyushu & Okinawa', members: ['Fukuoka', 'Saga', 'Nagasaki', 'Kumamoto', 'Oita', 'Miyazaki', 'Kagoshima', 'Okinawa'] },
];

function regionRows() {
  return REGIONS.map((r) => {
    const ps = r.members.map((n) => PREFECTURES.find((p) => p.name === n));
    const pop = ps.reduce((s, p) => s + p.population, 0);
    const area = ps.reduce((s, p) => s + p.area, 0);
    return { name: r.name, count: ps.length, pop, area, density: (pop * 1000) / area };
  });
}

export function populationView() {
  const totals = agePyramidTotals();
  const prefTotal = prefectureTotalPopulation();
  return `
  <section class="hero slim">
    <p class="kicker">Population</p>
    <h1>124.6 million people, getting older</h1>
    <p class="lede">Japan's population has fallen every year since 2009. The age pyramid
    below is almost upside down: the biggest cohorts are in their 70s, the
    smallest are children.</p>
  </section>
  <div class="stat-grid three">
    ${card('Population', '124.6', 'million', 2024, 'down 0.55% in a year')}
    ${card('Children 0–14', '11.2', '%', 2024, '14.0 million children')}
    ${card('Working age 15–64', '59.2', '%', 2024, '73.7 million people')}
    ${card('Aged 65+', '29.1', '%', 2024, '36.2 million people')}
    ${card('Births', '721,000', '', 2024, 'record low')}
    ${card('Deaths', '1,619,000', '', 2024, 'record high')}
  </div>
  <section class="panel">
    ${sectionHead('Age structure, 2024', 'Millions of people in each 5-year age group. The 70–74 group — the post-war baby boomers — is the largest.')}
    ${pyramid(AGE_GROUPS)}
    <p class="fact">Pyramid total: <strong>${totals.total.toFixed(2)} million</strong> (men ${totals.male.toFixed(2)}m · women ${totals.female.toFixed(2)}m), close to the published 124.6 million; groups are rounded.</p>
  </section>
  <section class="panel">
    ${sectionHead('Births vs deaths, 2015–2024', 'Thousands per year. Deaths have exceeded births since 2007, and the gap keeps widening.')}
    ${groupedBars(BIRTHS, DEATHS, {})}
    <div class="legend"><span class="swatch" style="background:${INDIGO}"></span> Births
    <span class="swatch" style="background:${VERMILION}"></span> Deaths</div>
    <p class="fact">Natural decrease in 2024: <strong>about 898,000 people</strong> (721,000 births − 1,619,000 deaths).</p>
  </section>
  <section class="panel">
    ${sectionHead('Population by region', 'The eight regions, summed from the prefecture figures. Kanto — Tokyo and its neighbours — holds more than a third of the country.')}
    <div class="table-wrap">
      <table class="data-table static">
        <thead><tr><th>Region</th><th>Prefectures</th><th>Population</th><th>Area (km²)</th><th>Density (/km²)</th></tr></thead>
        <tbody>
          ${regionRows().map((r) => `<tr><td><strong>${esc(r.name)}</strong></td><td>${r.count}</td><td>${fmt(r.pop * 1000)}</td><td>${fmt(r.area)}</td><td>${fmt(r.density, 0)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  </section>
  <section class="panel">
    ${sectionHead('All 47 prefectures', 'Population and density, 1 October 2024 estimates. Click a column heading to sort, type to filter, or click a row for details.')}
    <div class="controls">
      <label>Search prefectures
        <input type="search" id="pref-search" placeholder="e.g. Hokkaido" autocomplete="off">
      </label>
    </div>
    <div class="table-wrap">
      <table class="data-table" id="pref-table">
        <thead><tr>
          <th data-key="name">Prefecture <span class="sort-hint">↕</span></th>
          <th data-key="population">Population <span class="sort-hint">↕</span></th>
          <th data-key="area">Area (km²) <span class="sort-hint">↕</span></th>
          <th data-key="density">Density (/km²) <span class="sort-hint">↕</span></th>
        </tr></thead>
        <tbody id="pref-body"></tbody>
      </table>
    </div>
    <div id="pref-detail"></div>
    <p class="fact">Prefecture populations sum to <strong>${fmt(prefTotal * 1000)} people</strong>
    (about ${fmt(prefTotal / 1000, 2)} million), matching the national 124.6 million.</p>
  </section>
  ${sourceLine()}`;
}

function prefRows() {
  const rows = [...PREFECTURES].filter((p) => p.name.toLowerCase().includes(popFilter.toLowerCase()));
  const { key, dir } = popSort;
  rows.sort((a, b) => {
    const va = key === 'density' ? density(a) : a[key];
    const vb = key === 'density' ? density(b) : b[key];
    if (typeof va === 'string') return dir * va.localeCompare(vb);
    return dir * (va - vb);
  });
  if (rows.length === 0) return '<tr><td colspan="4">No prefecture matches that search.</td></tr>';
  return rows.map((p) => `<tr data-name="${esc(p.name)}">
    <td><strong>${esc(p.name)}</strong></td>
    <td>${fmt(p.population * 1000)}</td>
    <td>${fmt(p.area)}</td>
    <td>${fmt(density(p), 0)}</td>
  </tr>`).join('');
}

function prefDetailHtml(name) {
  const p = PREFECTURES.find((x) => x.name === name);
  if (!p) return '';
  const total = prefectureTotalPopulation();
  const share = ((p.population / total) * 100).toFixed(2);
  const byPop = [...PREFECTURES].sort((a, b) => b.population - a.population);
  const rankPop = byPop.findIndex((x) => x.name === name) + 1;
  const byDen = [...PREFECTURES].sort((a, b) => density(b) - density(a));
  const rankDen = byDen.findIndex((x) => x.name === name) + 1;
  return `<div class="detail-panel">
    <h3>${esc(p.name)}</h3>
    <div class="fact-grid">
      <div class="fact-box"><strong>${fmt(p.population * 1000)}</strong><span>people (2024) — ${share}% of Japan, ranked #${rankPop} of 47 by population</span></div>
      <div class="fact-box"><strong>${fmt(p.area)} km²</strong><span>land area</span></div>
      <div class="fact-box"><strong>${fmt(density(p), 0)} /km²</strong><span>population density, ranked #${rankDen} of 47 (national average: about 330 /km²)</span></div>
      <div class="fact-box"><strong>${fmt((p.population * 1000) / 124600000 * 100, 2)}%</strong><span>of the national population lives here</span></div>
    </div>
  </div>`;
}

// ---------------------------------------------------------------- Economy
export function economyView() {
  const gdpLatest = GDP[GDP.length - 1];
  const unempLatest = UNEMPLOYMENT[UNEMPLOYMENT.length - 1];
  return `
  <section class="hero slim">
    <p class="kicker">Economy</p>
    <h1>A $4.21 trillion economy, nearly fully employed</h1>
    <p class="lede">Japan is the world's 4th largest economy. Growth has been slow for
    three decades, but unemployment is among the lowest in the developed world.</p>
  </section>
  <div class="stat-grid three">
    ${card('GDP', '$4.21', 'trillion', 2023, 'World Bank, current US$')}
    ${card('GDP per capita', '$33,766', '', 2023, 'down from $40,536 in 2019 — the yen fell')}
    ${card('Unemployment', '2.5', '%', 2024, 'annual average')}
    ${card('Exports', '¥100.9', 'trillion', 2023, 'goods, Ministry of Finance')}
    ${card('Imports', '¥110.2', 'trillion', 2023, 'goods, Ministry of Finance')}
    ${card('Public debt', '252', '% of GDP', 2023, 'IMF, general government gross debt')}
  </div>
  <section class="panel">
    ${sectionHead('GDP, 2015–2023', 'Nominal GDP in trillion US$. The dollar figure fell in 2022–2023 mainly because the yen weakened, not because output shrank.')}
    ${lineChart(GDP, { area: true, colour: INDIGO, yLabel: 'trillion US$' })}
    <p class="fact">Latest: <strong>$${gdpLatest[1].toFixed(2)} trillion in ${gdpLatest[0]}</strong>.</p>
  </section>
  <section class="panel">
    ${sectionHead('GDP per capita and unemployment', 'Two views of living standards and the labour market.')}
    <div class="chart-duo">
      <div>${lineChart(GDP_PER_CAPITA, { colour: INDIGO, yLabel: 'US$ per person' })}<p class="chart-cap">GDP per capita, 2015–2023</p></div>
      <div>${lineChart(UNEMPLOYMENT, { colour: VERMILION, yLabel: '%' })}<p class="chart-cap">Unemployment rate, 2015–2024 — latest ${unempLatest[1]}% in ${unempLatest[0]}</p></div>
    </div>
  </section>
  <section class="panel">
    ${sectionHead('What Japan makes', 'Shares of GDP by sector, 2023 (approximate).')}
    <div class="donut-wrap">
      ${donut(SECTORS, { centre: '100%', centreSub: 'of GDP' })}
      <ul class="donut-legend">
        ${SECTORS.map((s, i) => `<li><span class="swatch" style="background:${['#1b2a5e', '#d9382b', '#2a7f6f'][i]}"></span>${esc(s.label)} — <strong>${s.value}%</strong></li>`).join('')}
      </ul>
    </div>
  </section>
  <section class="panel">
    ${sectionHead('Trade, 2023', 'Japan imported more than it exported — a goods deficit of ¥9.3 trillion.')}
    <div class="trade-grid">
      <div class="trade-box"><div class="trade-label">Exports</div><div class="trade-value">¥${TRADE.exports.toFixed(1)}T</div><div class="trade-note">Top partners: ${TRADE.topExportPartners.join(', ')}</div></div>
      <div class="trade-box"><div class="trade-label">Imports</div><div class="trade-value">¥${TRADE.imports.toFixed(1)}T</div><div class="trade-note">Top partners: ${TRADE.topImportPartners.join(', ')}</div></div>
      <div class="trade-box deficit"><div class="trade-label">Balance</div><div class="trade-value">¥${TRADE.balance.toFixed(1)}T</div><div class="trade-note">Goods deficit, 2023</div></div>
    </div>
  </section>
  <section class="panel">
    ${sectionHead('Japan in the world', 'The five largest economies by nominal GDP, 2023 (World Bank).')}
    ${hbars([
      { label: 'United States', value: 27.7, display: '$27.7T', colour: INDIGO },
      { label: 'China', value: 17.8, display: '$17.8T', colour: INDIGO },
      { label: 'Germany', value: 4.46, display: '$4.46T', colour: INDIGO },
      { label: 'Japan', value: 4.21, display: '$4.21T', colour: VERMILION },
      { label: 'India', value: 3.57, display: '$3.57T', colour: INDIGO },
    ])}
    <p class="fact">Japan was the world's 2nd largest economy until 2010, when China passed it; Germany passed Japan in 2023.</p>
  </section>
  ${sourceLine()}`;
}

// ---------------------------------------------------------------- Society
export function societyView() {
  return `
  <section class="hero slim">
    <p class="kicker">Society</p>
    <h1>The longest lives on earth — and the oldest society</h1>
    <p class="lede">Japanese people live longer than anyone else, but the birth rate is
    among the lowest. Households are smaller and more often lived in alone.</p>
  </section>
  <div class="stat-grid three">
    ${card('Life expectancy', '84.0', 'years', 2023, 'women 87.1 · men 81.1')}
    ${card('Fertility rate', '1.15', 'children per woman', 2024, 'record low')}
    ${card('Median age', '49.2', 'years', 2024, 'one of the oldest populations')}
    ${card('Households', '55.7', 'million', 2020, '2020 Census')}
    ${card('Living alone', '38.1', '% of households', 2020, '21.1 million single-person households')}
    ${card('Doctors', '2.6', 'per 1,000 people', 2021, 'OECD')}
  </div>
  <section class="panel">
    ${sectionHead('Life expectancy', 'Years at birth, 2000–2023. It rose steadily for two decades, then slipped during the pandemic years.')}
    ${lineChart(LIFE_EXPECTANCY, { area: true, colour: VERMILION, yLabel: 'years' })}
  </section>
  <section class="panel">
    ${sectionHead('The ageing curve', 'Share of the population aged 65 and over, 2015–2024.')}
    ${lineChart(AGING_RATE, { colour: INDIGO, yLabel: '%' })}
    <p class="fact">In 1970 the share was just 7.1%. It passed 14% in 1994, 21% in 2007 and 29% in 2022.</p>
  </section>
  <section class="panel">
    ${sectionHead('Fertility', 'Children per woman, 2015–2024. Replacement level is 2.1.')}
    ${lineChart(TFR, { colour: VERMILION, yLabel: 'children per woman' })}
  </section>
  <section class="panel">
    ${sectionHead('Health and education', 'OECD comparisons.')}
    <div class="fact-grid">
      <div class="fact-box"><strong>12.6</strong><span>hospital beds per 1,000 people (2021, OECD) — the most in the OECD</span></div>
      <div class="fact-box"><strong>2.6</strong><span>doctors per 1,000 people (2021, OECD)</span></div>
      <div class="fact-box"><strong>64%</strong><span>of 25–34-year-olds hold a tertiary degree (2022, OECD)</span></div>
      <div class="fact-box"><strong>15.2</strong><span>expected years of schooling (2022, OECD)</span></div>
    </div>
  </section>
  ${sourceLine()}`;
}

// ---------------------------------------------------------------- Explore
const exploreState = {
  indicator: 'population',
  from: 2015,
  to: 2024,
  compare: ['Tokyo', 'Osaka'],
};

function exploreChartHtml() {
  const ind = INDICATORS.find((i) => i.id === exploreState.indicator);
  const series = ind.series.filter(([y]) => y >= exploreState.from && y <= exploreState.to);
  const first = series[0];
  const last = series[series.length - 1];
  const change = series.length > 1 ? (((last[1] - first[1]) / Math.abs(first[1])) * 100) : 0;
  const sign = change >= 0 ? '+' : '';
  const changeRows = series.map(([y, v], i) => {
    if (i === 0) return `<tr><td>${y}</td><td>${fmt(v, v % 1 ? 1 : 0)}</td><td>—</td></tr>`;
    const prev = series[i - 1][1];
    const d = (((v - prev) / Math.abs(prev)) * 100);
    const s = d >= 0 ? '+' : '';
    return `<tr><td>${y}</td><td>${fmt(v, v % 1 ? 1 : 0)}</td><td>${s}${d.toFixed(1)}%</td></tr>`;
  }).join('');
  return `
    ${lineChart(series, { area: true, yLabel: ind.unit })}
    <p class="fact">${esc(ind.name)}: <strong>${fmt(last[1], last[1] % 1 ? 1 : 0)} ${esc(ind.unit)}</strong> in ${last[0]},
    ${sign}${change.toFixed(1)}% since ${first[0]}. <span class="muted">${esc(ind.note)}</span></p>
    <div class="table-wrap">
      <table class="data-table static">
        <thead><tr><th>Year</th><th>Value (${esc(ind.unit)})</th><th>Change vs previous year</th></tr></thead>
        <tbody>${changeRows}</tbody>
      </table>
    </div>`;
}

export function exploreView() {
  const ind = INDICATORS.find((i) => i.id === exploreState.indicator);
  const years = [...new Set(INDICATORS.flatMap((i) => i.series.map(([y]) => y)))].sort((a, b) => a - b);
  const yearOpts = (selected) => years.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
  const compareRows = exploreState.compare.map((name) => {
    const p = PREFECTURES.find((x) => x.name === name);
    return { label: name, value: p.population * 1000, display: `${fmt(p.population * 1000)} people`, colour: INDIGO };
  });
  const densityRows = exploreState.compare.map((name) => {
    const p = PREFECTURES.find((x) => x.name === name);
    return { label: name, value: density(p), display: `${fmt(density(p), 0)} /km²`, colour: VERMILION };
  });
  return `
  <section class="hero slim">
    <p class="kicker">Explore</p>
    <h1>Pick an indicator, pick the years</h1>
    <p class="lede">Every series on this site, on one page. Change the indicator or the
    year range and the chart redraws — then compare any prefectures side by side.</p>
  </section>
  <section class="panel">
    ${sectionHead('Indicator explorer', 'Choose an indicator and a year range.')}
    <div class="controls">
      <label>Indicator
        <select id="ex-indicator">
          ${INDICATORS.map((i) => `<option value="${i.id}"${i.id === exploreState.indicator ? ' selected' : ''}>${esc(i.name)}</option>`).join('')}
        </select>
      </label>
      <label>From
        <select id="ex-from">${yearOpts(exploreState.from)}</select>
      </label>
      <label>To
        <select id="ex-to">${yearOpts(exploreState.to)}</select>
      </label>
    </div>
    <div id="ex-chart">${exploreChartHtml()}</div>
  </section>
  <section class="panel">
    ${sectionHead('Compare prefectures', 'Tick up to three prefectures to compare population and density.')}
    <div class="pref-picker" id="pref-picker">
      ${PREFECTURES.map((p) => `<label class="pref-chip"><input type="checkbox" value="${esc(p.name)}"${exploreState.compare.includes(p.name) ? ' checked' : ''}> ${esc(p.name)}</label>`).join('')}
    </div>
    <div id="compare-out">
      <h3>Population</h3>
      ${hbars(compareRows)}
      <h3>Density</h3>
      ${hbars(densityRows)}
      <table class="data-table">
        <thead><tr><th>Prefecture</th><th>Population</th><th>Area (km²)</th><th>Density (/km²)</th></tr></thead>
        <tbody>
          ${exploreState.compare.map((name) => {
            const p = PREFECTURES.find((x) => x.name === name);
            return `<tr><td><strong>${esc(p.name)}</strong></td><td>${fmt(p.population * 1000)}</td><td>${fmt(p.area)}</td><td>${fmt(density(p), 0)}</td></tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  </section>
  ${sourceLine()}`;
}

// Re-render just the explore chart (called after a control changes).
export function refreshExploreChart(root) {
  const el = root.querySelector('#ex-chart');
  if (el) el.innerHTML = exploreChartHtml();
}

// Re-render just the prefecture comparison output.
export function refreshCompare(root) {
  const picker = root.querySelector('#pref-picker');
  const out = root.querySelector('#compare-out');
  if (!picker || !out) return;
  const checked = [...picker.querySelectorAll('input:checked')].map((c) => c.value);
  if (checked.length === 0) {
    out.innerHTML = '<p class="fact">Tick at least one prefecture above to compare.</p>';
    return;
  }
  exploreState.compare = checked.slice(0, 3);
  // Uncheck extras beyond three.
  picker.querySelectorAll('input').forEach((c) => {
    c.checked = exploreState.compare.includes(c.value);
  });
  const compareRows = exploreState.compare.map((name) => {
    const p = PREFECTURES.find((x) => x.name === name);
    return { label: name, value: p.population * 1000, display: `${fmt(p.population * 1000)} people`, colour: INDIGO };
  });
  const densityRows = exploreState.compare.map((name) => {
    const p = PREFECTURES.find((x) => x.name === name);
    return { label: name, value: density(p), display: `${fmt(density(p), 0)} /km²`, colour: VERMILION };
  });
  out.innerHTML = `
    <h3>Population</h3>${hbars(compareRows)}
    <h3>Density</h3>${hbars(densityRows)}
    <table class="data-table">
      <thead><tr><th>Prefecture</th><th>Population</th><th>Area (km²)</th><th>Density (/km²)</th></tr></thead>
      <tbody>${exploreState.compare.map((name) => {
        const p = PREFECTURES.find((x) => x.name === name);
        return `<tr><td><strong>${esc(p.name)}</strong></td><td>${fmt(p.population * 1000)}</td><td>${fmt(p.area)}</td><td>${fmt(density(p), 0)}</td></tr>`;
      }).join('')}</tbody>
    </table>`;
}

// Wire the interactive controls of the current view. Called after each render.
export function bindView(root, route) {
  if (route === 'population') {
    const body = root.querySelector('#pref-body');
    const detail = root.querySelector('#pref-detail');
    const renderTable = () => {
      if (body) body.innerHTML = prefRows();
      if (detail) detail.innerHTML = popDetail ? prefDetailHtml(popDetail) : '';
    };
    renderTable();
    root.querySelectorAll('#pref-table th').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.key;
        if (popSort.key === key) popSort.dir *= -1;
        else popSort = { key, dir: key === 'name' ? 1 : -1 };
        renderTable();
      });
    });
    const search = root.querySelector('#pref-search');
    if (search) {
      search.addEventListener('input', () => {
        popFilter = search.value.trim();
        popDetail = null;
        renderTable();
      });
    }
    if (body) {
      body.addEventListener('click', (ev) => {
        const tr = ev.target.closest('tr[data-name]');
        if (!tr) return;
        popDetail = popDetail === tr.dataset.name ? null : tr.dataset.name;
        renderTable();
      });
    }
  }
  if (route === 'explore') {
    const ind = root.querySelector('#ex-indicator');
    const from = root.querySelector('#ex-from');
    const to = root.querySelector('#ex-to');
    const apply = () => {
      const indObj = INDICATORS.find((i) => i.id === ind.value);
      const ys = indObj.series.map(([y]) => y);
      let f = Math.max(Number(from.value), Math.min(...ys));
      let t = Math.min(Number(to.value), Math.max(...ys));
      if (f > t) { const tmp = f; f = t; t = tmp; }
      exploreState.indicator = ind.value;
      exploreState.from = f;
      exploreState.to = t;
      from.value = String(f);
      to.value = String(t);
      refreshExploreChart(root);
    };
    ind.addEventListener('change', apply);
    from.addEventListener('change', apply);
    to.addEventListener('change', apply);
    root.querySelectorAll('#pref-picker input').forEach((c) => {
      c.addEventListener('change', () => refreshCompare(root));
    });
  }
}
