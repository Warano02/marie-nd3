"use client";

import { useState, type ComponentProps } from "react";

type FieldName = "name" | "email" | "phone" | "message" | "consent";
type Errors = Partial<Record<FieldName, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^(\+237)?[26]\d{8}$/;
const control ="w-full bg-muted px-3 py-2 text-sm placeholder:italic focus:outline-2 focus:outline-secondary aria-invalid:outline aria-invalid:outline-primary";
function validate(data: FormData): Errors {
  const read = (field: FieldName) => String(data.get(field) ?? "").trim();
  const errors: Errors = {};
  const phone = read("phone").replace(/[\s.-]/g, "");

  if (read("name").length < 2) errors.name = "Indiquez votre nom (2 caractères minimum).";
  if (!emailPattern.test(read("email"))) errors.email = "Indiquez une adresse email valide.";
  if (phone && !phonePattern.test(phone)) errors.phone = "Indiquez un numéro camerounais à 9 chiffres.";
  if (read("message").length < 10) errors.message = "Écrivez un message d’au moins 10 caractères.";
  if (!data.has("consent")) errors.consent = "Votre accord est nécessaire.";

  return errors;
}

function ErrorMessage({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <span id={id} className="mt-1 block text-xs text-primary">
      {message}
    </span>
  );
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [isValid, setIsValid] = useState(false);

  const handleSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validate(new FormData(form));
    const [firstInvalid] = Object.keys(nextErrors);

    setErrors(nextErrors);
    setIsValid(!firstInvalid);

    if (firstInvalid) form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
  };

  const handleChange: ComponentProps<"form">["onChange"] = (event) => {
    const name = event.target.getAttribute("name");
    if (!name) return;

    setErrors((current) => ({ ...current, [name]: undefined }));
    setIsValid(false);
  };

  const describe = (field: FieldName) => ({
    name: field,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <form noValidate onSubmit={handleSubmit} onChange={handleChange} className="grid items-start gap-4 sm:grid-cols-2">
      <div>
        <input {...describe("name")} autoComplete="name" maxLength={80} aria-label="Votre nom" placeholder="Votre nom *" className={control} />
        <ErrorMessage id="name-error" message={errors.name} />
      </div>

      <div>
        <input {...describe("email")} type="email" autoComplete="email" maxLength={120} aria-label="Votre adresse email" placeholder="Votre adresse email *" className={control} />
        <ErrorMessage id="email-error" message={errors.email} />
      </div>

      <div>
        <input {...describe("phone")} type="tel" autoComplete="tel" maxLength={20} aria-label="Votre numéro de téléphone" placeholder="Votre numéro de téléphone" className={control} />
        <ErrorMessage id="phone-error" message={errors.phone} />
      </div>

      <input name="district" maxLength={80} aria-label="Votre quartier" placeholder="Votre quartier" className={control} />

      <input name="subject" maxLength={120} aria-label="Objet de votre message" placeholder="Objet de votre message" className={control} />

      <div className="sm:col-span-2">
        <textarea {...describe("message")} rows={6} maxLength={2000} aria-label="Votre message" placeholder="Votre message *" className={`${control} min-h-54 max-h-68 resize-none`} />
        <ErrorMessage id="message-error" message={errors.message} />
      </div>

      <div>
        <label className="flex items-start gap-2 text-xs italic">
          <input {...describe("consent")} type="checkbox" />
          J’autorise l’équipe de campagne à utiliser ces informations pour répondre à ma demande. *
        </label>
        <ErrorMessage id="consent-error" message={errors.consent} />
      </div>

      <button type="submit" className="justify-self-end rounded-full bg-primary px-5 py-2 text-xs uppercase text-primary-foreground hover:opacity-90">
        Envoyer mon message
      </button>

      <p className="text-xs italic text-muted-foreground sm:col-span-2">* Informations obligatoires</p>

      <p role="status" className="text-sm font-bold sm:col-span-2">
        {isValid && "Saisie valide. L’envoi n’est pas encore activé : votre message n’a pas été transmis."}
      </p>
    </form>
  );
}