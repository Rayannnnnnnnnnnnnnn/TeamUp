// Plik generowany: npm run db:pull. Nie edytuj ręcznie.
import { pgTable, type PgTableExtraConfigValue, foreignKey, uuid, timestamp, text, index, check, integer, boolean, date, uniqueIndex, unique, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"
import { authUsers as usersInAuth } from "drizzle-orm/supabase"

export { usersInAuth }

export const gameLevel = pgEnum("game_level", ['D', 'DD', 'C', 'CC', 'B', 'BB', 'A', 'AA'])
export const gameStatus = pgEnum("game_status", ['planned', 'cancelled'])
export const paymentMethod = pgEnum("payment_method", ['blik', 'cash'])
export const paymentStatus = pgEnum("payment_status", ['to_pay', 'awaiting_confirmation', 'confirmed', 'not_confirmed', 'to_refund'])
export const seriesStatus = pgEnum("series_status", ['active', 'disabled'])
export const signupStatus = pgEnum("signup_status", ['pending', 'confirmed', 'waitlist_pending', 'waitlist_confirmed', 'withdrawn', 'removed'])
export const squadType = pgEnum("squad_type", ['mixed', 'women', 'men'])


export const profiles = pgTable("profiles", {
	id: uuid().primaryKey().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	name: text().notNull(),
}, (table): PgTableExtraConfigValue[] => [
	foreignKey({
			columns: [table.id],
			foreignColumns: [usersInAuth.id],
			name: "profiles_id_fkey"
		}),
]);

export const venues = pgTable("venues", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	name: text(),
	address: text().notNull(),
	city: text().notNull(),
});

export const games = pgTable("games", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	organizerId: uuid("organizer_id").notNull(),
	venueId: uuid("venue_id").notNull(),
	seriesId: uuid("series_id"),
	startsAt: timestamp("starts_at", { withTimezone: true, mode: 'string' }).notNull(),
	endsAt: timestamp("ends_at", { withTimezone: true, mode: 'string' }).notNull(),
	levels: gameLevel().array().notNull(),
	squadType: squadType("squad_type").notNull(),
	venueCost: integer("venue_cost").notNull(),
	maxPlayers: integer("max_players").notNull(),
	minPlayers: integer("min_players"),
	multisportPrice: integer("multisport_price"),
	organizerPlays: boolean("organizer_plays").default(false).notNull(),
	blikNumber: text("blik_number").notNull(),
	cashAllowed: boolean("cash_allowed").default(false).notNull(),
	refundHours: integer("refund_hours").default(3).notNull(),
	entrance: text(),
	parking: text(),
	directions: text(),
	courtSector: text("court_sector"),
	description: text(),
	status: gameStatus().notNull(),
	cancelReason: text("cancel_reason"),
}, (table): PgTableExtraConfigValue[] => [
	index("games_organizer_id_starts_at_idx").using("btree", table.organizerId.asc().nullsLast().op("uuid_ops"), table.startsAt.asc().nullsLast().op("timestamptz_ops")),
	index("games_series_id_idx").using("btree", table.seriesId.asc().nullsLast().op("uuid_ops")),
	index("games_venue_id_idx").using("btree", table.venueId.asc().nullsLast().op("uuid_ops")),
	foreignKey({
			columns: [table.organizerId],
			foreignColumns: [profiles.id],
			name: "games_organizer_id_fkey"
		}),
	foreignKey({
			columns: [table.seriesId],
			foreignColumns: [gameSeries.id],
			name: "games_series_id_fkey"
		}),
	foreignKey({
			columns: [table.venueId],
			foreignColumns: [venues.id],
			name: "games_venue_id_fkey"
		}),
	check("games_ends_after_start", sql`ends_at > starts_at`),
	check("games_levels_not_empty", sql`cardinality(levels) > 0`),
	check("games_max_players_positive", sql`max_players > 0`),
	check("games_min_players_in_range", sql`(min_players >= 1) AND (min_players <= max_players)`),
	check("games_multisport_price_not_negative", sql`multisport_price >= 0`),
	check("games_refund_hours_allowed", sql`refund_hours = ANY (ARRAY[24, 12, 6, 3, 0])`),
	check("games_venue_cost_not_negative", sql`venue_cost >= 0`),
]);

