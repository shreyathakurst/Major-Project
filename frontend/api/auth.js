const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const authAPI = {
  login: async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (!response.ok) throw new Error('Login failed')
    return response.json()
  },

  signup: async (name, email, password) => {
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })
    if (!response.ok) throw new Error('Signup failed')
    return response.json()
  },

  logout: () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  },
}

export const topicsAPI = {
  uploadSyllabus: async (file) => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(`${API_URL}/topics/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      body: formData,
    })
    if (!response.ok) throw new Error('Upload failed')
    return response.json()
  },

  getTopics: async () => {
    const response = await fetch(`${API_URL}/topics`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
    if (!response.ok) throw new Error('Failed to fetch topics')
    return response.json()
  },
}

export const flashcardsAPI = {
  getFlashcards: async (topicId) => {
    const response = await fetch(`${API_URL}/flashcards/${topicId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
    if (!response.ok) throw new Error('Failed to fetch flashcards')
    return response.json()
  },

  updateFlashcard: async (cardId, data) => {
    const response = await fetch(`${API_URL}/flashcards/${cardId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to update flashcard')
    return response.json()
  },
}

export const quizAPI = {
  getQuiz: async (topicId) => {
    const response = await fetch(`${API_URL}/quiz/${topicId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
    if (!response.ok) throw new Error('Failed to fetch quiz')
    return response.json()
  },

  submitQuiz: async (topicId, answers) => {
    const response = await fetch(`${API_URL}/quiz/${topicId}/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ answers }),
    })
    if (!response.ok) throw new Error('Failed to submit quiz')
    return response.json()
  },
}

export const analyticsAPI = {
  getAnalytics: async () => {
    const response = await fetch(`${API_URL}/analytics`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
    if (!response.ok) throw new Error('Failed to fetch analytics')
    return response.json()
  },
}
