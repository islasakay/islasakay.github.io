import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useSettingsStore } from '@/stores';
import type { Schedule } from '@/stores/SettingsStore';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Calendar, Clock, Plus, Edit, Trash2 } from 'lucide-react';
import { showSuccessToast } from '@/lib/toast-helpers';

const SchedulesPage = observer(() => {
  const settingsStore = useSettingsStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);
  const [formData, setFormData] = useState<Omit<Schedule, 'id'>>({
    route: '',
    departure: '',
    arrival: '',
    frequency: 'Daily',
  });

  const handleOpenAdd = () => {
    setFormData({ route: '', departure: '', arrival: '', frequency: 'Daily' });
    setEditingSchedule(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (schedule: Schedule) => {
    setFormData(schedule);
    setEditingSchedule(schedule);
    setShowAddModal(true);
  };

  const handleSave = () => {
    if (editingSchedule) {
      settingsStore.updateSchedule(editingSchedule.id, formData);
      showSuccessToast('Schedule Updated', 'Schedule has been updated successfully');
    } else {
      settingsStore.addSchedule(formData);
      showSuccessToast('Schedule Added', 'New schedule has been added successfully');
    }
    setShowAddModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this schedule?')) {
      settingsStore.deleteSchedule(id);
      showSuccessToast('Schedule Deleted', 'Schedule has been removed');
    }
  };

  return (
    <Layout className="p-6">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Schedule Configuration</h1>
          <p className="text-gray-600 mt-2">Manage boat schedules displayed on homepage</p>
        </div>
        <Button onClick={handleOpenAdd} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Schedule
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Active Schedules
          </CardTitle>
          <CardDescription>Current boat schedules for all routes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {settingsStore.schedules.map((schedule) => (
              <div key={schedule.id} className="p-4 border rounded-lg hover:bg-gray-50 transition">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-lg">{schedule.route}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Departure: {schedule.departure}
                      </span>
                      <span>→</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Arrival: {schedule.arrival}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {schedule.frequency}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleOpenEdit(schedule)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(schedule.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Schedule Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingSchedule ? 'Edit Schedule' : 'Add New Schedule'}
            </DialogTitle>
            <DialogDescription>
              {editingSchedule ? 'Update the schedule details below' : 'Add a new boat schedule'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="route">Route</Label>
              <Input
                id="route"
                value={formData.route}
                onChange={(e) => setFormData({ ...formData, route: e.target.value })}
                placeholder="e.g., Binangonan → Talim Island"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="departure">Departure Time</Label>
                <Input
                  id="departure"
                  value={formData.departure}
                  onChange={(e) => setFormData({ ...formData, departure: e.target.value })}
                  placeholder="e.g., 6:00 AM"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="arrival">Arrival Time</Label>
                <Input
                  id="arrival"
                  value={formData.arrival}
                  onChange={(e) => setFormData({ ...formData, arrival: e.target.value })}
                  placeholder="e.g., 6:30 AM"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Input
                id="frequency"
                value={formData.frequency}
                onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                placeholder="e.g., Daily"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              {editingSchedule ? 'Update' : 'Add'} Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
});

export default SchedulesPage;
