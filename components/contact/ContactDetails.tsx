import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";

const details = [
  {
    icon: HiOutlineLocationMarker,
    label: "Address",
    value: "123 Travel Street, Adventure City, AC 12345",
    href: null,
  },
  {
    icon: HiOutlinePhone,
    label: "Phone",
    value: "+1 (234) 567-890",
    href: "tel:+1234567890",
  },
  {
    icon: HiOutlineMail,
    label: "Email",
    value: "hello@bookmyjourney.com",
    href: "mailto:hello@bookmyjourney.com",
  },
];

export default function ContactDetails() {
  return (
    <div className="border-t border-ink/10 pt-8 mt-10 lg:border-t-0 lg:mt-0 lg:pt-0 lg:border-l lg:border-ink/10 lg:pl-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-mute mb-4">
        Or reach us directly
      </p>
      <ul className="space-y-4">
        {details.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="flex gap-3">
            <Icon className="h-4 w-4 shrink-0 text-accent mt-0.5" />
            <div>
              <p className="text-xs text-mute">{label}</p>
              {href ? (
                <a
                  href={href}
                  className="text-ink no-underline hover:text-accent transition"
                >
                  {value}
                </a>
              ) : (
                <p className="text-ink text-sm">{value}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-mute">
        We usually reply within a day. For urgent bookings, call.
      </p>
    </div>
  );
}
