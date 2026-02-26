import SignUpForm from "@/components/auth/SignUpForm";

export default function SignUpPage() {
  return (
    <div className="min-h-[60vh] bg-navy/5">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="max-w-2xl accent-border-left mb-10">
          <h1 className="font-display text-display-md font-semibold text-ink">
            Sign up
          </h1>
          <p className="mt-3 text-mute leading-relaxed">
            Create an account to book tours and manage your trips.
          </p>
        </div>
        <SignUpForm />
      </div>
    </div>
  );
}
