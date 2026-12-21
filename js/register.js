// Pergatit fushat dhe mesazhet per kontrollin e formularit te regjistrimit.
function initRegistrationForm() {
  const form = document.querySelector("#registration-form");
  if (!form) return;

  const message = document.querySelector("#registration-message");
  let messageTimer;
  const fields = {
    fullName: {
      input: form.elements.fullName,
      error: document.querySelector("#full-name-error"),
    },
    email: {
      input: form.elements.email,
      error: document.querySelector("#email-error"),
    },
    phone: {
      input: form.elements.phone,
      error: document.querySelector("#phone-error"),
    },
    age: {
      input: form.elements.age,
      error: document.querySelector("#age-error"),
    },
  };

  // Shfaq ose heq gabimin dhe perditeson gjendjen e fushes per lexuesit e ekranit.
  function setFieldError(field, text) {
    field.error.textContent = text;
    field.input.setAttribute("aria-invalid", String(Boolean(text)));
  }

  // Kur perdoruesi ndryshon nje fushe, pastron gabimin e saj dhe fsheh mesazhin e formularit.
  form.addEventListener("input", (event) => {
    const fieldName = event.target.name;
    if (fields[fieldName]) setFieldError(fields[fieldName], "");
    message.hidden = true;
    window.clearTimeout(messageTimer);
  });

  // Kontrollon te dhenat ne shfletues pa i derguar ne server.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    Object.values(fields).forEach((field) => setFieldError(field, ""));

    const values = Object.fromEntries(new FormData(form).entries());
    const name = String(values.fullName || "").trim();
    const email = String(values.email || "").trim();
    const phone = String(values.phone || "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    const age = Number(values.age);
    const invalidFields = [];

    if (name.length < 2) {
      setFieldError(fields.fullName, "Shkruaj emrin dhe mbiemrin.");
      invalidFields.push(fields.fullName.input);
    }
    if (!fields.email.input.validity.valid || !email) {
      setFieldError(fields.email, "Shkruaj një adresë email të vlefshme.");
      invalidFields.push(fields.email.input);
    }
    if (!/^[0-9+() -]{7,}$/.test(phone) || phoneDigits.length < 7) {
      setFieldError(fields.phone, "Shkruaj një numër telefoni të vlefshëm.");
      invalidFields.push(fields.phone.input);
    }
    if (!Number.isInteger(age) || age < 15 || age > 99) {
      setFieldError(
        fields.age,
        "Pjesëmarrësit duhet të jenë 15 deri në 99 vjeç.",
      );
      invalidFields.push(fields.age.input);
    }
    if (invalidFields.length > 0) {
      message.textContent = "Kontrollo fushat e shënuara dhe provo përsëri.";
      message.className = "form-message form-message-error";
      message.hidden = false;
      invalidFields[0].focus();
      return;
    }

    const firstName = name.split(/\s+/)[0];
    message.textContent = `Faleminderit, ${firstName}. Formulari u validua në këtë pajisje; nuk u dërguan të dhëna.`;
    message.className = "form-message form-message-success";
    message.hidden = false;
    form.reset();
    // Fsheh mesazhin e suksesit pas 10 sekondash.
    messageTimer = window.setTimeout(() => {
      message.hidden = true;
      message.textContent = "";
    }, 10000);
  });
}

document.addEventListener("DOMContentLoaded", initRegistrationForm);
