// OccasionWish - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Search Functionality
    const searchInputs = document.querySelectorAll('#search-input, #hero-search-input');

    searchInputs.forEach(function(input) {
        if (!input) return;

        let searchTimeout;
        const resultsContainer = input.nextElementSibling?.classList.contains('search-results')
            ? input.nextElementSibling
            : input.parentElement.querySelector('.search-results');

        if (!resultsContainer) return;

        input.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const query = this.value.trim();

            if (query.length < 2) {
                resultsContainer.classList.remove('active');
                resultsContainer.innerHTML = '';
                return;
            }

            searchTimeout = setTimeout(function() {
                performSearch(query, resultsContainer);
            }, 300);
        });

        input.addEventListener('blur', function() {
            setTimeout(function() {
                resultsContainer.classList.remove('active');
            }, 200);
        });
    });

    async function performSearch(query, container) {
        try {
            const response = await fetch('/index.json');
            const data = await response.json();

            const results = data.filter(function(item) {
                const searchText = (item.title + ' ' + item.description + ' ' + (item.tags || []).join(' ')).toLowerCase();
                return searchText.includes(query.toLowerCase());
            }).slice(0, 8);

            if (results.length === 0) {
                container.innerHTML = '<div class="search-result-item">No results found</div>';
            } else {
                container.innerHTML = results.map(function(item) {
                    return '<a href="' + item.permalink + '" class="search-result-item">' +
                           '<strong>' + item.title + '</strong>' +
                           '<p style="font-size:0.85rem;color:#6b7280;margin:0.25rem 0 0">' +
                           (item.description || '').substring(0, 80) + '...</p>' +
                           '</a>';
                }).join('');
            }

            container.classList.add('active');
        } catch (error) {
            console.error('Search error:', error);
        }
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header scroll effect
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.scrollY;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '';
        }

        lastScroll = currentScroll;
    });
});
