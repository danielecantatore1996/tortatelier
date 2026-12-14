import { useCallback, useRef, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import PhotoLightbox from './PhotoLightbox';
import { useLanguage } from '../data/i18n';
import { englishPhotoAlt } from '../data/englishPhotoAlt';
import { extraPhotoAlt } from '../data/extraPhotoAlt';

export default function ProductGallery({ photos }) {
  const [index, setIndex] = useState(null);
  const { language, t } = useLanguage();
  const localizedPhotos = language === 'it' ? photos : photos.map((photo, i) => ({
    ...photo, alt: language === 'en' ? englishPhotoAlt(photo, i) : extraPhotoAlt(photo, i, language),
  }));
  const lastFocus = useRef(null);
  const close = useCallback(() => setIndex(null), []);

  return (
    <>
      <div className="product-gallery">
        {localizedPhotos.map((photo, i) => (
          <button type="button" className="product-gallery__item" key={photo.id} aria-label={`${t('Ingrandisci', 'Enlarge')}: ${photo.alt}`} onClick={(event) => { lastFocus.current = event.currentTarget; setIndex(i); }}>
            <img src={photo.image} alt={photo.alt} loading="lazy" decoding="async" width="800" height="600" />
            <span className="product-gallery__overlay" aria-hidden="true"><ZoomIn size={26} /></span>
          </button>
        ))}
      </div>
      {index !== null && <PhotoLightbox photos={localizedPhotos.map((photo) => ({ ...photo, src: photo.image }))} initialIndex={index} onClose={close} returnFocus={lastFocus} />}
    </>
  );
}
