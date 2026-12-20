// HEADER
async function loadHeader() {

    try {

        const response = await fetch(sitePath('header.html'));

        if (!response.ok) {
            throw new Error('Could not load header.html');
        }

        const data = await response.text();

        const headerContainer = document.getElementById('header');

        headerContainer.innerHTML = data;

        console.log('HEADER DIMENSIONS:', {
    viewport: window.innerWidth,
    header: headerContainer.getBoundingClientRect().width,
    headerScrollWidth: headerContainer.scrollWidth,
    documentWidth: document.documentElement.scrollWidth
});

headerContainer.querySelectorAll('*').forEach(element => {
    const rect = element.getBoundingClientRect();

    if (rect.right > window.innerWidth || rect.left < 0) {
        console.log('HEADER OVERFLOW:', element, {
            left: rect.left,
            right: rect.right,
            width: rect.width
        });
    }
});

        // Correct header image paths
        headerContainer.querySelectorAll('[data-site-src]')
            .forEach(element => {
                element.src = sitePath(element.dataset.siteSrc);
            });

        // Correct header navigation paths
        headerContainer.querySelectorAll('[data-site-href]')
            .forEach(element => {
                element.href = sitePath(element.dataset.siteHref);
            });

        // Load header scroll functionality
        const script = document.createElement('script');
        script.src = sitePath('js/header-scroll.js');
        document.body.appendChild(script);

    } catch (error) {

        console.error('Header error:', error);

    }

}

// FOOTER
async function loadFooter() {

    try {

        const response = await fetch(sitePath('footer.html'));

        if (!response.ok) {
            throw new Error('Could not load footer.html');
        }

        const data = await response.text();

        const footerContainer = document.getElementById('footer');

        footerContainer.innerHTML = data;

        // Correct footer image paths
        footerContainer.querySelectorAll('[data-site-src]')
            .forEach(element => {
                element.src = sitePath(element.dataset.siteSrc);
            });

        // Correct footer navigation paths
        footerContainer.querySelectorAll('[data-site-href]')
            .forEach(element => {
                element.href = sitePath(element.dataset.siteHref);
            });

        // Initialize back-to-top functionality
        if (typeof initBackToTop === 'function') {
            initBackToTop();
        }

    } catch (error) {

        console.error('Footer error:', error);

    }

}

// INITIALIZE COMPONENTS
loadHeader();
loadFooter();