// This file is responsible for tracking user interactions and analytics, helping to gather data on website usage.

document.addEventListener('DOMContentLoaded', function() {
    // Track page views
    trackPageView(window.location.pathname);

    // Track clicks on navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            trackLinkClick(link.href);
        });
    });
});

function trackPageView(page) {
    console.log('Page viewed:', page);
    // Here you can add code to send this data to your analytics service
}

function trackLinkClick(link) {
    console.log('Link clicked:', link);
    // Here you can add code to send this data to your analytics service
}