import { db } from "@/db";
import { invites } from "@/db/schema";
import { eq, and, isNull } from "drizzle-orm";

export async function getInviteCodeForUser(discordId: string, eventId: string): Promise<string | null> {
  const existingInvite = await db
    .select()
    .from(invites)
    .where(
      and(
        eq(invites.discordId, discordId),
        eq(invites.eventId, eventId)
      )
    )
    .limit(1);

  if (existingInvite.length > 0) {
    return existingInvite[0].inviteCode;
  }

  const availableInvite = await db
    .select()
    .from(invites)
    .where(
      and(
        isNull(invites.discordId),
        eq(invites.eventId, eventId)
      )
    )
    .limit(1);

  if (availableInvite.length === 0) {
    return null;
  }

  await db
    .update(invites)
    .set({ discordId })
    .where(eq(invites.id, availableInvite[0].id));

  return availableInvite[0].inviteCode;
} 