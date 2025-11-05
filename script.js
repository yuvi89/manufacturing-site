// Smooth scroll for anchor links
document.addEventListener('click', function (e) {
    const target = e.target.closest('a[href^="#"]');
    if (!target) return;
    const id = target.getAttribute('href');
    if (id.length > 1) {
        const el = document.querySelector(id);
        if (el) {
            e.preventDefault();
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
});

// Accessible toggle for Business mega menu (keyboard focus handling)
const businessItem = document.querySelector('.has-mega > a');
const megaMenu = document.querySelector('.mega-menu');
if (businessItem && megaMenu) {
    businessItem.addEventListener('focus', () => {
        businessItem.setAttribute('aria-expanded', 'true');
    });
    businessItem.addEventListener('blur', () => {
        businessItem.setAttribute('aria-expanded', 'false');
    });
    megaMenu.addEventListener('mouseleave', () => {
        businessItem.setAttribute('aria-expanded', 'false');
    });
}

// Mega menu image preview swap
const preview = document.querySelector('.mega-preview-image');
const items = document.querySelectorAll('.mega-item[data-image]');
if (preview && items.length) {
    items.forEach((el) => {
        const url = el.getAttribute('data-image');
        const show = () => {
            preview.style.backgroundImage = `url('${url}'), radial-gradient(400px 160px at 40% 10%, rgba(96,165,250,0.18), transparent)`;
        };
        el.addEventListener('mouseenter', show);
        el.addEventListener('focus', show);
    });
}


