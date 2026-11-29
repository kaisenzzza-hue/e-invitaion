import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../types';
import './photo-gallery.css';

const frameUrl = import.meta.env.BASE_URL + 'elements/gallery-floral-frame.png';

export function PhotoGallerySection({ gallery }: { gallery: GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = gallery[selectedIndex];

  function openPhoto(index: number) {
    setSelectedIndex(index);
    dialog.current?.showModal();
  }

  function step(direction: number) {
    setSelectedIndex(index => (index + direction + gallery.length) % gallery.length);
  }

  return <section id="gallery" className="portrait-gallery" aria-labelledby="gallery-heading">
    <header className="gallery-heading">
      <h2 id="gallery-heading" lang="km" className="font-moulpali text-gold-gradient">រូបថតអនុស្សាវរីយ៍</h2>
      <p>Sweet Pre-Wedding Moments</p>
      <span className="gallery-divider" aria-hidden="true">◆</span>
    </header>

    <div className="relative pt-4">
      <ul className="gallery-portraits">
      {gallery.map((item, index) => <li key={item.id} data-gallery-card={index}>
        <button type="button" className="gallery-entry" onClick={() => openPhoto(index)}
          aria-label={`Open photo ${index + 1}: ${item.title || item.khmerTitle || 'Wedding photo'}`}>
          <span className="gallery-frame" data-gallery-frame>
            <span className="vine-section-eyelet gallery-eyelet" data-gallery-eyelet aria-hidden="true" />
            <span className="gallery-window">
              <img src={item.url} alt={item.title || item.khmerTitle || 'Wedding photo'} loading="lazy" decoding="async" />
            </span>
            <img className="gallery-ornament" src={frameUrl} alt="" width="1254" height="1254" decoding="async" />
          </span>
          {item.khmerTitle && <span lang="km" className="gallery-km font-moulpali">{item.khmerTitle}</span>}
          {item.title && <span className="gallery-en">{item.title}</span>}
        </button>
      </li>)}
      </ul>
    </div>

    <dialog ref={dialog} className="gallery-viewer" aria-label="Wedding photo viewer" data-lenis-prevent=""
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          step(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      {selected && <>
        <div className="viewer-bar"><span aria-live="polite">{selectedIndex + 1} / {gallery.length}</span>
          <button type="button" aria-label="Close photo preview" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        {gallery.length > 1 && <>
          <button type="button" className="viewer-previous" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft /></button>
          <button type="button" className="viewer-next" aria-label="Next photo" onClick={() => step(1)}><ChevronRight /></button>
        </>}
        <figure>
          <img src={selected.url} alt={selected.title || selected.khmerTitle || 'Wedding photo'} />
          <figcaption>
            <span lang="km" className="gallery-km font-moulpali">{selected.khmerTitle}</span>
            <span className="gallery-en">{selected.title}</span>
            {selected.caption && <p>{selected.caption}</p>}
          </figcaption>
        </figure>
      </>}
    </dialog>
  </section>;
}
