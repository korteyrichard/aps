import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface FileUploadProps {
  label: string;
  accept?: string;
  maxSize?: number; // in MB
  currentFile?: string;
  onFileChange: (file: File | null) => void;
  error?: string;
}

export function FileUpload({ 
  label, 
  accept = "image/jpeg,image/jpg,image/png", 
  maxSize = 2,
  currentFile,
  onFileChange,
  error 
}: FileUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (file: File | null) => {
    if (file) {
      // Validate file size
      if (file.size > maxSize * 1024 * 1024) {
        alert(`File size must be less than ${maxSize}MB`);
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
    
    onFileChange(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const clearFile = () => {
    setPreview(null);
    handleFileChange(null);
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      
      {/* Current file display */}
      {currentFile && !preview && (
        <div className="mb-2">
          <img 
            src={`/storage/${currentFile}`} 
            alt="Current file" 
            className="w-20 h-20 object-cover rounded-md border"
          />
          <p className="text-sm text-muted-foreground">Current file</p>
        </div>
      )}

      {/* Preview */}
      {preview && (
        <div className="mb-2 relative inline-block">
          <img 
            src={preview} 
            alt="Preview" 
            className="w-20 h-20 object-cover rounded-md border"
          />
          <Button
            type="button"
            variant="destructive"
            size="sm"
            className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
            onClick={clearFile}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}

      {/* Upload area */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          dragActive 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
        <p className="text-sm text-gray-600 mb-2">
          Drag and drop your file here, or click to browse
        </p>
        <Input
          type="file"
          accept={accept}
          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
          className="hidden"
          id="file-upload"
        />
        <Label 
          htmlFor="file-upload" 
          className="cursor-pointer text-blue-600 hover:text-blue-700 font-medium"
        >
          Choose File
        </Label>
        <p className="text-xs text-gray-500 mt-1">
          Accepted formats: JPG, JPEG, PNG. Max size: {maxSize}MB
        </p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}