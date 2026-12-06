const messages = {
  valueMissing: (field) => {
    if (field.type === "checkbox") {
      return "Cal que acceptis aquesta condició per poder enviar el missatge.";
    }
    if (field.tagName === "SELECT") {
      return "Tria una opció de la llista.";
    }
    return "Omple aquest camp.";
  },
  typeMismatch: (field) =>
    field.type === "email"
      ? "Introdueix una adreça de correu vàlida, per exemple nom@exemple.cat."
      : "El valor no té el format correcte.",
  tooShort: (field) =>
    `Escriu almenys ${field.minLength} caràcters (ara en tens ${field.value.length}).`,
};

function updateMessage(field) {
  field.setCustomValidity("");

  const error = Object.keys(messages).find((key) => field.validity[key]);
  if (error) {
    field.setCustomValidity(messages[error](field));
  }
}

export function initFormMessages(form) {
  form.addEventListener(
    "invalid",
    (event) => updateMessage(event.target),
    true,
  );

  form.addEventListener("input", (event) =>
    event.target.setCustomValidity?.(""),
  );
}
