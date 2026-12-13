const lightbox = document.querySelector('#lightbox');
const photos = Array.from(document.querySelectorAll('button.enlarge'));
let selected = 0;
let opener;

function displayPhoto(index) {
    selected = (index + photos.length) % photos.length;
    const button = photos[selected];
    const thumbnail = button.querySelector('img');
    const image = lightbox.querySelector('img');
    const aspect = Number(thumbnail.getAttribute('width')) / Number(thumbnail.getAttribute('height'));
    image.style.setProperty('--photo-ratio', aspect);
    image.src = button.dataset.full;
    image.alt = thumbnail.alt;
    lightbox.querySelector('figcaption').textContent = button.dataset.caption;
}

photos.forEach((button, index) => button.addEventListener('click', () => {
    opener = button;
    displayPhoto(index);
    lightbox.showModal();
}));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').hidden = photos.length < 2;
lightbox.querySelector('.lightbox-next').hidden = photos.length < 2;
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => displayPhoto(selected - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => displayPhoto(selected + 1));
lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') displayPhoto(selected - 1);
    if (event.key === 'ArrowRight') displayPhoto(selected + 1);
});
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('close', () => opener?.focus());

document.querySelectorAll('.contact-form').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const subject = `Photography inquiry from ${fields.get('name')}`;
    const body = `${fields.get('message')}\n\n${fields.get('name')}\n${fields.get('email')}`;
    location.href = `mailto:${form.dataset.contact}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.querySelector('[role=status]').textContent = 'Your email app will open with your message ready to send.';
}));
