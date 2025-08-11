"use client";

import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/Table/DataTable";
import { useCallback, useEffect, useMemo, useState } from "react";
import HttpServices from "@/service/http.service";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import contactsService from "@/service/contact.service";
import { EditDialogForm } from "../editDialogForm/EditDialogForm";
import DeleteDialog from "../deleteDialog/DeleteDialog";
import * as yup from "yup";

type Contact = {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  created_at: string;
};

const contactSchema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone is required").min(10, "Phone number must be at least 10 digits").matches(/^\d+$/, "Phone number must contain only digits"),
  message: yup.string().required("Message is required"),
});


export default function ContactTable() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const httpService = useMemo(() => new HttpServices(), []);

  const columns: ColumnDef<Contact>[] = [
    // {
    //     id: "select",
    //     header: ({table}) => (
    //         <Checkbox
    //             checked={table.getIsAllPageRowsSelected()}
    //             onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
    //             aria-label="Select all"
    //         />
    //     ),
    //     cell: ({row}) => (
    //         <Checkbox
    //             checked={row.getIsSelected()}
    //             onCheckedChange={(value) => row.toggleSelected(!!value)}
    //             aria-label="Select row"
    //         />
    //     ),
    //     enableSorting: false,
    //     enableHiding: false,
    //     size: 20,
    // },
    { accessorKey: "id", header: "ID", enableSorting: false },
    { accessorKey: "name", header: "Name", enableSorting: false },
    { accessorKey: "email", header: "Email", enableSorting: false },
    { accessorKey: "phone", header: "Phone", enableSorting: false },
    { accessorKey: "message", header: "Message", enableSorting: false },
    {
      accessorKey: "action",
      header: "Action",
      cell: ({ row }) => {
        const contact = row.original;

        return (
          <div className="flex gap-2">
            <EditDialogForm
              title="Contact"
              description="Update contact details."
              fields={[
                { name: "name", label: "Name", required: true, type: "text" },
                { name: "email", label: "Email", required: true, type: "email" },
                { name: "phone", label: "Phone", required: true, type: "text" },
                {
                  name: "message",
                  label: "Message",
                  required: true,
                  type: "textarea",
                },
              ]}
              initialValues={{
                name: contact.name,
                email: contact.email,
                phone: contact.phone,
                message: contact.message,
              }}
              validationSchema={contactSchema}
              onSubmit={async (updated) => {
                try {
                  await contactsService.updateContact(contact.id, updated);

                  setContacts((prev) =>
                    prev.map((item) =>
                      item.id === contact.id ? { ...item, ...updated } : item
                    )
                  );
                } catch (error) {
                  console.error("Update error:", error);
                }
              }}
            />
            <DeleteDialog
              item={contact}
              itemName="Contact"
              onDelete={async (item) => {
              try {
                await contactsService.deleteContact(item.id);
                setContacts((prev) => prev.filter((c) => c.id !== item.id));
              } catch (error) {
                console.error("Failed to delete contact:", error);
              }
            }}
            />
          </div>
        );
      },
    },
  ];

  const fetchContacts = useCallback(
    async (page = 1, size = 10) => {
      setLoading(true);
      try {
        const response = await httpService.getRequest({
          url: "/admin/contacts",
          config: {
            auth: true,
            params: {
              page,
              per_page: size,
            },
          },
        });
        console.log(response);
        if (response?.data) {
          setContacts(response.data.data);
          setCurrentPage(response.data.meta.current_page);
          setTotalItems(response.data.meta.total);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    },
    [httpService]
  );

  useEffect(() => {
    fetchContacts(currentPage, pageSize);
  }, [fetchContacts, currentPage, pageSize]);

  return (
    <div className="w-full">
      <Card className="rounded-2xl border bg-background shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl font-semibold">Contacts</CardTitle>
          <CardDescription className="text-muted-foreground">
            View and manage your saved contacts.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-0">
            <DataTable
              columns={columns}
              data={contacts}
              loading={loading}
              pageSize={pageSize}
              currentPage={currentPage}
              totalItems={totalItems}
              onPageChangeAction={(page) => setCurrentPage(page)}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setCurrentPage(1);
              }}
            />
        </CardContent>
      </Card>
    </div>
  );
}
