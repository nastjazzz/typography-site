export const FORMSPREE_ENDPOINT = "https://formspree.io/f/XXXXXXXX"; // заменить при регистрации

export type FormValues = {
  name: string;
  company: string;
  contact: string;
  task: string;
};

export type FormErrors = Partial<Record<"name" | "contact", string>>;

/** Валидация: имя обязательно, контакт — телефон (10+ цифр) или email */
export function validateForm(v: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!v.name.trim()) {
    errors.name = "Укажите имя";
  }

  const contact = v.contact.trim();
  if (!contact) {
    errors.contact = "Укажите телефон или email";
  } else {
    const digits = contact.replace(/\D/g, "");
    const hasAt = contact.includes("@");
    if (!hasAt && digits.length < 10) {
      errors.contact = "Похоже, это не телефон и не email";
    }
  }

  return errors;
}

/** false, пока endpoint — заглушка */
export function isFormspreeConfigured(): boolean {
  return !FORMSPREE_ENDPOINT.includes("XXXXXXXX");
}
