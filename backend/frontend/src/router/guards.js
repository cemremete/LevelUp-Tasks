// route guard helpers - not used directly but keeping for reference
// main guards are in index.js

export function requireAuth(to, from, next) {
  const token = localStorage.getItem('token')
  if (!token) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
}

export function guestOnly(to, from, next) {
  const token = localStorage.getItem('token')
  if (token) {
    next({ name: 'dashboard' })
  } else {
    next()
  }
}
