const CFG = {
  legal: "GUIDEDTRUE EDUCATIONAL SERVICES",
  email: "guidedtrueeducationalservices@gmail.com"
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

$$(".mail").forEach((e) => { e.textContent = CFG.email; });
$$(".legal").forEach((e) => { e.textContent = CFG.legal; });
$$(".yr").forEach((e) => { e.textContent = new Date().getFullYear(); });


const nav = $("#nav");
const btn = $(".menu");
if (nav && btn) {
  btn.onclick = () => btn.setAttribute("aria-expanded", nav.classList.toggle("open"));
}

const f = $("#quote");
if (f) {
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const g = (id) => document.getElementById(id);
    const er = g("err");
    const required = ["n", "e", "company", "role", "d"];
    const missing = required.some((id) => !g(id) || !g(id).value.trim());
    const emailValid = g("e") && /^\S+@\S+\.\S+$/.test(g("e").value.trim());
    if (missing || !emailValid) {
      er.textContent = "Enter your name, organisation, business role, a valid work email and a short business requirement.";
      return;
    }
    if (!g("business_only").checked || !g("c").checked) {
      er.textContent = "Confirm business authority and acknowledge the Privacy policy and Terms to continue.";
      return;
    }
    er.textContent = "Opening your email application. This form does not send data to a website server.";
    const subject = encodeURIComponent("Business GPS support enquiry");
    const body = encodeURIComponent(
      `Name: ${g("n").value}\nBusiness email: ${g("e").value}\nOrganisation: ${g("company").value}\nRole: ${g("role").value}\nManaged devices: ${g("m").value}\nFleet size: ${g("fleet").value}\nRequirement type: ${g("t").value}\n\nBusiness requirement: ${g("d").value}`
    );
    window.location.href = `mailto:${CFG.email}?subject=${subject}&body=${body}`;
  });
}
