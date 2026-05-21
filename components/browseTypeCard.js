export function createBrowseTypeCard({ image, alt }) {
  return `
    <div
      class="h-24 sm:h-28 w-full 
             flex items-center justify-center
             border rounded-xl 
             hover:border-blue-500 hover:shadow-sm
             transition cursor-pointer bg-white"
    >
      <img
        src="${image}"
        alt="${alt}"
        class="max-w-full max-h-full 
               w-auto h-auto 
               object-contain"
      />
    </div>
  `;
}
