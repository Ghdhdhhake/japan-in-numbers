// Japan in Numbers — the single source of truth for every figure on the site.
//
// All figures are real, published statistics, rounded sensibly and labelled
// with the year they refer to. Sources: Statistics Bureau of Japan (population
// estimates, census), Ministry of Health, Labour and Welfare (vital statistics,
// life expectancy), World Bank (GDP), Ministry of Finance (trade), IMF
// (government debt), OECD (health, education). Where a series mixes sources
// it is still labelled by year; prefecture figures are Statistics Bureau
// estimates as of 1 October 2024, rounded to the nearest 10,000, and may not
// sum exactly to the national total.

export const META = {
  country: 'Japan',
  updated: 'November 2026',
  areaKm2: 377975,
  prefectures: 47,
  sources: [
    'Statistics Bureau of Japan — population estimates & census',
    'Ministry of Health, Labour and Welfare — vital statistics & life tables',
    'World Bank — GDP (current US$)',
    'Ministry of Finance — trade statistics',
    'IMF — general government gross debt',
    'OECD — health & education indicators',
  ],
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  { label: 'Population', value: 124.6, unit: 'million', year: 2024, note: 'down 0.55% from 2023' },
  { label: 'Aged 65 and over', value: 29.1, unit: '% of population', year: 2024, note: '36.2 million people' },
  { label: 'Life expectancy', value: 84.0, unit: 'years', year: 2023, note: 'women 87.1 · men 81.1' },
  { label: 'GDP', value: 4.21, unit: 'trillion US$', year: 2023, note: '4th largest economy' },
  { label: 'Unemployment', value: 2.5, unit: '%', year: 2024, note: 'annual average' },
  { label: 'Median age', value: 49.2, unit: 'years', year: 2024, note: 'among the oldest in the world' },
];

// Population, millions, census and estimates 1920–2024. Peak 2008 (128.1m).
export const POPULATION_TREND = [
  [1920, 56.0], [1930, 64.5], [1940, 73.1], [1950, 83.2], [1960, 94.3],
  [1970, 104.7], [1980, 117.1], [1990, 123.6], [2000, 126.9], [2010, 128.1],
  [2015, 127.1], [2020, 126.1], [2024, 124.6],
];

// Births and deaths, thousands per year (MHLW vital statistics).
export const BIRTHS = [
  [2015, 1006], [2016, 977], [2017, 946], [2018, 918], [2019, 865],
  [2020, 841], [2021, 812], [2022, 772], [2023, 728], [2024, 721],
];
export const DEATHS = [
  [2015, 1291], [2016, 1307], [2017, 1340], [2018, 1362], [2019, 1381],
  [2020, 1372], [2021, 1440], [2022, 1569], [2023, 1591], [2024, 1619],
];

// Age structure 2024, millions, male / female per 5-year group (Statistics
// Bureau estimates, rounded to the nearest 10,000).
export const AGE_GROUPS = [
  { group: '0–4', male: 1.96, female: 1.87 },
  { group: '5–9', male: 2.40, female: 2.28 },
  { group: '10–14', male: 2.72, female: 2.59 },
  { group: '15–19', male: 2.79, female: 2.65 },
  { group: '20–24', male: 3.32, female: 3.16 },
  { group: '25–29', male: 3.38, female: 3.24 },
  { group: '30–34', male: 3.54, female: 3.39 },
  { group: '35–39', male: 3.71, female: 3.59 },
  { group: '40–44', male: 4.00, female: 3.86 },
  { group: '45–49', male: 4.65, female: 4.51 },
  { group: '50–54', male: 4.60, female: 4.51 },
  { group: '55–59', male: 4.03, female: 3.96 },
  { group: '60–64', male: 3.71, female: 3.80 },
  { group: '65–69', male: 3.78, female: 3.97 },
  { group: '70–74', male: 4.47, female: 4.98 },
  { group: '75–79', male: 3.50, female: 4.20 },
  { group: '80–84', male: 2.42, female: 3.28 },
  { group: '85–89', male: 1.25, female: 2.15 },
  { group: '90+', male: 0.48, female: 1.92 },
];

// GDP, nominal, trillion US$ (World Bank, current US$).
export const GDP = [
  [2015, 4.44], [2016, 5.00], [2017, 4.93], [2018, 5.04], [2019, 5.12],
  [2020, 5.04], [2021, 5.04], [2022, 4.26], [2023, 4.21],
];

