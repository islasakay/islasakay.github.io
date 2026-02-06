import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell, Info } from 'lucide-react';

export default function SystemUpdatesPage() {
  const updates = [
    { id: '1', version: 'v1.2.0', title: 'New Booking Features', description: 'Added cargo booking and improved search', date: '2026-01-30', type: 'feature' },
    { id: '2', version: 'v1.1.5', title: 'Bug Fixes', description: 'Fixed payment verification issues', date: '2026-01-25', type: 'fix' },
    { id: '3', version: 'v1.1.0', title: 'Performance Improvements', description: 'Faster page load times and better caching', date: '2026-01-20', type: 'improvement' },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">System Updates</h1>
        <p className="text-gray-600 mt-2">Platform updates and release notes</p>
      </div>

      <div className="space-y-4">
        {updates.map((update) => (
          <Card key={update.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-blue-600" />
                  {update.title}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{update.version}</Badge>
                  <Badge variant={
                    update.type === 'feature' ? 'default' :
                    update.type === 'fix' ? 'destructive' : 'secondary'
                  }>
                    {update.type}
                  </Badge>
                </div>
              </div>
              <CardDescription>{update.date}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{update.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6 bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-blue-600" />
            Current Version
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-blue-600">v1.2.0</p>
          <p className="text-sm text-gray-600 mt-2">Last updated: January 30, 2026</p>
        </CardContent>
      </Card>
    </Layout>
  );
}
