/**
 * File Upload Component
 *
 * A drag-and-drop file upload component with file type validation,
 * size limits, and preview thumbnails for images.
 *
 * @example
 * ```tsx
 * <FileUpload
 *   onFilesChange={setFiles}
 *   accept="image/*"
 *   maxSize={5 * 1024 * 1024} // 5MB
 *   maxFiles={5}
 * />
 * ```
 */

"use client";

import * as React from "react";
import { Upload, X, File as FileIcon } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "./button";

export interface FileUploadProps {
    /**
     * Callback when files change
     */
    onFilesChange?: (files: File[]) => void;
    /**
     * Accepted file types (e.g., "image/*", ".pdf")
     */
    accept?: string;
    /**
     * Maximum file size in bytes
     */
    maxSize?: number;
    /**
     * Maximum number of files
     */
    maxFiles?: number;
    /**
     * Disable the file upload
     */
    disabled?: boolean;
    /**
     * Show file previews for images
     */
    showPreview?: boolean;
    /**
     * Additional className
     */
    className?: string;
}

export function FileUpload({
    onFilesChange,
    accept,
    maxSize = 10 * 1024 * 1024, // 10MB default
    maxFiles = 10,
    disabled = false,
    showPreview = true,
    className,
}: FileUploadProps) {
    const [files, setFiles] = React.useState<File[]>([]);
    const [dragActive, setDragActive] = React.useState(false);
    const [error, setError] = React.useState<string>("");
    const inputRef = React.useRef<HTMLInputElement>(null);

    const handleFiles = (newFiles: FileList | null) => {
        if (!newFiles) return;

        setError("");
        const fileArray = Array.from(newFiles);

        // Validate file count
        if (files.length + fileArray.length > maxFiles) {
            setError(`Maximum ${maxFiles} files allowed`);
            return;
        }

        // Validate file sizes
        const oversizedFiles = fileArray.filter((file) => file.size > maxSize);
        if (oversizedFiles.length > 0) {
            setError(`File size must be less than ${(maxSize / 1024 / 1024).toFixed(0)}MB`);
            return;
        }

        const updatedFiles = [...files, ...fileArray];
        setFiles(updatedFiles);
        onFilesChange?.(updatedFiles);
    };

    const removeFile = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        onFilesChange?.(updatedFiles);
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
        if (disabled) return;
        handleFiles(e.dataTransfer.files);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (disabled) return;
        handleFiles(e.target.files);
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return "0 Bytes";
        const k = 1024;
        const sizes = ["Bytes", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
    };

    const isImage = (file: File) => file.type.startsWith("image/");

    return (
        <div className={cn("w-full", className)}>
            <div
                className={cn(
                    "relative rounded-lg border-2 border-dashed p-8 text-center transition-colors",
                    dragActive
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50",
                    disabled && "opacity-50 cursor-not-allowed"
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept={accept}
                    multiple={maxFiles > 1}
                    onChange={handleChange}
                    disabled={disabled}
                    className="hidden"
                />

                <div className="flex flex-col items-center gap-2">
                    <Upload className="h-10 w-10 text-muted-foreground" />
                    <div className="text-sm">
                        <Button
                            type="button"
                            variant="link"
                            className="p-0 h-auto"
                            onClick={() => inputRef.current?.click()}
                            disabled={disabled}
                        >
                            Click to upload
                        </Button>
                        <span className="text-muted-foreground"> or drag and drop</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        {accept || "Any file type"} (Max {(maxSize / 1024 / 1024).toFixed(0)}MB)
                    </p>
                </div>
            </div>

            {error && (
                <p className="mt-2 text-sm text-destructive">{error}</p>
            )}

            {files.length > 0 && (
                <div className="mt-4 space-y-2">
                    {files.map((file, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 rounded-lg border p-3"
                        >
                            {showPreview && isImage(file) ? (
                                <img
                                    src={URL.createObjectURL(file)}
                                    alt={file.name}
                                    className="h-12 w-12 rounded object-cover"
                                />
                            ) : (
                                <FileIcon className="h-8 w-8 text-muted-foreground" />
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{file.name}</p>
                                <p className="text-xs text-muted-foreground">
                                    {formatFileSize(file.size)}
                                </p>
                            </div>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFile(index)}
                                disabled={disabled}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

FileUpload.displayName = "FileUpload";
