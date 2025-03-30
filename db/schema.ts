import { pgTable, serial, text } from 'drizzle-orm/pg-core';

export const invites = pgTable('invites', {
  id: serial('id').primaryKey(),
  eventId: text('event_id').notNull(),
  inviteCode: text('invite_code').notNull(),
  discordId: text('discord_id'),
}); 