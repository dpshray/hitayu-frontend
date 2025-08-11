"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";

interface ImageDialogProps {
  open: boolean;
  onClose: () => void;
  photos: { url?: string }[];
}

export default function ImageDialog({ open, onClose, photos }: ImageDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Photo Preview</DialogTitle>
        </DialogHeader>

        <div className="relative w-full">
          <Carousel className="w-full px-8">
            <CarouselContent>
              {photos.map((photo, idx) =>
                photo.url ? (
                  <CarouselItem key={idx} className="md:basis-1/2 lg:basis-1/3">
                    <div className="">
                      <Card className="p-0">
                        <CardContent className="flex items-center justify-center p-2">
                          <Link
                            href={photo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full h-60 relative"
                          >
                            <Image
                              src={photo.url}
                              alt={`Photo ${idx + 1}`}
                              fill
                              className="object-fit rounded"
                            />
                          </Link>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ) : null
              )}
            </CarouselContent>

            <CarouselPrevious className="left-1" />
            <CarouselNext className="right-1" />
          </Carousel>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>

    </Dialog>
  );
}
