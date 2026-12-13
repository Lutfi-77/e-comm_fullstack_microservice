import React, { useEffect, useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router';
import { userAuthService } from './services/userAuthService';
import { toast } from 'react-toastify';
import { handleApiError } from '~/lib/api/errorHandler';
import type { RegisterPayload } from './types/auth.types';

export default function RegisterUser() {
  const [form, setForm] = useState<RegisterPayload>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldError, setFieldError] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    setIsLoading(true);

    try {
      const data = await userAuthService.register(form);
      setIsLoading(false);
      toast.success(data.message);

      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err: any) {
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
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-(--text-muted) hover:text-primary transition-colors mb-6 group font-medium"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Kembali ke Beranda</span>
        </Link>

        {/* Card Form Register */}
        <div className="bg-surface border border-(--border-color) rounded-2xl shadow-xl shadow-slate-900/5 dark:shadow-black/30 p-7 sm:p-9 transition-colors duration-200">
          {/* Header Card */}
          <div className="text-center mb-8">
            <div className="text-2xl font-bold tracking-tight text-main mb-2">
              UCUP<span className="text-primary font-semibold"> STORE</span>
            </div>
            <h1 className="text-2xl font-bold text-main tracking-tight">
              Buat Akun Baru
            </h1>
            <p className="text-sm text-(--text-muted) mt-1.5">
              Lengkapi data diri Anda untuk mulai berbelanja
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="fullname"
                className="block text-sm font-medium text-main mb-1.5"
              >
                Nama Lengkap
              </label>
              {fieldError.fullName && (
                <p className="text-xs text-red-500 mt-1.5 font-medium">
                  {fieldError.fullName}
                </p>
              )}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-(--text-muted)">
                  <User className="w-4.5 h-4.5" />
                </div>
                <input
                  id="fullname"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.fullName}
                  onChange={handleChangeForm}
                  placeholder="Nama lengkap Anda"
                  className="w-full bg-canvas text-main placeholder:text-(--text-muted)/60 pl-10 pr-4 py-2.5 rounded-xl border border-(--border-color) focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-main mb-1.5"
              >
                Alamat Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-(--text-muted)">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChangeForm}
                  placeholder="nama@email.com"
                  className="w-full bg-canvas text-main placeholder:text-(--text-muted)/60 pl-10 pr-4 py-2.5 rounded-xl border border-(--border-color) focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-main mb-1.5"
              >
                Password
              </label>
              {fieldError.password && (
                <p className="text-xs text-red-500 mt-1.5 font-medium">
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
                  name="password"
                  required
                  autoComplete="new-password"
                  value={form.password}
                  onChange={handleChangeForm}
                  placeholder="Minimal 8 karakter"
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

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-main mb-1.5"
              >
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-(--text-muted)">
                  <Lock className="w-4.5 h-4.5" />
                </div>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  required
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={handleChangeForm}
                  placeholder="Ulangi kata sandi"
                  className="w-full bg-canvas text-main placeholder:text-(--text-muted)/60 pl-10 pr-11 py-2.5 rounded-xl border border-(--border-color) focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-(--text-muted) hover:text-main focus:outline-none transition-colors"
                  aria-label={
                    showConfirmPassword
                      ? 'Sembunyikan konfirmasi kata sandi'
                      : 'Tampilkan konfirmasi kata sandi'
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4.5 h-4.5" />
                  ) : (
                    <Eye className="w-4.5 h-4.5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white font-medium py-2.5 px-4 rounded-xl hover:opacity-95 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 transition-all shadow-md shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm mt-2"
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
                  <span>Mendaftarkan...</span>
                </>
              ) : (
                <span>Daftar Sekarang</span>
              )}
            </button>
          </form>

          {/* LOGIN WITH GOOGLE */}

          {/* <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-(--border-color)" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-surface px-3 text-(--text-muted)">atau</span>
            </div>
          </div>

          <button
            type="button"
            className="w-full bg-surface text-main border border-(--border-color) hover:bg-canvas font-medium py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <FcGoogle className="w-5 h-5 shrink-0" />
            <span>Daftar dengan Google</span>
          </button>

          <p className="text-center text-sm text-(--text-muted) mt-7">
            Sudah punya akun?{' '}
            <Link
              to="/login"
              className="font-semibold text-primary hover:underline transition-colors"
            >
              Masuk sekarang
            </Link>
          </p> */}
        </div>
      </div>
    </div>
  );
}
