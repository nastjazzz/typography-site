import { describe, it, expect } from "vitest";
import {
  validateForm,
  isFormspreeConfigured,
  type FormValues,
} from "../lib/form";

const empty: FormValues = { name: "", company: "", contact: "", task: "" };

describe("validateForm", () => {
  it("пустое имя и контакт — обе ошибки", () => {
    const errors = validateForm(empty);
    expect(errors.name).toBe("Укажите имя");
    expect(errors.contact).toBe("Укажите телефон или email");
  });

  it("contact «abc» — ошибка формата", () => {
    const errors = validateForm({ ...empty, name: "Аня", contact: "abc" });
    expect(errors.contact).toBe("Похоже, это не телефон и не email");
    expect(errors.name).toBeUndefined();
  });

  it("email валиден", () => {
    const errors = validateForm({ ...empty, name: "Аня", contact: "a@b.ru" });
    expect(errors.contact).toBeUndefined();
  });

  it("телефон с пробелами и дефисами валиден", () => {
    const errors = validateForm({
      ...empty,
      name: "Аня",
      contact: " +7 963 782-48-37 ",
    });
    expect(errors.contact).toBeUndefined();
  });
});

describe("isFormspreeConfigured", () => {
  it("false при заглушке", () => {
    expect(isFormspreeConfigured()).toBe(false);
  });
});
