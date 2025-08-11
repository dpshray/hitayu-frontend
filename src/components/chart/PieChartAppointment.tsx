"use client";

import React, { useEffect, useState } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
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
  ChartTooltipContent,
} from "@/components/ui/chart";
import HttpServices from "@/service/http.service";

type PieChartData = {
  browser: string;   
  visitors: number; 
  fill: string;     
};

const chartConfig: ChartConfig = {
  total: {
    label: "Total Visitors",
  },
};

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)",
  "var(--chart-7)",
  "var(--chart-8)",
];

export function PieChartDashboard() {
  const [data, setData] = useState<PieChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const httpService = React.useMemo(() => new HttpServices(), []);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await httpService.getRequest({
          url: "/piechart",
          config: { auth: true },
        });

        const transformed = response.data.map((item: any, index: number) => ({
          browser: item.year.toString(),
          visitors: item.total,
          fill: COLORS[index % COLORS.length],
        }));

        setData(transformed);
      } catch (error) {
        console.error("Failed to fetch pie chart data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [httpService]);

  if (loading) {
    return (
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>Pie Chart</CardTitle>
          <CardDescription>Annual appointment distribution by year</CardDescription>
        </CardHeader>
        <CardContent className="text-center text-muted-foreground">
          <div>Loading...</div>
        </CardContent>
      </Card>
    );
  }

  if (data.length === 0) {
    return (
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>Pie Chart</CardTitle>
          <CardDescription>Annual appointment distribution by year</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0 flex justify-center items-center">
          <div>No data available</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Pie Chart</CardTitle>
        <CardDescription>Annual appointment distribution by year</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[285px]">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Tooltip content={<ChartTooltipContent hideLabel />} cursor={false} />
                    <Pie
                    data={data}
                    dataKey="visitors"
                    nameKey="browser"
                    cx="50%"
                    cy="50%"
                    outerRadius="90%" 
                    fill="var(--chart-1)"
                    label
                    >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                    </Pie>
                    <Legend
                    layout="vertical"
                    verticalAlign="top"
                    align="right"
                    formatter={(value) => `Year ${value}`}
                    />
                </PieChart>
            </ResponsiveContainer>

        </ChartContainer>
      </CardContent>
    </Card>
  );
}
