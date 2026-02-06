import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Cloud, AlertTriangle } from 'lucide-react';

export default function WeatherAlertsPage() {
  const alerts = [
    { id: '1', type: 'Warning', message: 'Strong winds expected this afternoon', severity: 'high', time: '2 hours ago' },
    { id: '2', type: 'Advisory', message: 'Moderate waves in coastal areas', severity: 'medium', time: '5 hours ago' },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Weather Alerts</h1>
        <p className="text-gray-600 mt-2">Weather warnings and marine advisories</p>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card key={alert.id} className={alert.severity === 'high' ? 'border-red-300 bg-red-50' : 'border-orange-300 bg-orange-50'}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  {alert.severity === 'high' ? (
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                  ) : (
                    <Cloud className="h-5 w-5 text-orange-600" />
                  )}
                  {alert.type}
                </CardTitle>
                <Badge variant={alert.severity === 'high' ? 'destructive' : 'secondary'}>
                  {alert.severity}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-medium mb-2">{alert.message}</p>
              <p className="text-sm text-gray-500">{alert.time}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Current Weather Conditions</CardTitle>
          <CardDescription>Real-time weather data</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">Weather integration coming soon...</p>
        </CardContent>
      </Card>
    </Layout>
  );
}
