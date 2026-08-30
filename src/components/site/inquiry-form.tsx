import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveInquiry, type Inquiry } from "@/lib/inquiries";
import { cn } from "@/lib/utils";

const intents: { value: Inquiry["intent"]; label: string }[] = [
  { value: "buy", label: "Buying" },
  { value: "sell", label: "Selling" },
  { value: "both", label: "Both" },
  { value: "showing", label: "Request a showing" },
];

export function InquiryForm({
  listing,
  defaultIntent = "buy",
  className,
}: {
  listing?: string;
  defaultIntent?: Inquiry["intent"];
  className?: string;
}) {
  const [intent, setIntent] = useState<Inquiry["intent"]>(defaultIntent);
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !phone) {
      toast("Please add your name, email, and phone.");
      return;
    }

    saveInquiry({ name, email, phone, intent, message, listing });
    setSent(true);
    toast("Received. Jessie will follow up by phone.");
    event.currentTarget.reset();
  }

  if (sent) {
    return (
      <div className={cn("rounded-xl border border-line bg-foam p-6", className)}>
        <p className="font-display text-2xl text-ink">Message received.</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Thank you. The office will follow up shortly. If it is urgent, call{" "}
          <a href="tel:+18502599176" className="text-gulf underline-offset-4 hover:underline">
            850.259.9176
          </a>
          .
        </p>
        <Button type="button" variant="outline" className="mt-5" onClick={() => setSent(false)}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("space-y-4", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <fieldset className="space-y-2">
        <legend className="text-xs font-medium uppercase tracking-widest text-muted">
          I am
        </legend>
        <div className="flex flex-wrap gap-2">
          {intents.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setIntent(item.value)}
              className={cn(
                "h-10 rounded-md border px-3 text-sm transition-colors",
                intent === item.value
                  ? "border-ink bg-ink text-foam"
                  : "border-line bg-foam text-ink hover:border-ink",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          placeholder={
            listing
              ? `I would like to know more about ${listing}.`
              : "Tell us what you are looking for — neighborhood, timing, gulf-front or inland."
          }
        />
      </div>
      <Button type="submit" className="w-full sm:w-auto">
        Send to the brokerage
      </Button>
    </form>
  );
}
