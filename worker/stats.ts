import { DAY, HOUR, MINUTE } from "./util";

/**
 * The dashboard's numbers, read from D1 in one batch. Brasília time (UTC-3, no daylight saving
 * since 2019) for hours and days. An entry is each visitor's first view in the period: sources,
 * landing pages, countries and the "who" breakdowns count entries. "Baixaram" is a visitor who
 * clicked a download link.
 */

const TZ = 3 * HOUR;

const RANGE = "at >= ?1 and at < ?2";
const V = `v as (select * from events where type = 'view' and ${RANGE})`;
const DL = `dl as (select distinct visitor from events where type = 'click' and name = 'download' and ${RANGE})`;
const ENTRIES = `entries as (select v.* from v join (select visitor, min(id) as id from v group by visitor) f on f.id = v.id)`;
const WITH = `with ${V}, ${DL}, ${ENTRIES}`;
const GITHUB = `type = 'click' and name = 'outbound' and label like 'github.com/%'`;

type Row = Record<string, unknown>;

async function run(db: D1Database, queries: [string, ...unknown[]][]) {
  const results = await db.batch(queries.map(([sql, ...binds]) => db.prepare(sql).bind(...binds)));
  return results.map((r) => (r.results ?? []) as Row[]);
}

const n = (v: unknown) => Number(v) || 0;
const mins = (at: unknown, now: number) => (at == null ? null : Math.max(0, Math.floor((now - Number(at)) / MINUTE)));
/** "2026-12-11T14:05" in Brasília time. */
const local = (at: number) => new Date(at - TZ).toISOString().slice(0, 16);

export async function stats(db: D1Database, from: number, to: number) {
  const unit = to - from <= 8 * DAY ? HOUR : DAY;
  const now = Date.now();
  const [totals, timeline, hours, recent, places, sources, referrers, campaigns, landing, pages, clicks, countries, who, bots, botPages] = await run(db, [
    [
      `select count(distinct case when type = 'view' then visitor end) as visitors,
        coalesce(sum(type = 'view'), 0) as views,
        coalesce(sum(type = 'click' and name = 'download'), 0) as downloads,
        count(distinct case when type = 'click' and name = 'download' then visitor end) as downloaders,
        count(distinct case when ${GITHUB} then visitor end) as github
       from events where ${RANGE}`,
      from, to,
    ],
    [
      `select cast((at - ?3) / ?4 as integer) as b,
        count(distinct case when type = 'view' then visitor end) as visitors,
        coalesce(sum(type = 'view'), 0) as views,
        coalesce(sum(type = 'click' and name = 'download'), 0) as downloads
       from events where ${RANGE} group by b`,
      from, to, TZ, unit,
    ],
    [
      `select cast(((at - ?3) % ${DAY}) / ${HOUR} as integer) as h, count(distinct visitor) as visitors, count(*) as views
       from events where type = 'view' and ${RANGE} group by h`,
      from, to, TZ,
    ],
    [
      `select at, path, coalesce(source, 'direct') as source, ref_host, utm_campaign as campaign, country, city, device
       from events where type = 'view' and ${RANGE} order by at desc limit 60`,
      from, to,
    ],
    [
      `with ${V}, ${DL}
       select v.country, v.city, avg(v.lat) as lat, avg(v.lon) as lon, count(distinct v.visitor) as visitors,
        count(distinct dl.visitor) as downloaders, max(v.at) as last
       from v left join dl on dl.visitor = v.visitor where v.country is not null
       group by v.country, v.city order by visitors desc limit 600`,
      from, to,
    ],
    [
      `${WITH} select coalesce(e.source, 'direct') as source, count(*) as visitors, count(dl.visitor) as downloaders
       from entries e left join dl on dl.visitor = e.visitor group by 1 order by 2 desc limit 40`,
      from, to,
    ],
    [
      `${WITH} select e.ref_host as host, count(*) as visitors, count(dl.visitor) as downloaders
       from entries e left join dl on dl.visitor = e.visitor where e.ref_host is not null group by 1 order by 2 desc limit 40`,
      from, to,
    ],
    [
      `${WITH} select e.utm_source as source, e.utm_medium as medium, e.utm_campaign as campaign, count(*) as visitors, count(dl.visitor) as downloaders
       from entries e left join dl on dl.visitor = e.visitor where e.utm_source is not null group by 1, 2, 3 order by 4 desc limit 40`,
      from, to,
    ],
    [
      `${WITH} select e.path, count(*) as visitors, count(dl.visitor) as downloaders
       from entries e left join dl on dl.visitor = e.visitor group by 1 order by 2 desc limit 30`,
      from, to,
    ],
    [
      `with ${V}, l as (select path, avg(value) as secs, avg(scroll) as scroll from events where type = 'leave' and ${RANGE} group by path)
       select v.path, count(*) as views, count(distinct v.visitor) as visitors, round(max(l.secs)) as secs, round(max(l.scroll)) as scroll
       from v left join l on l.path = v.path group by v.path order by views desc limit 60`,
      from, to,
    ],
    [
      `select name, label, count(*) as n, count(distinct visitor) as visitors
       from events where type = 'click' and ${RANGE} group by name, label order by n desc limit 80`,
      from, to,
    ],
    [
      `${WITH}, lv as (select visitor, max(at) as last from v group by visitor)
       select coalesce(e.country, '?') as key, count(*) as visitors, count(dl.visitor) as downloaders, max(lv.last) as last
       from entries e left join dl on dl.visitor = e.visitor left join lv on lv.visitor = e.visitor
       group by 1 order by 3 desc, 2 desc limit 250`,
      from, to,
    ],
    [
      `${WITH}
       select 'os' as k, coalesce(os, '?') as key, count(*) as visitors from entries group by 2
       union all select 'device', coalesce(device, '?'), count(*) from entries group by 2
       union all select 'browser', coalesce(browser, '?'), count(*) from entries group by 2
       union all select 'lang', coalesce(lang, '?'), count(*) from entries group by 2`,
      from, to,
    ],
    [
      `select bot, count(*) as hits, count(distinct path) as pages, max(at) as last
       from bot_hits where ${RANGE} group by bot order by hits desc`,
      from, to,
    ],
    [`select bot, path, count(*) as hits from bot_hits where ${RANGE} group by bot, path order by hits desc limit 60`, from, to],
  ]);

  const byBucket = new Map(timeline.map((r) => [n(r.b), r]));
  const buckets: Row[] = [];
  for (let b = Math.floor((from - TZ) / unit); b <= Math.floor((to - TZ) / unit); b++) {
    const r = byBucket.get(b);
    buckets.push({ t: new Date(b * unit).toISOString().slice(0, 16), visitors: n(r?.visitors), views: n(r?.views), downloads: n(r?.downloads) });
  }
  const byHour = new Map(hours.map((r) => [n(r.h), r]));
  const sorted = (k: string) => who.filter((r) => r.k === k).map(({ key, visitors }) => ({ key, visitors: n(visitors) })).sort((a, b) => b.visitors - a.visitors);

  return {
    totals: { visitors: n(totals[0]?.visitors), views: n(totals[0]?.views), downloads: n(totals[0]?.downloads), downloaders: n(totals[0]?.downloaders), github: n(totals[0]?.github) },
    unit: unit === HOUR ? "hour" : "day",
    timeline: buckets,
    hours: Array.from({ length: 24 }, (_, h) => ({ h, visitors: n(byHour.get(h)?.visitors), views: n(byHour.get(h)?.views) })),
    recent: recent.map((r) => ({ ...r, at: local(n(r.at)) })),
    places: places.map((r) => ({ ...r, lat: r.lat == null ? null : Math.round(n(r.lat) * 10) / 10, lon: r.lon == null ? null : Math.round(n(r.lon) * 10) / 10, mins: mins(r.last, now), last: undefined })),
    sources,
    referrers,
    campaigns,
    landing,
    pages,
    clicks,
    countries: countries.map((r) => ({ ...r, mins: mins(r.last, now), last: undefined })),
    systems: sorted("os"),
    devices: sorted("device"),
    browsers: sorted("browser"),
    langs: sorted("lang"),
    bots: bots.map((r) => ({ ...r, last: local(n(r.last)) })),
    botPages,
  };
}

