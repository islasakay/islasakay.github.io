import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info, Ship } from 'lucide-react';

export default function AboutPage() {
  return (
    <Layout className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">About Isla Sakay</h1>
        <p className="text-gray-600 mt-2">Learn about our transportation system</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              System Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Application Name</p>
              <p className="font-semibold text-lg">Isla Sakay Transportation System</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Version</p>
              <p className="font-semibold">v1.2.0</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Last Updated</p>
              <p className="font-semibold">January 31, 2026</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Ship className="h-5 w-5" />
              Mission & Vision
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-semibold text-gray-900 mb-2">Mission</p>
              <p className="text-gray-700">
                To provide reliable, safe, and efficient maritime transportation services 
                connecting island communities in Binangonan and surrounding areas.
              </p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-2">Vision</p>
              <p className="text-gray-700">
                To become the leading digital platform for island transportation management, 
                ensuring seamless connectivity and enhanced safety for all passengers and cargo.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Key Features</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Real-time booking management for passengers and cargo</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Comprehensive vessel and operator registration system</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Secure payment processing and verification</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Weather alerts and coast guard integration</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Advanced analytics and reporting tools</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
