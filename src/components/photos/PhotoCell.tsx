"use client";

import { useState } from "react";
import Image from "next/image";
import ImageDialog from "./ImageDialog";

type PhotoCellProps = {
  photos: { url?: string }[];
}

export default function PhotoCell({ photos }: PhotoCellProps) {
  const [open, setOpen] = useState(false);

  if (!photos?.length) {
    return (
      <div className="h-10 w-10 flex items-center justify-center bg-gray-200 text-xs text-gray-500 rounded">
        No Image
      </div>
    );
  }

  const firstPhoto = photos[0]?.url;

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="relative cursor-pointer w-fit"
      >
        <Image
          width={48}
          height={48}
          src={firstPhoto!}
          alt="Photo Preview"
          className="h-14 w-14 object-cover rounded"
        />
        {photos.length > 1 && (
          <div className="absolute -bottom-1 -right-1 text-[10px] bg-black text-white px-1 py-0.5 rounded">
            +{photos.length - 1}
          </div>
        )}
      </div>

      <ImageDialog open={open} onClose={() => setOpen(false)} photos={photos} />
    </>
  );
}
