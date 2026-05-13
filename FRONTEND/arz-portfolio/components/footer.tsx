import ConsultationForm from '@/components/consultation-form';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-divider bg-charcoal px-6 py-14 text-warmWhite lg:px-10">
      <div className="mx-auto max-w-7xl space-y-14">
        <div>
          <p className="font-serif text-3xl">Book a consultation</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
            A direct contact point for high-value matters, with a priority path for initial review and scheduling.
          </p>
        </div>

        <ConsultationForm />

        <div className="grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-3">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">Phone</p>
            <a href="tel:+923123111771" className="mt-2 block text-lg text-white">
              +92 312 3111771
            </a>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">Email</p>
            <a href="mailto:arz_panhyar003@yahoo.com" className="mt-2 block text-lg text-white">
              arz_panhyar003@yahoo.com
            </a>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">Office</p>
            <p className="mt-2 block text-lg text-white">Ghotki, Sindh, Pakistan</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-xs text-white/50">
          <p>&copy; 2026 Arz Muhammad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
