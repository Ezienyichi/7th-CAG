const API_BASE = import.meta.env.VITE_API_URL || "/api";
const getToken = () => { try { return JSON.parse(localStorage.getItem("cag_auth"))?.token; } catch { return null; } };
const request = async (path, options = {}) => {
  const token = getToken();
  const headers = { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }), ...options.headers };
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
};
export const api = {
  register: (body) => request("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) => request("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  me: () => request("/auth/me"),
  getArtworks: (params) => request(`/artworks?${new URLSearchParams(params)}`),
  getArtwork: (id) => request(`/artworks/${id}`),
  createArtwork: (body) => request("/artworks", { method: "POST", body: JSON.stringify(body) }),
  updateArtwork: (id, body) => request(`/artworks/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  deleteArtwork: (id) => request(`/artworks/${id}`, { method: "DELETE" }),
  getOrders: () => request("/orders"),
  getOrder: (id) => request(`/orders/${id}`),
  getCharities: (params) => request(`/charities?${new URLSearchParams(params || {})}`),
  getCharity: (id) => request(`/charities/${id}`),
  checkout: (body) => request("/stripe/checkout", { method: "POST", body: JSON.stringify(body) }),
  connectOnboard: () => request("/stripe/connect/onboard", { method: "POST" }),
  getReviews: (artworkId) => request(`/reviews/artwork/${artworkId}`),
  createReview: (body) => request("/reviews", { method: "POST", body: JSON.stringify(body) }),
  validateCoupon: (code) => request("/coupons/validate", { method: "POST", body: JSON.stringify({ code }) }),
  artistDashboard: () => request("/dashboard/artist"),
  buyerDashboard: () => request("/dashboard/buyer"),
  charityDashboard: () => request("/dashboard/charity"),
  adminDashboard: () => request("/dashboard/admin"),
  getNotifications: () => request("/notifications"),
  markAllRead: () => request("/notifications/read-all", { method: "PUT" }),
  getProfile: (id) => request(`/users/profile/${id}`),
  updateProfile: (body) => request("/users/profile", { method: "PUT", body: JSON.stringify(body) }),
  uploadImage: async (file) => {
    const token = getToken(); const form = new FormData(); form.append("file", file);
    const res = await fetch(`${API_BASE}/uploads/image`, { method: "POST", headers: { ...(token && { Authorization: `Bearer ${token}` }) }, body: form });
    return res.json();
  },
  health: () => request("/health"),
};
export default api;
