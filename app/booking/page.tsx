import BookingFlow from "@/components/booking/BookingFlow";

export default function BookingPage() {
  return (
    <div className="min-h-[60vh] bg-navy/5">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <BookingFlow />
      </div>
    </div>
  );
}

