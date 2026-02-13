import { useEffect } from 'react';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import type { GalleryItem } from '../../content/loveStoryContent';

interface LightboxDialogProps {
  image: GalleryItem | null;
  onClose: () => void;
  allImages: GalleryItem[];
  onNavigate: (image: GalleryItem) => void;
}

export function LightboxDialog({ image, onClose, allImages, onNavigate }: LightboxDialogProps) {
  const currentIndex = image ? allImages.findIndex(img => img.id === image.id) : -1;
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < allImages.length - 1;

  const handlePrevious = () => {
    if (hasPrevious) {
      onNavigate(allImages[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      onNavigate(allImages[currentIndex + 1]);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!image) return;
      
      if (e.key === 'ArrowLeft' && hasPrevious) {
        handlePrevious();
      } else if (e.key === 'ArrowRight' && hasNext) {
        handleNext();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, currentIndex, hasPrevious, hasNext]);

  return (
    <Dialog open={!!image} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-7xl w-full h-[90vh] p-0 bg-background/95 backdrop-blur-sm border-border/50">
        <div className="relative w-full h-full flex items-center justify-center p-4">
          <DialogClose asChild>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-50 rounded-full bg-background/80 hover:bg-background"
            >
              <X className="h-5 w-5" />
            </Button>
          </DialogClose>

          {hasPrevious && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 rounded-full bg-background/80 hover:bg-background"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
          )}

          {hasNext && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 rounded-full bg-background/80 hover:bg-background"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          )}

          {image && (
            <div className="flex flex-col items-center justify-center w-full h-full gap-4">
              <div className="relative max-w-full max-h-[calc(100%-80px)] flex items-center justify-center">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-romantic"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="hidden flex-col items-center justify-center bg-muted rounded-lg p-8 min-w-[300px] min-h-[300px]">
                  <ImageOff className="w-16 h-16 mb-4 opacity-50 text-muted-foreground" />
                  <p className="text-muted-foreground text-center">{image.caption || image.alt}</p>
                </div>
              </div>
              
              {image.caption && (
                <div className="text-center px-4">
                  <p className="text-foreground font-body text-lg">{image.caption}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
