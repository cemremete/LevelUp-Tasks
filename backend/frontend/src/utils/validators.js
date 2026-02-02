// validation utilities

export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export function isValidPassword(password) {
  return password && password.length >= 6
}

export function isValidUsername(username) {
  return username && username.length >= 3 && username.length <= 30
}

export function validateTask(task) {
  const errors = {}
  
  if (!task.title || task.title.trim().length === 0) {
    errors.title = 'Title is required'
  }
  
  if (task.title && task.title.length > 200) {
    errors.title = 'Title must be less than 200 characters'
  }
  
  if (task.description && task.description.length > 1000) {
    errors.description = 'Description must be less than 1000 characters'
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}
