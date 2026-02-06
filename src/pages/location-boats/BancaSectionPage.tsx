import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Ship } from 'lucide-react';

export default function BancaSectionPage() {
  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Banca Section</h1>
        <p className="text-gray-600 mt-2">Manage banca vessels and operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Bancas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">12</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Active Today</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">8</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Under Maintenance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">2</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Banca Fleet Overview</CardTitle>
          <CardDescription>Manage your banca vessel fleet</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">Banca management features coming soon...</p>
        </CardContent>
      </Card>
    </Layout>
  );
}
