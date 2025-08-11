"use client";

import { useCallback, useEffect, useState, useMemo } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/Table/DataTable";
import HttpServices from "@/service/http.service";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { toast } from "sonner";
import { EditDialogForm } from "../editDialogForm/EditDialogForm";
import appointmentsService from "@/service/appointment.service";
import DeleteDialog from "../deleteDialog/DeleteDialog";
import * as yup from "yup";


type Appointment = {
  id: string;
  name: string;
  email: string;
  phone: string;
  health_concern: string;
  preferred_datetime: string;
};

const appointmentSchema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone is required").min(10, "Phone number must be at least 10 digits").matches(/^\d+$/, "Phone number must contain only digits"),
  health_concern: yup.string().required("Health Concern is required"),
  preferred_datetime: yup
    .string()
    .required("Preferred Date & Time is required")
});

export default function AppointmentsTable() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const httpService = useMemo(() => new HttpServices(), []);

  const columns: ColumnDef<Appointment>[] = [
    { accessorKey: "id", header: "ID", enableSorting: false },
    { accessorKey: "name", header: "Name", enableSorting: false },
    { accessorKey: "email", header: "Email", enableSorting: false },
    { accessorKey: "phone", header: "Phone", enableSorting: false },
    {
      accessorKey: "health_concern",
      header: "Health Concern",
      enableSorting: false,
    },
    {
      accessorKey: "preferred_datetime",
      header: "Preferred Date & Time",
      cell: ({ row }) => {
        const raw = row.original.preferred_datetime;
        return new Date(raw).toLocaleString();
      },
      enableSorting: false,
    },
    {
      accessorKey: "action",
      header: "Action",
      cell: ({ row }) => {
        const appointment = row.original;

        return (
          <div className="flex gap-2">
            <EditDialogForm
              title="Appointment"
              description="Update appointment details."
              fields={[
                { name: "name", label: "Name", required: true, type: "text" },
                { name: "email", label: "Email", required: true, type: "email" },
                { name: "phone", label: "Phone", required: true, type: "text" },
                { name: "health_concern", label: "Health Concern", required: true, type: "text" },
                { name: "preferred_datetime", label: "Preferred Date & Time", required: true, type: "datetime-local" },
              ]}
              initialValues={appointment}
              validationSchema={appointmentSchema}

              onSubmit={async (updated) => {
                try {
                  const formatted = {
                    ...updated,
                    preferred_datetime: updated.preferred_datetime.replace("T", " "),
                  };
                  await appointmentsService.updateAppointment(appointment.id, formatted);

                  setAppointments((prev) =>
                    prev.map((item) =>
                      item.id === appointment.id ? { ...item, ...updated } : item
                    )
                  );
                } catch (error) {
                  console.error("Update error:", error);
                }
              }}
            />
            <DeleteDialog
                item={appointment}
                itemName="Appointment"
                onDelete={async (item) => {
                try {
                  await appointmentsService.deleteAppointment(item.id);
                  setAppointments((prev) => prev.filter((c) => c.id !== item.id));
                } catch (error) {
                  console.error("Failed to delete appointment:", error);
                }
              }}
            />
          </div>
        );
      },
    },
  ];

  const fetchAppointments = useCallback(
    async (page = 1, size = 10) => {
      setLoading(true);
      try {
        const response = await httpService.getRequest({
          url: "/admin/appointments",
          config: {
            auth: true,
            params: {
              page,
              per_page: size,
            },
          },
        });
        if (response?.data) {
          setAppointments(response.data.data);
          setCurrentPage(response.data.meta.current_page);
          setTotalItems(response.data.meta.total);
        }
      } catch (error) {
        toast.error("Failed to fetch appointments");
        console.error("Failed to fetch appointments:", error);
      } finally {
        setLoading(false);
      }
    },
    [httpService]
  );

  useEffect(() => {
    fetchAppointments(currentPage, pageSize);
  }, [fetchAppointments, currentPage, pageSize]);

  return (
    <div className="w-full">
      <Card className="rounded-2xl border bg-background shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl font-semibold">Appointments</CardTitle>
          <CardDescription className="text-muted-foreground">
            View and manage upcoming appointments booked by patients.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-0">
          <DataTable
            columns={columns}
            data={appointments}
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
  );
}
