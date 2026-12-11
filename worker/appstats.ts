import { DAY, HOUR, MINUTE } from "./util";

/**
 * The app's numbers for /admin/ (worker/app.ts writes them). An install is the random id an OpenDoo makes on its
 * first run; it is "new" in the period where its first signal falls, and "active" on each day it sends one.
 * Brasília time (UTC-3) for days.
 */

const TZ = 3 * HOUR;
const WEEK = 7 * DAY;

type Row = Record<string, unknown>;
const n = (v: unknown) => Number(v) || 0;
const day = (at: number) => Math.floor((at - TZ) / DAY);
const local = (at: number) => new Date(at - TZ).toISOString().slice(0, 16);

const FIRST = "first as (select install, min(at) as first from app_pings group by install)";
/** Each install's last signal in the period: its version, language, Windows and country now. */
const LAST = `last as (select p.* from app_pings p join (select install, max(id) as id from app_pings where at >= ?1 and at < ?2 group by install) l on l.id = p.id)`;

async function run(db: D1Database, queries: [string, ...unknown[]][]) {
  const results = await db.batch(queries.map(([sql, ...binds]) => db.prepare(sql).bind(...binds)));
  return results.map((r) => (r.results ?? []) as Row[]);
}

export async function appStats(db: D1Database, from: number, to: number) {
  const now = Date.now();
  const unit = to - from <= 8 * DAY ? HOUR : DAY;
  const before = from - (to - from);
  const [totals, prev, timeline, newTimeline, versions, langs, systems, countries, failures, reports, activeDays, firsts] = await run(db, [
    [
      `with ${FIRST} select
        (select count(distinct install) from app_pings where at >= ?1 and at < ?2) as active,
        (select count(*) from first where first >= ?1 and first < ?2) as fresh,
        (select coalesce(sum(runs), 0) from app_pings where at >= ?1 and at < ?2) as runs,
        (select coalesce(sum(failed), 0) from app_pings where at >= ?1 and at < ?2) as failed,
        (select count(*) from app_reports where at >= ?1 and at < ?2) as reports`,
      from, to,
    ],
    [
      `with ${FIRST} select
        (select count(distinct install) from app_pings where at >= ?1 and at < ?2) as active,
        (select count(*) from first where first >= ?1 and first < ?2) as fresh,
        (select count(*) from app_reports where at >= ?1 and at < ?2) as reports`,
      before, from,
    ],
    [`select cast((at - ?3) / ?4 as integer) as b, count(distinct install) as active from app_pings where at >= ?1 and at < ?2 group by b`, from, to, TZ, unit],
    [`with ${FIRST} select cast((first - ?3) / ?4 as integer) as b, count(*) as fresh from first where first >= ?1 and first < ?2 group by b`, from, to, TZ, unit],
    [`with ${LAST} select coalesce(version, '?') as key, count(*) as installs from last group by 1 order by 2 desc`, from, to],
    [`with ${LAST} select coalesce(lang, '?') as key, count(*) as installs from last group by 1 order by 2 desc`, from, to],
    [`with ${LAST} select coalesce(os, '?') as key, count(*) as installs from last group by 1 order by 2 desc limit 20`, from, to],
    [`with ${LAST} select coalesce(country, '?') as key, count(*) as installs from last group by 1 order by 2 desc limit 60`, from, to],
    [
      `select j.key as cause, sum(j.value) as n, count(distinct p.install) as installs
       from app_pings p, json_each(p.failures) j where p.failures is not null and p.at >= ?1 and p.at < ?2 group by 1 order by 2 desc`,
      from, to,
    ],
    [
      `select id, at, install, version, lang, os, message, email, context, country, diagnostics is not null as diagnostics
       from app_reports where at >= ?1 and at < ?2 order by at desc limit 100`,
      from, to,
    ],
    // Retention: the active days of every install first seen in the last eight weeks.
    [
      `with ${FIRST} select p.install, cast((p.at - ?2) / ${DAY} as integer) as d
       from app_pings p join first f on f.install = p.install where f.first >= ?1 group by 1, 2`,
      now - 8 * WEEK, TZ,
    ],
    [`with ${FIRST} select install, first from first where first >= ?1`, now - 8 * WEEK],
  ]);

  const series = (rows: Row[], key: string) => new Map(rows.map((r) => [n(r.b), n(r[key])]));
  const act = series(timeline, "active");
  const fresh = series(newTimeline, "fresh");
  const buckets = [];
  for (let b = Math.floor((from - TZ) / unit); b <= Math.floor((to - TZ) / unit); b++) {
    buckets.push({ t: new Date(b * unit).toISOString().slice(0, 16), active: act.get(b) ?? 0, fresh: fresh.get(b) ?? 0 });
  }

  // Cohorts by the week of the first signal: how many came back in each of the four weeks after it.
  const days = new Map<string, Set<number>>();
  for (const r of activeDays) {
    const id = String(r.install);
    if (!days.has(id)) days.set(id, new Set());
    days.get(id)!.add(n(r.d));
  }
  const cohorts = new Map<number, { week: number; installs: number; back: number[]; open: number[] }>();
  const today = day(now);
  for (const r of firsts) {
    const first = day(n(r.first));
    const week = Math.floor((first + 3) / 7) * 7 - 3; // weeks start on Monday (1970-01-01 was a Thursday)
    const c = cohorts.get(week) ?? { week, installs: 0, back: [0, 0, 0, 0], open: [0, 0, 0, 0] };
    c.installs++;
    const active = days.get(String(r.install)) ?? new Set<number>();
    for (let k = 1; k <= 4; k++) {
      const start = first + 7 * k - 6;
      if (start > today) continue; // that week hasn't started for this install
      c.open[k - 1]++;
      for (let d = start; d <= first + 7 * k; d++) {
        if (active.has(d)) {
          c.back[k - 1]++;
          break;
        }
      }
    }
    cohorts.set(week, c);
  }

  const t = totals[0] ?? {};
  const p = prev[0] ?? {};
  return {
    totals: { active: n(t.active), fresh: n(t.fresh), runs: n(t.runs), failed: n(t.failed), reports: n(t.reports) },
    prev: { active: n(p.active), fresh: n(p.fresh), reports: n(p.reports) },
    unit: unit === HOUR ? "hour" : "day",
    timeline: buckets,
    cohorts: [...cohorts.values()]
      .sort((a, b) => b.week - a.week)
      .map((c) => ({ week: new Date(c.week * DAY).toISOString().slice(0, 10), installs: c.installs, back: c.back, open: c.open })),
    versions,
    langs,
    systems,
    countries,
    failures,
    reports: reports.map((r) => ({ ...r, at: local(n(r.at)), diagnostics: Boolean(r.diagnostics) })),
  };
}

export async function appLive(db: D1Database) {
  const now = Date.now();
  const start = Math.floor((now - TZ) / DAY) * DAY + TZ;
  const r = await db
    .prepare(
      `with first as (select install, min(at) as first from app_pings group by install) select
        (select count(distinct install) from app_pings where at >= ?1) as today,
        (select count(*) from first where first >= ?1) as freshToday,
        (select count(*) from app_reports where at >= ?1) as reportsToday,
        (select max(at) from app_pings) as lastPing`,
    )
    .bind(start)
    .first<Row>();
  return { today: n(r?.today), freshToday: n(r?.freshToday), reportsToday: n(r?.reportsToday), lastPing: r?.lastPing == null ? null : Math.floor((now - n(r.lastPing)) / MINUTE) };
}

export async function reportDiagnostics(db: D1Database, id: number) {
  return db.prepare("select diagnostics from app_reports where id = ?").bind(id).first<{ diagnostics: string | null }>();
}
