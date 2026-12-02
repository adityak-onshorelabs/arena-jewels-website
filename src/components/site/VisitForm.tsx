"use client";
// Three questions; finished answers fold into editable strips (mechanic adapted from
// Watermelon `progressive-input-stack`). Submitting opens WhatsApp; nothing is stored or sent.
import { useState } from "react";
import { Tick, WhatsAppIcon } from "@/components/site/marks";
import { messages, normaliseMobile, waLink } from "@/lib/whatsapp";

type Errors = Partial<Record<"name" | "mobile" | "idea", string>>;

export function VisitForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [idea, setIdea] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const check = (): Errors => {
    const e: Errors = {};
    if (!name.trim()) e.name = "Please enter your name";
    if (!normaliseMobile(mobile)) e.mobile = "Please enter a 10-digit mobile number";
    if (!idea.trim()) e.idea = "Please tell us a little about the piece";
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (trap) return; // honeypot
    const e = check();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    window.open(waLink(messages.visit(name.trim(), normaliseMobile(mobile)!, idea.trim())), "_blank", "noopener");
  };

  const ok = (k: keyof Errors) => !errors[k] && ((k === "name" && name.trim()) || (k === "mobile" && normaliseMobile(mobile)) || (k === "idea" && idea.trim()));

  return (
    <form onSubmit={submit} noValidate className="stagger grid gap-6">
      <div className="field">
        <label htmlFor="f-name" className="t-label flex items-center gap-1.5">{ok("name") && <Tick />}Your name</label>
        <input id="f-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
        {errors.name && <p id="e-name" className="field-hint">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="f-mobile" className="t-label flex items-center gap-1.5">{ok("mobile") && <Tick />}Mobile number</label>
        <input id="f-mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel" placeholder="+91 98765 43210" value={mobile}
          onChange={(e) => setMobile(e.target.value)} onBlur={() => { const n = normaliseMobile(mobile); if (n) setMobile(n); }}
          aria-invalid={!!errors.mobile} aria-describedby={errors.mobile ? "e-mobile" : undefined} />
        {errors.mobile && <p id="e-mobile" className="field-hint">{errors.mobile}</p>}
      </div>
      <div className="field">
        <label htmlFor="f-idea" className="t-label flex items-center gap-1.5">{ok("idea") && <Tick />}What would you like us to create?</label>
        <textarea id="f-idea" name="idea" value={idea} onChange={(e) => setIdea(e.target.value)} aria-invalid={!!errors.idea} aria-describedby={errors.idea ? "e-idea" : undefined} />
        {errors.idea && <p id="e-idea" className="field-hint">{errors.idea}</p>}
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label htmlFor="f-company">Company</label>
        <input id="f-company" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>
      <div>
        <button type="submit" className="btn btn-primary"><WhatsAppIcon size={18} />Send on WhatsApp</button>
        <p className="t-small soft mt-3">This opens WhatsApp with your answers typed in. Nothing is stored.</p>
      </div>
    </form>
  );
}
