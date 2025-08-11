"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import HttpServices from "@/service/http.service";

type Appointment = {
  created_at?: string;
};

type Contact = {
  created_at?: string;
};

type ChartPoint = {
  date: string;
  appointments: number;
  contacts: number;
};

const chartConfig = {
  appointments: {
    label: "Appointments",
    color: "var(--chart-1)",
  },
  contacts: {
    label: "Contacts",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

async function fetchAllPaginatedData(baseUrl: string, httpService: HttpServices): Promise<any[]> {
  let page = 1;
  let allData: any[] = [];
  let hasNext = true;
  const size = 100

  while (hasNext) {
    const response = await httpService.getRequest({
      url: baseUrl,
      config: {
        auth: true,
        params: {
          page,
          per_page: size,
        },
      },
    });

    const pageData = response.data.data;

    if (Array.isArray(pageData)) {
      allData = [...allData, ...pageData];
    }

    const currentPage = response.data.meta?.current_page;
    const lastPage = response.data.meta?.last_page;
    hasNext = currentPage < lastPage;
    page += 1;
  }

  return allData;
}


export function LineChartDashboard() {
  const [chartData, setChartData] = React.useState<ChartPoint[]>([]);
  const [timeRange, setTimeRange] = React.useState("90d");
  const [loading, setLoading] = React.useState(true);
  const httpService = React.useMemo(() => new HttpServices(), []);

  React.useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [appointments, contacts] = await Promise.all([
          fetchAllPaginatedData("/admin/appointments", httpService),
          fetchAllPaginatedData("/admin/contacts", httpService),
        ]);


        const dateMap: Record<string, ChartPoint> = {};

        for (const appt of appointments as Appointment[]) {
          const rawDate = appt.created_at;
          if (!rawDate) continue;
          const date = new Date(rawDate).toISOString().slice(0, 10);
          if (!dateMap[date]) {
            dateMap[date] = { date, appointments: 0, contacts: 0 };
          }
          dateMap[date].appointments += 1;
        }

        for (const contact of contacts as Contact[]) {
          const rawDate = contact.created_at;
          if (!rawDate) continue;
          const date = new Date(rawDate).toISOString().slice(0, 10);
          if (!dateMap[date]) {
            dateMap[date] = { date, appointments: 0, contacts: 0 };
          }
          dateMap[date].contacts += 1;
        }

        const sorted = Object.values(dateMap).sort((a, b) =>
          a.date.localeCompare(b.date)
        );

        setChartData(sorted);
      } catch (error) {
        console.error("Error fetching chart data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [httpService]);

  const filteredData = React.useMemo(() => {
    const now = new Date();
    const start = new Date();
    start.setDate(
      now.getDate() - (timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : 90)
    );

    return chartData.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate >= start && itemDate <= now;
    });
  }, [chartData, timeRange]);

if (loading)
    return (
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>Appointments & Contacts</CardTitle>
          <CardDescription>Shows totals for selected time range</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0 flex justify-center items-center">
          <div>No data available</div>
        </CardContent>
      </Card>
    );
  return (
    <Card className="pt-0">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1">
          <CardTitle>Appointments & Contacts</CardTitle>
          <CardDescription>
            Shows totals for selected time range
          </CardDescription>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="hidden w-[160px] rounded-lg sm:ml-auto sm:flex">
            <SelectValue placeholder="Last 30 days" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="90d">Last 3 months</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillAppointments" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-appointments)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-appointments)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillContacts" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-contacts)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-contacts)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(val) =>
                new Date(val).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(val) =>
                    new Date(val).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="appointments"
              type="natural"
              fill="url(#fillAppointments)"
              stroke="var(--color-appointments)"
              stackId="a"
            />
            <Area
              dataKey="contacts"
              type="natural"
              fill="url(#fillContacts)"
              stroke="var(--color-contacts)"
              stackId="a"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
