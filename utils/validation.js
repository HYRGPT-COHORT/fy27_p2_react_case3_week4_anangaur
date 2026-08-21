export const emailError = (email) => {
  if (!email.trim()) return 'Email is required.'
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? undefined : 'Enter a valid email address.'
}

export const registrationErrors = (values) => {
  const errors = {}
  const name = values.name.trim()
  if (!name) errors.name = 'Name is required.'
  else if (name.length < 6) errors.name = 'Name must contain at least 6 characters.'
  else if (!/^[A-Za-z ]+$/.test(name)) errors.name = 'Name may contain letters and spaces only.'
  const email = emailError(values.email)
  if (email) errors.email = email
  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(values.password)) errors.password = 'Use 8+ characters with uppercase, lowercase, number, and special character.'
  if (!/^\d{10,15}$/.test(values.mobile)) errors.mobile = 'Mobile must contain 10 to 15 digits.'
  return errors
}

export const loginErrors = (values) => {
  const errors = {}
  const email = emailError(values.email)
  if (email) errors.email = email
  if (!values.password) errors.password = 'Password is required.'
  return errors
}
