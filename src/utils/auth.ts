export const getAccessToken = (): string | null => {
  return localStorage.getItem('_at');
};

export function isAuthenticated(): boolean {
  const token = getAccessToken();
  return !!token && token.length > 20; 
}
