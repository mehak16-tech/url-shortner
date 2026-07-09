import api from '../api/axios';

const urlService = {
  async shorten(originalUrl, customAlias) {
    const payload = { originalUrl };
    if (customAlias) {
      payload.customAlias = customAlias;
    }
    const response = await api.post('/api/url/shorten', payload);
    return response.data;
  },

  async getMyUrls() {
    const response = await api.get('/api/url/my-urls');
    return response.data;
  },

  async deleteUrl(id) {
    const response = await api.delete(`/api/url/${id}`);
    return response.data;
  },

  async getDashboardStats() {
    const response = await api.get('/api/analytics/dashboard');
    return response.data;
  },

  async getUrlAnalytics(id) {
    const response = await api.get(`/api/analytics/${id}/analytics`);
    return response.data;
  }
};

export default urlService;
