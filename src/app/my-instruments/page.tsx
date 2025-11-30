'use client';

import {
  AlertTriangle,
  CheckCircle2,
  MoreHorizontal,
  PlusCircle,
  SlidersHorizontal,
  Upload,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { instruments as initialInstruments } from '@/lib/data';
import type { Instrument } from '@/lib/data';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import React, { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';

const statusIcons = {
  active: <CheckCircle2 className="h-4 w-4 text-green-500" />,
  due: <AlertTriangle className="h-4 w-4 text-yellow-500" />,
  expired: <XCircle className="h-4 w-4 text-red-500" />,
};

type InstrumentFormValues = {
    name: string;
    serialNumber: string;
    location: string;
    calibrationRange: string;
};

export default function MyInstrumentsPage() {
  const [instruments, setInstruments] = useState<Instrument[]>(initialInstruments);
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedInstrument, setSelectedInstrument] = useState<Instrument | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<InstrumentFormValues>();

  useEffect(() => {
    if (selectedInstrument) {
      setValue('name', selectedInstrument.name);
      setValue('serialNumber', selectedInstrument.serialNumber);
      setValue('location', selectedInstrument.location);
      setValue('calibrationRange', selectedInstrument.calibrationRange);
    } else {
      reset({ name: '', serialNumber: '', location: '', calibrationRange: '' });
    }
  }, [selectedInstrument, setValue, reset]);

  const totalInstruments = instruments.length;
  const activeInstruments = instruments.filter(
    (i) => i.status === 'active'
  ).length;
  const dueInstruments = instruments.filter((i) => i.status === 'due').length;
  const expiredInstruments = instruments.filter(
    (i) => i.status === 'expired'
  ).length;
  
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


  const handleAddInstrument: SubmitHandler<InstrumentFormValues> = (data) => {
    const newInstrument: Instrument = {
        id: (instruments.length + 1).toString(),
        ...data,
        lastCalibrated: new Date().toISOString().split('T')[0],
        nextDueDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
        status: 'active',
    };
    setInstruments([...instruments, newInstrument]);
    reset();
    setAddDialogOpen(false);
  };
  
  const handleEditClick = (instrument: Instrument) => {
    setSelectedInstrument(instrument);
    setEditDialogOpen(true);
  };

  const handleUpdateInstrument: SubmitHandler<InstrumentFormValues> = (data) => {
    if (!selectedInstrument) return;

    setInstruments(instruments.map(instrument => 
        instrument.id === selectedInstrument.id ? { ...instrument, ...data } : instrument
    ));
    setEditDialogOpen(false);
    setSelectedInstrument(null);
  };

  const handleDeleteInstrument = (id: string) => {
    setInstruments(instruments.filter(instrument => instrument.id !== id));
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
              All managed instruments
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeInstruments}</div>
            <p className="text-xs text-muted-foreground">
              Calibrated and in-date
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nearing Expiry</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dueInstruments}</div>
            <p className="text-xs text-muted-foreground">
              Due for calibration soon
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expiredInstruments}</div>
            <p className="text-xs text-muted-foreground">
              Calibration overdue
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
        <Card className="col-span-1 md:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-headline">My Instruments</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Manage your company's instrument inventory.
                </p>
              </div>
              <div className="flex gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline" className="gap-1">
                      <Upload className="h-3.5 w-3.5" />
                      <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Import
                      </span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Import Instruments from CSV</DialogTitle>
                      <DialogDescription>
                        Select a CSV file to upload. The file should have columns for: Name, Serial Number, Location, and Calibration Range.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="csv-file" className="text-right">
                          CSV File
                        </Label>
                        <Input id="csv-file" type="file" className="col-span-3" accept=".csv" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit">Upload and Import</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gap-1" onClick={() => reset()}>
                      <PlusCircle className="h-3.5 w-3.5" />
                      <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Add Instrument
                      </span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <form onSubmit={handleSubmit(handleAddInstrument)}>
                        <DialogHeader>
                        <DialogTitle>Add New Instrument</DialogTitle>
                        <DialogDescription>
                            Enter the details of the new instrument below.
                        </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                            Name
                            </Label>
                            <Input id="name" className="col-span-3" placeholder="Digital Multimeter" {...register("name", { required: true })}/>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="serialNumber" className="text-right">
                            Serial Number
                            </Label>
                            <Input id="serialNumber" className="col-span-3" placeholder="DM-2024-123" {...register("serialNumber", { required: true })}/>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="location" className="text-right">
                            Location
                            </Label>
                            <Input id="location" className="col-span-3" placeholder="Lab A" {...register("location", { required: true })}/>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="calibrationRange" className="text-right">
                            Calib. Range
                            </Label>
                            <Input id="calibrationRange" className="col-span-3" placeholder="0-1000V" {...register("calibrationRange", { required: true })}/>
                        </div>
                        </div>
                        <DialogFooter>
                        <Button type="submit">Save Instrument</Button>
                        </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Status</TableHead>
                  <TableHead>Instrument</TableHead>
                  <TableHead>Serial Number</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Calibration Range</TableHead>
                  <TableHead>Last Calibrated</TableHead>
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
                    <TableCell>{instrument.serialNumber}</TableCell>
                    <TableCell>{instrument.location}</TableCell>
                    <TableCell>{instrument.calibrationRange}</TableCell>
                    <TableCell>{instrument.lastCalibrated}</TableCell>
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
                          <DropdownMenuItem onClick={() => handleEditClick(instrument)}>View/Edit</DropdownMenuItem>
                          <DropdownMenuItem>Calibration History</DropdownMenuItem>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                    Delete
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the instrument
                                    and remove its data from our servers.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteInstrument(instrument.id)}>
                                    Continue
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <Dialog open={isEditDialogOpen} onOpenChange={(isOpen) => {
        setEditDialogOpen(isOpen);
        if (!isOpen) {
          setSelectedInstrument(null);
        }
      }}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleSubmit(handleUpdateInstrument)}>
              <DialogHeader>
              <DialogTitle>Edit Instrument</DialogTitle>
              <DialogDescription>
                  Update the details of the instrument below.
              </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-name" className="text-right">
                  Name
                  </Label>
                  <Input id="edit-name" className="col-span-3" {...register("name", { required: true })}/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-serialNumber" className="text-right">
                  Serial Number
                  </Label>
                  <Input id="edit-serialNumber" className="col-span-3" {...register("serialNumber", { required: true })}/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-location" className="text-right">
                  Location
                  </Label>
                  <Input id="edit-location" className="col-span-3" {...register("location", { required: true })}/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-calibrationRange" className="text-right">
                  Calib. Range
                  </Label>
                  <Input id="edit-calibrationRange" className="col-span-3" {...register("calibrationRange", { required: true })}/>
              </div>
              </div>
              <DialogFooter>
              <Button type="submit">Save Changes</Button>
              </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
