import { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, MapPin, Plus } from 'lucide-react';

export default function BarangayPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const barangays = [
    { id: '1', name: 'Talim Island', zone: 'Zone 1', population: 2500, boats: 8 },
    { id: '2', name: 'Binangonan Port', zone: 'Zone 2', population: 3200, boats: 12 },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Barangay Management</h1>
            <p className="text-gray-600 mt-2">Manage locations and service areas</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Barangay
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>All Barangays</CardTitle>
              <CardDescription>{barangays.length} registered locations</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search barangays..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Barangay Name</TableHead>
                <TableHead>Zone</TableHead>
                <TableHead>Population</TableHead>
                <TableHead>Registered Boats</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {barangays.map((barangay) => (
                <TableRow key={barangay.id}>
                  <TableCell className="font-medium">{barangay.name}</TableCell>
                  <TableCell>{barangay.zone}</TableCell>
                  <TableCell>{barangay.population.toLocaleString()}</TableCell>
                  <TableCell>{barangay.boats} boats</TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">Edit</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Layout>
  );
}