/** The period before, for the trends and "what is new". */
export async function compare(db: D1Database, from: number, to: number) {
  const [totals, sources, countries] = await run(db, [
    [
      `select count(distinct case when type = 'view' then visitor end) as visitors,
        count(distinct case when type = 'click' and name = 'download' then visitor end) as downloaders,
        count(distinct case when ${GITHUB} then visitor end) as github
       from events where ${RANGE}`,
      from, to,
    ],
    [`${WITH} select coalesce(source, 'direct') as source, count(*) as visitors from entries group by 1 order by 2 desc limit 40`, from, to],
    [`${WITH} select distinct country from entries where country is not null`, from, to],
  ]);
  return {
    totals: { visitors: n(totals[0]?.visitors), downloaders: n(totals[0]?.downloaders), github: n(totals[0]?.github) },
    sources,
    countries: countries.map((r) => r.country),
  };
}

export async function live(db: D1Database) {
  const now = Date.now();
  const today = Math.floor((now - TZ) / DAY) * DAY + TZ;
  const r = await db
    .prepare(
      `select
        count(distinct case when type = 'view' and at >= ?1 then visitor end) as now5,
        count(distinct case when type = 'view' and at >= ?2 then visitor end) as now30,
        count(distinct case when type = 'view' and at >= ?3 then visitor end) as hour,
        count(distinct case when type = 'view' and at >= ?4 then visitor end) as today,
        count(distinct case when type = 'view' and at >= ?5 and at < ?6 then visitor end) as yesterday,
        coalesce(sum(type = 'click' and name = 'download' and at >= ?4), 0) as downloadsToday,
        max(case when type = 'view' then at end) as lastView,
        max(case when type = 'click' and name = 'download' then at end) as lastDownload
       from events where type in ('view', 'click') and at >= ?7`,
    )
    .bind(now - 5 * MINUTE, now - 30 * MINUTE, now - HOUR, today, today - DAY, now - DAY, now - 2 * DAY)
    .first<Row>();
  return {
    now5: n(r?.now5), now30: n(r?.now30), hour: n(r?.hour), today: n(r?.today), yesterday: n(r?.yesterday),
    downloadsToday: n(r?.downloadsToday), lastView: mins(r?.lastView, now), lastDownload: mins(r?.lastDownload, now),
  };
}
