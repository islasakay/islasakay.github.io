import { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, Ship, CheckCircle } from 'lucide-react';

export default function RegisteredBoatsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const boats = [
    { id: '1', name: 'Bangka 001', operator: 'Juan Cruz', capacity: 20, registration: 'REG-2026-001', status: 'active' },
    { id: '2', name: 'Bangka 002', operator: 'Maria Santos', capacity: 15, registration: 'REG-2026-002', status: 'active' },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Registered Boats</h1>
        <p className="text-gray-600 mt-2">Manage officially registered vessels</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Registered Vessels
              </CardTitle>
              <CardDescription>{boats.length} registered boats</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search boats..."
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
                <TableHead>Boat Name</TableHead>
                <TableHead>Operator</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Registration</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {boats.map((boat) => (
                <TableRow key={boat.id}>
                  <TableCell className="font-medium">{boat.name}</TableCell>
                  <TableCell>{boat.operator}</TableCell>
                  <TableCell>{boat.capacity} passengers</TableCell>
                  <TableCell>{boat.registration}</TableCell>
                  <TableCell>
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      {boat.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">View Details</Button>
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
