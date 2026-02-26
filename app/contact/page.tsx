import ContactForm from "@/components/contact/ContactForm";
import ContactDetails from "@/components/contact/ContactDetails";

export default function ContactPage() {
  return (
    <div className="min-h-[60vh] bg-navy/5">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="max-w-2xl accent-border-left mb-12">
          <h1 className="font-display text-display-md font-semibold text-ink">
            Send a note
          </h1>
          <p className="mt-3 text-mute leading-relaxed">
            Trip idea, question, or just say hi. We read everything and reply ourselves.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-3 max-w-xl">
            <ContactForm />
          </div>
          <div className="lg:col-span-2">
            <ContactDetails />
          </div>
        </div>
      </div>
    </div>
  );
}
