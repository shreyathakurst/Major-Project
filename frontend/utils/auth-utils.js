export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }
  
  export const validatePassword = (password) => {
    return password.length >= 6
  }
  
  export const validateName = (name) => {
    return name.trim().length >= 2
  }
  
  export const getToken = () => localStorage.getItem('token')
  
  export const setToken = (token) => localStorage.setItem('token', token)
  
  export const removeToken = () => localStorage.removeItem('token')
  
  export const getUser = () => {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  }
  
  export const setUser = (user) => localStorage.setItem('user', JSON.stringify(user))
  
  export const removeUser = () => localStorage.removeItem('user')
  
  export const isAuthenticated = () => {
    return !!getToken() && !!getUser()
  }
  