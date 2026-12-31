function createLogin(dialog) {
  const panel = dialog.querySelector(".login-panel");
  const titles = dialog.querySelectorAll("#login-title .popup-heading");
  const tabs = dialog.querySelector(".login-tabs");
  const form = dialog.querySelector("form");
  const email = form.querySelector("#login-email");
  const password = form.querySelector("#login-password");
  const confirm = form.querySelector("#login-confirm");
  const eye = form.querySelector(".login-eye");
  const remember = form.querySelector("#login-remember");
  const result = dialog.querySelector(".login-result");
  const done = result.querySelector("button");
  const key = "tet2027.rememberedEmail";
  const modes = {
    login: {
      title: 0,
      action: ["Login", "Đăng nhập"],
      message: ["Demo login complete", "Đã đăng nhập thử"],
      detail: ["You can now return to the festival.", "Bạn có thể quay lại hội xuân."],
    },
    register: {
      title: 1,
      action: ["Register", "Đăng ký"],
      message: ["Registration preview", "Đăng ký thử"],
      detail: ["This demo does not create a real account.", "Bản demo này không tạo tài khoản thật."],
    },
    reset: {
      title: 2,
      action: ["Reset Password", "Đặt lại mật khẩu"],
      message: ["Reset preview", "Đặt lại mật khẩu"],
      detail: ["This demo does not send reset emails.", "Bản demo này không gửi email đặt lại mật khẩu."],
    },
  };

  function updateEyeLabel() {
    eye.setAttribute(
      "aria-label",
      password.type === "text"
        ? translate("Hide password", "Ẩn mật khẩu")
        : translate("Show password", "Hiện mật khẩu"),
    );
  }

  function localizeForm() {
    const mode = panel.dataset.mode;
    const labels = modes[mode];
    password.placeholder = mode === "register" ? translate("At least 8 characters", "Ít nhất 8 ký tự") : "•••••••";
    form.querySelector(".login-submit").textContent = translate(...labels.action);
    result.querySelector("h3").textContent = translate(...labels.message);
    result.querySelector("p").textContent = translate(...labels.detail);
    done.textContent =
      mode === "login" ? translate("Continue", "Tiếp tục") : translate("Back to login", "Quay lại đăng nhập");
    updateEyeLabel();
  }

  function reveal(show) {
    password.type = confirm.type = show ? "text" : "password";
    eye.setAttribute("aria-pressed", String(show));
    updateEyeLabel();
  }

  function clearPasswords() {
    reveal(false);
    password.value = confirm.value = "";
    for (const field of [email, password, confirm]) field.setCustomValidity("");
  }

  function show(mode) {
    clearPasswords();
    const reset = mode === "reset";
    const register = mode === "register";
    panel.dataset.mode = mode;
    titles.forEach((title, i) => {
      title.hidden = modes[mode].title !== i;
    });
    tabs.hidden = reset;
    tabs.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    });
    password.parentElement.hidden = password.disabled = reset;
    password.autocomplete = register ? "new-password" : "current-password";
    password.minLength = register ? 8 : 1;
    confirm.parentElement.hidden = confirm.disabled = !register;
    form.querySelector(".login-options").hidden = mode !== "login";
    form.querySelector(".login-help").hidden = !reset;
    form.querySelector(".login-return").hidden = !reset;
    localizeForm();
    result.hidden = true;
    form.hidden = false;
  }

  const popup = createEnvelopePopup(dialog, () => {
    form.reset();
    try {
      email.value = localStorage.getItem(key) || "";
      remember.checked = Boolean(email.value);
    } catch {
      /* Local storage may be unavailable for file URLs. */
    }
    show("login");
  });

  dialog.querySelectorAll("button[data-mode]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.mode === panel.dataset.mode && result.hidden) return;
      show(button.dataset.mode);
      if (!tabs.contains(button)) email.focus();
    });
  });
  eye.addEventListener("click", () => reveal(password.type === "password"));
  function validate(field) {
    field.setCustomValidity("");
    if (field.disabled) return;
    if (field.validity.valueMissing) {
      field.setCustomValidity(translate("Please fill out this field.", "Vui lòng điền thông tin này."));
    } else if (field.validity.typeMismatch) {
      field.setCustomValidity(translate("Enter a valid email address.", "Vui lòng nhập địa chỉ email hợp lệ."));
    } else if (field.validity.tooShort) {
      field.setCustomValidity(translate("Use at least 8 characters.", "Mật khẩu cần ít nhất 8 ký tự."));
    } else if (field === confirm && password.value !== confirm.value) {
      field.setCustomValidity(translate("Passwords do not match.", "Mật khẩu xác nhận chưa khớp."));
    }
  }
  language.onChange(() => {
    localizeForm();
    for (const field of [email, password, confirm]) {
      if (field.validity.customError) validate(field);
    }
  });
  form.addEventListener("invalid", event => validate(event.target), true);
  form.addEventListener("input", event => {
    event.target.setCustomValidity("");
    confirm.setCustomValidity("");
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const mode = panel.dataset.mode;
    if (mode === "register" && password.value !== confirm.value) {
      validate(confirm);
      confirm.reportValidity();
      return;
    }
    // The offline demo never persists credentials or sends a form request.
    if (mode === "login") {
      try {
        if (remember.checked) localStorage.setItem(key, email.value);
        else localStorage.removeItem(key);
      } catch {
        /* The form also works without browser storage. */
      }
    }
    clearPasswords();
    form.hidden = true;
    tabs.hidden = true;
    const heading = result.querySelector("h3");
    result.hidden = false;
    heading.focus({ preventScroll: true });
  });
  done.addEventListener("click", () => {
    if (panel.dataset.mode === "login") popup.close();
    else {
      show("login");
      password.focus();
    }
  });
  dialog.addEventListener("close", () => {
    clearPasswords();
    form.reset();
  });
  return popup;
}
