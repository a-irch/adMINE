CREATE TABLE `servers` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`folder` text NOT NULL,
	`versio` text NOT NULL,
	`init_ram` integer NOT NULL,
	`max_ram` integer NOT NULL,
	`created_at` integer DEFAULT (cast((julianday('now') - 2440587.5)*86400000 as integer)),
	`password_rcon` text NOT NULL,
	`status` text DEFAULT 'DOWNLOADING' NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `servers_folder_unique` ON `servers` (`folder`);