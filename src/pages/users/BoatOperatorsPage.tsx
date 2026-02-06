import { useState } from 'react';
import Layout from '@/components/Layout';
import { EmptyState } from '@/components/EmptyState';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, Plus, Ship } from 'lucide-react';

export default function BoatOperatorsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Empty array for demonstration - replace with actual data
  const operators: any[] = [];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Boat Operators</h1>
            <p className="text-gray-600 mt-2">Manage boat operator accounts and licenses</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Operator
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>All Operators</CardTitle>
              <CardDescription>{operators.length} registered operators</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search operators..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {operators.length === 0 ? (
            <EmptyState
              icon={Ship}
              title="No Boat Operators Yet"
              description="Start by adding your first boat operator to the system. You can manage their licenses, boats, and contact information."
              action={{
                label: "Add First Operator",
                onClick: () => console.log("Add operator clicked")
              }}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>License</TableHead>
                  <TableHead>Boats</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {operators.map((operator) => (
                  <TableRow key={operator.id}>
                    <TableCell className="font-medium">{operator.name}</TableCell>
                    <TableCell>{operator.license}</TableCell>
                    <TableCell>{operator.boats} boats</TableCell>
                    <TableCell>{operator.contact}</TableCell>
                    <TableCell>
                      <Badge variant="default">{operator.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </Layout>
  );
}