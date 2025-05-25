import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { getPokerEventLink } from "../app/utils/poker";

export default function InviteCode() {
  const { data: session } = useSession();
  const [inviteCode, setInviteCode] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [pokerEventLink, setPokerEventLink] = useState<string>("");
  
  // Load poker event link on component mount
  useEffect(() => {
    async function loadPokerEventLink() {
      try {
        const link = await getPokerEventLink();
        setPokerEventLink(link);
      } catch (err) {
        console.error('Error loading poker event link:', err);
        setPokerEventLink("nan");
      }
    }
    
    loadPokerEventLink();
  }, []);
  
  useEffect(() => {
    async function checkCache() {
      try {
        const cache = await caches.open('invite-cache');
        const response = await cache.match('invite-code');
        
        if (response) {
          const data = await response.json();
          const timestamp = data.timestamp;
          const now = Date.now();
          
          // Check if cache is less than 24 hours old
          if (now - timestamp < 24 * 60 * 60 * 1000) {
            setInviteCode(data.code);
          } else {
            // Cache expired, delete it and sign out user
            await cache.delete('invite-code');
            signOut();
          }
        }
      } catch (err) {
        console.error('Error checking cache:', err);
      }
    }
    
    checkCache();
  }, []);
  
  async function fetchInviteCode() {
    if (!session) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch("/api/auth/invite");
      
      if (!response.ok) {
        const data = await response.json();
        if (response.status === 403) {
          setError("You don't have the required Discord role to get an invite code OR clicking refresh too often.");
        } else if (response.status === 404) {
          setError("No available invite codes found.");
        } else {
          setError(data.error || "Failed to fetch invite code.");
        }
        setInviteCode(null);
        return;
      }
      
      const data = await response.json();
      setInviteCode(data.inviteCode);
      
      // Cache the invite code with timestamp
      const cache = await caches.open('invite-cache');
      const cacheData = {
        code: data.inviteCode,
        timestamp: Date.now()
      };
      await cache.put('invite-code', new Response(JSON.stringify(cacheData)));
    } catch (err) {
      setError("An error occurred while fetching your invite code.");
      setInviteCode(null);
    } finally {
      setLoading(false);
    }
  }
  
  useEffect(() => {
    // Only fetch if no cached code exists
    if (session && !inviteCode) {
      fetchInviteCode();
    }
  }, [session, inviteCode]);
  
  if (!session) return null;
  
  return (
    <div className="mt-6 p-6 bg-gradient-to-br from-pink-50 to-white rounded-xl shadow-lg border border-pink-100 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4 text-pink-700">Your Invite Code For Poker Event</h2>
      
      {error && (
        <div className="text-red-500 font-medium mb-4 p-3 bg-red-50 rounded-lg border border-red-100 text-sm">
          {error}
        </div>
      )}
      
      {loading && !inviteCode ? (
        <div className="bg-pink-200 p-4 rounded-lg shadow-inner border-2 border-pink-300 flex justify-center items-center h-16">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-pink-500"></div>
        </div>
      ) : inviteCode ? (
        <div className="space-y-4">
          <div className="bg-pink-200 p-4 rounded-lg shadow-inner border-2 border-pink-300">
            {loading ? (
              <div className="flex justify-center items-center h-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
              </div>
            ) : (
              <span className="font-mono text-lg text-pink-800 font-bold block text-center">{inviteCode}</span>
            )}
            <button
              onClick={() => {
                navigator.clipboard.writeText(inviteCode);
              }}
              disabled={loading}
              className={`mt-2 w-full ${loading ? 'bg-pink-400' : 'bg-pink-500 hover:bg-pink-600'} text-white py-1.5 px-3 rounded-lg transition-colors duration-200 shadow-sm text-sm`}
            >
              Copy
            </button>
          </div>
          
          <div className="bg-pink-100 p-4 rounded-lg shadow-sm border border-pink-200 mt-4">
            <h3 className="text-sm font-semibold text-pink-700 mb-2">Poker Event Link</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-pink-800 truncate flex-1">{pokerEventLink}</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(pokerEventLink);
                  }}
                  disabled={loading}
                  className={`bg-pink-400 hover:bg-pink-500 text-white px-3 py-1.5 rounded-lg transition-colors duration-200 shadow-sm text-sm flex items-center ${loading ? 'opacity-70' : ''}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-12a2 2 0 00-2-2h-2M8 5a2 2 0 002-2h4a2 2 0 002 2M8 5a2 2 0 012-2h4a2 2 0 012 2" />
                  </svg>
                  Copy
                </button>
                <button
                  onClick={() => window.open(pokerEventLink, '_blank')}
                  disabled={loading}
                  className={`bg-pink-500 hover:bg-pink-600 text-white px-3 py-1.5 rounded-lg transition-colors duration-200 shadow-sm text-sm flex items-center ${loading ? 'opacity-70' : ''}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Open
                </button>
              </div>
            </div>
          </div>

          <p className="text-red-600 text-sm font-bold bg-red-50 p-3 rounded-lg border border-red-200 uppercase">
            ⚠️ WARNING: THIS IS YOUR PERSONAL INVITE CODE. SHARING THIS CODE IS STRICTLY FORBIDDEN. YOU MAY BE BANNED WITHOUT APPEAL IF DISCOVERED.
          </p>
          <div className="flex justify-end">
            <div className="flex flex-col items-end">
              <button
                onClick={fetchInviteCode}
                className="flex items-center bg-pink-400 hover:bg-pink-500 text-white py-1.5 px-3 rounded-lg transition-colors duration-200 shadow-sm text-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh
              </button>
              <span className="text-xs text-pink-600 mt-1 italic">Refresh ONLY if code displayed for previous event / displayed code is expired</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
} 