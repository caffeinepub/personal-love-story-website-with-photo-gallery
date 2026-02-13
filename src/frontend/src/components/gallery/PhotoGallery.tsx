import { useState } from 'react';
import { LightboxDialog } from './LightboxDialog';
import type { GalleryItem } from '../../content/loveStoryContent';
import { ImageOff } from 'lucide-react';

interface PhotoGalleryProps {
  items: GalleryItem[];
}

export function PhotoGallery({ items }: PhotoGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Set<string>>(new Set());

  const handleImageError = (id: string) => {
    setBrokenImages(prev => new Set(prev).add(id));
  };

  const handleImageClick = (item: GalleryItem) => {
    if (!brokenImages.has(item.id)) {
      setSelectedImage(item);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative aspect-square overflow-hidden rounded-2xl bg-muted shadow-soft hover:shadow-romantic transition-all duration-300 cursor-pointer"
            onClick={() => handleImageClick(item)}
          >
            {brokenImages.has(item.id) ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted text-muted-foreground p-4">
                <ImageOff className="w-12 h-12 mb-2 opacity-50" />
                <p className="text-sm text-center">{item.caption || item.alt}</p>
              </div>
            ) : (
              <>
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={() => handleImageError(item.id)}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/0 to-foreground/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {item.caption && (
                      <p className="text-white text-sm font-body">{item.caption}</p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <LightboxDialog
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        allImages={items.filter(item => !brokenImages.has(item.id))}
        onNavigate={setSelectedImage}
      />
    </>
  );
}
