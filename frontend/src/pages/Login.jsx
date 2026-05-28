import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import Logo from '../components/Logo'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    onLogin({ email, name: 'Admin User', role: 'admin' })
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-sidebar items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-12 h-12" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                <path d="M6 3v12M6 8h4M10 3v12M18 3c-2.5 0-4 1.5-4 4s1.5 4 4 4M18 11v6M15 17h6" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">DineOS</h1>
          <p className="text-lg text-gray-400">Restaurant Management System</p>
          <p className="text-sm text-gray-500 mt-6">Streamline your restaurant operations with powerful tools for order management, table tracking, staff coordination, and more.</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-bg">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex justify-center mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 3v12M6 8h4M10 3v12M18 3c-2.5 0-4 1.5-4 4s1.5 4 4 4M18 11v6M15 17h6" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-text-primary">DineOS</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-border p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-primary">Welcome back</h2>
              <p className="text-sm text-text-secondary mt-1">Sign in to your account</p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError('') }}
                    placeholder="admin@dineos.com"
                    className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError('') }}
                    placeholder="Enter your password"
                    className="w-full pl-9 pr-10 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                  <span className="text-text-secondary">Remember me</span>
                </label>
                <a href="#" className="text-primary font-medium hover:underline">Forgot password?</a>
              </div>

              <button type="submit" className="w-full py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-semibold transition-colors shadow-sm">
                Sign In
              </button>
            </form>

            <p className="text-center text-sm text-text-secondary mt-6">
              Demo: use any email/password to sign in
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
