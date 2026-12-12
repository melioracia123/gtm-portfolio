-- D1 table for "Plan my fix" leads (database: gtm-leads, bound to Pages as DB)
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL,
  email TEXT NOT NULL,
  email_key TEXT, ip_hash TEXT,
  name TEXT, company TEXT, problems TEXT, stack TEXT,
  team TEXT, budget TEXT, timeline TEXT, description TEXT, page TEXT,
  plan TEXT, plan_error TEXT, emailed INTEGER DEFAULT 0
);
CREATE INDEX IF NOT EXISTS leads_at ON leads (at);
CREATE INDEX IF NOT EXISTS leads_email ON leads (email);
CREATE INDEX IF NOT EXISTS leads_email_key ON leads (email_key);
CREATE INDEX IF NOT EXISTS leads_ip ON leads (ip_hash, at);
-- Existing databases: ALTER TABLE leads ADD COLUMN email_key TEXT; ALTER TABLE leads ADD COLUMN ip_hash TEXT;
