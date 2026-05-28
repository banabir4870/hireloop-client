'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Button,
  Input,
  TextField,
  FieldError,
} from '@heroui/react';

import {
  AiFillCheckCircle,
  AiFillExclamationCircle,
} from 'react-icons/ai';

import { authClient } from '@/lib/auth-client';

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError('');
    setSuccess('');

    const form = e.target;

    const email = form.email.value;
    const password = form.password.value;

    try {
      const result = await authClient.signIn.email({
        email,
        password,
      });

      if (result.error) {
        setError(result.error.message || 'SignIn failed');
        return;
      }

      setSuccess('SignIn successful!');
      form.reset();

      setTimeout(() => {
        window.location.href = '/';
      }, 1000);

    } catch (err) {
      setError('Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#050816] px-4 py-10">

      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl lg:grid-cols-2">

        {/* LEFT */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-violet-600/20 to-fuchsia-500/10 p-10 lg:flex">
          <div>
            <Image
              src="/images/logo.png"
              alt="HireLoop"
              width={180}
              height={50}
            />
          </div>

          <div className="space-y-6">
            <h1 className="text-5xl font-bold text-white">
              Welcome back
            </h1>
            <p className="text-white/60">
              SignIn to continue your journey.
            </p>
          </div>

          <p className="text-sm text-white/40">
            HireLoop Careers Platform
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">

            <h2 className="text-4xl font-bold text-white mb-6">
              Sign In
            </h2>

            {success && (
              <div className="mb-4 flex items-center gap-2 text-green-400">
                <AiFillCheckCircle />
                {success}
              </div>
            )}

            {error && (
              <div className="mb-4 flex items-center gap-2 text-red-400">
                <AiFillExclamationCircle />
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">

              {/* EMAIL */}
              <TextField isRequired name="email">
                <label className="text-sm text-white/70">
                  Email Address
                </label>

                <Input
                  name="email"
                  type="email"
                  placeholder="Enter email"
                  variant="bordered"
                  className="text-white"
                />

                <FieldError />
              </TextField>

              {/* PASSWORD */}
              <TextField isRequired name="password">
                <label className="text-sm text-white/70">
                  Password
                </label>

                <Input
                  name="password"
                  type="password"
                  placeholder="Enter password"
                  variant="bordered"
                  className="text-white"
                />

                <FieldError />
              </TextField>

              <Button
                type="submit"
                isLoading={loading}
                className="w-full bg-white text-black font-semibold h-12"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>

            </form>

            <p className="mt-6 text-center text-white/50">
              Don’t have an account?{' '}
              <Link href="/auth/signup" className="text-violet-400">
                Create account
              </Link>
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};

export default LoginPage;