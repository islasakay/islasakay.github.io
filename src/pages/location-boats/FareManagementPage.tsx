import { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, DollarSign, Plus } from 'lucide-react';

export default function FareManagementPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const fares = [
    { id: '1', route: 'Binangonan → Talim Island', distance: '5 km', fare: '₱50', type: 'Regular' },
    { id: '2', route: 'Talim Island → Binangonan', distance: '5 km', fare: '₱50', type: 'Regular' },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Fare Management</h1>
            <p className="text-gray-600 mt-2">Configure route pricing and fare structures</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Fare
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Fare Structure</CardTitle>
              <CardDescription>{fares.length} active routes</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search routes..."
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
                <TableHead>Route</TableHead>
                <TableHead>Distance</TableHead>
                <TableHead>Fare</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fares.map((fare) => (
                <TableRow key={fare.id}>
                  <TableCell className="font-medium">{fare.route}</TableCell>
                  <TableCell>{fare.distance}</TableCell>
                  <TableCell className="text-green-600 font-bold">{fare.fare}</TableCell>
                  <TableCell>{fare.type}</TableCell>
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
