import SignInForm from "@/components/auth/SignInForm";

export default function SignInPage() {
  return (
    <div className="min-h-[60vh] bg-navy/5">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="max-w-2xl accent-border-left mb-10">
          <h1 className="font-display text-display-md font-semibold text-ink">
            Sign in
          </h1>
          <p className="mt-3 text-mute leading-relaxed">
            Use your email and password to sign in.
          </p>
        </div>
        <SignInForm />
      </div>
    </div>
  );
}
