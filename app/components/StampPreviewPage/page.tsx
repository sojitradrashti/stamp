"use client";

import { useEffect, useState } from "react";

export default function StampPreviewPage() {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("stampPreview");
    if (stored) setPreview(stored);
  }, []);

  const handleSave = async () => {
  const designData = JSON.parse(
    sessionStorage.getItem("stampDesignData") || "{}"
  );

  const previewBase64 = sessionStorage.getItem("stampPreview");

  if (!previewBase64) return;

  // convert to file
  const base64ToFile = (base64: string, filename: string) => {
    const arr = base64.split(",");
    const mime = arr[0].match(/:(.*?);/)?.[1] || "image/png";
    const bstr = atob(arr[1]);
    const u8arr = new Uint8Array(bstr.length);

    for (let i = 0; i < bstr.length; i++) {
      u8arr[i] = bstr.charCodeAt(i);
    }

    return new File([u8arr], filename, { type: mime });
  };

  const previewFile = base64ToFile(previewBase64, "preview.png");

  const formData = new FormData();
  formData.append("previewImage", previewFile);
  formData.append("designData", JSON.stringify(designData));

  await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/stamps/save`, {
    method: "POST",
    body: formData,
  });

  // 👉 redirect to cart
  window.location.href =
    "https://stage5610.stempelfactory.de/checkout/cart";
};

  return (
    <div className="p-6 max-w-3xl mx-auto text-center">
      <h1 className="text-2xl font-bold mb-6">
        Stempel Vorschau
      </h1>

      {preview && (
        <img
          src={preview}
          className="mx-auto border p-4 bg-white"
        />
      )}

      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => window.history.back()}
          className="bg-gray-300 px-4 py-2 rounded"
        >
          Zurück bearbeiten
        </button>

        <button
          onClick={() => handleSave()}
          className="bg-green-700 text-white px-6 py-2 rounded"
        >
          Speichern & in den Warenkorb
        </button>
      </div>
    </div>
  );
}