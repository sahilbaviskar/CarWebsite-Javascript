export function createBrandCard({ image, alt }) {
  return `
    <div class="border rounded-xl p-4 flex items-center justify-center hover:shadow transition">
      <img
        src="${image}"
        alt="${alt}"
        class="max-h-10 object-contain"
      />
    </div>
  `;
}
