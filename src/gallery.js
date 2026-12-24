const gallery = [
  { src: '/images/learning-concept.jpg', title: 'Learning, together.', alt: 'AI-generated concept of a teacher and children exploring a robotics project.', caption: 'AI-generated learning concept. Not a real Webster class or partner school.' },
  { src: '/images/lab-concept.jpg', title: 'Space for the next big idea.', alt: 'AI-generated concept of a proposed robotics classroom and workbenches.', caption: 'AI-generated design concept. Not an installed Webster lab.' },
];
const galleryDialog = document.querySelector('#gallery-dialog');
let galleryIndex = 0;
let galleryTrigger;

function showGalleryImage(index) {
  galleryIndex = (index + gallery.length) % gallery.length;
  const image = gallery[galleryIndex];
  document.querySelector('#gallery-dialog-image').src = image.src;
  document.querySelector('#gallery-dialog-image').alt = image.alt;
  document.querySelector('#gallery-dialog-title').textContent = image.title;
  document.querySelector('#gallery-dialog-caption').textContent = image.caption;
  document.querySelector('#gallery-status').textContent = `Concept ${galleryIndex + 1} of ${gallery.length}. ${image.caption}`;
}

document.querySelectorAll('[data-gallery]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    galleryTrigger = trigger;
    showGalleryImage(Number(trigger.dataset.gallery));
    galleryDialog.showModal();
    document.body.classList.add('dialog-open');
  });
});
document.querySelector('#gallery-close').addEventListener('click', () => galleryDialog.close());
document.querySelector('#gallery-prev').addEventListener('click', () => showGalleryImage(galleryIndex - 1));
document.querySelector('#gallery-next').addEventListener('click', () => showGalleryImage(galleryIndex + 1));
galleryDialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showGalleryImage(galleryIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
galleryDialog.addEventListener('click', (event) => {
  if (event.target !== galleryDialog) return;
  const bounds = galleryDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    galleryDialog.close();
  }
});
galleryDialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  galleryTrigger?.focus({ preventScroll: true });
});
