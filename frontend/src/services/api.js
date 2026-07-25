import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Upload document or send sample text to generate a quiz
 */
export async function uploadDocumentOrText(formData, onProgress) {
  const isFormData = formData instanceof FormData;
  
  const response = await api.post('/upload', formData, {
    headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(percentCompleted);
      }
    },
  });

  return response.data;
}

/**
 * Get quiz by ID
 */
export async function fetchQuizById(quizId) {
  const response = await api.get(`/quizzes/${quizId}`);
  return response.data;
}

/**
 * Submit quiz attempt answers
 */
export async function submitQuizAttempt(quizId, answers, sessionId) {
  const response = await api.post(`/quizzes/${quizId}/attempt`, {
    answers,
    sessionId: sessionId || `session-${Math.random().toString(36).substring(2, 9)}`,
  });
  return response.data;
}

/**
 * Fetch quiz creation & attempt history
 */
export async function fetchHistory(limit = 20, offset = 0) {
  const response = await api.get('/history', {
    params: { limit, offset },
  });
  return response.data;
}

export default api;
