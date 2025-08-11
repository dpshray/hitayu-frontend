"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import blogService from "@/service/blog.service";
import allService from "@/service/Service";
import { CalendarIcon, FileTextIcon, PhoneIcon } from "lucide-react";
import { LineChartDashboard } from "@/components/chart/LineChartDashboard";
import { PieChartDashboard } from "@/components/chart/PieChartAppointment";

const stats = [
  {
    id: "blogs",
    title: "Total Blogs",
    icon: FileTextIcon,
    countKey: "blogCount",
  },
  {
    id: "appointments",
    title: "Total Appointments",
    icon: CalendarIcon,
    countKey: "appointmentCount",
  },
  {
    id: "contacts",
    title: "Total Contacts",
    icon: PhoneIcon,
    countKey: "contactCount",
  },
];

export default function AdminDashboard() {
  const [blogCount, setBlogCount] = useState<number | null>(null);
  const [appointmentCount, setAppointmentCount] = useState<number | null>(null);
  const [contactCount, setContactCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      setLoading(true);
      try {
        const [blogsRes, appointmentsRes, contactsRes] =
          await Promise.allSettled([
            blogService.getBlogs(),
            allService.getRequest({
              url: "/admin/appointments",
              config: { auth: true },
            }),
            allService.getRequest({
              url: "/admin/contacts",
              config: { auth: true },
            }),
          ]);
        if (blogsRes.status === "fulfilled") {
          setBlogCount(blogsRes.value?.data?.meta?.total || 0);
        } else {
          console.error("Blog fetch error:", blogsRes.reason);
          setBlogCount(0);
        }

        if (appointmentsRes.status === "fulfilled") {
          setAppointmentCount(appointmentsRes.value?.data?.meta?.total || 0);
        } else {
          console.error("Appointments fetch error:", appointmentsRes.reason);
          setAppointmentCount(0);
        }

        if (contactsRes.status === "fulfilled") {
          setContactCount(contactsRes.value?.data?.meta?.total || 0);
        } else {
          console.error("Contacts fetch error:", contactsRes.reason);
          setContactCount(0);
        }
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div className="p-6 space-y-6 bg-muted h-full">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map(({ id, title, icon: Icon, countKey }) => (
          <Card key={id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon className="w-5 h-5 text-muted-foreground" />
                <CardTitle>{title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-8 rounded-full" />
              ) : (
                <p className="text-2xl font-semibold">
                  {{
                    blogCount,
                    appointmentCount,
                    contactCount,
                  }[countKey] ?? 0}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-4 lg:flex-row">
        <div className="w-full lg:w-3/5 h-full">
          <LineChartDashboard />
        </div>
        <div className="w-full lg:w-2/5 h-full">
          <PieChartDashboard />
        </div>
      </div>
    </div>
  );
}
