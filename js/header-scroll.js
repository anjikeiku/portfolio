const header = document.querySelector('header');

const videoSection = document.querySelector(
    '.home-video-container, .video-container'
);

if (header && videoSection) {
    const observer = new IntersectionObserver(
        ([entry]) => {
            header.classList.toggle(
                'scrolled',
                !entry.isIntersecting
            );
        },
        {
            threshold: 0
        }
    );

    observer.observe(videoSection);
}