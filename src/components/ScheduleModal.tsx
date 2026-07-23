import { useEffect, useState } from "react";

const RECIPIENT = "mgverse2012@gmail.com";

const SLOTS = ["30 min · Discovery", "45 min · Deep dive", "60 min · Workshop"];
const TIMES = ["Mon 10:00", "Tue 14:00", "Wed 11:00", "Thu 16:00", "Fri 09:30"];

export function ScheduleModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [slot, setSlot] = useState(SLOTS[0]);
  const [time, setTime] = useState(TIMES[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Discovery call request — ${name || "New lead"}`;
    const body =
      `New discovery call request from the site\n\n` +
      `Name:     ${name}\n` +
      `Email:    ${email}\n` +
      `Company:  ${company || "—"}\n` +
      `Type:     ${slot}\n` +
      `When:     ${time}\n\n` +
      `Notes:\n${message || "—"}\n`;
    const href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  };

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="sched-title">
        <div className="modal-card">
          <div className="flex items-start justify-between mb-8">
            <div>
              <span className="eyebrow">Book a discovery call</span>
              <h3 id="sched-title" className="font-display text-3xl md:text-5xl leading-[1.02] mt-3">
                Thirty quiet <span className="italic text-[color:var(--mute)]">minutes.</span>
              </h3>
            </div>
            <button
              onClick={onClose}
              data-cursor="CLOSE"
              className="font-mono text-[11px] tracking-[0.2em] uppercase text-[color:var(--mute)] hover:text-[color:var(--ink)]"
              aria-label="Close"
            >
              Close ✕
            </button>
          </div>

          {sent ? (
            <div className="py-10 text-center">
              <div className="font-display text-4xl md:text-5xl leading-tight">
                Off it goes. <span className="italic text-[color:var(--mute)]">Thank you.</span>
              </div>
              <p className="mt-6 text-[15px] text-[color:var(--mute)] max-w-md mx-auto">
                Your mail client has opened with the request pre-filled for
                <span className="text-[color:var(--ink)]"> {RECIPIENT}</span>. Send it and we'll reply within one working day.
              </p>
              <button
                onClick={onClose}
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-[color:var(--ink)] text-[color:var(--paper)] px-7 py-4 text-[12px] font-mono tracking-[0.22em] uppercase"
                data-cursor="CLOSE"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                <div>
                  <label className="eyebrow">Name</label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} className="input-editorial" placeholder="Your full name" />
                </div>
                <div>
                  <label className="eyebrow">Email</label>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-editorial" placeholder="you@company.com" />
                </div>
                <div className="md:col-span-2">
                  <label className="eyebrow">Company</label>
                  <input value={company} onChange={(e) => setCompany(e.target.value)} className="input-editorial" placeholder="Where you work" />
                </div>
              </div>

              <div>
                <label className="eyebrow">Format</label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SLOTS.map((s) => (
                    <button
                      type="button"
                      key={s}
                      className="chip"
                      data-selected={slot === s}
                      onClick={() => setSlot(s)}
                      data-cursor="PICK"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="eyebrow">Preferred time</label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TIMES.map((t) => (
                    <button
                      type="button"
                      key={t}
                      className="chip"
                      data-selected={time === t}
                      onClick={() => setTime(t)}
                      data-cursor="PICK"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="eyebrow">What are you trying to do?</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="input-editorial resize-none"
                  placeholder="A sentence or two is plenty."
                />
              </div>

              <div className="pt-4 flex items-center justify-between flex-wrap gap-4">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[color:var(--mute)]">
                  Sent to {RECIPIENT}
                </span>
                <button
                  type="submit"
                  data-cursor="SEND"
                  className="group inline-flex items-center gap-4 rounded-full bg-[color:var(--ink)] text-[color:var(--paper)] px-7 py-4 text-[12px] font-mono tracking-[0.22em] uppercase transition-transform hover:scale-[1.02]"
                >
                  Send request
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
