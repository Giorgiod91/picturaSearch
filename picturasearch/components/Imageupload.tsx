"use client";
import React, { useState, useRef } from "react";

type Props = {
  onResult?: (query: string) => void;
};

export default function Imageupload({ onResult }: Props) {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Nur JPG, PNG, WEBP oder GIF erlaubt.");
      return;
    }

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target?.result as string);
    reader.readAsDataURL(file);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("/api/analyze-image", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        const data = await res.json();
        onResult?.(data.query ?? file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
      } else {
        const fallback = file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
        onResult?.(fallback);
      }
    } catch {
      const fallback = file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
      onResult?.(fallback);
    }
  };

  return (
    <div className="w-full">
      <div
        className="border-2 border-dashed border-[rgba(159,239,0,0.3)] rounded-2xl p-10 text-center cursor-pointer hover:border-[#9fef00] hover:bg-[rgba(159,239,0,0.04)] transition-all duration-200"
        onClick={() => fileRef.current?.click()}
      >
        {preview ? (
          <div className="flex flex-col items-center gap-3">
            <img src={preview} alt="Vorschau" className="max-h-48 rounded-xl object-contain" />
            <p className="text-[#8892a4] text-sm">{fileName}</p>
            <button
              type="button"
              className="text-[#9fef00] text-sm hover:underline"
              onClick={(e) => {
                e.stopPropagation();
                setPreview(null);
                setFileName("");
              }}
            >
              Anderes Bild wählen
            </button>
          </div>
        ) : (
          <>
            <svg className="mx-auto mb-4 text-[#9fef00]" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <p className="text-white font-medium mb-1">Produktbild hierher ziehen</p>
            <p className="text-[#8892a4] text-sm">oder klicken zum Auswählen · JPG, PNG, WEBP</p>
          </>
        )}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {error && (
        <p className="mt-2 text-red-400 text-sm">{error}</p>
      )}
    </div>
  );
}
