import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield } from 'lucide-react';

export default function CoastGuardPage() {
  const updates = [
    { id: '1', title: 'Marine Safety Inspection', message: 'All vessels must complete safety inspection by Feb 15', date: '2026-01-30', priority: 'high' },
    { id: '2', title: 'New Maritime Regulation', message: 'Updated life vest requirements effective March 1', date: '2026-01-28', priority: 'medium' },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Coast Guard Updates</h1>
        <p className="text-gray-600 mt-2">Philippine Coast Guard Binangonan announcements</p>
      </div>

      <div className="space-y-4">
        {updates.map((update) => (
          <Card key={update.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  {update.title}
                </CardTitle>
                <Badge variant={update.priority === 'high' ? 'destructive' : 'secondary'}>
                  {update.priority} priority
                </Badge>
              </div>
              <CardDescription>{update.date}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{update.message}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Contact Philippine Coast Guard Binangonan</CardTitle>
          <CardDescription>Emergency and general inquiries</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-gray-700"><strong>Hotline:</strong> (02) 1234-5678</p>
            <p className="text-gray-700"><strong>Email:</strong> pcg.binangonan@coastguard.gov.ph</p>
            <p className="text-gray-700"><strong>Office Hours:</strong> Mon-Fri, 8:00 AM - 5:00 PM</p>
          </div>
        </CardContent>
      </Card>
    </Layout>
  );
}
