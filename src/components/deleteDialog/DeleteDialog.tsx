import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Trash2 } from "lucide-react";
import { ReactNode, useState } from "react";
import { toast } from "sonner";


type DeleteDialogProps<T> = {
  item: T;
  itemName?: string;
  onDelete: (item: T) => Promise<void>;
  trigger?: ReactNode;
};

export default function DeleteDialog<T>({
  item,
  itemName = "Item",
  onDelete,
  trigger,
}: DeleteDialogProps<T>)
{
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ? (
          trigger
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <div>
                <DialogTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>     
                </DialogTrigger>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              Delete {itemName}
            </TooltipContent>
          </Tooltip>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete {itemName}</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this {itemName.toLowerCase()}? This
            action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2">
          <DialogTrigger asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogTrigger>
          <Button
            variant="destructive"
            disabled={isLoading}
            onClick={async () => {
              setIsLoading(true);
              try {
                await onDelete(item);
                toast.success(`${itemName} deleted successfully`);
                setOpen(false);
              }catch (error){
                toast.error(error instanceof Error ? error.message : `Failed to delete ${itemName.toLowerCase()}`);
              } finally {
                setIsLoading(false);
              }
            }}
          >
            {isLoading ? "Deleting..." : "Confirm Delete"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
