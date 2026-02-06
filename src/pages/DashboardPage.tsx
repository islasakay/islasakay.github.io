import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useBookingStore, useBoatStore, useNotificationStore } from '@/stores';
import { observer } from 'mobx-react-lite';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatCardSkeleton } from '@/components/ui/skeleton';
import { 
  Users, Ship, TrendingUp, AlertCircle, Calendar,
  ArrowUpRight, ArrowDownRight, Package
} from 'lucide-react';
import { formatCurrency } from '@/lib/helpers';

const DashboardPage = observer(() => {
  const { user } = useAuth();
  const bookingStore = useBookingStore();
  const boatStore = useBoatStore();
  const notificationStore = useNotificationStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([
        bookingStore.fetchPersonBookings(),
        bookingStore.fetchCargoBookings(),
        boatStore.fetchBoats(),
        notificationStore.fetchNotifications(),
      ]);
      setLoading(false);
    };
    loadData();
  }, [bookingStore, boatStore, notificationStore]);

  const activeBoats = boatStore.boats.filter(b => b.status === 'registered').length;
  const totalPersonBookings = bookingStore.personBookings.length;
  const totalCargoBookings = bookingStore.cargoBookings.length;
  const pendingPersonBookings = bookingStore.personBookings.filter(
    (b) => b.status === 'pending'
  ).length;
  const pendingCargoBookings = bookingStore.cargoBookings.filter(
    (b) => b.status === 'pending'
  ).length;
  const unreadNotifications = notificationStore.unreadCount;

  const totalRevenue = bookingStore.personBookings
    .filter((b) => b.status === 'confirmed')
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  const stats = [
    {
      title: 'Total Bookings',
      value: totalPersonBookings + totalCargoBookings,
      icon: <Calendar className="h-5 w-5" />,
      color: 'bg-blue-500',
      description: 'All bookings',
      trend: '+12%',
      trendUp: true,
    },
    {
      title: 'Active Boats',
      value: activeBoats,
      icon: <Ship className="h-5 w-5" />,
      color: 'bg-green-500',
      description: 'Currently active',
      trend: '+3%',
      trendUp: true,
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'bg-purple-500',
      description: 'This month',
      trend: '+8%',
      trendUp: true,
    },
    {
      title: 'Pending Bookings',
      value: pendingPersonBookings + pendingCargoBookings,
      icon: <AlertCircle className="h-5 w-5" />,
      color: 'bg-orange-500',
      description: 'Awaiting confirmation',
      trend: '-5%',
      trendUp: false,
    },
  ];

  return (
    <Layout className="p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-600 mt-2">
              Welcome back, <span className="font-semibold text-blue-600">{user?.username}</span>. 
              Here's what's happening today.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge 
              variant={user?.role === 'super_admin' ? 'default' : 'outline'}
              className="px-4 py-2 text-sm"
            >
              {user?.role === 'super_admin' ? 'Super Admin' : 'Admin'}
            </Badge>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <div className="text-white">{stat.icon}</div>
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-medium ${
                    stat.trendUp ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trendUp ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    {stat.trend}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <h3 className="text-2xl font-bold mt-2">{stat.value}</h3>
                  <p className="text-sm text-gray-500 mt-1">{stat.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest bookings and boat operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookingStore.personBookings.slice(0, 5).map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{booking.passengerName}</p>
                      <p className="text-sm text-gray-500">
                        {booking.origin} → {booking.destination}
                      </p>
                    </div>
                  </div>
                  <Badge variant={booking.status === 'confirmed' ? 'default' : 'outline'}>
                    {booking.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start" asChild>
                <a href="/bookings/person">
                  <Users className="mr-2 h-4 w-4" />
                  Person Bookings
                </a>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <a href="/bookings/cargo">
                  <Package className="mr-2 h-4 w-4" />
                  Cargo Bookings
                </a>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <a href="/boats/registered">
                  <Ship className="mr-2 h-4 w-4" />
                  Manage Boats
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {unreadNotifications > 0 && (
        <Card className="mt-6 border-orange-200 bg-orange-50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              <CardTitle className="text-orange-900">Notifications</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-orange-800">
              You have {unreadNotifications} unread notification{unreadNotifications !== 1 ? 's' : ''}.
            </p>
            <Button variant="link" className="text-orange-700 p-0 h-auto mt-2" asChild>
              <a href="/notifications/system-updates">View all notifications</a>
            </Button>
          </CardContent>
        </Card>
      )}
    </Layout>
  );
});

export default DashboardPage;