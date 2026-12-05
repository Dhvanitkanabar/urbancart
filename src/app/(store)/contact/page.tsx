import type { Metadata } from "next";
import { Clock3, Mail, MapPin, MessageSquareText, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/store/reviews-section";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Reach the UrbanCart support team for product, order or return questions.",
};

const channels = [
  { icon: Mail, label: "Email", value: "support@urbancart.shop", note: "Best for detailed questions" },
  { icon: Phone, label: "Phone", value: "+91 1800 123 4567", note: "Mon–Sat, 10:00–18:00 IST" },
  { icon: MapPin, label: "Office", value: "Pune, Maharashtra", note: "PAN India delivery coverage" },
];

export default function ContactPage() {
  return (
    <div>
      <section className="rounded-2xl border border-line bg-elevated p-8 md:p-14">
        <div className="max-w-3xl">
          <Badge tone="brand">Support desk</Badge>
          <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-ink md:text-5xl">
            We are here to help.
          </h1>
          <p className="mt-5 text-base leading-7 text-muted">
            Ask about a product, an order or a return. We keep the conversation simple and follow up with a clear answer.
          </p>
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <SectionHeading
            eyebrow="Reach us"
            title="Contact channels"
            description="Choose the route that works best for your question."
          />
          <div className="space-y-3">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <div key={channel.label} className="surface-card flex items-start gap-4 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand-strong">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-muted">{channel.label}</p>
                    <p className="mt-1 text-sm font-bold text-ink">{channel.value}</p>
                    <p className="mt-1 text-xs text-muted">{channel.note}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="surface-card p-5">
            <div className="flex items-center gap-2">
              <Clock3 size={17} className="text-brand-strong" />
              <p className="text-sm font-bold text-ink">Response window</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">
              We usually respond within one business day. Order-related requests are prioritised.
            </p>
          </div>
        </div>

        <div>
          <div className="mb-5 flex items-center gap-2">
            <MessageSquareText size={17} className="text-brand-strong" />
            <p className="eyebrow">Send a message</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
