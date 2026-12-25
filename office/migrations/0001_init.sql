-- Enquiries from the website contact form.
CREATE TABLE enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  name TEXT NOT NULL,
  role TEXT,
  school TEXT NOT NULL,
  contact TEXT,
  message TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'website',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'replied', 'booked', 'closed')),
  notes TEXT NOT NULL DEFAULT ''
);
CREATE INDEX enquiries_status ON enquiries (status, created_at DESC);

-- Documents and brand files. The bytes live in R2 under `key`.
CREATE TABLE files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  folder TEXT NOT NULL,
  size INTEGER NOT NULL,
  content_type TEXT NOT NULL,
  tags TEXT NOT NULL DEFAULT '',
  expires_on TEXT,
  reminded_at TEXT,
  uploaded_by TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX files_folder ON files (folder, created_at DESC);
CREATE INDEX files_expiry ON files (expires_on);

-- Reusable brand text (bios, descriptions, taglines), editable from the dashboard.
CREATE TABLE snippets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT INTO snippets (title, body, position) VALUES
  ('Tagline', 'A healthy learner is a better learner.', 1),
  ('Short description', 'Everything School Health helps schools in Ghana keep students safe and healthy, with counselling and mental health programmes, first aid training, school health consulting, school nurses and supplies. Trusted by over 100 schools since 2014.', 2),
  ('Founder bio (short)', 'Mercy A. Vanderpuije, RN, RM, MSc, BA, is the founder and lead nurse consultant of Everything School Health. After 25 years running school health at Lincoln Community School in Accra, she now helps schools across Ghana build counselling, mental health and first aid programmes, and has trained staff in over 100 schools.', 3),
  ('Mission', 'To train school staff and equip schools to support students'' health and success, because a healthy learner is a better learner.', 4),
  ('Contact block', 'Everything School Health
Phone and WhatsApp: +233 54 309 4511
Email: info@everythingschoolhealth.com
P. O. Box 144, Mamprobi, Accra
everythingschoolhealth.com', 5);
