-- What the OpenDoo app sends: one anonymous signal a day (worker/app.ts) and the problems people report from it.
-- `install` is a random id the app makes on its first run; no name, account or IP is stored.

create table app_pings (
  id integer primary key,
  at integer not null,
  install text not null,
  version text,
  lang text,
  os text,
  arch text,
  runs integer not null default 0,
  failed integer not null default 0,
  failures text,               -- {"cause": count} since the previous signal
  country text
);
create index app_pings_at on app_pings (at);
create index app_pings_install_at on app_pings (install, at);

create table app_reports (
  id integer primary key,
  at integer not null,
  install text,
  version text,
  lang text,
  os text,
  message text not null,
  email text,
  context text,                -- the action or screen the report came from
  diagnostics text,            -- the redacted diagnostics report, only when the person left it on
  country text
);
create index app_reports_at on app_reports (at);
