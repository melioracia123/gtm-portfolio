-- D1 table for "Plan my fix" leads (database: gtm-leads, bound to Pages as DB)
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL,
  email TEXT NOT NULL,
  name TEXT, company TEXT, problems TEXT, stack TEXT,
  team TEXT, budget TEXT, timeline TEXT, description TEXT, page TEXT,
  plan TEXT, plan_error TEXT, emailed INTEGER DEFAULT 0
);
CREATE INDEX IF NOT EXISTS leads_at ON leads (at);
CREATE INDEX IF NOT EXISTS leads_email ON leads (email);
