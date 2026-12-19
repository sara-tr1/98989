// 1. تصفية القطط حسب طول الفراء.
const filters = document.querySelectorAll(".filter");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => {
    item.classList.toggle("active", item === button);
    item.setAttribute("aria-pressed", String(item === button));
  });
  let count = 0;
  document.querySelectorAll(".cat-card").forEach(card => {
    card.hidden = button.dataset.filter !== "all" && card.dataset.hair !== button.dataset.filter;
    if (!card.hidden) count++;
  });
  document.getElementById("filterMessage").textContent = "عدد الأنواع: " + count;
}));

// 2. قراءة اختيار القطة من الرابط وحساب التكلفة تلقائيًا.
const form = document.getElementById("orderForm");
if (form) {
  const $ = id => document.getElementById(id);
  const cat = $("cat"), qty = $("qty"), kit = $("kit");
  const item = new URLSearchParams(location.search).get("cat");
  if ([...cat.options].some(option => option.value === item)) cat.value = item;
  const money = value => value.toLocaleString("en-US") + " د.إ";

  function update() {
    const option = cat.options[cat.selectedIndex];
    const price = Number(option.dataset.price);
    const count = Math.max(1, Math.min(3, Math.trunc(Number(qty.value)) || 1));
    const extra = Number(kit.value) * count;
    const total = price * count + extra;
    $("chosen").textContent = option.text;
    $("unit").textContent = money(price);
    $("count").textContent = count;
    $("extras").textContent = money(extra);
    $("total").textContent = money(total);
    $("receipt").hidden = true;
    return total;
  }
  cat.addEventListener("change", update);
  qty.addEventListener("input", update);
  kit.addEventListener("change", update);
  update();

  // إنشاء قسيمة محلية دون طلب أو دفع فعلي.
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.checkValidity()) return;
    const total = update();
    $("receipt").textContent = "قسيمة تعليمية ناجحة\n" +
      cat.options[cat.selectedIndex].text + "\nالإجمالي: " + money(total) +
      "\nلا يوجد شراء حقيقي أو إرسال بيانات.";
    $("receipt").hidden = false;
  });
}

// 3. التحقق من نموذج التواصل فقط.
const messageForm = document.getElementById("messageForm");
if (messageForm) messageForm.addEventListener("submit", event => {
  event.preventDefault();
  if (messageForm.checkValidity()) document.getElementById("messageStatus").textContent =
    "تم التحقق من الحقول بنجاح، ولم تُرسل أي بيانات.";
});
