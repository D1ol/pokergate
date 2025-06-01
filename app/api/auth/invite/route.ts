import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../[...nextauth]/options";
import { getUserDataAndCheckRole } from "@/app/utils/discord";
import { getInviteCodeForUser } from "@/app/utils/invites";
const DEFAULT_EVENT_ID = "1";

// Функция для проверки количества сообщений пользователя
async function checkUserMessages(discordId: string): Promise<{ valid: boolean; totalMessages: number }> {
  try {
    const response = await fetch(`https://mo000k4wos04c8cssgkw0k8o.152.53.243.39.sslip.io/api/messages/${discordId}`, {
      headers: {
        'x-api-key': `amogus`
      }
    });
    
    if (!response.ok) {
      console.error(`API error: ${response.status} ${response.statusText}`);
      return { valid: false, totalMessages: 0 };
    }

    const data = await response.json();
    const totalMessages = data.total_messages || 0;
    
    return { 
      valid: totalMessages > 300, 
      totalMessages: totalMessages 
    };
  } catch (error) {
    console.error("Error checking user messages:", error);
    return { valid: false, totalMessages: 0 };
  }
}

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

    // // Проверяем количество сообщений пользователя
    // const { valid: hasEnoughMessages, totalMessages } = await checkUserMessages(discordId);
    
    // if (!hasEnoughMessages) {
    //   return NextResponse.json({ 
    //     error: `Insufficient message count. You have ${totalMessages} messages, but need more than 300 to access invite codes.` 
    //   }, { status: 403 });
    // }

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