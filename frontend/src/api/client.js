import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-refresh token on 401
API.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const refresh = localStorage.getItem('refresh_token');
        const { data } = await axios.post('/api/token/refresh/', { refresh });
        localStorage.setItem('access_token', data.access);
        original.headers.Authorization = `Bearer ${data.access}`;
        return API(original);
      } catch {
        localStorage.clear();
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default API;

// Auth
export const login = (credentials) => API.post('/token/', credentials);
export const getMe = () => API.get('/users/me/');

// Users
export const getStudents = (params) => API.get('/users/students/', { params });
export const getFaculty = () => API.get('/users/faculty/');
export const createUser = (data) => API.post('/users/', data);

// Courses
export const getCourses = (params) => API.get('/courses/', { params });
export const getCourse = (id) => API.get(`/courses/${id}/`);
export const getCourseStudents = (id) => API.get(`/courses/${id}/students/`);

// Attendance
export const getAttendanceSessions = (params) => API.get('/attendance/sessions/', { params });
export const createSession = (data) => API.post('/attendance/sessions/', data);
export const getAttendanceSummary = (params) => API.get('/attendance/sessions/summary/', { params });
export const markAttendance = (data) => API.post('/attendance/records/', data);

// Notices
export const getNotices = (params) => API.get('/notices/', { params });
export const createNotice = (data) => API.post('/notices/', data);
export const deleteNotice = (id) => API.delete(`/notices/${id}/`);

// Results
export const getResults = (params) => API.get('/results/', { params });
export const createResult = (data) => API.post('/results/', data);
export const getTopper = (params) => API.get('/results/topper/', { params });
