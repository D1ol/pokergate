'use server'
import dotenv from 'dotenv';

dotenv.config();

export async function getPokerEventLink(): Promise<string> {
  const pokerEventLink = process.env.POKER_EVENT_LINK;
  
  if (!pokerEventLink) {
    throw new Error('POKER_EVENT_LINK environment variable is not set');
  }
  
  return pokerEventLink;
} 