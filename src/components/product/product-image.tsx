import Image from "next/image";
import { useState } from "react";

type Props = {
  url?: string;
  alt: string;
};

export default function ProductImage({ url, alt }: Props) {
  const [failedUrl, setFailedUrl] = useState<string>();

  return (
    <div className="relative aspect-4/3 bg-brand/10">
      {url && url !== failedUrl ? (
        <Image
          src={url}
          alt={alt}
          fill
          unoptimized
          className="object-cover"
          onError={() => setFailedUrl(url)}
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full items-center justify-center text-3xl font-extrabold tracking-tight"
        >
          VISER&nbsp;<span className="text-brand">X</span>
        </div>
      )}
    </div>
  );
}
