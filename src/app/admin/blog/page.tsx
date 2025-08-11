"use client";

import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import blogService from "@/service/blog.service";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/Table/DataTable";
import PhotoCell from "@/components/photos/PhotoCell";
import { Blog } from "@/types/__types";
import DeleteDialog from "@/components/deleteDialog/DeleteDialog";
import { EditDialogForm } from "@/components/editDialogForm/EditDialogForm";
import Image from "next/image";
import ExpandableDialog from "@/components/expandableDialog/ExpandableDialog";
import { Textarea } from "@/components/ui/textarea";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  image: yup
    .mixed()
    .required("Image is required")
    .test("required", "At least one image is required", (value) => {
      if (!value) return false;
      if (value instanceof FileList) return value.length > 0;
      if (Array.isArray(value)) return value.length > 0;
      return false;
    }),
});

const blogSchema = yup.object({
  title: yup.string().required("Title is required"),
  content: yup.string().required("Description is required"),
  photos: yup
    .array()
    .min(1, "At least one image is required")
    .of(
      yup
        .mixed<File>()
        .test(
          "fileType",
          "Only image files are allowed",
          (file) => !!file && file.type?.startsWith("image/")
        )
    ),
});

type FormValues = yup.InferType<typeof schema>;

export default function Page() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [formLoading, setFormLoading] = useState(false);

  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    blogSlug: string | null;
  }>({ open: false, blogSlug: null });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = e.target.files ? Array.from(e.target.files) : [];

    const combinedFiles = [...selectedFiles, ...newFiles];

    setSelectedFiles(combinedFiles);
    setValue("image", combinedFiles, { shouldValidate: true });
    e.target.value = "";
  };

  const removeFile = (indexToRemove: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const fetchBlogs = async (page: number = 1, size: number = 10) => {
    setLoading(true);
    try {
      const response = await blogService.getBlogs({
        params: {
          page,
          per_page: size,
        },
      });
      setBlogs(response.data.data);
      setCurrentPage(response.data.meta.current_page);
      setTotalItems(response.data.meta.total);
    } catch {
      toast.error("Failed to fetch blog posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs(currentPage, pageSize);
  }, [currentPage, pageSize]);

  const onSubmit = async (data: FormValues): Promise<void> => {
    setFormLoading(true);
    const slug = data.title.trim().replace(/\s+/g, "-").toLowerCase();
    const files = Array.from(data.image as FileList);

    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("content", data.description);
    formData.append("slug", slug);

    files.forEach((file) => {
      formData.append(`photos[]`, file);
    });

    try {
      console.log("Image:", data.image);

      const response = await blogService.createBlog(formData);
      if (response) {
        toast.success("Blog post created");
        reset();
        setSelectedFiles([]);
        fetchBlogs();
        setBlogs((prev) => [...prev, response.data.data]);
      }
    } catch {
      toast.error("Failed to create blog post");
    } finally {
      setFormLoading(false);
    }
  };

  const columns: ColumnDef<Blog>[] = [
    { accessorKey: "id", header: "ID", enableSorting: false },
    { accessorKey: "title", header: "Title", enableSorting: false },
    { 
      accessorKey: "content", 
      header: "Description", 
      enableSorting: false ,
      cell: ({ row }) => {
      const content = row.getValue("content") as string;
      return  (
        <div className="max-w-[200px]">
          <p className="line-clamp-2 text-sm">
            {content || "No content"}
          </p>
          <ExpandableDialog text={content} label="Description" maxChars={40}/>
        </div>
      )
    }
    },
    { accessorKey: "slug", header: "Slug", enableSorting: false },
    {
      accessorKey: "photos",
      header: "Images",
      enableSorting: false,
      cell: ({ row }) => {
        const photos = row.getValue("photos") as { url?: string }[];
        return <PhotoCell photos={photos} />;
      },
    },
    {
      accessorKey: "action",
      header: "Action",
      cell: ({ row }) => {
        const blog = row.original;

        return (
          <div className="flex gap-2">
            <EditDialogForm
              title="Blog"
              description="Update blog details."
              fields={[
                { name: "title", label: "Title", required: true, type: "text" },
                {
                  name: "content",
                  label: "Description",
                  required: true,
                  type: "text",
                },
                {
                  name: "photos",
                  label: "Images",
                  required: true,
                  type: "file",
                  multiple: true,
                  accept: "image/*",
                },
              ]}
              initialValues={{
                title: blog.title,
                content: blog.content,
                photos: [],
              }}
              validationSchema={blogSchema}
              onSubmit={async (updated) => {
                try {
                  if (!updated.photos || updated.photos.length === 0) {
                    alert("At least one image is required.");
                    return;
                  }

                  const formData = new FormData();
                  formData.append("title", updated.title);
                  formData.append("content", updated.content);

                  Array.from(updated.photos).forEach((file: File) => {
                    formData.append("photos[]", file);
                  });

                  await blogService.updateBlog(blog.slug, formData);

                  setBlogs((prev) =>
                    prev.map((item) =>
                      item.id === blog.id
                        ? {
                            ...item,
                            title: updated.title,
                            content: updated.content,
                            photos: Array.from(updated.photos).map((file) => ({
                              url: URL.createObjectURL(file),
                            })),
                          }
                        : item
                    )
                  );
                } catch (error) {
                  console.error("Update error:", error);
                }
              }}
            />

            <DeleteDialog
              item={blog}
              itemName="Blog"
              onDelete={async (item) => {
                try {
                  await blogService.deleteBlog(item.id);
                  setBlogs((prev) => prev.filter((c) => c.id !== item.id));
                } catch (error) {
                  console.error("Failed to delete blog:", error);
                }
              }}
            />
          </div>
        );
      },
    },
  ];

  const handleDelete = async (): Promise<void> => {
    const blogSlug = confirmDialog.blogSlug;
    if (blogSlug === null) return;
    try {
      await blogService.deleteBlog(blogSlug);
      setBlogs((prev) => prev.filter((b) => b.slug !== blogSlug));
      toast.success("Blog post deleted");
    } catch {
      toast.error("Failed to delete blog post");
    } finally {
      setConfirmDialog({ open: false, blogSlug: null });
    }
  };

  return (
    <main className="min-h-screen bg-muted px-4 py-10">
      <div className="w-full space-y-10">
        <Card className="border rounded-xl bg-background max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl text-center font-semibold">
              Create Blog
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid gap-6 sm:grid-cols-1"
              noValidate
              aria-label="Create new blog form"
            >
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  {...register("title")}
                  placeholder="Enter title"
                  aria-invalid={!!errors.title}
                  aria-describedby="title-error"
                />
                {errors.title && (
                  <p id="title-error" className="text-sm text-destructive">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  {...register("description")}
                  placeholder="Enter description"
                  aria-invalid={!!errors.description}
                  aria-describedby="description-error"
                />
                {errors.description && (
                  <p
                    id="description-error"
                    className="text-sm text-destructive"
                  >
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Upload Images</Label>
                <Input
                  id="image"
                  type="file"
                  multiple
                  onChange={handleImageChange}
                  accept="image/*"
                  aria-invalid={!!errors.image}
                  className="file:mr-4 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-primary  data-[state=hover]:file:bg-red-600 file:text-primary-foreground hover:file:bg-primary/90"
                  aria-describedby="images-error"
                />
                {errors.image && (
                  <p id="images-error" className="text-sm text-red-600">
                    {errors.image.message as string}
                  </p>
                )}
                {selectedFiles.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedFiles.map((file, index) => (
                      <div
                        key={index}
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
                          onClick={() => removeFile(index)}
                          className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full has-[>svg]:px-2"
                          aria-label={`Remove ${file.name}`}
                        >
                          <XIcon className="h-4 w-4 cursor-pointer" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Button type="submit" className="w-full sm:w-auto self-end">
                {formLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Submit
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border rounded-xl bg-background shadow-none">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold">
              Blog Entries
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <DataTable
              columns={columns}
              data={blogs}
              currentPage={currentPage}
              totalItems={totalItems}
              pageSize={pageSize}
              loading={loading}
              onPageChangeAction={(page) => setCurrentPage(page)}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setCurrentPage(1);
              }}
            />
          </CardContent>
        </Card>
      </div>

      <Dialog
        open={confirmDialog.open}
        onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
          </DialogHeader>
          <p>
            Are you sure you want to delete this blog post? This action cannot
            be undone.
          </p>
          <DialogFooter className="mt-4">
            <Button
              variant="ghost"
              onClick={() => setConfirmDialog({ open: false, blogSlug: null })}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
