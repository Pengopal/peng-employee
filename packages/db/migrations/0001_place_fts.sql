-- Custom migration: FTS5 index over place names, kept in sync by triggers.
CREATE VIRTUAL TABLE `place_fts` USING fts5(name_normalized, content='place', content_rowid='n', prefix='2 3');
--> statement-breakpoint
CREATE TRIGGER `place_ai` AFTER INSERT ON `place` BEGIN
  INSERT INTO `place_fts`(rowid, name_normalized) VALUES (new.n, new.name_normalized);
END;
--> statement-breakpoint
CREATE TRIGGER `place_ad` AFTER DELETE ON `place` BEGIN
  INSERT INTO `place_fts`(`place_fts`, rowid, name_normalized) VALUES ('delete', old.n, old.name_normalized);
END;
--> statement-breakpoint
CREATE TRIGGER `place_au` AFTER UPDATE ON `place` BEGIN
  INSERT INTO `place_fts`(`place_fts`, rowid, name_normalized) VALUES ('delete', old.n, old.name_normalized);
  INSERT INTO `place_fts`(rowid, name_normalized) VALUES (new.n, new.name_normalized);
END;
