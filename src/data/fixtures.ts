// 2026 FIFA World Cup — Real fixtures (Source: FIFA.com)
// 48 teams, 12 groups (A-L), 72 group-stage matches, then Round of 32 → Final.

export type TicketCategory = {
  id: string;
  name: string;
  description: string;
  price: number;
  available: number;
};

export type GroupTeam = {
  name: string;
  code: string; // ISO code for flagcdn.com
  flag: string; // emoji fallback
  slug: string; // URL-safe id
  qualified?: boolean;
};

export type Group = {
  id: string;
  letter: string;
  teams: GroupTeam[];
};

export type Match = {
  id: string;
  matchNumber?: number;
  homeTeam: string;
  homeFlag: string;
  homeCode: string;
  homeSlug: string;
  awayTeam: string;
  awayFlag: string;
  awayCode: string;
  awaySlug: string;
  group: string;
  stage: string;
  date: string;     // ISO yyyy-mm-dd
  time: string;     // 24h "HH:MM" Central Time
  venue: string;
  city: string;
  country: string;
  startingPrice: number;
  categories: TicketCategory[];
};

// ---------- Ticket categories (start from $599) ----------
function makeCategories(base: number): TicketCategory[] {
  return [
    { id: "cat1", name: "Category 1 — Premium Pitchside", description: "Lower tier behind the goal. Best atmosphere.", price: base + 1300, available: 24 },
    { id: "cat2", name: "Category 2 — Mid Tier", description: "Long side, mid-tier seating with great views.", price: base + 700, available: 56 },
    { id: "cat3", name: "Category 3 — Upper Tier", description: "Upper tier panoramic views of the pitch.", price: base + 250, available: 112 },
    { id: "cat4", name: "Category 4 — Standard", description: "Standard seating, behind goal upper.", price: base, available: 240 },
  ];
}

// ---------- Team registry (unique team => single slug/flag) ----------
type TeamDef = { name: string; code: string; flag: string; slug: string };

