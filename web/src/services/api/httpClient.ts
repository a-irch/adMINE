import { config } from "../../../project_config";

export const httpClient = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem("accessToken");
  const url = `${config.API_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    mode: "cors",
  });

  if (response.status === 403) {
    const newToken = await refreshToken();

    if (!newToken) {
      logout();
      throw new Error("Session expired. Please log in again.");
    }

    httpClient(endpoint, options);
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`HTTP ${response.status} - ${message}`);
  }

  if (response.status === 204) return null;

  return response.json();
};

export const refreshToken = async () => {
  try {
    const res = await fetch(`${config.API_URL}/auth/refresh`, {
      method: "POST",
      body: JSON.stringify({
        refreshToken: localStorage.getItem("refreshToken"),
      }),
      headers: { "Content-Type": "application/json" },
      mode: "cors",
    });

    if (!res.ok) return null;

    const data = await res.json();

    localStorage.setItem("accessToken", data.accessToken);

    return data.accessToken;
  } catch (error) {
    return null;
  }

}

const logout = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToke');
  localStorage.removeItem('username');
  localStorage.removeItem('userRole');
  window.location.href = "/auth";
}