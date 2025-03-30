import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { invites } from "@/db/schema";
import { eq } from "drizzle-orm";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD

export async function POST(req: NextRequest) {
  try {
    const { eventId, codes, adminPassword } = await req.json();

    if (adminPassword !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "Wrong admin password" },
        { status: 401 }
      );
    }
    
    if (!eventId || !codes || !Array.isArray(codes) || codes.length === 0) {
      return NextResponse.json(
        { error: "Event ID and array of codes are required" },
        { status: 400 }
      );
    }
    
    // Prepare the data for insertion
    const invitesToInsert = codes.map(code => ({
      eventId,
      inviteCode: code,
      discordId: null
    }));
    
    const result = await db.insert(invites).values(invitesToInsert);
    
    return NextResponse.json({
      success: true,
      message: `Added ${codes.length} invite codes for event ${eventId}`,
    });
  } catch (error) {
    console.error("Error adding invite codes:", error);
    return NextResponse.json(
      { error: "Failed to add invite codes" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { eventId, adminPassword } = await req.json();
    
    // Проверка пароля администратора
    if (adminPassword !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "Wrong admin password" },
        { status: 401 }
      );
    }
    
    if (!eventId) {
      return NextResponse.json(
        { error: "Event ID is required" },
        { status: 400 }
      );
    }
    
    const result = await db.delete(invites).where(eq(invites.eventId, eventId));
    
    return NextResponse.json({
      success: true,
      message: `Deleted all invite codes for event ${eventId}`,
    });
  } catch (error) {
    console.error("Error deleting invite codes:", error);
    return NextResponse.json(
      { error: "Failed to delete invite codes" },
      { status: 500 }
    );
  }
} 