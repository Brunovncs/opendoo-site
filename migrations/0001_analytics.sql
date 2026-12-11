-- Anonymous site statistics and the /admin/ passkey sign-in, as on the OpenController and Texel sites.
-- Times are Unix milliseconds. Nothing here identifies a person: a visitor is a hash of the day's
-- salt, the IP and the user agent, and the salt is deleted the next day (worker/analytics.ts).

create table events (
  id integer primary key,
  at integer not null,
  visitor text not null,
  type text not null,          -- view, leave, click
  name text,
  label text,
  path text,
  lang text,
  source text,                 -- google, chatgpt, reddit, direct... (views only)
  ref_host text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  country text,
  city text,
  lat real,
  lon real,
  device text,
  os text,
  browser text,
  value real,
  scroll real
);
create index events_at on events (at);
create index events_type_at on events (type, at);

create table salts (day text primary key, salt text not null);

create table bot_hits (
  id integer primary key,
  at integer not null,
  bot text not null,
  path text not null
);
create index bot_hits_at on bot_hits (at);

create table admin_credentials (
  id text primary key,
  public_key text not null,
  counter integer not null default 0,
  transports text not null default '[]',
  name text,
  created_at integer not null,
  last_used_at integer
);

create table admin_sessions (token_hash text primary key, expires_at integer not null);

create table admin_challenges (id text primary key, challenge text not null, kind text not null, expires_at integer not null);

create table admin_attempts (id integer primary key, key text not null, at integer not null);
create index admin_attempts_key_at on admin_attempts (key, at);
