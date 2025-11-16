export const storage = {
    set: (key, value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.error(`Failed to set ${key}:`, error)
      }
    },
  
    get: (key, defaultValue = null) => {
      try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : defaultValue
      } catch (error) {
        console.error(`Failed to get ${key}:`, error)
        return defaultValue
      }
    },
  
    remove: (key) => {
      try {
        localStorage.removeItem(key)
      } catch (error) {
        console.error(`Failed to remove ${key}:`, error)
      }
    },
  
    clear: () => {
      try {
        localStorage.clear()
      } catch (error) {
        console.error('Failed to clear storage:', error)
      }
    },
  }
  