document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("img").forEach((img) => {
        // Preserve eager loading for important images
        if (!img.hasAttribute("fetchpriority") &&
            !img.hasAttribute("loading")) {
            img.loading = "lazy";
        }

        img.decoding = "async";
    });
});