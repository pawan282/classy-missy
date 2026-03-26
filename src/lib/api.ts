const API_URL = "/api";

const getHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const api = {
  auth: {
    login: (data: any) => fetch(`${API_URL}/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(res => res.json()),
    register: (data: any) => fetch(`${API_URL}/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(res => res.json()),
  },
  products: {
    getAll: () => fetch(`${API_URL}/products`).then(res => res.json()),
    getById: (id: string) => fetch(`${API_URL}/products/${id}`).then(res => res.json()),
    create: (data: any) => fetch(`${API_URL}/products`, { method: "POST", headers: getHeaders(), body: JSON.stringify(data) }).then(res => res.json()),
    update: (id: string, data: any) => fetch(`${API_URL}/products/${id}`, { method: "PUT", headers: getHeaders(), body: JSON.stringify(data) }).then(res => res.json()),
    delete: (id: string) => fetch(`${API_URL}/products/${id}`, { method: "DELETE", headers: getHeaders() }).then(res => res.json()),
  },
  orders: {
    create: (data: any) => fetch(`${API_URL}/orders`, { method: "POST", headers: getHeaders(), body: JSON.stringify(data) }).then(res => res.json()),
    getMyOrders: () => fetch(`${API_URL}/orders/my-orders`, { headers: getHeaders() }).then(res => res.json()),
    getAll: () => fetch(`${API_URL}/orders`, { headers: getHeaders() }).then(res => res.json()),
    updateStatus: (id: string, status: string) => fetch(`${API_URL}/orders/${id}/status`, { method: "PUT", headers: getHeaders(), body: JSON.stringify({ status }) }).then(res => res.json()),
  },
};
