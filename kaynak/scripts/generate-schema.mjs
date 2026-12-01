import fs from 'node:fs/promises';
// Schema-only migration for the dependency-free Worker. No user data is seeded.
const sql=`CREATE TABLE study_days (id TEXT PRIMARY KEY NOT NULL,user_id TEXT NOT NULL,date TEXT NOT NULL,tasks_json TEXT NOT NULL DEFAULT '{}',actual_minutes INTEGER NOT NULL DEFAULT 0,note TEXT NOT NULL DEFAULT '',revision INTEGER NOT NULL DEFAULT 0,updated_at TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE vocabulary (id TEXT PRIMARY KEY NOT NULL,user_id TEXT NOT NULL,word TEXT NOT NULL,meaning_tr TEXT NOT NULL,collocation TEXT NOT NULL,example_sentences TEXT NOT NULL DEFAULT '',gap_answer TEXT NOT NULL,source TEXT NOT NULL DEFAULT '',stage INTEGER NOT NULL DEFAULT 0,next_review TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE vocabulary_reviews (id TEXT PRIMARY KEY NOT NULL,user_id TEXT NOT NULL,word_id TEXT NOT NULL,submitted_answer TEXT NOT NULL,correct INTEGER NOT NULL,hint_used INTEGER NOT NULL,practice_only INTEGER NOT NULL,date TEXT NOT NULL,created_at TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE section_results (id TEXT PRIMARY KEY NOT NULL,user_id TEXT NOT NULL,date TEXT NOT NULL,skill TEXT NOT NULL,test_name TEXT NOT NULL,score TEXT NOT NULL,minutes INTEGER NOT NULL,first_attempt INTEGER NOT NULL,error_notes TEXT NOT NULL DEFAULT '',created_at TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE writing_entries (id TEXT PRIMARY KEY NOT NULL,user_id TEXT NOT NULL,date TEXT NOT NULL,task TEXT NOT NULL,question TEXT NOT NULL,body TEXT NOT NULL,minutes INTEGER NOT NULL,feedback_notes TEXT NOT NULL DEFAULT '',created_at TEXT NOT NULL);
--> statement-breakpoint
CREATE INDEX days_user ON study_days(user_id);
--> statement-breakpoint
CREATE INDEX vocab_user ON vocabulary(user_id);
--> statement-breakpoint
CREATE INDEX reviews_user ON vocabulary_reviews(user_id);
--> statement-breakpoint
CREATE INDEX results_user ON section_results(user_id);
--> statement-breakpoint
CREATE INDEX writing_user ON writing_entries(user_id);`;
await fs.mkdir('drizzle/meta',{recursive:true});await fs.writeFile('drizzle/0000_ielts.sql',sql);await fs.writeFile('drizzle/meta/_journal.json',JSON.stringify({version:'7',dialect:'sqlite',entries:[{idx:0,version:'6',when:1795788000000,tag:'0000_ielts',breakpoints:true}]},null,2));
