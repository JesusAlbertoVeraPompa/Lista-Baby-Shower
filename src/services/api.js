const API_BASE_URL = import.meta.env.VITE_API_URL || 'api'; 

export const giftService = {
  async login(username, password) {
    const response = await fetch(`${API_BASE_URL}/index.php/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!response.ok) throw new Error('Credenciales incorrectas');
    return response.json();
  },

  async getAllGifts() {
    const response = await fetch(`${API_BASE_URL}/index.php`);
    if (!response.ok) throw new Error('Failed to fetch gifts');
    return response.json();
  },

  async addGift(giftData) {
    const response = await fetch(`${API_BASE_URL}/index.php`, {
      method: 'POST',
      body: giftData,
    });
    if (!response.ok) throw new Error('Failed to add gift');
    return response.json();
  },

  async reserveGift(giftId, userName) {
    const response = await fetch(`${API_BASE_URL}/index.php/${giftId}/reserve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName }),
    });
    if (!response.ok) throw new Error('Failed to reserve gift');
    return response.json();
  },

  async deleteGift(giftId) {
    const response = await fetch(`${API_BASE_URL}/index.php/${giftId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete gift');
    return response.json();
  }
};
