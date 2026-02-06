import { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, Shield } from 'lucide-react';

export default function CodingBoatsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const boats = [
    { id: '1', name: 'Bangka 003', operator: 'Pedro Reyes', codingDay: 'Monday', plateNumber: 'BG-123', status: 'compliant' },
    { id: '2', name: 'Bangka 004', operator: 'Ana Lopez', codingDay: 'Wednesday', plateNumber: 'BG-456', status: 'compliant' },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Coding Boats</h1>
        <p className="text-gray-600 mt-2">Manage boat coding schedules and compliance</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Boat Coding Schedule
              </CardTitle>
              <CardDescription>{boats.length} boats registered for coding</CardDescription>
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
                <TableHead>Plate Number</TableHead>
                <TableHead>Coding Day</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {boats.map((boat) => (
                <TableRow key={boat.id}>
                  <TableCell className="font-medium">{boat.name}</TableCell>
                  <TableCell>{boat.operator}</TableCell>
                  <TableCell>{boat.plateNumber}</TableCell>
                  <TableCell>{boat.codingDay}</TableCell>
                  <TableCell>
                    <Badge variant="default">{boat.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">Edit Schedule</Button>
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
