export async function checkUserRole(accessToken: string): Promise<boolean> {
  try {
    const guildId = process.env.DISCORD_SERVER_ID;
    const response = await fetch(`https://discord.com/api/users/@me/guilds/${guildId}/member`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      console.error('Discord API error:', await response.text());
      return false;
    }

    const userData = await response.json();
    const userRoles = userData.roles || [];
    
    const requiredRoleId = process.env.REQUIRED_ROLE_ID;
    return userRoles.includes(requiredRoleId);
  } catch (error) {
    console.error('Error checking Discord role:', error);
    return false;
  }
}

export async function getDiscordUserId(accessToken: string): Promise<string | null> {
  try {
    const response = await fetch('https://discord.com/api/users/@me', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      console.error('Discord API error:', await response.text());
      return null;
    }

    const userData = await response.json();
    return userData.id;
  } catch (error) {
    console.error('Error fetching Discord user:', error);
    return null;
  }
}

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