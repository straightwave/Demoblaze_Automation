export function formatCartCookie(cookie: string): string {
  return cookie.startsWith('user=') ? cookie : `user=${cookie}`;
}

export function parseAuthToken(responseText: string): string {
  if (responseText.includes('errorMessage') || responseText.includes('Wrong password')) {
    throw new Error(`Login failed: ${responseText}`);
  }

  const match = responseText.match(/Auth_token:\s*(.+)/);
  if (!match?.[1]) {
    throw new Error(`Failed to parse auth token from response: ${responseText}`);
  }
  return match[1].trim();
}
