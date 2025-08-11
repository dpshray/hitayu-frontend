"use client";

import { useEffect, useState } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Pencil, XIcon } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";
import Image from "next/image";
import { yupResolver } from "@hookform/resolvers/yup";
import { DefaultValues, Path, PathValue, useForm } from "react-hook-form";
import * as yup from "yup";

type FieldType = "text" | "textarea" | "number" | "select" | "file" | "email" | "datetime-local";

interface FieldConfig<T> {
  name: Path<T>;
  label: string;
  required?: boolean;
  type: FieldType;
  placeholder?: string;
  options?: string[];
  multiple?: boolean;
  accept?: string;
}

interface EditDialogFormProps<T> {
  title: string;
  description: string;
  triggerLabel?: string;
  icon?: React.ReactNode;
  fields: FieldConfig<T>[];
  initialValues: T;
  onSubmit: (updated: T) => Promise<void> | void;
  validationSchema?: yup.ObjectSchema<any>;
}

export function EditDialogForm<T extends Record<string, any>>({
  title,
  description,
  triggerLabel = "Edit",
  icon = <Pencil className="h-4 w-4 text-blue-600" />,
  fields,
  initialValues,
  onSubmit,
  validationSchema,
}: EditDialogFormProps<T>) {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<T>({
    resolver: validationSchema ? yupResolver(validationSchema) : undefined,
    defaultValues: initialValues as DefaultValues<T>,
  });

  const watchedValues = watch();

  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  const onFormSubmit = async (data: T) => {
    try {
      await onSubmit(data);
      toast.success(`${title} updated successfully`);
      setOpen(false);
    } catch {
      toast.error("Failed to update. Please try again.");
    }
  };

  const renderFieldInput = (field: FieldConfig<T>) => {
    const value = watchedValues[field.name];

    switch (field.type) {
      case "text":
      case "email":
      case "number":
        return (
          <Input
            id={field.name}
            type={field.type}
            placeholder={field.placeholder}
            {...register(field.name)}
            aria-invalid={!!errors[field.name]}
          />
        );

      case "textarea":
        return (
          <Textarea
            id={field.name}
            placeholder={field.placeholder}
            {...register(field.name)}
            aria-invalid={!!errors[field.name]}
          />
        );

      case "select":
        return (
          <Select
            onValueChange={(val) =>   setValue(field.name, val as PathValue<T, typeof field.name>)}

            value={value}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={field.placeholder || "Select option"} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case "file":
        return (
          <>
            <Input
              id={field.name}
              type="file"
              multiple={field.multiple}
              className="file:mr-4 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-primary  data-[state=hover]:file:bg-red-600 file:text-primary-foreground hover:file:bg-primary/90"
              accept={field.accept}
              onChange={(e) => {
                const newFiles = Array.from(e.target.files || []);
                const existingFiles = value || [];
                const updatedFiles = [...existingFiles, ...newFiles];
                setValue(field.name, updatedFiles as PathValue<T, typeof field.name>);
              }}
            />
            {Array.isArray(value) && value.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {value.map((file: File, i: number) => (
                  <div
                    key={i}
                    className="relative w-20 h-20 rounded border overflow-hidden"
                  >
                    <Image
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      fill
                      className="object-cover"
                    />
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        const filtered = value.filter((_: any, idx: number) => idx !== i);
                        setValue(field.name, filtered);
                      }}
                      className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full has-[>svg]:px-2"
                    >
                      <XIcon className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </>
        );

      case "datetime-local":
      return (
        <Input
          id={field.name}
          type="datetime-local"
          placeholder={field.placeholder}
          {...register(field.name)}
          aria-invalid={!!errors[field.name]}
        />
      );


      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon">
                {icon}
              </Button>
            </DialogTrigger>
          </div>
        </TooltipTrigger>
        <TooltipContent>{triggerLabel} {title}</TooltipContent>
      </Tooltip>

      <DialogContent className="sm:max-w-[450px]">
        <form onSubmit={handleSubmit(onFormSubmit)}>
          <DialogHeader>
            <DialogTitle>Edit {title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {fields.map((field) => (
              <div className="grid gap-1" key={field.name}>
                <Label htmlFor={field.name}>
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </Label>

                {renderFieldInput(field)}

                {errors[field.name] && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors[field.name]?.message?.toString()}
                  </p>
                )}
              </div>
            ))}
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={isSubmitting}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

