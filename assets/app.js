const CFG = {
  legal: "GUIDEDTRUE EDUCATIONAL SERVICES",
  email: "guidedtrueeducationalservices@gmail.com"
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

$$(".mail").forEach((element) => {
  element.textContent = CFG.email;
  if (element.tagName === "A") element.href = `mailto:${CFG.email}`;
});
$$(".legal").forEach((element) => { element.textContent = CFG.legal; });
$$(".yr").forEach((element) => { element.textContent = new Date().getFullYear(); });

const nav = $("#nav");
const menuButton = $(".menu");
if (nav && menuButton) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

const enquiryForm = $("#quote");
if (enquiryForm) {
  const field = (id) => document.getElementById(id);
  const status = field("err");

  const buildMessage = () => [
    `Name: ${field("n").value.trim()}`,
    `Business email: ${field("e").value.trim()}`,
    `Organisation: ${field("company").value.trim()}`,
    `Role / authority: ${field("role").value.trim()}`,
    `Managed device models and firmware: ${field("m").value.trim() || "Not supplied"}`,
    `Approximate managed-device count: ${field("fleet").value || "Not supplied"}`,
    `Business requirement type: ${field("t").value || "Not supplied"}`,
    "",
    `Business requirement and observations: ${field("d").value.trim()}`
  ].join("\n");

  const validate = () => {
    const required = ["n", "e", "company", "role", "d"];
    const missing = required.some((id) => !field(id) || !field(id).value.trim());
    const email = field("e")?.value.trim() || "";
    const emailValid = /^\S+@\S+\.\S+$/.test(email);
    if (missing || !emailValid) {
      status.textContent = "Enter your name, a valid business email, organisation name, role and business requirement.";
      return false;
    }
    if (!field("business_only").checked || !field("c").checked) {
      status.textContent = "Confirm that you are authorised to enquire for an organisation and acknowledge the Privacy policy and Terms.";
      return false;
    }
    return true;
  };

  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    if (!validate()) return;

    const subject = encodeURIComponent(`Business GPS workflow enquiry — ${field("company").value.trim()}`);
    const body = encodeURIComponent(buildMessage());
    status.textContent = "Your email application should open with a draft. Review the details and choose Send; this website has not sent the email.";
    window.location.href = `mailto:${CFG.email}?subject=${subject}&body=${body}`;
  });

  const copyButton = field("copyEnquiry");
  const preview = field("draftPreview");
  if (copyButton && preview) {
    copyButton.addEventListener("click", async () => {
      status.textContent = "";
      if (!validate()) return;
      const message = `To: ${CFG.email}\nSubject: Business GPS workflow enquiry — ${field("company").value.trim()}\n\n${buildMessage()}`;
      preview.value = message;
      preview.hidden = false;
      preview.focus();
      preview.select();
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(message);
          status.textContent = "Enquiry details copied. Paste them into an email to the business email address shown on this page.";
        } else {
          status.textContent = "Enquiry details are shown and selected below. Copy them and paste into an email to the business email address shown on this page.";
        }
      } catch (error) {
        status.textContent = "Enquiry details are shown and selected below. Copy them and paste into an email to the business email address shown on this page.";
      }
    });
  }
}
