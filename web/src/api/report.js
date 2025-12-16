import axios from 'axios';

const base = (process.env.REACT_APP_HOST || 'http://localhost:3000').replace(/\/+$/, '');

export function reportCompanyPost({ postId, reason, details }) {
  return axios.post(`${base}/reports/company-posts`, { postId, reason, details });
}
