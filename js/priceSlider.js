document.addEventListener("DOMContentLoaded", () => {
  const range = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceValue");

  if (!range || !priceValue) return;

  const formatPrice = (value) => {
    return "$" + Number(value).toLocaleString();
  };

  priceValue.textContent = formatPrice(range.value);

  range.addEventListener("input", () => {
    priceValue.textContent = formatPrice(range.value);
  });
});