export const gameSeries = pgTable("game_series", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	organizerId: uuid("organizer_id").notNull(),
	sourceGameId: uuid("source_game_id").notNull(),
	weekdays: integer().array().notNull(),
	leadDays: integer("lead_days").default(7).notNull(),
	endsOn: date("ends_on"),
	notifyNewGames: boolean("notify_new_games").default(false).notNull(),
	generatedUntil: date("generated_until"),
	status: seriesStatus().notNull(),
}, (table): PgTableExtraConfigValue[] => [
	index("game_series_organizer_id_idx").using("btree", table.organizerId.asc().nullsLast().op("uuid_ops")),
	index("game_series_source_game_id_idx").using("btree", table.sourceGameId.asc().nullsLast().op("uuid_ops")),
	foreignKey({
			columns: [table.organizerId],
			foreignColumns: [profiles.id],
			name: "game_series_organizer_id_fkey"
		}),
	foreignKey({
			columns: [table.sourceGameId],
			foreignColumns: [games.id],
			name: "game_series_source_game_id_fkey"
		}),
	check("game_series_weekdays_valid", sql`(cardinality(weekdays) > 0) AND (weekdays <@ ARRAY[1, 2, 3, 4, 5, 6, 7])`),
]);

export const signups = pgTable("signups", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	gameId: uuid("game_id").notNull(),
	playerId: uuid("player_id"),
	name: text(),
	email: text(),
	expiresAt: timestamp("expires_at", { withTimezone: true, mode: 'string' }),
	waitlistedAt: timestamp("waitlisted_at", { withTimezone: true, mode: 'string' }),
	withdrawnAt: timestamp("withdrawn_at", { withTimezone: true, mode: 'string' }),
	paymentMethod: paymentMethod("payment_method").notNull(),
	hasMultisport: boolean("has_multisport").default(false).notNull(),
	removalReason: text("removal_reason"),
	status: signupStatus().notNull(),
}, (table): PgTableExtraConfigValue[] => [
	index("signups_expires_at_idx").using("btree", table.expiresAt.asc().nullsLast().op("timestamptz_ops")).where(sql`(expires_at IS NOT NULL)`),
	index("signups_game_id_idx").using("btree", table.gameId.asc().nullsLast().op("uuid_ops")),
	uniqueIndex("signups_one_active_per_player").using("btree", table.gameId.asc().nullsLast().op("uuid_ops"), table.playerId.asc().nullsLast().op("uuid_ops")).where(sql`(status <> 'withdrawn'::signup_status)`),
	index("signups_player_id_idx").using("btree", table.playerId.asc().nullsLast().op("uuid_ops")),
	foreignKey({
			columns: [table.gameId],
			foreignColumns: [games.id],
			name: "signups_game_id_fkey"
		}),
	foreignKey({
			columns: [table.playerId],
			foreignColumns: [profiles.id],
			name: "signups_player_id_fkey"
		}),
	check("signups_expires_at_only_temporary", sql`(expires_at IS NOT NULL) = (status = ANY (ARRAY['pending'::signup_status, 'waitlist_pending'::signup_status]))`),
	check("signups_player_required", sql`(player_id IS NOT NULL) OR (status = ANY (ARRAY['pending'::signup_status, 'waitlist_pending'::signup_status]))`),
	check("signups_waitlisted_at_required", sql`(waitlisted_at IS NOT NULL) OR (status <> ALL (ARRAY['waitlist_pending'::signup_status, 'waitlist_confirmed'::signup_status]))`),
	check("signups_withdrawn_at_required", sql`(withdrawn_at IS NOT NULL) OR (status <> 'withdrawn'::signup_status)`),
]);

export const payments = pgTable("payments", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	signupId: uuid("signup_id").notNull(),
	amount: integer().notNull(),
	status: paymentStatus().notNull(),
	previousStatus: paymentStatus("previous_status"),
}, (table): PgTableExtraConfigValue[] => [
	foreignKey({
			columns: [table.signupId],
			foreignColumns: [signups.id],
			name: "payments_signup_id_fkey"
		}),
	unique("payments_signup_id_key").on(table.signupId),
	check("payments_amount_not_negative", sql`amount >= 0`),
]);
