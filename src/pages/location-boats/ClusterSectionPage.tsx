import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Anchor } from 'lucide-react';

export default function ClusterSectionPage() {
  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Cluster Section</h1>
        <p className="text-gray-600 mt-2">Manage vessel clusters and groups</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Clusters</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">4</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Vessels in Clusters</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">18</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Active Clusters</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">3</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cluster Management</CardTitle>
          <CardDescription>Organize vessels into operational clusters</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">Cluster management features coming soon...</p>
        </CardContent>
      </Card>
    </Layout>
  );
}
