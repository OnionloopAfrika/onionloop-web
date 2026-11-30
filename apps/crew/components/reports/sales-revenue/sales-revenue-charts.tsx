"use client";

import { useSyncExternalStore } from "react";
import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import TrendChart, {
  type ChartDataPoint,
} from "@/components/ui/charts/trend-chart";
import Card from "@/components/card";

const revenueTrend: ChartDataPoint[] = [
  { label: "Mon", revenue: 1000000 },
  { label: "Tue", revenue: 1350000 },
  { label: "Wed", revenue: 1050000 },
  { label: "Thu", revenue: 1500000 },
  { label: "Fri", revenue: 1000000 },
  { label: "Sat", revenue: 1100000 },
  { label: "Sun", revenue: 2400000 },
];

const salesByHour = [
  { period: "12AM – 3AM", value: 200000, amount: "+₦4,600.00" },
  { period: "12AM – 3AM", value: 300000, amount: "+₦4,600.00" },
  { period: "12AM – 3AM", value: 780000, amount: "+₦4,600.00" },
  { period: "12AM – 3AM", value: 600000, amount: "+₦4,600.00" },
  { period: "12AM – 3AM", value: 470000, amount: "+₦4,600.00" },
  { period: "12AM – 3AM", value: 390000, amount: "+₦4,600.00" },
];

const formatRevenueTick = (value: number) => {
  if (value === 0) return "0";
  if (value >= 1000000) {
    return `${Number((value / 1000000).toFixed(1))}M`;
  }
  return `${value / 1000}k`;
};

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function useChartMounted() {
  return useSyncExternalStore(
    subscribeToNothing,
    getClientSnapshot,
    getServerSnapshot,
  );
}

export function SalesRevenueTrendsChart() {
  return (
    <TrendChart
      title="Sales & Revenue Trends"
      titleClassName="text-[14px] font-[600] uppercase text-[#04907E]"
      data={revenueTrend}
      series={[
        {
          dataKey: "revenue",
          name: "Revenue",
          color: "#009B86",
          showArea: true,
        },
      ]}
      height={346}
      yAxisTicks={[0, 600000, 1200000, 1800000]}
      yAxisDomain={[0, 2400000]}
      yAxisTickFormatter={formatRevenueTick}
      showAllXAxisTicks
      showLegend={false}
    />
  );
}

export function SalesByHourChart() {
  const isMounted = useChartMounted();

  return (
    <Card className="rounded-[12px]  p-[24px] ">
      <h2 className="mb-[16px] text-[14px] font-[600] uppercase text-[#04907E]">
        Sales by Hour
      </h2>
      <div className="h-[240px] w-full">
        {isMounted && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={salesByHour}
              layout="vertical"
              margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
              barCategoryGap="28%"
            >
              <XAxis
                type="number"
                domain={[0, 1000000]}
                ticks={[0, 400000, 800000]}
                tickFormatter={formatRevenueTick}
                axisLine={{ stroke: "#E5E7EB" }}
                tickLine={false}
                tick={{ fill: "#6C6C6C", fontSize: 12 }}
              />
              <YAxis
                type="category"
                dataKey="period"
                width={105}
                dx={-30}
                axisLine={{ stroke: "#E5E7EB" }}
                tickLine={false}
                tick={{ fill: "#6C6C6C", fontSize: 12 }}
              />
              <Bar dataKey="value" barSize={16}>
                {salesByHour.map((item, index) => (
                  <Cell
                    key={`${item.period}-${index}`}
                    fill={index === 2 ? "#009B86" : "#B5E3C4"}
                  />
                ))}
                <LabelList
                  dataKey="amount"
                  content={(props) => {
                    const { viewBox, parentViewBox } = props;
                    if (
                      !viewBox ||
                      !parentViewBox ||
                      !("x" in viewBox) ||
                      !("y" in viewBox) ||
                      !("height" in viewBox) ||
                      !("x" in parentViewBox) ||
                      !("width" in parentViewBox)
                    ) {
                      return null;
                    }

                    return (
                      <text
                        x={parentViewBox.x + parentViewBox.width - 2}
                        y={viewBox.y + viewBox.height / 2}
                        fill="#04802E"
                        fontSize={12}
                        textAnchor="end"
                        dominantBaseline="middle"
                      >
                        {props.value}
                      </text>
                    );
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}
