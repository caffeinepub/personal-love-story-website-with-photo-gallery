import type { GalleryItem } from '../content/loveStoryContent';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB per file
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validates if a file is an acceptable image type and size
 */
export function validateImageFile(file: File): ValidationResult {
  // Check file type
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: `"${file.name}" is not a supported image type. Please select JPG, PNG, WebP, or GIF files.`
    };
  }

  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `"${file.name}" is too large (${sizeMB}MB). Please select images under 5MB.`
    };
  }

  return { valid: true };
}

/**
 * Converts a File object to a data URL for storage
 */
export function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Generates a unique ID for a gallery item
 */
export function generateGalleryItemId(): string {
  return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Converts a File to a GalleryItem with data URL
 */
export async function fileToGalleryItem(file: File): Promise<GalleryItem> {
  const dataURL = await fileToDataURL(file);
  
  return {
    id: generateGalleryItemId(),
    src: dataURL,
    alt: file.name.replace(/\.[^/.]+$/, ''), // Remove extension for alt text
    caption: file.name.replace(/\.[^/.]+$/, ''),
    isLocal: true
  };
}

/**
 * Processes multiple files and returns valid GalleryItems and any errors
 */
export async function processImageFiles(files: File[]): Promise<{
  items: GalleryItem[];
  errors: string[];
}> {
  const items: GalleryItem[] = [];
  const errors: string[] = [];

  for (const file of files) {
    const validation = validateImageFile(file);
    
    if (!validation.valid) {
      errors.push(validation.error!);
      continue;
    }

    try {
      const item = await fileToGalleryItem(file);
      items.push(item);
    } catch (error) {
      errors.push(`Failed to process "${file.name}". Please try again.`);
    }
  }

  return { items, errors };
}
