import { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, AlertTriangle } from 'lucide-react';

export default function NonRegisteredBoatsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const boats = [
    { id: '1', name: 'Bangka Unknown 1', operator: 'Unknown', lastSeen: '2026-01-30', location: 'Talim Island' },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Non-Registered Boats</h1>
        <p className="text-gray-600 mt-2">Track unregistered vessels for compliance</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                Unregistered Vessels
              </CardTitle>
              <CardDescription>{boats.length} boats require registration</CardDescription>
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
                <TableHead>Last Seen</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {boats.map((boat) => (
                <TableRow key={boat.id}>
                  <TableCell className="font-medium">{boat.name}</TableCell>
                  <TableCell>{boat.operator}</TableCell>
                  <TableCell>{boat.lastSeen}</TableCell>
                  <TableCell>{boat.location}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">Register</Button>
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
