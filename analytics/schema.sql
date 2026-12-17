CREATE TABLE IF NOT EXISTS daily_events (
  day TEXT NOT NULL,
  page TEXT NOT NULL,
  event TEXT NOT NULL,
  item TEXT NOT NULL,
  total INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (day, page, event, item)
) WITHOUT ROWID;
