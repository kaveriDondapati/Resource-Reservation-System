import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import Banner from '../components/Banner.jsx'
import PasswordField from '../components/PasswordField.jsx'

export default function RegisterPage() {
  const { register, session } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    username: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function update(field) {
    return (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  if (session) {
    return <Navigate to="/dashboard" replace />
  }

  async function submit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      await register({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        username: form.username.trim(),
        password: form.password
      })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="auth-screen">
      <section className="auth-card">
      <p className="eyebrow">Join the desk</p>
      <h1>Create an account</h1>
      <form onSubmit={submit} className="stack">
        <div className="name-row">
          <label>
            First name
            <input value={form.firstName} onChange={update('firstName')} autoComplete="given-name" required maxLength={50} />
          </label>
          <label>
            Last name
            <input value={form.lastName} onChange={update('lastName')} autoComplete="family-name" required maxLength={50} />
          </label>
        </div>
        <label>
          Phone number
          <input value={form.phone} onChange={update('phone')} autoComplete="tel" inputMode="tel" required pattern="\+?[0-9]{10,15}" title="Enter 10 to 15 digits" placeholder="9876543210" />
        </label>
        <label>
          Email
          <input value={form.email} onChange={update('email')} type="email" autoComplete="email" required maxLength={120} />
        </label>
        <label>
          Username
          <input value={form.username} onChange={update('username')} autoComplete="username" required minLength={3} maxLength={50} />
        </label>
        <PasswordField
          value={form.password}
          onChange={update('password')}
          autoComplete="new-password"
          required
          minLength={8}
        />
        <p className="hint">Password needs 8 or more characters, including a capital letterr, a number, and one of @ $ ! % * ? &.</p>
        <Banner>{error}</Banner>
        <button type="submit" className="button" disabled={saving}>{saving ? 'Creating…' : 'Create account'}</button>
      </form>
      <p>Already registered? <Link to="/login">Sign in</Link></p>
      </section>
    </div>
  )
}