const TEAMS: Record<string, TeamDef> = {
  mexico:        { name: "Mexico",                   code: "mx",     flag: "🇲🇽", slug: "mexico" },
  southAfrica:   { name: "South Africa",             code: "za",     flag: "🇿🇦", slug: "south-africa" },
  southKorea:    { name: "Korea Republic",           code: "kr",     flag: "🇰🇷", slug: "korea-republic" },
  czechia:       { name: "Czechia",                  code: "cz",     flag: "🇨🇿", slug: "czechia" },
  canada:        { name: "Canada",                   code: "ca",     flag: "🇨🇦", slug: "canada" },
  bosnia:        { name: "Bosnia and Herzegovina",   code: "ba",     flag: "🇧🇦", slug: "bosnia-and-herzegovina" },
  qatar:         { name: "Qatar",                    code: "qa",     flag: "🇶🇦", slug: "qatar" },
  switzerland:   { name: "Switzerland",              code: "ch",     flag: "🇨🇭", slug: "switzerland" },
  brazil:        { name: "Brazil",                   code: "br",     flag: "🇧🇷", slug: "brazil" },
  morocco:       { name: "Morocco",                  code: "ma",     flag: "🇲🇦", slug: "morocco" },
  haiti:         { name: "Haiti",                    code: "ht",     flag: "🇭🇹", slug: "haiti" },
  scotland:      { name: "Scotland",                 code: "gb-sct", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", slug: "scotland" },
  usa:           { name: "United States",            code: "us",     flag: "🇺🇸", slug: "united-states" },
  paraguay:      { name: "Paraguay",                 code: "py",     flag: "🇵🇾", slug: "paraguay" },
  australia:     { name: "Australia",                code: "au",     flag: "🇦🇺", slug: "australia" },
  turkiye:       { name: "Türkiye",                  code: "tr",     flag: "🇹🇷", slug: "turkiye" },
  germany:       { name: "Germany",                  code: "de",     flag: "🇩🇪", slug: "germany" },
  curacao:       { name: "Curaçao",                  code: "cw",     flag: "🇨🇼", slug: "curacao" },
  ivoryCoast:    { name: "Côte d'Ivoire",            code: "ci",     flag: "🇨🇮", slug: "cote-divoire" },
  ecuador:       { name: "Ecuador",                  code: "ec",     flag: "🇪🇨", slug: "ecuador" },
  netherlands:   { name: "Netherlands",              code: "nl",     flag: "🇳🇱", slug: "netherlands" },
  japan:         { name: "Japan",                    code: "jp",     flag: "🇯🇵", slug: "japan" },
  sweden:        { name: "Sweden",                   code: "se",     flag: "🇸🇪", slug: "sweden" },
  tunisia:       { name: "Tunisia",                  code: "tn",     flag: "🇹🇳", slug: "tunisia" },
  belgium:       { name: "Belgium",                  code: "be",     flag: "🇧🇪", slug: "belgium" },
  egypt:         { name: "Egypt",                    code: "eg",     flag: "🇪🇬", slug: "egypt" },
  iran:          { name: "IR Iran",                  code: "ir",     flag: "🇮🇷", slug: "iran" },
  newZealand:    { name: "New Zealand",              code: "nz",     flag: "🇳🇿", slug: "new-zealand" },
  spain:         { name: "Spain",                    code: "es",     flag: "🇪🇸", slug: "spain" },
  caboVerde:     { name: "Cabo Verde",               code: "cv",     flag: "🇨🇻", slug: "cabo-verde" },
  saudiArabia:   { name: "Saudi Arabia",             code: "sa",     flag: "🇸🇦", slug: "saudi-arabia" },
  uruguay:       { name: "Uruguay",                  code: "uy",     flag: "🇺🇾", slug: "uruguay" },
  france:        { name: "France",                   code: "fr",     flag: "🇫🇷", slug: "france" },
  senegal:       { name: "Senegal",                  code: "sn",     flag: "🇸🇳", slug: "senegal" },
  iraq:          { name: "Iraq",                     code: "iq",     flag: "🇮🇶", slug: "iraq" },
  norway:        { name: "Norway",                   code: "no",     flag: "🇳🇴", slug: "norway" },
  argentina:     { name: "Argentina",                code: "ar",     flag: "🇦🇷", slug: "argentina" },
  algeria:       { name: "Algeria",                  code: "dz",     flag: "🇩🇿", slug: "algeria" },
  austria:       { name: "Austria",                  code: "at",     flag: "🇦🇹", slug: "austria" },
  jordan:        { name: "Jordan",                   code: "jo",     flag: "🇯🇴", slug: "jordan" },
  portugal:      { name: "Portugal",                 code: "pt",     flag: "🇵🇹", slug: "portugal" },
  congoDR:       { name: "Congo (Kinshasa)",         code: "cd",     flag: "🇨🇩", slug: "congo-kinshasa" },
  uzbekistan:    { name: "Uzbekistan",               code: "uz",     flag: "🇺🇿", slug: "uzbekistan" },
  colombia:      { name: "Colombia",                 code: "co",     flag: "🇨🇴", slug: "colombia" },
  england:       { name: "England",                  code: "gb-eng", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", slug: "england" },
  croatia:       { name: "Croatia",                  code: "hr",     flag: "🇭🇷", slug: "croatia" },
  ghana:         { name: "Ghana",                    code: "gh",     flag: "🇬🇭", slug: "ghana" },
  panama:        { name: "Panama",                   code: "pa",     flag: "🇵🇦", slug: "panama" },
};

const T = (k: keyof typeof TEAMS): GroupTeam => ({ ...TEAMS[k], qualified: true });

export const worldCupGroups: Group[] = [
  { id: "A", letter: "A", teams: [T("mexico"),     T("southAfrica"),  T("southKorea"),  T("czechia")] },
  { id: "B", letter: "B", teams: [T("canada"),     T("bosnia"),       T("qatar"),       T("switzerland")] },
  { id: "C", letter: "C", teams: [T("brazil"),     T("morocco"),      T("haiti"),       T("scotland")] },
  { id: "D", letter: "D", teams: [T("usa"),        T("paraguay"),     T("australia"),   T("turkiye")] },
  { id: "E", letter: "E", teams: [T("germany"),    T("curacao"),      T("ivoryCoast"),  T("ecuador")] },
  { id: "F", letter: "F", teams: [T("netherlands"),T("japan"),        T("sweden"),      T("tunisia")] },
  { id: "G", letter: "G", teams: [T("belgium"),    T("egypt"),        T("iran"),        T("newZealand")] },
  { id: "H", letter: "H", teams: [T("spain"),      T("caboVerde"),    T("saudiArabia"), T("uruguay")] },
  { id: "I", letter: "I", teams: [T("france"),     T("senegal"),      T("iraq"),        T("norway")] },
  { id: "J", letter: "J", teams: [T("argentina"),  T("algeria"),      T("austria"),     T("jordan")] },
  { id: "K", letter: "K", teams: [T("portugal"),   T("congoDR"),      T("uzbekistan"),  T("colombia")] },
  { id: "L", letter: "L", teams: [T("england"),    T("croatia"),      T("ghana"),       T("panama")] },
];

// ---------- Venues ----------
type Venue = { venue: string; city: string; country: string };
const V = {
  mexicoCity:   { venue: "Mexico City Stadium",            city: "Mexico City",                country: "Mexico" },
  guadalajara:  { venue: "Estadio Guadalajara",            city: "Zapopan",                    country: "Mexico" },
  monterrey:    { venue: "Estadio Monterrey",              city: "Guadalupe",                  country: "Mexico" },
  toronto:      { venue: "Toronto Stadium",                city: "Toronto",                    country: "Canada" },
  vancouver:    { venue: "BC Place Vancouver",             city: "Vancouver",                  country: "Canada" },
  losAngeles:   { venue: "Los Angeles Stadium",            city: "Inglewood",                  country: "USA" },
  sfBay:        { venue: "San Francisco Bay Area Stadium", city: "Santa Clara",                country: "USA" },
  newYork:      { venue: "New York New Jersey Stadium",    city: "East Rutherford",            country: "USA" },
  boston:       { venue: "Boston Stadium",                 city: "Foxborough",                 country: "USA" },
  houston:      { venue: "Houston Stadium",                city: "Houston",                    country: "USA" },
  dallas:       { venue: "Dallas Stadium",                 city: "Arlington",                  country: "USA" },
  philadelphia: { venue: "Philadelphia Stadium",           city: "Philadelphia",               country: "USA" },
  atlanta:      { venue: "Atlanta Stadium",                city: "Atlanta",                    country: "USA" },
  seattle:      { venue: "Seattle Stadium",                city: "Seattle",                    country: "USA" },
  miami:        { venue: "Miami Stadium",                  city: "Miami Gardens",              country: "USA" },
  kansasCity:   { venue: "Kansas City Stadium",            city: "Kansas City",                country: "USA" },
} satisfies Record<string, Venue>;

// ---------- Schedule helper ----------
type Row = [number, string, string, string, keyof typeof TEAMS, keyof typeof TEAMS, Venue];

function isMarquee(a: keyof typeof TEAMS, b: keyof typeof TEAMS): boolean {
  const big = new Set(["brazil","argentina","france","spain","germany","england","portugal","netherlands","mexico","usa","belgium","italy","uruguay"]);
  return big.has(a) || big.has(b);
}

function buildMatch(num: number, date: string, time: string, group: string, hk: keyof typeof TEAMS, ak: keyof typeof TEAMS, v: Venue): Match {
  const home = TEAMS[hk];
  const away = TEAMS[ak];
  const base = isMarquee(hk, ak) ? 749 : 599;
  return {
    id: `m${num}-${home.slug}-vs-${away.slug}`,
    matchNumber: num,
    homeTeam: home.name, homeFlag: home.flag, homeCode: home.code, homeSlug: home.slug,
    awayTeam: away.name, awayFlag: away.flag, awayCode: away.code, awaySlug: away.slug,
    group,
    stage: "Group Stage",
    date, time,
    venue: v.venue, city: v.city, country: v.country,
    startingPrice: base,
    categories: makeCategories(base),
  };
}

// 72 group-stage matches — exact schedule from FIFA.com (Central Time, 24h)
const SCHEDULE: Row[] = [
  // Matchday 1
  [1,  "2026-06-11","14:00","Group A","mexico","southAfrica", V.mexicoCity],
  [2,  "2026-06-11","21:00","Group A","southKorea","czechia", V.guadalajara],
  [3,  "2026-06-12","14:00","Group B","canada","bosnia",       V.toronto],
  [4,  "2026-06-12","20:00","Group D","usa","paraguay",        V.losAngeles],
  [5,  "2026-06-13","14:00","Group B","qatar","switzerland",   V.sfBay],
  [6,  "2026-06-13","17:00","Group C","brazil","morocco",      V.newYork],
  [7,  "2026-06-13","20:00","Group C","haiti","scotland",      V.boston],
  [8,  "2026-06-13","23:00","Group D","australia","turkiye",   V.vancouver],
  [9,  "2026-06-14","12:00","Group E","germany","curacao",     V.houston],
  [10, "2026-06-14","15:00","Group F","netherlands","japan",   V.dallas],
  [11, "2026-06-14","18:00","Group E","ivoryCoast","ecuador",  V.philadelphia],
  [12, "2026-06-14","21:00","Group F","sweden","tunisia",      V.monterrey],
  [13, "2026-06-15","11:00","Group H","spain","caboVerde",     V.atlanta],
  [14, "2026-06-15","14:00","Group G","belgium","egypt",       V.seattle],
  [15, "2026-06-15","17:00","Group H","saudiArabia","uruguay", V.miami],
  [16, "2026-06-15","20:00","Group G","iran","newZealand",     V.losAngeles],
  [17, "2026-06-16","14:00","Group I","france","senegal",      V.newYork],
  [18, "2026-06-16","17:00","Group I","iraq","norway",         V.boston],
  [19, "2026-06-16","20:00","Group J","argentina","algeria",   V.kansasCity],
  [20, "2026-06-16","23:00","Group J","austria","jordan",      V.sfBay],
  [21, "2026-06-17","12:00","Group K","portugal","congoDR",    V.houston],
  [22, "2026-06-17","15:00","Group L","england","croatia",     V.dallas],
  [23, "2026-06-17","18:00","Group L","ghana","panama",        V.toronto],
  [24, "2026-06-17","21:00","Group K","uzbekistan","colombia", V.mexicoCity],
  // Matchday 2
  [25, "2026-06-18","11:00","Group A","czechia","southAfrica", V.atlanta],
  [26, "2026-06-18","14:00","Group B","switzerland","bosnia",  V.losAngeles],
  [27, "2026-06-18","17:00","Group B","canada","qatar",        V.vancouver],
  [28, "2026-06-18","20:00","Group A","mexico","southKorea",   V.guadalajara],
  [29, "2026-06-19","14:00","Group D","usa","australia",       V.seattle],
  [30, "2026-06-19","17:00","Group C","scotland","morocco",    V.boston],
  [31, "2026-06-19","19:30","Group C","brazil","haiti",        V.philadelphia],
  [32, "2026-06-19","22:00","Group D","turkiye","paraguay",    V.sfBay],
  [33, "2026-06-20","12:00","Group F","netherlands","sweden",  V.houston],
  [34, "2026-06-20","15:00","Group E","germany","ivoryCoast",  V.toronto],
  [35, "2026-06-20","19:00","Group E","ecuador","curacao",     V.kansasCity],
  [36, "2026-06-20","23:00","Group F","tunisia","japan",       V.monterrey],
  [37, "2026-06-21","11:00","Group H","spain","saudiArabia",   V.atlanta],
  [38, "2026-06-21","14:00","Group G","belgium","iran",        V.losAngeles],
  [39, "2026-06-21","17:00","Group H","uruguay","caboVerde",   V.miami],
  [40, "2026-06-21","20:00","Group G","newZealand","egypt",    V.vancouver],
  [41, "2026-06-22","12:00","Group J","argentina","austria",   V.dallas],
  [42, "2026-06-22","16:00","Group I","france","iraq",         V.philadelphia],
  [43, "2026-06-22","19:00","Group I","norway","senegal",      V.newYork],
  [44, "2026-06-22","22:00","Group J","jordan","algeria",      V.sfBay],
  [45, "2026-06-23","12:00","Group K","portugal","uzbekistan", V.houston],
  [46, "2026-06-23","15:00","Group L","england","ghana",       V.boston],
  [47, "2026-06-23","18:00","Group L","panama","croatia",      V.toronto],
  [48, "2026-06-23","21:00","Group K","colombia","congoDR",    V.guadalajara],
  // Matchday 3
  [49, "2026-06-24","14:00","Group B","switzerland","canada",  V.vancouver],
  [50, "2026-06-24","14:00","Group B","bosnia","qatar",        V.seattle],
  [51, "2026-06-24","17:00","Group C","scotland","brazil",     V.miami],
  [52, "2026-06-24","17:00","Group C","morocco","haiti",       V.atlanta],
  [53, "2026-06-24","20:00","Group A","czechia","mexico",      V.mexicoCity],
  [54, "2026-06-24","20:00","Group A","southAfrica","southKorea", V.monterrey],
  [55, "2026-06-25","15:00","Group E","curacao","ivoryCoast",  V.philadelphia],
  [56, "2026-06-25","15:00","Group E","ecuador","germany",     V.newYork],
  [57, "2026-06-25","18:00","Group F","japan","sweden",        V.dallas],
  [58, "2026-06-25","18:00","Group F","tunisia","netherlands", V.kansasCity],
  [59, "2026-06-25","21:00","Group D","turkiye","usa",         V.losAngeles],
  [60, "2026-06-25","21:00","Group D","paraguay","australia",  V.sfBay],
  [61, "2026-06-26","14:00","Group I","norway","france",       V.boston],
  [62, "2026-06-26","14:00","Group I","senegal","iraq",        V.toronto],
  [63, "2026-06-26","19:00","Group H","caboVerde","saudiArabia", V.houston],
  [64, "2026-06-26","19:00","Group H","uruguay","spain",       V.guadalajara],
  [65, "2026-06-26","22:00","Group G","egypt","iran",          V.seattle],
  [66, "2026-06-26","22:00","Group G","newZealand","belgium",  V.vancouver],
  [67, "2026-06-27","16:00","Group L","panama","england",      V.newYork],
  [68, "2026-06-27","16:00","Group L","croatia","ghana",       V.philadelphia],
  [69, "2026-06-27","18:30","Group K","colombia","portugal",   V.miami],
  [70, "2026-06-27","18:30","Group K","congoDR","uzbekistan",  V.atlanta],
  [71, "2026-06-27","21:00","Group J","algeria","austria",     V.kansasCity],
  [72, "2026-06-27","21:00","Group J","jordan","argentina",    V.dallas],
];

const groupMatches: Match[] = SCHEDULE.map((r) => buildMatch(...r));

// ---------- Knockout placeholders ----------
function makePlaceholderMatch(opts: {
  id: string; stage: string; group: string; date: string; time: string;
  homeLabel: string; awayLabel: string; venue: Venue; base: number;
}): Match {
  return {
    id: opts.id,
    homeTeam: opts.homeLabel, homeFlag: "🏆", homeCode: "ww", homeSlug: "tbd-" + opts.id + "-h",
    awayTeam: opts.awayLabel, awayFlag: "🏆", awayCode: "ww", awaySlug: "tbd-" + opts.id + "-a",
    group: opts.group, stage: opts.stage,
    date: opts.date, time: opts.time,
    venue: opts.venue.venue, city: opts.venue.city, country: opts.venue.country,
    startingPrice: opts.base,
    categories: makeCategories(opts.base),
  };
}

const KO_VENUES: Venue[] = [V.newYork, V.losAngeles, V.dallas, V.atlanta, V.miami, V.boston, V.houston, V.philadelphia];

const knockoutMatches: Match[] = [
  ...Array.from({ length: 16 }, (_, i) => makePlaceholderMatch({
    id: `r32-${i + 1}`, stage: "Round of 32", group: `R32 · Match ${i + 1}`,
    date: i < 8 ? "2026-06-28" : "2026-06-30",
    time: ["13:00","16:00","19:00","21:00"][i % 4],
    homeLabel: `Winner Group ${"ABCDEFGHIJKL"[i % 12]}`,
    awayLabel: `Runner-up / 3rd Place`,
    venue: KO_VENUES[i % KO_VENUES.length], base: 899,
  })),
  ...Array.from({ length: 8 }, (_, i) => makePlaceholderMatch({
    id: `r16-${i + 1}`, stage: "Round of 16", group: `R16 · Match ${i + 1}`,
    date: i < 4 ? "2026-07-04" : "2026-07-05",
    time: ["13:00","16:00","19:00","21:00"][i % 4],
    homeLabel: `R32 Winner ${i * 2 + 1}`, awayLabel: `R32 Winner ${i * 2 + 2}`,
    venue: KO_VENUES[(i + 4) % KO_VENUES.length], base: 1299,
  })),
  ...Array.from({ length: 4 }, (_, i) => makePlaceholderMatch({
    id: `qf-${i + 1}`, stage: "Quarterfinals", group: `QF · Match ${i + 1}`,
    date: i < 2 ? "2026-07-09" : "2026-07-11",
    time: ["13:00","16:00","19:00","21:00"][i % 4],
    homeLabel: `R16 Winner ${i * 2 + 1}`, awayLabel: `R16 Winner ${i * 2 + 2}`,
    venue: KO_VENUES[i], base: 1899,
  })),
  makePlaceholderMatch({ id: "sf-1", stage: "Semifinals", group: "SF · Match 1", date: "2026-07-14", time: "19:00", homeLabel: "QF Winner 1", awayLabel: "QF Winner 2", venue: V.dallas, base: 2999 }),
  makePlaceholderMatch({ id: "sf-2", stage: "Semifinals", group: "SF · Match 2", date: "2026-07-15", time: "19:00", homeLabel: "QF Winner 3", awayLabel: "QF Winner 4", venue: V.atlanta, base: 2999 }),
  makePlaceholderMatch({ id: "third-place", stage: "Third-Place Playoff", group: "Bronze Final", date: "2026-07-18", time: "16:00", homeLabel: "SF Loser 1", awayLabel: "SF Loser 2", venue: V.miami, base: 1499 }),
  makePlaceholderMatch({ id: "final", stage: "Final", group: "🏆 Final", date: "2026-07-19", time: "15:00", homeLabel: "SF Winner 1", awayLabel: "SF Winner 2", venue: V.newYork, base: 4999 }),
];

export const matches: Match[] = [...groupMatches, ...knockoutMatches];

export function getMatch(id: string): Match | undefined {
  return matches.find((m) => m.id === id);
}

// ---------- Team lookup helpers ----------
export type TeamWithGroup = { team: GroupTeam; group: Group };

export function findTeamBySlug(slug: string): TeamWithGroup | undefined {
  for (const g of worldCupGroups) {
    const t = g.teams.find((x) => x.slug === slug);
    if (t) return { team: t, group: g };
  }
  return undefined;
}

export function getTeamMatches(slug: string): Match[] {
  return groupMatches.filter((m) => m.homeSlug === slug || m.awaySlug === slug);
}
