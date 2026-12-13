'use client';

import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';
import { useState } from 'react';

import { ChartContainer, type ChartConfig } from '~/components/ui/chart';

export const description = 'An interactive area chart';

const priceDistribution = [
  { priceRange: '$0 - $150', count: 5 }, // Bukit rendah
  { priceRange: '$150 - $300', count: 25 }, // Bukit mulai naik
  { priceRange: '$300 - $450', count: 80 }, // Puncak bukit 1 (banyak produk)
  { priceRange: '$450 - $600', count: 45 }, // Agak turun
  { priceRange: '$600 - $800', count: 90 }, // Puncak bukit 2
  { priceRange: '$800+', count: 12 }, // Bukit turun landai
];

const chartConfig = {
  product_price: {
    label: 'price',
  },
  max: {
    label: 'Max Price',
    color: 'var(--chart-1)',
  },
  min: {
    label: 'Min Price',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig;

export default function PriceRangeChart() {
  const [priceRange, setPriceRange] = useState([20, 1130]);
  return (
    <ChartContainer
      config={chartConfig}
      className="aspect-auto h-[150px] w-full"
    >
      <AreaChart data={priceDistribution}>
        <defs>
          <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.5} />
            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <Area
          type="monotone"
          dataKey="count"
          stroke="#8b5cf6"
          strokeWidth={2}
          fill="url(#purpleGradient)"
        />
      </AreaChart>
    </ChartContainer>
  );
}
