import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../[...nextauth]/options";
import { getUserDataAndCheckRole } from "@/app/utils/discord";
import { getInviteCodeForUser } from "@/app/utils/invites";
const DEFAULT_EVENT_ID = "1";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.accessToken) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { hasRole, discordId } = await getUserDataAndCheckRole(session.accessToken);
    
    if (!hasRole) {
      return NextResponse.json({ error: "Insufficient permissions" }, { status: 403 });
    }

    if (!discordId) {
      return NextResponse.json({ error: "Could not retrieve Discord ID" }, { status: 500 });
    }

    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get("eventId") || DEFAULT_EVENT_ID;

    const inviteCode = await getInviteCodeForUser(discordId, eventId);
    if (!inviteCode) {
      return NextResponse.json({ error: "No available invite codes" }, { status: 404 });
    }

    return NextResponse.json({ inviteCode });
  } catch (error) {
    console.error("Error processing invite request:", error);
    return NextResponse.json({ error: "An error occurred" }, { status: 500 });
  }
} 