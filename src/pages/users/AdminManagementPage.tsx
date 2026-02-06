import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Search, Trash2, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { showSuccessToast, showErrorToast } from '@/lib/toast-helpers';
import { AddAdminModal } from '@/components/modals/AddAdminModal';
import '@/styles/pages/AdminManagementPage.css';

const AdminManagementPage = () => {
  const { user, adminUsers, deleteAdminUser } = useAuth();
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [deleteAnimation, setDeleteAnimation] = useState<string | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Redirect if not super admin
  if (user?.role !== 'super_admin') {
    navigate('/dashboard');
    return null;
  }

  const handleDelete = (userId: string, username: string) => {
    if (window.confirm(`Are you sure you want to delete admin "${username}"?`)) {
      setDeleteAnimation(userId);
      setTimeout(() => {
        deleteAdminUser(userId);
        setDeleteAnimation(null);
        showSuccessToast('Admin Deleted', `Admin account "${username}" has been deleted.`);
      }, 300);
    }
  };

  // Filter admins based on search
  const filteredAdmins = adminUsers.filter(admin =>
    admin.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout className="p-6">
      {/* Add Admin Modal */}
      <AddAdminModal open={showModal} onOpenChange={setShowModal} />

      {/* Header */}
      <div className={`mb-8 transition-all duration-500 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <Users className="h-8 w-8 text-blue-600" />
              Admin Management
            </h1>
            <p className="text-gray-600 mt-2">
              Create and manage admin accounts for system access
            </p>
          </div>
          <Button 
            onClick={() => setShowModal(true)} 
            className="gap-2 bg-blue-600 hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <PlusCircle className="h-4 w-4" />
            New Admin
          </Button>
        </div>
      </div>

      {/* Search and Stats */}
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 ${isLoaded ? 'animate-fade-in-up stagger-1' : 'opacity-0'}`}>
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-semibold">Total Admins</p>
                <p className="text-3xl font-bold text-blue-900">{adminUsers.length}</p>
              </div>
              <Users className="h-10 w-10 text-blue-300" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 md:col-span-2">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search by username or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 transition-all duration-300 focus:border-green-500 focus:shadow-md"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Admins Table */}
      <Card className={`shadow-lg border border-gray-200 ${isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0'}`}>
        <CardHeader className="bg-gradient-to-r from-gray-50 to-blue-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            Admin Accounts
          </CardTitle>
          <CardDescription>
            {filteredAdmins.length} admin{filteredAdmins.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {filteredAdmins.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-500 text-lg">No admins found</p>
              {searchTerm && <p className="text-gray-400 text-sm mt-2">Try adjusting your search terms</p>}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50 border-b">
                  <TableRow>
                    <TableHead>Username</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAdmins.map((admin, index) => (
                    <TableRow 
                      key={admin.id}
                      className={`hover:bg-blue-50 transition-all duration-300 border-b ${
                        deleteAnimation === admin.id ? 'animate-fade-out' : ''
                      }`}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <TableCell className="font-semibold text-gray-900">{admin.username}</TableCell>
                      <TableCell className="text-gray-600">{admin.email}</TableCell>
                      <TableCell>
                        <Badge className={cn(
                          'font-semibold transition-all duration-300',
                          admin.status === 'active' 
                            ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        )}>
                          {admin.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {new Date(admin.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(admin.id, admin.username)}
                          className="gap-2 hover:scale-110 transition-transform duration-300"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </Layout>
  );
};

export default AdminManagementPage;