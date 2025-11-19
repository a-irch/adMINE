PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_refresh_token` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` integer NOT NULL,
	`token` text NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_refresh_token`("id", "user_id", "token") SELECT "id", "user_id", "token" FROM `refresh_token`;--> statement-breakpoint
DROP TABLE `refresh_token`;--> statement-breakpoint
ALTER TABLE `__new_refresh_token` RENAME TO `refresh_token`;--> statement-breakpoint
PRAGMA foreign_keys=ON;