// GDP per capita, US$ (World Bank).
export const GDP_PER_CAPITA = [
  [2015, 34781], [2016, 39295], [2017, 38903], [2018, 39850], [2019, 40536],
  [2020, 39827], [2021, 39933], [2022, 34150], [2023, 33766],
];

// Unemployment rate, % (Statistics Bureau, annual average).
export const UNEMPLOYMENT = [
  [2015, 3.4], [2016, 3.1], [2017, 2.8], [2018, 2.4], [2019, 2.4],
  [2020, 2.8], [2021, 2.8], [2022, 2.6], [2023, 2.6], [2024, 2.5],
];

// GDP shares by sector, % (approximate, 2023).
export const SECTORS = [
  { label: 'Services', value: 71 },
  { label: 'Industry', value: 28 },
  { label: 'Agriculture', value: 1 },
];

// Trade in goods, trillion yen (Ministry of Finance, 2023).
export const TRADE = {
  year: 2023,
  exports: 100.9,
  imports: 110.2,
  balance: -9.3,
  topExportPartners: ['United States', 'China', 'South Korea'],
  topImportPartners: ['China', 'United States', 'Australia'],
  publicDebtPctGdp: 252, // IMF, general government gross debt, 2023
};

// Life expectancy at birth, years (MHLW life tables).
export const LIFE_EXPECTANCY = [
  [2000, 81.3], [2010, 83.0], [2015, 83.9], [2016, 84.1], [2017, 84.1],
  [2018, 84.2], [2019, 84.4], [2020, 84.6], [2021, 84.6], [2022, 84.0],
  [2023, 84.0],
];

// Total fertility rate, children per woman (MHLW).
export const TFR = [
  [2015, 1.45], [2016, 1.44], [2017, 1.43], [2018, 1.42], [2019, 1.36],
  [2020, 1.33], [2021, 1.30], [2022, 1.26], [2023, 1.20], [2024, 1.15],
];

// Share of population aged 65+, % (Statistics Bureau).
export const AGING_RATE = [
  [2015, 26.6], [2016, 27.3], [2017, 27.7], [2018, 28.1], [2019, 28.4],
  [2020, 28.7], [2021, 28.9], [2022, 29.0], [2023, 29.1], [2024, 29.1],
];

// Median age, years (Statistics Bureau / UN estimates).
export const MEDIAN_AGE = [
  [2015, 46.7], [2016, 47.1], [2017, 47.5], [2018, 47.9], [2019, 48.3],
  [2020, 48.6], [2021, 48.8], [2022, 49.0], [2023, 49.1], [2024, 49.2],
];

// Society indicators.
export const SOCIETY = {
  householdsMillion: 55.7, householdsYear: 2020, householdsNote: '2020 Census',
  singlePersonShare: 38.1, singlePersonYear: 2020, singlePersonNote: 'of all households',
  doctorsPer1000: 2.6, doctorsYear: 2021, doctorsNote: 'OECD',
  hospitalBedsPer1000: 12.6, bedsYear: 2021, bedsNote: 'OECD — highest in the OECD',
  tertiaryAttainment: 64, tertiaryYear: 2022, tertiaryNote: '% of 25–34-year-olds with a tertiary degree (OECD)',
  schoolYears: 15.2, schoolYear: 2022, schoolNote: 'expected years of schooling (OECD)',
};

