'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button, FieldError, Input, Label, TextField } from '@heroui/react';
import { Description, Radio, RadioGroup } from "@heroui/react";
import { AiFillCheckCircle, AiFillExclamationCircle } from 'react-icons/ai';
import { authClient } from '@/lib/auth-client';

const SignupPage = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [role, setRole] = useState('seeker');

  const handleSignup = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError('');
    setSuccess('');

    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const image = form.image.value;

    try {
      const result = await authClient.signUp.email({
        email,
        password,
        name,
        role,
        image,
      });

      if (result.error) {
        setError(result.error.message || 'Signup failed');
        return;
      }

      setSuccess('Account created successfully!');
      form.reset();
    } catch (err) {
      setError('Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#050816] px-4 py-10">

      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white/3 backdrop-blur-xl lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden flex-col justify-between bg-linear-to-br from-violet-600/20 to-fuchsia-500/10 p-10 lg:flex">
          <div>
            <Image
              src="/images/logo.png"
              alt="HireLoop"
              width={180}
              height={50}
            />
          </div>

          <div className="space-y-6">
            <h1 className="max-w-md text-5xl font-bold leading-tight text-white">
              Start your professional journey today.
            </h1>

            <p className="max-w-md text-lg leading-8 text-white/60">
              Connect with recruiters, discover opportunities,
              and build your future with HireLoop.
            </p>
          </div>

          <p className="text-sm text-white/40">
            Trusted by thousands of professionals worldwide.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">

            {/* HEADER */}
            <div className="mb-8 space-y-3">
              <h2 className="text-4xl font-bold text-white">
                Create Account
              </h2>
              <p className="text-white/50">
                Join the future of hiring and recruitment.
              </p>
            </div>

            {/* SUCCESS */}
            {success && (
              <div className="mb-5 flex items-center gap-2 rounded-2xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
                <AiFillCheckCircle className="h-5 w-5" />
                <p>{success}</p>
              </div>
            )}

            {/* ERROR */}
            {error && (
              <div className="mb-5 flex items-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                <AiFillExclamationCircle className="h-5 w-5" />
                <p>{error}</p>
              </div>
            )}

            {/* FORM */}
            <form onSubmit={handleSignup} className="space-y-6">

              <fieldset className="space-y-5">
                {/* NAME */}
                <div className="space-y-2">
                  <TextField isRequired name="name" type="text">
                    <label className="text-sm text-white/70">Full Name *</label>
                    <Input
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      variant="bordered"
                      radius="lg"
                      size="lg"
                      required
                      className="text-white"
                    />
                    <FieldError />
                  </TextField>
                </div>

                {/* EMAIL */}
                <div className="space-y-2">
                  <TextField isRequired name="email" type="email">
                    <label className="text-sm text-white/70">Email Address *</label>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      variant="bordered"
                      radius="lg"
                      size="lg"
                      required
                      className="text-white"
                    />
                    <FieldError />
                  </TextField>
                </div>

                {/* IMAGE */}
                <div className="space-y-2">
                  <TextField name="image" type="text">
                    <label className="text-sm text-white/70">
                      Profile Image URL (Optional)
                    </label>
                    <Input
                      name="image"
                      type="text"
                      placeholder="Paste image URL"
                      variant="bordered"
                      radius="lg"
                      size="lg"
                      className="text-white"
                    />
                    <FieldError />
                  </TextField>
                </div>

                {/* PASSWORD */}
                <div className="space-y-2">
                  <TextField
                    isRequired
                    minLength={8}
                    name="password"
                    type="password"
                    validate={(value) => {
                      if (value.length < 8) {
                        return "Password must be at least 8 characters";
                      }
                      if (!/[A-Z]/.test(value)) {
                        return "Password must contain at least one uppercase letter";
                      }
                      if (!/[0-9]/.test(value)) {
                        return "Password must contain at least one number";
                      }
                      return null;
                    }}>
                    <label className="text-sm text-white/70">Password *</label>
                    <Input
                      name="password"
                      type="password"
                      placeholder="Create a strong password"
                      variant="bordered"
                      radius="lg"
                      size="lg"
                      required
                      className="text-white"
                    />
                  </TextField>

                </div>

                {/* Role Selection */}
                <div className="flex flex-col gap-4">
                  <Label>Role</Label>
                  <RadioGroup defaultValue="seeker" name="role" onChange={(value)=> setRole(value)} orientation="horizontal">
                    <Radio value="seeker">
                      <Radio.Control>
                        <Radio.Indicator />
                      </Radio.Control>
                      <Radio.Content>
                        <Label>Job Seeker</Label>
                      </Radio.Content>
                    </Radio>
                    <Radio value="recruiter">
                      <Radio.Control>
                        <Radio.Indicator />
                      </Radio.Control>
                      <Radio.Content>
                        <Label>Recruiter</Label>
                      </Radio.Content>
                    </Radio>
                  </RadioGroup>
                </div>

              </fieldset>

              {/* BUTTON */}
              <Button
                type="submit"
                isLoading={loading}
                className="h-14 w-full bg-white text-base font-semibold text-black"
                radius="lg"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </Button>

            </form>

            {/* SIGN IN */}
            <div className="mt-8 text-center">
              <p className="text-white/50">
                Already have an account?{' '}
                <Link
                  href="/auth/signin"
                  className="font-medium text-violet-400 hover:text-violet-300"
                >
                  Sign In
                </Link>
              </p>
            </div>

          </div>
        </div>
      </div>
    </section >
  );
};

export default SignupPage;