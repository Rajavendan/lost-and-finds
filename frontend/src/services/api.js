import axios from 'axios';

// Create an Axios instance
const api = axios.create({
    // Important: Change this line if deploying so it points to the production server URL
    baseURL: 'http://localhost:5001/api',
});

// Request Interceptor: Attach the JWT token from localStorage to every outgoing request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor (Optional: Handle global errors like 401 Unauthorized here)
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            // For example, if token expires, we could auto log out here.
            console.log('Unauthorized access or token expired.');
            // Removing token is handled in AuthContext mostly, but we can emit events or reload
        }
        return Promise.reject(error);
    }
);

export default api;
