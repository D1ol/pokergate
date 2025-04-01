export async function getUserDataAndCheckRole(accessToken: string): Promise<{ hasRole: boolean; discordId: string | null }> {
  try {
    const guildId = process.env.DISCORD_SERVER_ID;
    const response = await fetch(`https://discord.com/api/users/@me/guilds/${guildId}/member`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      console.error('Discord API error:', await response.text());
      return { hasRole: false, discordId: null };
    }

    const userData = await response.json();
    const userRoles = userData.roles || [];
    const discordId = userData.user.id;
    
    const requiredRoleId = process.env.REQUIRED_ROLE_ID;
    const hasRole = userRoles.includes(requiredRoleId);

    return { hasRole, discordId };
  } catch (error) {
    console.error('Error checking Discord data:', error);
    return { hasRole: false, discordId: null };
  }
} 