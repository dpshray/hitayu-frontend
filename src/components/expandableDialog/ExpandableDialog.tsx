"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";

type ExpandableDrawerProps = {
  text: string;
  label?: string;
  maxChars?: number;
};

export default function ExpandableDialog({
  text,
  label,
  maxChars = 40,
}: ExpandableDrawerProps) {
  const [open, setOpen] = useState(false);
  const isTruncated = text?.length > maxChars;

  if (!text?.trim()) return null;
  if (!isTruncated) return null;

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {isTruncated && (
            <Button variant="ghost" className="text-blue-600  p-0 hover:text-blue-700">
              See More
            </Button>
          )}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Full {label}</DialogTitle>
            <DialogDescription className="text-sm whitespace-pre-wrap overflow-auto break-all">
              {text}
            </DialogDescription>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
            </DialogFooter>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
