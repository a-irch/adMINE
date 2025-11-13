import { config } from "../../../project_config";

export const httpClient = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem("token");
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
    logout();
    throw new Error("Unauthorized. Please log in again.");
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`HTTP ${response.status} - ${message}`);
  }

  if (response.status === 204) return null;

  return response.json();
};

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  window.location.href = "/auth";
}