import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';

interface SelectPhotosFromComputerControlProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
}

export function SelectPhotosFromComputerControl({
  onFilesSelected,
  disabled = false
}: SelectPhotosFromComputerControlProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      onFilesSelected(Array.from(files));
      // Reset input so the same file can be selected again if needed
      event.target.value = '';
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
        multiple
        onChange={handleFileChange}
        className="hidden"
        aria-label="Select photos from computer"
      />
      <Button
        onClick={handleButtonClick}
        disabled={disabled}
        variant="outline"
        size="lg"
        className="gap-2"
      >
        <Upload className="w-5 h-5" />
        Select photos from computer
      </Button>
    </>
  );
}
