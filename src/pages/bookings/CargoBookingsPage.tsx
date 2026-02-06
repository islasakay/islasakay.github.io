import { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';

export default function CargoBookingsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const bookings = [
    { id: '1', sender: 'ABC Trading', cargo: 'Construction Materials', weight: '500kg', destination: 'Talim Island', status: 'in-transit' },
    { id: '2', sender: 'XYZ Corp', cargo: 'Food Supplies', weight: '200kg', destination: 'Binangonan', status: 'delivered' },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Cargo Bookings</h1>
        <p className="text-gray-600 mt-2">Manage cargo shipments and deliveries</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>All Cargo Shipments</CardTitle>
              <CardDescription>{bookings.length} active shipments</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search cargo..."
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
                <TableHead>Sender</TableHead>
                <TableHead>Cargo Type</TableHead>
                <TableHead>Weight</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.sender}</TableCell>
                  <TableCell>{booking.cargo}</TableCell>
                  <TableCell>{booking.weight}</TableCell>
                  <TableCell>{booking.destination}</TableCell>
                  <TableCell>
                    <Badge variant={booking.status === 'delivered' ? 'default' : 'secondary'}>
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">View</Button>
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
