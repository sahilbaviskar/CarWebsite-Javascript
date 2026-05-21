/* ---------- Browse by Type Card ---------- */
export function createBrowseTypeCard({ image, alt }) {
  return `
    <div
      class="flex flex-col items-center gap-2 p-4 border rounded-xl hover:border-blue-500 transition cursor-pointer"
    >
      <img
        src="${image}"
        alt="${alt}"
        class="w-full h-full object-contain"
      />
    </div>
  `;
}

/* ---------- Brand Logo Card ---------- */
export function createBrandCard({ image, alt }) {
  return `
    <div
      class="border rounded-xl p-4 flex items-center justify-center hover:shadow transition"
    >
      <img
        src="${image}"
        alt="${alt}"
        class="max-h-10 object-contain"
      />
    </div>
  `;
}
