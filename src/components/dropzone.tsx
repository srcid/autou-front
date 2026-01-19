import { useState } from "react";
import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

type DropzoneProps = {
  id?: string;
  value?: File;
  onChange: (file?: File) => void;
  error?: boolean;
  disabled?: boolean;
};

export function FileDropzone({
  id,
  value,
  onChange,
  error,
  disabled,
}: DropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const hasValidFile = Boolean(value?.name) && !error;

  function handleDragOver(e: React.DragEvent<HTMLLabelElement>) {
    if (disabled) return;
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
    if (disabled) return;
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const isValidType =
      file.type === "application/pdf" || file.type === "text/plain" || file.type === "message/rfc822";

    if (isValidType) {
      onChange(file);
    }
  }

  return (
    <label
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 text-center transition",
        !disabled && "cursor-pointer",
        disabled && "cursor-not-allowed opacity-50",
        hasValidFile && "border-primary text-primary",
        error && "border-destructive",
        (!error && !hasValidFile) && "border-muted-foreground/30 hover:border-muted-foreground",
        (isDragging && !disabled) && "border-primary bg-primary/5"
      )}
    >
      {value && !disabled && (
        <button
          type="button"
          aria-label="Remover arquivo"
          onClick={(e) => {
            e.stopPropagation();
            onChange(undefined);
          }}
          className="absolute right-2 top-2 rounded-md p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      
      <Upload
        className={cn(
          "mb-2 h-6 w-6 text-muted-foreground",
          hasValidFile && "text-primary",
          error && "text-destructive"
        )}
      />

      {value ? (
        <p className="text-sm font-medium">{value.name}</p>
      ) : (
        <>
          <p className="text-sm font-medium">
            Insira arquivos PDF, EML ou TXT
          </p>
          <p className="text-xs text-muted-foreground">
            ou arraste e solte aqui
          </p>
        </>
      )}

      <input
        id={id}
        type="file"
        accept=".pdf,.txt,.eml"
        className="hidden"
        disabled={disabled}
        onChange={(e) => onChange(e.target.files?.[0])}
      />
    </label>
  );
}