import { useRef } from 'react';
import { UploadCloud } from 'lucide-react';

export default function DropZone({ onFilesAdded }) {
  const fileInputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files?.length) {
      onFilesAdded(e.dataTransfer.files);
    }
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="rounded-[16px] border-2 border-dashed border-outline-variant bg-surface-container-low hover:bg-surface-container transition-colors"
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.docx"
        className="hidden"
        aria-label="Upload PDF or DOCX resumes"
        onChange={(e) => {
          if (e.target.files) onFilesAdded(e.target.files);
        }}
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="w-full p-10 text-center cursor-pointer space-y-3 rounded-[16px] focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mx-auto">
          <UploadCloud className="w-5 h-5" strokeWidth={1.75} />
        </div>
        <div className="space-y-1">
          <div className="text-[15px] font-medium text-ink">
            Drag and drop candidate files here, or click to browse
          </div>
          <p className="text-[13px] text-ink-muted">Supports PDF and DOCX files up to 15MB each.</p>
        </div>
      </button>
    </div>
  );
}
