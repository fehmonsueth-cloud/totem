
document.addEventListener("DOMContentLoaded", () => {

  const galleryItems = document.querySelectorAll('.galleryItem');

  const closeLightBox = (galleryItem, overlay) => {
    galleryItem.querySelector('a').appendChild(
      overlay.querySelector('img')
    );
    galleryItem.appendChild(
      overlay.querySelector('figcaption')
    );
    document.body.removeChild(overlay);
  };

  const openLightBox = (galleryItem) => {
    const overlay = document.createElement('div');
    overlay.className = 'lightBoxOverlay';

    const close = document.createElement('a');
    close.className = 'closeButton';
    close.innerText = 'X';

    const figure = document.createElement('figure');
    figure.className = 'container-galeria';

    figure.appendChild(galleryItem.querySelector('img'));
    figure.appendChild(galleryItem.querySelector('figcaption'));

    overlay.appendChild(close);
    overlay.appendChild(figure);
    document.body.appendChild(overlay);

    close.onclick = (e) => {
      e.preventDefault();
      closeLightBox(galleryItem, overlay);
    };
  };

  galleryItems.forEach(item => {
    item.querySelector('a').addEventListener('click', e => {
      e.preventDefault();
      openLightBox(item);
    });
  });

});
