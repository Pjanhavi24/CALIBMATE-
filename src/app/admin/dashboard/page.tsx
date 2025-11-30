'use client';

import {
  AlertTriangle,
  CheckCircle2,
  MoreHorizontal,
  SlidersHorizontal,
  Users,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { instruments as initialInstruments } from '@/lib/data';
import type { Instrument } from '@/lib/data';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import React, { useState } from 'react';

const statusIcons = {
  active: <CheckCircle2 className="h-4 w-4 text-green-500" />,
  due: <AlertTriangle className="h-4 w-4 text-yellow-500" />,
  expired: <XCircle className="h-4 w-4 text-red-500" />,
};

export default function AdminDashboardPage() {
  const [instruments] = useState<Instrument[]>(initialInstruments);

  const totalInstruments = instruments.length;
  const activeInstruments = instruments.filter(
    (i) => i.status === 'active'
  ).length;
  const dueInstruments = instruments.filter((i) => i.status === 'due').length;
  const expiredInstruments = instruments.filter(
    (i) => i.status === 'expired'
  ).length;

  const totalClients = 5; // Mock data for now
  
  const chartData = [
    { name: 'Active', value: activeInstruments, fill: 'var(--color-active)' },
    { name: 'Due', value: dueInstruments, fill: 'var(--color-due)' },
    { name: 'Expired', value: expiredInstruments, fill: 'var(--color-expired)' },
  ];

  const chartConfig = {
    value: {
      label: 'Instruments',
    },
    active: {
      label: 'Active',
      color: 'hsl(var(--chart-1))',
    },
    due: {
      label: 'Due',
      color: 'hsl(var(--chart-2))',
    },
    expired: {
      label: 'Expired',
      color: 'hsl(var(--chart-5))',
    },
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Instruments
            </CardTitle>
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInstruments}</div>
            <p className="text-xs text-muted-foreground">
              Across all clients
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{totalClients}</div>
            <p className="text-xs text-muted-foreground">
              Currently on the platform
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calibration Due</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dueInstruments}</div>
            <p className="text-xs text-muted-foreground">
              Instruments nearing expiry
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expiredInstruments}</div>
            <p className="text-xs text-muted-foreground">
              Instruments with expired calibration
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
        <Card className="col-span-1 md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-headline">All Instruments</CardTitle>
                <p className="text-sm text-muted-foreground">
                  An overview of all instruments from all clients.
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Status</TableHead>
                  <TableHead>Instrument</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Serial Number</TableHead>
                  <TableHead>Next Due</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {instruments.map((instrument) => (
                  <TableRow key={instrument.id}>
                    <TableCell>{statusIcons[instrument.status]}</TableCell>
                    <TableCell className="font-medium">
                      {instrument.name}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{instrument.id === '1' || instrument.id === '4' ? 'Acme Inc.' : 'Stark Industries'}</Badge>
                    </TableCell>
                    <TableCell>{instrument.serialNumber}</TableCell>
                    <TableCell>{instrument.nextDueDate}</TableCell>
                    <TableCell>
                       <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>View Client</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="font-headline">Status Overview</CardTitle>
            <CardDescription>
              A visual breakdown of instrument statuses across all clients.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <BarChart accessibilityLayer data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'hsla(var(--muted))' }}
                  content={<ChartTooltipContent />}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
