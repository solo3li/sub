const getBaseUrl = () => {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    // Extract subdomain if it exists
    const parts = host.split('.');
    if (parts.length > 2 && parts[0] !== 'www') {
      return `http://${parts[0]}.lvh.me:8000/api`;
    }
  }
  return "http://lvh.me:8000/api";
};

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const baseUrl = getBaseUrl();
  const url = `${baseUrl}${endpoint}`;

  const defaultOptions: RequestInit = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    // Include credentials (cookies) for session-based auth
    credentials: "include",
  };

  const response = await fetch(url, defaultOptions);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || response.statusText || "API Request Failed");
  }

  return response.json();
};
