import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router';
import type { LoginPayload } from './types/auth.types';
import { userAuthService } from './services/userAuthService';
import { toast } from 'react-toastify';
import { handleApiError } from '~/lib/api/errorHandler';

export default function LoginUser() {
  const [form, setForm] = useState<LoginPayload>({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldError, setFieldError] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    setIsLoading(true);

    try {
      const data = await userAuthService.login(form);
      setIsLoading(false);
      toast.success(data.message);

      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (err: unknown) {
      setIsLoading(false);
      const apiError = handleApiError(err);
      setFieldError(apiError.fieldErrors);
      toast.error(apiError.message);
    }
  };

  const handleChangeForm = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (error) setError('');
  };

  return (
    <div className="min-h-screen bg-canvas text-main flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-200">
      {/* Container Form */}
      <div className="w-full max-w-md">
        {/* Button back to home */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-(--text-muted) hover:text-primary transition-colors mb-6 group font-medium"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Kembali ke Beranda</span>
        </Link>

        {/* Card Form Login */}
        <div className="bg-surface border border-(--border-color) rounded-2xl shadow-xl shadow-slate-900/5 dark:shadow-black/30 p-7 sm:p-9 transition-colors duration-200">
          {/* Header Card */}
          <div className="text-center mb-8">
            <div className="text-2xl font-bold tracking-tight text-main mb-2">
              UCUP<span className="text-primary font-semibold"> STORE</span>
            </div>
            <h1 className="text-2xl font-bold text-main tracking-tight">
              Selamat Datang
            </h1>
            <p className="text-sm text-(--text-muted) mt-1.5">
              Silakan masukkan akun Anda untuk melanjutkan
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Field Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-main mb-1.5"
              >
                Alamat Email
              </label>
              {fieldError.email && (
                <p className="text-xs text-red-500 mt-1.5 font-medium">
                  {fieldError.email}
                </p>
              )}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-(--text-muted)">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChangeForm}
                  placeholder="nama@email.com"
                  className="w-full bg-canvas text-main placeholder:text-(--text-muted)/60 pl-10 pr-4 py-2.5 rounded-xl border border-(--border-color) focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                />
              </div>
            </div>

            {/* Field Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-main"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-primary hover:underline transition-colors"
                >
                  Lupa kata sandi?
                </Link>
              </div>
              {fieldError.password && (
                <p className="text-xs block text-red-500 mt-1.5 font-medium">
                  {fieldError.password}
                </p>
              )}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-(--text-muted)">
                  <Lock className="w-4.5 h-4.5" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  name="password"
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChangeForm}
                  placeholder="••••••••"
                  className="w-full bg-canvas text-main placeholder:text-(--text-muted)/60 pl-10 pr-11 py-2.5 rounded-xl border border-(--border-color) focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-(--text-muted) hover:text-main focus:outline-none transition-colors"
                  aria-label={
                    showPassword
                      ? 'Sembunyikan kata sandi'
                      : 'Tampilkan kata sandi'
                  }
                >
                  {showPassword ? (
                    <EyeOff className="w-4.5 h-4.5" />
                  ) : (
                    <Eye className="w-4.5 h-4.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Ingat Saya */}
            <div className="flex items-center">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  // checked={rememberMe}
                  // onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-(--border-color) text-primary focus:ring-primary/30 accent-primary cursor-pointer"
                />
                <span className="text-sm text-(--text-muted)">Ingat saya</span>
              </label>
            </div>

            {/* Tombol Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white font-medium py-2.5 px-4 rounded-xl hover:opacity-95 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 transition-all shadow-md shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Memproses...</span>
                </>
              ) : (
                <span>Masuk Sekarang</span>
              )}
            </button>
          </form>

          {/* Pemisah (Divider) */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-(--border-color)" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-surface px-3 text-(--text-muted)">atau</span>
            </div>
          </div>

          {/* Social Login Button */}
          <button
            type="button"
            className="w-full bg-surface text-main border border-(--border-color) hover:bg-canvas font-medium py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <FcGoogle className="w-5 h-5 shrink-0" />
            <span>Lanjutkan dengan Google</span>
          </button>

          {/* Footer Card */}
          <p className="text-center text-sm text-(--text-muted) mt-7">
            Belum punya akun?{' '}
            <Link
              to="/register"
              className="font-semibold text-primary hover:underline transition-colors"
            >
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
