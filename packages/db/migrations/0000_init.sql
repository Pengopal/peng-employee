CREATE TABLE `industry` (
	`code` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`definition` text NOT NULL,
	`examples` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `llm_cache` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL,
	`expires_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `llm_call_log` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`kind` text NOT NULL,
	`provider` text NOT NULL,
	`model` text NOT NULL,
	`latency_ms` integer NOT NULL,
	`outcome` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `llm_call_log_created_at` ON `llm_call_log` (`created_at`);--> statement-breakpoint
CREATE TABLE `meta` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `occupation` (
	`country` text NOT NULL,
	`code` text NOT NULL,
	`title` text NOT NULL,
	`definition` text NOT NULL,
	`example_titles` text NOT NULL,
	`duties` text NOT NULL,
	PRIMARY KEY(`country`, `code`)
);
--> statement-breakpoint
CREATE TABLE `place` (
	`n` integer PRIMARY KEY NOT NULL,
	`id` text NOT NULL,
	`country` text NOT NULL,
	`name` text NOT NULL,
	`name_normalized` text NOT NULL,
	`region_code` text NOT NULL,
	`region_name` text NOT NULL,
	`area_code` text,
	`area_name` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `place_id_unique` ON `place` (`id`);--> statement-breakpoint
CREATE INDEX `place_country_name` ON `place` (`country`,`name_normalized`);--> statement-breakpoint
CREATE TABLE `plan` (
	`id` text PRIMARY KEY NOT NULL,
	`country` text NOT NULL,
	`inputs` text NOT NULL,
	`result` text NOT NULL,
	`provider` text,
	`model` text,
	`data_version` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `plan_created_at` ON `plan` (`created_at`);--> statement-breakpoint
CREATE TABLE `vector` (
	`kind` text NOT NULL,
	`country` text NOT NULL,
	`code` text NOT NULL,
	`data` blob NOT NULL,
	PRIMARY KEY(`kind`, `country`, `code`)
);
--> statement-breakpoint
CREATE TABLE `wage_set` (
	`country` text NOT NULL,
	`occupation_code` text NOT NULL,
	`data_version` text NOT NULL,
	`source` text NOT NULL,
	`ref_period` text NOT NULL,
	`rows` text NOT NULL,
	PRIMARY KEY(`country`, `occupation_code`)
);
