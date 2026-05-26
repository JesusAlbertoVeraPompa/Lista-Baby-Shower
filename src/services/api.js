const API_BASE_URL = import.meta.env.VITE_API_URL || 'api'; // En producción esto será relativo al dominio

export const giftService = {
  async getAllGifts() {
    const response = await fetch(`${API_BASE_URL}/`);
    if (!response.ok) throw new Error('Failed to fetch gifts');
    return response.json();
  },

  async addGift(giftData) {
    const response = await fetch(`${API_BASE_URL}/`, {
      method: 'POST',
      body: giftData,
    });
    if (!response.ok) throw new Error('Failed to add gift');
    return response.json();
  },

  async reserveGift(giftId, userName) {
    const response = await fetch(`${API_BASE_URL}/${giftId}/reserve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName }),
    });
    if (!response.ok) throw new Error('Failed to reserve gift');
    return response.json();
  },

  async deleteGift(giftId) {
    const response = await fetch(`${API_BASE_URL}/${giftId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete gift');
    return response.json();
  }
};