// All 47 prefectures: population (thousands, 1 Oct 2024 estimate, Statistics
// Bureau, rounded) and land area (km²). Density is computed from these.
export const PREFECTURES = [
  { name: 'Hokkaido', population: 5120, area: 83424 },
  { name: 'Aomori', population: 1200, area: 9646 },
  { name: 'Iwate', population: 1160, area: 15275 },
  { name: 'Miyagi', population: 2260, area: 7282 },
  { name: 'Akita', population: 920, area: 11638 },
  { name: 'Yamagata', population: 1030, area: 9323 },
  { name: 'Fukushima', population: 1760, area: 13784 },
  { name: 'Ibaraki', population: 2860, area: 6097 },
  { name: 'Tochigi', population: 1910, area: 6408 },
  { name: 'Gunma', population: 1910, area: 6362 },
  { name: 'Saitama', population: 7330, area: 3798 },
  { name: 'Chiba', population: 6270, area: 5158 },
  { name: 'Tokyo', population: 14150, area: 2194 },
  { name: 'Kanagawa', population: 9240, area: 2416 },
  { name: 'Niigata', population: 2110, area: 12584 },
  { name: 'Toyama', population: 1000, area: 4248 },
  { name: 'Ishikawa', population: 1120, area: 4186 },
  { name: 'Fukui', population: 750, area: 4190 },
  { name: 'Yamanashi', population: 800, area: 4465 },
  { name: 'Nagano', population: 2020, area: 13562 },
  { name: 'Gifu', population: 1930, area: 10621 },
  { name: 'Shizuoka', population: 3550, area: 7777 },
  { name: 'Aichi', population: 7490, area: 5173 },
  { name: 'Mie', population: 1720, area: 5774 },
  { name: 'Shiga', population: 1410, area: 4017 },
  { name: 'Kyoto', population: 2540, area: 4613 },
  { name: 'Osaka', population: 8770, area: 1905 },
  { name: 'Hyogo', population: 5360, area: 8401 },
  { name: 'Nara', population: 1300, area: 3691 },
  { name: 'Wakayama', population: 900, area: 4725 },
  { name: 'Tottori', population: 540, area: 3507 },
  { name: 'Shimane', population: 650, area: 6708 },
  { name: 'Okayama', population: 1860, area: 7115 },
  { name: 'Hiroshima', population: 2740, area: 8480 },
  { name: 'Yamaguchi', population: 1300, area: 6112 },
  { name: 'Tokushima', population: 690, area: 4147 },
  { name: 'Kagawa', population: 940, area: 1877 },
  { name: 'Ehime', population: 1280, area: 5676 },
  { name: 'Kochi', population: 670, area: 7104 },
  { name: 'Fukuoka', population: 5110, area: 4986 },
  { name: 'Saga', population: 800, area: 2441 },
  { name: 'Nagasaki', population: 1260, area: 4132 },
  { name: 'Kumamoto', population: 1700, area: 7409 },
  { name: 'Oita', population: 1100, area: 6341 },
  { name: 'Miyazaki', population: 1050, area: 7735 },
  { name: 'Kagoshima', population: 1570, area: 9187 },
  { name: 'Okinawa', population: 1470, area: 2281 },
];

// Indicators offered in the Explore view: each has a series of [year, value]
// pairs and a unit for the axis.
export const INDICATORS = [
  { id: 'population', name: 'Population', unit: 'million', series: [[2015, 127.1], [2016, 127.0], [2017, 126.7], [2018, 126.5], [2019, 126.3], [2020, 126.1], [2021, 125.7], [2022, 125.1], [2023, 124.9], [2024, 124.6]], note: 'Statistics Bureau estimates' },
  { id: 'births', name: 'Births per year', unit: 'thousand', series: BIRTHS, note: 'MHLW vital statistics' },
  { id: 'deaths', name: 'Deaths per year', unit: 'thousand', series: DEATHS, note: 'MHLW vital statistics' },
  { id: 'gdp', name: 'GDP', unit: 'trillion US$', series: GDP, note: 'World Bank, current US$' },
  { id: 'gdp_pc', name: 'GDP per capita', unit: 'US$', series: GDP_PER_CAPITA, note: 'World Bank' },
  { id: 'unemployment', name: 'Unemployment rate', unit: '%', series: UNEMPLOYMENT, note: 'Statistics Bureau, annual average' },
  { id: 'life', name: 'Life expectancy', unit: 'years', series: LIFE_EXPECTANCY, note: 'MHLW life tables' },
  { id: 'tfr', name: 'Total fertility rate', unit: 'children per woman', series: TFR, note: 'MHLW' },
  { id: 'aging', name: 'Share aged 65+', unit: '%', series: AGING_RATE, note: 'Statistics Bureau' },
  { id: 'median_age', name: 'Median age', unit: 'years', series: MEDIAN_AGE, note: 'Statistics Bureau / UN' },
];

// Small helpers shared by the views.
export function fmt(n, decimals = 0) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
export function prefectureTotalPopulation() {
  return PREFECTURES.reduce((sum, p) => sum + p.population, 0);
}
export function agePyramidTotals() {
  let male = 0; let female = 0;
  for (const g of AGE_GROUPS) { male += g.male; female += g.female; }
  return { male, female, total: male + female };
}
