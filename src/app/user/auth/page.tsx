'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    await signIn('google', { callbackUrl: '/' });
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden">
        <video
          src="/videos/bank_video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-900/60" />

        <div className="relative z-10 flex flex-col justify-between p-10 w-full">
          <div className="flex items-center gap-3">
            <img src="/svg/logo/logo.svg" alt="NBB Logo" width={44} height={44} />
            <span className="text-white font-bold text-xl tracking-tight">NBB Bank</span>
          </div>

          <div>
            <h2 className="text-white text-3xl font-bold leading-tight mb-3">
              Ngân hàng Thương mại
              <br />
              Cổ phần Nhà Bè
            </h2>
            <p className="text-white/70 text-sm max-w-md leading-relaxed">
              &ldquo;Tựa sóng vươn xa &mdash; Như ngựa bứt tốc&rdquo;
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center bg-white p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <img src="/svg/logo/logo.svg" alt="NBB Logo" width={40} height={40} />
            <span className="font-bold text-lg text-slate-900 tracking-tight">NBB Bank</span>
          </div>

          <div className="mb-8 flex flex-col gap-1">
            <h1 className="text-2xl font-bold text-slate-900">Đăng nhập</h1>
            <p className="text-slate-500 mt-1.5 text-sm">Đăng nhập để truy cập cổng nhân viên</p>
          </div>
          <div className="space-y-5">
            <button
              id="google-signin-button"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 px-5 py-3.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-slate-200 border-t-primary-600 rounded-full animate-spin" />
              ) : (
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              )}
              <span className="text-slate-700 font-semibold text-sm">
                {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập bằng Google'}
              </span>
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-100" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 text-xs font-medium tracking-wide uppercase text-slate-400 bg-white">
                  Employee Portal
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed text-center">
              Sử dụng tài khoản Google doanh nghiệp để đăng nhập.
              <br />
              Bằng việc tiếp tục, bạn đồng ý với{' '}
              <a href="#" className="text-primary-600 hover:underline">
                Điều khoản
              </a>{' '}
              &amp;{' '}
              <a href="#" className="text-primary-600 hover:underline">
                Chính sách bảo mật
              </a>
              .
            </p>
          </div>

          <p className="text-slate-400 mt-8 text-xs text-center">
            Gặp sự cố?{' '}
            <a href="#" className="text-primary-600 font-medium hover:underline">
              Liên hệ bộ phận IT
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
