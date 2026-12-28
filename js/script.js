// ===== EDIT YOUR CONTACT DETAILS HERE =====
const CONFIG = {
  email: "",      // e.g. "sales@yourdomain.com"
  phone: "",      // e.g. "+91 98765 43210"
  whatsapp: "",   // country code + number, digits only, e.g. "919876543210"
  address: ""     // business address
};
// ==========================================
const waUrl = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const mailUrl = (subject, body) => `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

document.querySelectorAll("[data-email]").forEach(a => {
  a.textContent = CONFIG.email || "Email address to be added";
  if (CONFIG.email) a.href = mailUrl("Spice export enquiry", ""); else a.removeAttribute("href");
});
document.querySelectorAll("[data-phone]").forEach(a => {
  a.textContent = CONFIG.phone || "Phone number to be added";
  if (CONFIG.phone) a.href = "tel:" + CONFIG.phone.replace(/[^+\d]/g, ""); else a.removeAttribute("href");
});
document.querySelectorAll("[data-address]").forEach(el => el.textContent = CONFIG.address || "Business address to be added");
document.querySelectorAll("[data-wa]").forEach(a => {
  if (CONFIG.whatsapp) { a.href = waUrl(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; }
  else a.addEventListener("click", e => { e.preventDefault(); alert("The WhatsApp number has not been added yet."); });
});
document.getElementById("year").textContent = new Date().getFullYear();

// Product category filter
document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll("[data-filter]").forEach(b => {
    b.classList.toggle("active", b === button);
    b.setAttribute("aria-pressed", b === button);
  });
  const key = button.dataset.filter;
  document.querySelectorAll(".product").forEach(p => p.classList.toggle("d-none", key !== "all" && p.dataset.category !== key));
}));

// Enquiry form: opens the visitor's email app or WhatsApp with the details filled in
const form = document.getElementById("enquiryForm");
if (form) {
  const wanted = new URLSearchParams(location.search).get("product");
  if ([...form.product.options].some(o => o.value === wanted)) form.product.value = wanted;
  form.addEventListener("submit", e => {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) { form.querySelector(":invalid").focus(); return; }
    const channel = e.submitter?.value || "email";
    const status = document.getElementById("status");
    if (!CONFIG[channel === "wa" ? "whatsapp" : "email"]) {
      status.textContent = "This contact method has not been set up yet.";
      return;
    }
    const product = form.product.options[form.product.selectedIndex].text;
    const body = ["name", "company", "email", "phone", "country", "quantity", "message"]
      .map(id => `${id[0].toUpperCase() + id.slice(1)}: ${document.getElementById(id).value || "-"}`);
    body.splice(5, 0, "Product: " + product);
    const text = body.join("\n");
    if (channel === "wa") window.open(waUrl(text), "_blank", "noopener");
    else location.href = mailUrl("Enquiry: " + product, text);
    status.textContent = "Your message is ready. Please press send in the app that opens.";
  });
}

// Scroll animations
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}
