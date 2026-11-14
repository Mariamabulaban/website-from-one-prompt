const page = document.documentElement;
const languageButton = document.querySelector('#language');
const updates = document.querySelector('#updates');
const heart = document.querySelector('#heart');
const heartPreview = document.querySelector('#heart-preview');
const heartError = document.querySelector('#heart-error');
const textElements = document.querySelectorAll('[data-ar]');
const labelledElements = document.querySelectorAll('[data-label-ar]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let updateCount = 0;

for (const element of textElements) {
    element.dataset.en = element.textContent;
}

for (const element of labelledElements) {
    element.dataset.labelEn = element.getAttribute('aria-label');
}

function updateText(number) {
    return page.lang === 'ar' ? `تحديث ${number}` : `Update ${number}`;
}

function addUpdate() {
    const line = document.createElement('p');
    line.textContent = updateText(++updateCount);
    updates.append(line);
    updates.scrollTop = updates.scrollHeight;
}

document.querySelector('#add').addEventListener('click', addUpdate);
document.querySelector('#floating-add').addEventListener('click', addUpdate);

document.querySelector('#clear').addEventListener('click', () => {
    updates.replaceChildren();
    updateCount = 0;
});

languageButton.addEventListener('click', () => {
    const language = page.lang === 'en' ? 'ar' : 'en';
    const isArabic = language === 'ar';
    page.lang = language;
    page.dir = isArabic ? 'rtl' : 'ltr';

    for (const element of textElements) {
        element.textContent = element.dataset[language];
    }
    for (const element of labelledElements) {
        element.setAttribute('aria-label', isArabic ? element.dataset.labelAr : element.dataset.labelEn);
    }
    for (const [index, line] of Array.from(updates.children).entries()) {
        line.textContent = updateText(index + 1);
    }

    languageButton.querySelector('span').lang = isArabic ? 'en' : 'ar';
    document.title = isArabic ? 'تدريب 2026' : 'Training 2026';
    heartPreview.alt = isArabic ? heartPreview.dataset.altAr : 'Anatomical human heart';
    heart.setAttribute('alt', isArabic ? 'مجسّم تشريحي ثلاثي الأبعاد لقلب الإنسان' : '3D anatomical human heart');
});

function showHeartError() {
    heartError.hidden = false;
}

heart.addEventListener('load', () => {
    heartPreview.hidden = true;
    heartError.hidden = true;
});
heart.addEventListener('error', showHeartError);

function setHeartMotion() {
    heart.toggleAttribute('auto-rotate', !reducedMotion.matches);
}

setHeartMotion();
reducedMotion.addEventListener('change', setHeartMotion);

// Leave the rendered preview visible on browsers that cannot run WebGL.
const webgl = document.createElement('canvas').getContext('webgl2');
if (webgl) {
    webgl.getExtension('WEBGL_lose_context')?.loseContext();
    import('./assets/vendor/model-viewer.min.js').catch(showHeartError);
}

// Keep anchor navigation inside the article and retain shareable hashes.
const article = document.querySelector('#article');
const menu = document.querySelector('.menu');

function goToSection(hash, focus = false) {
    const target = document.getElementById(hash.slice(1)) || document.querySelector('#dashboard');
    if (!article.contains(target)) return;

    if (focus) target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start', inline: 'nearest' });
}

menu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    goToSection(link.hash, true);
});

window.addEventListener('hashchange', () => goToSection(location.hash));
if (location.hash) goToSection(location.hash);

// Keep the selected width when the direction changes. The limits follow the viewport.
const workspace = document.querySelector('.workspace');
const handle = document.querySelector('#resize-handle');
let preferredWidth = Math.round(workspace.clientWidth * 0.125);
let sidebarWidth;
let activePointer = null;
let startX;
let startWidth;

function widthLimits() {
    const available = workspace.clientWidth;
    return {
        min: Math.min(130, Math.round(available * 0.31)),
        max: Math.min(390, Math.round(available * 0.43))
    };
}

function applySidebarWidth() {
    const { min, max } = widthLimits();
    sidebarWidth = Math.max(min, Math.min(max, preferredWidth));
    workspace.style.setProperty('--sidebar-width', `${sidebarWidth}px`);
    handle.setAttribute('aria-valuemin', min);
    handle.setAttribute('aria-valuemax', max);
    handle.setAttribute('aria-valuenow', sidebarWidth);
}

function changeSidebarWidth(width) {
    const { min, max } = widthLimits();
    preferredWidth = Math.max(min, Math.min(max, Math.round(width)));
    applySidebarWidth();
}

function directionSign() {
    return page.dir === 'rtl' ? -1 : 1;
}

handle.addEventListener('pointerdown', event => {
    if (event.button !== 0 || activePointer !== null) return;

    activePointer = event.pointerId;
    startX = event.clientX;
    startWidth = sidebarWidth;
    handle.setPointerCapture(event.pointerId);
    page.classList.add('resizing');
});

handle.addEventListener('pointermove', event => {
    if (event.pointerId !== activePointer) return;
    changeSidebarWidth(startWidth + (event.clientX - startX) * directionSign());
});

handle.addEventListener('lostpointercapture', event => {
    if (event.pointerId !== activePointer) return;
    activePointer = null;
    page.classList.remove('resizing');
});

handle.addEventListener('keydown', event => {
    const { min, max } = widthLimits();
    const widths = {
        ArrowLeft: sidebarWidth - 16 * directionSign(),
        ArrowRight: sidebarWidth + 16 * directionSign(),
        Home: min,
        End: max
    };

    if (!(event.key in widths)) return;
    event.preventDefault();
    changeSidebarWidth(widths[event.key]);
});

applySidebarWidth();
window.addEventListener('resize', applySidebarWidth);
