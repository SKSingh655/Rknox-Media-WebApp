/**
 * RknoxMedia — Pure Client-Side JS Logic (GitHub Pages Ready)
 * ---------------------------------------------------------------------------
 * Handles:
 * 1. Direct Email Delivery via FormSubmit AJAX (no backend needed)
 * 2. Silent Google Forms Submission in background (never opens Google Forms UI)
 * 3. Pre-filled WhatsApp & mailto fallbacks
 * 4. Dynamic Brand / Creator / General form modes, FAQ, Mobile Drawer & Animations
 */

const RKNOX_CONFIG = {
  recipientEmail: "rknoxmedia@gmail.com",
  whatsappNumber: "918931910931",

  // Channel 1: Direct Email Delivery to rknoxmedia@gmail.com
  // Note: On your very first live submission from GitHub Pages, FormSubmit sends a
  // 1-click activation email to rknoxmedia@gmail.com. Click "Activate Form" once.
  emailService: {
    enabled: true,
    endpoint: "https://formsubmit.co/ajax/rknoxmedia@gmail.com",
  },

  // Channel 2: Silent Google Forms Integration (submits in background, never opens Google Forms)
  // To enable:
  // 1. Create a Google Form with matching fields & turn ON "Get email notifications for new responses"
  // 2. Replace actionUrl with your form's .../formResponse URL
  // 3. Map each entry.XXXXXXXX ID from your form's pre-filled link
  // 4. Set enabled: true
  googleForm: {
    enabled: false,
    actionUrl: "",
    entries: {
      inquiryType: "entry.100000001",
      name: "entry.100000002",
      email: "entry.100000003",
      phone: "entry.100000004",
      handle: "entry.100000005",
      service: "entry.100000006",
      budgetOrFollowers: "entry.100000007",
      message: "entry.100000008",
    },
  },
};

const INQUIRY_MODES = {
  "Brand / Business": {
    handleLabel: "Brand Name / Website / Instagram",
    handlePlaceholder: "@yourbrand or website URL",
    serviceLabel: "Service Needed *",
    budgetLabel: "Estimated Budget / Timeline",
    budgetPlaceholder: "e.g., Pilot campaign / Flexible",
    messagePlaceholder:
      "Tell us about your product, campaign goal, target audience, and preferred timeline...",
    options: [
      "Influencer Marketing Campaign",
      "Content Production (Reels / Shorts)",
      "Brand Strategy & Social Growth",
      "Full-Stack Partnership",
    ],
  },
  "Creator / Influencer": {
    handleLabel: "Instagram / YouTube Handle *",
    handlePlaceholder: "@yourhandle or channel link",
    serviceLabel: "What Are You Looking For? *",
    budgetLabel: "Niche & Follower Range",
    budgetPlaceholder: "e.g., Tech / Lifestyle • 15K followers",
    messagePlaceholder:
      "Share your content niche, average views/engagement, and what kind of brand deals or growth help you want...",
    options: [
      "Founding Creator Talent Representation",
      "Brand Deal Sourcing & Negotiations",
      "Media Kit & Rate Card Setup",
      "Content Strategy & IP Growth",
    ],
  },
  "General Inquiry": {
    handleLabel: "Company / Social Profile",
    handlePlaceholder: "Optional link or handle",
    serviceLabel: "Topic *",
    budgetLabel: "City / Location",
    budgetPlaceholder: "e.g., Noida / Delhi NCR / Remote",
    messagePlaceholder: "How can RknoxMedia collaborate with or help you?",
    options: [
      "Strategic Partnership",
      "Freelance Video Editor / Creative",
      "Media / General Question",
      "Other",
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initMobileDrawer();
  initRevealAnimations();
  initFaqAccordion();
  initInquiryForm();
});

function initFooterYear() {
  const yearEl = document.getElementById("yearSpan");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initMobileDrawer() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

function initRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

function initFaqAccordion() {
  const buttons = document.querySelectorAll(".faq-question");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) {
        answer.hidden = expanded;
      }
    });
  });
}

function initInquiryForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const tabs = document.querySelectorAll(".inquiry-tab");
  const inquiryTypeInput = document.getElementById("inquiryTypeInput");
  const handleLabel = document.getElementById("handleLabel");
  const handleInput = document.getElementById("handleInput");
  const serviceLabel = document.getElementById("serviceLabel");
  const serviceSelect = document.getElementById("serviceSelect");
  const budgetLabel = document.getElementById("budgetLabel");
  const budgetInput = document.getElementById("budgetInput");
  const messageInput = document.getElementById("messageInput");
  const submitBtn = document.getElementById("submitBtn");
  const whatsappBtn = document.getElementById("whatsappSendBtn");
  const statusEl = document.getElementById("formStatus");

  const applyInquiryMode = (modeName) => {
    const mode = INQUIRY_MODES[modeName] || INQUIRY_MODES["Brand / Business"];
    inquiryTypeInput.value = modeName;

    tabs.forEach((tab) => {
      const isMatch = tab.dataset.type === modeName;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    handleLabel.textContent = mode.handleLabel;
    handleInput.placeholder = mode.handlePlaceholder;
    handleInput.required = modeName === "Creator / Influencer";
    serviceLabel.textContent = mode.serviceLabel;
    budgetLabel.textContent = mode.budgetLabel;
    budgetInput.placeholder = mode.budgetPlaceholder;
    messageInput.placeholder = mode.messagePlaceholder;

    serviceSelect.innerHTML = '<option value="">Select an option</option>';
    mode.options.forEach((optText) => {
      const opt = document.createElement("option");
      opt.value = optText;
      opt.textContent = optText;
      serviceSelect.appendChild(opt);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      applyInquiryMode(tab.dataset.type);
    });
  });

  document.querySelectorAll("[data-inquiry-preset]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const preset = trigger.getAttribute("data-inquiry-preset");
      if (preset === "creator") {
        applyInquiryMode("Creator / Influencer");
      } else if (preset === "brand") {
        applyInquiryMode("Brand / Business");
      }
    });
  });

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => field.classList.remove("is-invalid"));
    field.addEventListener("change", () => field.classList.remove("is-invalid"));
  });

  whatsappBtn?.addEventListener("click", () => {
    const payload = collectFormData(form);
    const text = buildPlainTextSummary(payload);
    const waUrl = `https://wa.me/${RKNOX_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearStatus(statusEl);

    const honeypot = document.getElementById("honeypot");
    if (honeypot && honeypot.value.trim() !== "") {
      return;
    }

    if (!validateForm(form, statusEl)) {
      return;
    }

    const payload = collectFormData(form);
    setSubmitting(submitBtn, true);

    try {
      const outcomes = await dispatchSubmission(payload);

      if (outcomes.emailSent || outcomes.googleFormSent) {
        form.reset();
        applyInquiryMode(payload.inquiryType);
        const channels = [];
        if (outcomes.emailSent) channels.push("email inbox");
        if (outcomes.googleFormSent) channels.push("Google Form tracker");

        showStatus(
          statusEl,
          "is-success",
          `Thank you, ${escapeHtml(payload.name)}! Your inquiry was sent to our ${channels.join(" & ")} (${RKNOX_CONFIG.recipientEmail}). We will get back to you shortly.`
        );
        showToast("Inquiry sent successfully!");
      } else {
        const mailtoHref = buildMailtoUrl(payload);
        const waHref = `https://wa.me/${RKNOX_CONFIG.whatsappNumber}?text=${encodeURIComponent(
          buildPlainTextSummary(payload)
        )}`;

        const localNote =
          window.location.protocol === "file:"
            ? "Browser security blocks direct AJAX email when opening HTML via file://. Host on GitHub Pages (or a local server) for automatic sending, or send right now via:"
            : "Could not reach the automated email endpoint right now. You can send your filled inquiry in one click via:";

        showStatus(
          statusEl,
          "is-info",
          `${localNote} <a href="${mailtoHref}">Open Email App</a> or <a href="${waHref}" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>.`
        );
      }
    } finally {
      setSubmitting(submitBtn, false);
    }
  });
}

function collectFormData(form) {
  const data = new FormData(form);
  return {
    inquiryType: String(data.get("inquiryType") || "Brand / Business").trim(),
    name: String(data.get("name") || "").trim(),
    email: String(data.get("email") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    handle: String(data.get("handle") || "").trim() || "Not provided",
    service: String(data.get("service") || "").trim(),
    budgetOrFollowers:
      String(data.get("budgetOrFollowers") || "").trim() || "Not specified",
    message: String(data.get("message") || "").trim(),
    submittedAt: new Date().toISOString(),
  };
}

function validateForm(form, statusEl) {
  const requiredFields = form.querySelectorAll("[required]");
  let firstInvalid = null;

  requiredFields.forEach((field) => {
    const value = field.value.trim();
    const isEmail = field.type === "email";
    const validEmail = !isEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!value || !validEmail) {
      field.classList.add("is-invalid");
      if (!firstInvalid) firstInvalid = field;
    } else {
      field.classList.remove("is-invalid");
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
    showStatus(
      statusEl,
      "is-error",
      "Please fill in all required fields with a valid email address."
    );
    return false;
  }

  return true;
}

async function dispatchSubmission(payload) {
  const results = {
    emailSent: false,
    googleFormSent: false,
  };

  const tasks = [];

  if (RKNOX_CONFIG.emailService.enabled && window.location.protocol !== "file:") {
    tasks.push(
      sendViaFormSubmit(payload)
        .then((ok) => {
          results.emailSent = ok;
        })
        .catch(() => {
          results.emailSent = false;
        })
    );
  }

  if (RKNOX_CONFIG.googleForm.enabled && RKNOX_CONFIG.googleForm.actionUrl) {
    tasks.push(
      sendViaGoogleFormSilent(payload)
        .then((ok) => {
          results.googleFormSent = ok;
        })
        .catch(() => {
          results.googleFormSent = false;
        })
    );
  }

  await Promise.all(tasks);
  return results;
}

async function sendViaFormSubmit(payload) {
  const response = await fetch(RKNOX_CONFIG.emailService.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: `[RknoxMedia ${payload.inquiryType}] New Inquiry from ${payload.name}`,
      _template: "table",
      _replyto: payload.email,
      Inquiry_Type: payload.inquiryType,
      Full_Name: payload.name,
      Email: payload.email,
      WhatsApp_Phone: payload.phone,
      Handle_Or_Brand: payload.handle,
      Service_Or_Goal: payload.service,
      Budget_Or_Audience: payload.budgetOrFollowers,
      Message: payload.message,
      Submitted_At: payload.submittedAt,
    }),
  });

  if (!response.ok) return false;
  const json = await response.json().catch(() => null);
  return Boolean(json && (json.success === "true" || json.success === true));
}

async function sendViaGoogleFormSilent(payload) {
  const { actionUrl, entries } = RKNOX_CONFIG.googleForm;
  const params = new URLSearchParams();

  if (entries.inquiryType) params.append(entries.inquiryType, payload.inquiryType);
  if (entries.name) params.append(entries.name, payload.name);
  if (entries.email) params.append(entries.email, payload.email);
  if (entries.phone) params.append(entries.phone, payload.phone);
  if (entries.handle) params.append(entries.handle, payload.handle);
  if (entries.service) params.append(entries.service, payload.service);
  if (entries.budgetOrFollowers) params.append(entries.budgetOrFollowers, payload.budgetOrFollowers);
  if (entries.message) params.append(entries.message, payload.message);

  // Google Forms accepts silent background POSTs via no-cors without opening Google Forms UI
  await fetch(actionUrl, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
    },
    body: params.toString(),
  });

  return true;
}

function buildPlainTextSummary(payload) {
  return [
    `Hi RknoxMedia,`,
    `Inquiry Type: ${payload.inquiryType}`,
    `Name: ${payload.name || "-"}`,
    `Email: ${payload.email || "-"}`,
    `Phone/WhatsApp: ${payload.phone || "-"}`,
    `Brand/Handle: ${payload.handle || "-"}`,
    `Service/Topic: ${payload.service || "-"}`,
    `Budget/Audience: ${payload.budgetOrFollowers || "-"}`,
    `Message: ${payload.message || "-"}`,
  ].join("\n");
}

function buildMailtoUrl(payload) {
  const subject = `[RknoxMedia ${payload.inquiryType}] Inquiry from ${payload.name}`;
  const body = buildPlainTextSummary(payload);
  return `mailto:${RKNOX_CONFIG.recipientEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

function setSubmitting(button, isLoading) {
  const label = button.querySelector(".btn-label");
  const spinner = button.querySelector(".btn-spinner");
  button.disabled = isLoading;
  if (label) label.textContent = isLoading ? "Sending..." : "Send Inquiry Directly";
  if (spinner) spinner.hidden = !isLoading;
}

function showStatus(el, className, htmlMessage) {
  if (!el) return;
  el.className = `form-status ${className}`;
  el.innerHTML = htmlMessage;
  el.hidden = false;
}

function clearStatus(el) {
  if (!el) return;
  el.hidden = true;
  el.textContent = "";
  el.className = "form-status";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 4000);
}

function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return text.replace(/[&<>"']/g, (ch) => map[ch]);
}
