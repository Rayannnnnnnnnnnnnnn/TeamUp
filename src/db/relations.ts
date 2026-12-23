import { relations } from "drizzle-orm/relations";
import { usersInAuth, profiles, games, gameSeries, venues, signups, payments } from "./schema";

export const profilesRelations = relations(profiles, ({one, many}) => ({
	usersInAuth: one(usersInAuth, {
		fields: [profiles.id],
		references: [usersInAuth.id]
	}),
	games: many(games),
	gameSeries: many(gameSeries),
	signups: many(signups),
}));

export const usersInAuthRelations = relations(usersInAuth, ({many}) => ({
	profiles: many(profiles),
}));

export const gamesRelations = relations(games, ({one, many}) => ({
	profile: one(profiles, {
		fields: [games.organizerId],
		references: [profiles.id]
	}),
	gameSery: one(gameSeries, {
		fields: [games.seriesId],
		references: [gameSeries.id],
		relationName: "games_seriesId_gameSeries_id"
	}),
	venue: one(venues, {
		fields: [games.venueId],
		references: [venues.id]
	}),
	gameSeries: many(gameSeries, {
		relationName: "gameSeries_sourceGameId_games_id"
	}),
	signups: many(signups),
}));

export const gameSeriesRelations = relations(gameSeries, ({one, many}) => ({
	games: many(games, {
		relationName: "games_seriesId_gameSeries_id"
	}),
	profile: one(profiles, {
		fields: [gameSeries.organizerId],
		references: [profiles.id]
	}),
	game: one(games, {
		fields: [gameSeries.sourceGameId],
		references: [games.id],
		relationName: "gameSeries_sourceGameId_games_id"
	}),
}));

export const venuesRelations = relations(venues, ({many}) => ({
	games: many(games),
}));

export const signupsRelations = relations(signups, ({one, many}) => ({
	game: one(games, {
		fields: [signups.gameId],
		references: [games.id]
	}),
	profile: one(profiles, {
		fields: [signups.playerId],
		references: [profiles.id]
	}),
	payments: many(payments),
}));

export const paymentsRelations = relations(payments, ({one}) => ({
	signup: one(signups, {
		fields: [payments.signupId],
		references: [signups.id]
	}),
}));