// ============================================================
// BANKING API SERVICE
// ============================================================
// Replace the BASE_URL with your Spring Boot API URL
// All endpoints, keys, and values remain unchanged
// ============================================================

const BASE_URL = "http://localhost:8080/api";

// Helper function for API calls
async function apiCall(endpoint: string, options?: RequestInit) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
}

// ============ ACCOUNT APIs ============
export const accountApi = {
  getAll: () => apiCall("/accounts"),
  getById: (id: number) => apiCall(`/accounts/${id}`),
  create: (data: Record<string, unknown>) =>
    apiCall("/accounts", { method: "POST", body: JSON.stringify(data) }),
  update: (id: number, data: Record<string, unknown>) =>
    apiCall(`/accounts/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: number) =>
    apiCall(`/accounts/${id}`, { method: "DELETE" }),
  getBalance: (id: number) => apiCall(`/accounts/${id}/balance`),
};

// ============ TRANSACTION APIs ============
export const transactionApi = {
  getAll: () => apiCall("/transactions"),
  getByAccountId: (accountId: number) =>
    apiCall(`/transactions/account/${accountId}`),
  create: (data: Record<string, unknown>) =>
    apiCall("/transactions", { method: "POST", body: JSON.stringify(data) }),
  transfer: (data: Record<string, unknown>) =>
    apiCall("/transactions/transfer", { method: "POST", body: JSON.stringify(data) }),
};

// ============ USER APIs ============
export const userApi = {
  login: (data: Record<string, unknown>) =>
    apiCall("/users/login", { method: "POST", body: JSON.stringify(data) }),
  register: (data: Record<string, unknown>) =>
    apiCall("/users/register", { method: "POST", body: JSON.stringify(data) }),
  getProfile: (id: number) => apiCall(`/users/${id}`),
  updateProfile: (id: number, data: Record<string, unknown>) =>
    apiCall(`/users/${id}`, { method: "PUT", body: JSON.stringify(data) }),
};

// ============ CARD APIs ============
export const cardApi = {
  getAll: () => apiCall("/cards"),
  getByUserId: (userId: number) => apiCall(`/cards/user/${userId}`),
  create: (data: Record<string, unknown>) =>
    apiCall("/cards", { method: "POST", body: JSON.stringify(data) }),
  block: (id: number) =>
    apiCall(`/cards/${id}/block`, { method: "PUT" }),
  unblock: (id: number) =>
    apiCall(`/cards/${id}/unblock`, { method: "PUT" }),
};
