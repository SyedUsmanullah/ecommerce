import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
  WhatsappIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  ShellMotif,
} from './Icons';
import { footer } from '@/data/siteData';

function Column({ title, items }) {
  return (
    <div>
      <h4 className="mb-5 text-[11px] tracking-wide3 text-white/90">{title}</h4>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item}>
            <a
              href="#"
              className="text-[13px] font-light text-white/55 transition-colors hover:text-white"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const payments = ['VISA', 'Master', 'AMEX', 'UnionPay', 'PayPak'];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-8xl px-6 py-16 md:px-10">
        <div className="grid gap-10 md:grid-cols-4 md:gap-8">
          <Column title="THE COMPANY" items={footer.company} />
          <Column title="POLICIES" items={footer.policies} />
          <Column title="LOOKBOOK" items={footer.lookbook} />

          <div>
            <h4 className="mb-5 text-[11px] tracking-wide3 text-white/90">
              HOW CAN WE HELP YOU?
            </h4>
            <ul className="space-y-4 text-[13px] font-light text-white/55">
              <li className="flex gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 flex-none text-white/70" />
                <span>{footer.help.address}</span>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="mt-0.5 h-4 w-4 flex-none text-white/70" />
                <a href={`tel:${footer.help.phone}`} className="hover:text-white">
                  {footer.help.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 flex-none text-white/70" />
                <a href={`mailto:${footer.help.email}`} className="hover:text-white">
                  {footer.help.email}
                </a>
              </li>
            </ul>

            {/* socials */}
            <div className="mt-6 flex items-center gap-4 text-white/70">
              <a href="#" aria-label="Facebook" className="hover:text-white">
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-white">
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-white">
                <YoutubeIcon className="h-[18px] w-[18px]" />
              </a>
              <a href="#" aria-label="WhatsApp" className="hover:text-white">
                <WhatsappIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>

        {/* wordmark divider */}
        <div className="mt-14 flex flex-col items-center border-t border-white/10 pt-8">
          <ShellMotif className="mb-1 h-4 w-8 text-white/80" />
          <span className="font-serif text-xl tracking-brand text-white/90">AFROZEH</span>
        </div>

        {/* bottom row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 md:flex-row">
          <div className="flex items-center gap-2 text-[12px] text-white/50">
            <span className="inline-block h-4 w-6 rounded-sm border border-white/25" />
            <span>PKR — Rs</span>
          </div>

          <p className="order-3 text-[11px] tracking-wide text-white/40 md:order-2">
            © {new Date().getFullYear()} AFROZEH. All rights reserved.
          </p>

          <div className="order-2 flex flex-wrap items-center justify-center gap-2 md:order-3">
            {payments.map((p) => (
              <span
                key={p}
                className="rounded bg-white/10 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/70"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* floating WhatsApp button */}
      <a
        href="#"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <WhatsappIcon className="h-6 w-6" />
      </a>
    </footer>
  );
}
