import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import UploadModal from '@/components/media/upload-modal';
import CreateUserModal from '@/components/users/create-user-modal';
import { authenticatedApiRequest } from '@/lib/auth';
import { useLocation } from 'wouter';
import { 
  Video, 
  Eye, 
  Clock, 
  Users, 
  Plus, 
  Upload, 
  UserPlus, 
  BarChart3,
  Music,
  ExternalLink,
  Edit,
  Trash2
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function Dashboard() {
  const [location] = useLocation();
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [createUserModalOpen, setCreateUserModalOpen] = useState(false);

  // Queries
  const { data: stats } = useQuery({
    queryKey: ['/api/analytics/stats'],
    queryFn: async () => {
      const response = await authenticatedApiRequest('GET', '/api/analytics/stats');
      return response.json();
    },
  });

  const { data: mediaAssets } = useQuery({
    queryKey: ['/api/media'],
    queryFn: async () => {
      const response = await authenticatedApiRequest('GET', '/api/media');
      return response.json();
    },
  });

  const { data: viewLogs } = useQuery({
    queryKey: ['/api/analytics/view-logs'],
    queryFn: async () => {
      const response = await authenticatedApiRequest('GET', '/api/analytics/view-logs');
      return response.json();
    },
  });

  const { data: adminUsers } = useQuery({
    queryKey: ['/api/admin-users'],
    queryFn: async () => {
      const response = await authenticatedApiRequest('GET', '/api/admin-users');
      return response.json();
    },
  });

  const getPageInfo = () => {
    switch (location) {
      case '/media':
        return { title: 'Media Assets', description: 'Manage your video and audio content' };
      case '/users':
        return { title: 'Admin Users', description: 'Manage administrator accounts' };
      case '/analytics':
        return { title: 'Analytics & View Logs', description: 'Track media views and user engagement' };
      case '/api-docs':
        return { title: 'API Documentation', description: 'RESTful endpoints for media streaming platform' };
      default:
        return { title: 'Dashboard', description: 'Overview of your media streaming platform' };
    }
  };

  const generateStreamUrl = async (mediaId: string) => {
    try {
      const response = await fetch(`/api/media/${mediaId}/stream-url`);
      const data = await response.json();
      
      // In a real app, you might open this in a new tab or copy to clipboard
      window.open(data.streamUrl, '_blank');
    } catch (error) {
      console.error('Failed to generate stream URL:', error);
    }
  };

  const renderDashboard = () => (
    <main className="p-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Video className="w-6 h-6 text-primary" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Total Media</p>
                <p className="text-2xl font-bold text-slate-900" data-testid="stat-total-media">
                  {stats?.totalMedia || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Eye className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Total Views</p>
                <p className="text-2xl font-bold text-slate-900" data-testid="stat-total-views">
                  {stats?.totalViews || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Streaming Hours</p>
                <p className="text-2xl font-bold text-slate-900" data-testid="stat-streaming-hours">
                  {stats?.streamingHours || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Admin Users</p>
                <p className="text-2xl font-bold text-slate-900" data-testid="stat-admin-users">
                  {adminUsers?.length || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="mb-8">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Recent Media Uploads</h3>
        </div>
        <CardContent className="p-6">
          <div className="space-y-4">
            {mediaAssets?.slice(0, 3).map((asset: any) => (
              <div key={asset.id} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  {asset.type === 'video' ? (
                    <Video className="w-6 h-6 text-white" />
                  ) : (
                    <Music className="w-6 h-6 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900" data-testid={`media-title-${asset.id}`}>
                    {asset.title}
                  </p>
                  <p className="text-xs text-slate-600" data-testid={`media-type-${asset.id}`}>
                    {asset.type === 'video' ? 'Video' : 'Audio'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-600" data-testid={`media-date-${asset.id}`}>
                    {format(new Date(asset.createdAt), 'MMM d, yyyy')}
                  </p>
                  <Badge variant="secondary">Active</Badge>
                </div>
              </div>
            )) || (
              <p className="text-slate-600 text-center py-8">No media assets uploaded yet</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-lg mb-4">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">Upload Media</h4>
            <p className="text-sm text-slate-600 mb-4">Add new video or audio content</p>
            <Button onClick={() => setUploadModalOpen(true)} data-testid="button-upload-media">
              Upload Now
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-500 rounded-lg mb-4">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">Manage Users</h4>
            <p className="text-sm text-slate-600 mb-4">Add or manage admin accounts</p>
            <Button 
              onClick={() => setCreateUserModalOpen(true)} 
              className="bg-emerald-500 hover:bg-emerald-600"
              data-testid="button-manage-users"
            >
              Manage Users
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-500 rounded-lg mb-4">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">View Analytics</h4>
            <p className="text-sm text-slate-600 mb-4">Track views and performance</p>
            <Button 
              className="bg-amber-500 hover:bg-amber-600"
              data-testid="button-view-analytics"
            >
              View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );

  const renderMedia = () => (
    <main className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Media Assets</h2>
          <p className="text-sm text-slate-600">Manage your video and audio content</p>
        </div>
        <Button onClick={() => setUploadModalOpen(true)} data-testid="button-upload-media-page">
          <Upload className="w-4 h-4 mr-2" />
          Upload Media
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Title</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Type</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Created</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {mediaAssets?.map((asset: any) => (
                <tr key={asset.id} className="hover:bg-slate-50" data-testid={`media-row-${asset.id}`}>
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3">
                        {asset.type === 'video' ? (
                          <Video className="w-5 h-5 text-white" />
                        ) : (
                          <Music className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{asset.title}</p>
                        <p className="text-xs text-slate-600">ID: {asset.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant={asset.type === 'video' ? 'default' : 'secondary'}>
                      {asset.type === 'video' ? 'Video' : 'Audio'}
                    </Badge>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    {format(new Date(asset.createdAt), 'MMM d, yyyy')}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => generateStreamUrl(asset.id)}
                        className="p-1 text-slate-400 hover:text-primary"
                        data-testid={`button-stream-${asset.id}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-slate-400 hover:text-emerald-600">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-slate-400 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) || (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-600">
                    No media assets found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </main>
  );

  const renderUsers = () => (
    <main className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Admin Users</h2>
          <p className="text-sm text-slate-600">Manage administrator accounts</p>
        </div>
        <Button onClick={() => setCreateUserModalOpen(true)} data-testid="button-add-admin">
          <Plus className="w-4 h-4 mr-2" />
          Add Admin
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">User</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Email</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Status</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Created</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {adminUsers?.map((user: any) => (
                <tr key={user.id} className="hover:bg-slate-50" data-testid={`user-row-${user.id}`}>
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
                        <span className="text-sm font-medium text-white">
                          {user.email.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{user.email.split('@')[0]}</p>
                        <p className="text-xs text-slate-600">ID: {user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">{user.email}</td>
                  <td className="py-4 px-6">
                    <Badge variant="secondary">Active</Badge>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    {format(new Date(user.createdAt), 'MMM d, yyyy')}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex space-x-2">
                      <button className="p-1 text-slate-400 hover:text-emerald-600">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-slate-400 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) || (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-600">
                    No admin users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </main>
  );

  const renderAnalytics = () => (
    <main className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Analytics & View Logs</h2>
        <p className="text-sm text-slate-600">Track media views and user engagement</p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Views Today</p>
                <p className="text-2xl font-bold text-slate-900" data-testid="analytics-views-today">
                  {stats?.totalViews || 0}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Eye className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Unique IPs</p>
                <p className="text-2xl font-bold text-slate-900" data-testid="analytics-unique-ips">
                  {stats?.uniqueIPs || 0}
                </p>
              </div>
              <div className="p-3 bg-emerald-100 rounded-lg">
                <Users className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Sessions</p>
                <p className="text-2xl font-bold text-slate-900" data-testid="analytics-total-sessions">
                  {stats?.totalViews || 0}
                </p>
              </div>
              <div className="p-3 bg-amber-100 rounded-lg">
                <BarChart3 className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* View Logs Table */}
      <Card>
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Recent View Logs</h3>
          <p className="text-sm text-slate-600">IP-based media view tracking</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="text-left py-3 px-6 text-xs font-semibold text-slate-600 uppercase">Media</th>
                <th className="text-left py-3 px-6 text-xs font-semibold text-slate-600 uppercase">Viewer IP</th>
                <th className="text-left py-3 px-6 text-xs font-semibold text-slate-600 uppercase">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {viewLogs?.map((log: any) => (
                <tr key={log.id} className="hover:bg-slate-50" data-testid={`view-log-${log.id}`}>
                  <td className="py-3 px-6">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-3">
                        <Video className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">Media Asset</p>
                        <p className="text-xs text-slate-600">{log.mediaId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-6 text-sm text-slate-600 font-mono">{log.viewedByIp}</td>
                  <td className="py-3 px-6 text-sm text-slate-600">
                    {format(new Date(log.timestamp), 'MMM d, yyyy HH:mm:ss')}
                  </td>
                </tr>
              )) || (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-slate-600">
                    No view logs found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </main>
  );

  const renderApiDocs = () => (
    <main className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">API Documentation</h2>
        <p className="text-sm text-slate-600">RESTful endpoints for media streaming platform</p>
      </div>

      <div className="space-y-6">
        {/* Authentication Endpoints */}
        <Card>
          <div className="px-6 py-4 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">Authentication</h3>
          </div>
          <CardContent className="p-6 space-y-4">
            <div className="border border-slate-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Badge variant="secondary" className="mr-3">POST</Badge>
                <code className="text-sm font-mono text-slate-900">/auth/signup</code>
              </div>
              <p className="text-sm text-slate-600 mb-3">Register a new admin user</p>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs font-medium text-slate-700 mb-2">Request Body:</p>
                <pre className="text-xs text-slate-600">
{`{
  "email": "admin@example.com",
  "password": "securePassword123"
}`}
                </pre>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Badge variant="secondary" className="mr-3">POST</Badge>
                <code className="text-sm font-mono text-slate-900">/auth/login</code>
              </div>
              <p className="text-sm text-slate-600 mb-3">Authenticate and receive JWT token</p>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs font-medium text-slate-700 mb-2">Response:</p>
                <pre className="text-xs text-slate-600">
{`{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "usr_001",
    "email": "admin@example.com"
  }
}`}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Media Endpoints */}
        <Card>
          <div className="px-6 py-4 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">Media Management</h3>
          </div>
          <CardContent className="p-6 space-y-4">
            <div className="border border-slate-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Badge variant="secondary" className="mr-3">POST</Badge>
                <code className="text-sm font-mono text-slate-900">/media</code>
                <Badge variant="outline" className="ml-2">Auth Required</Badge>
              </div>
              <p className="text-sm text-slate-600 mb-3">Upload media metadata</p>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs font-medium text-slate-700 mb-2">Request Body:</p>
                <pre className="text-xs text-slate-600">
{`{
  "title": "Introduction to React",
  "type": "video",
  "fileUrl": "https://storage.example.com/video1.mp4"
}`}
                </pre>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Badge className="mr-3">GET</Badge>
                <code className="text-sm font-mono text-slate-900">/media/:id/stream-url</code>
              </div>
              <p className="text-sm text-slate-600 mb-3">Generate secure streaming URL (10-minute expiration)</p>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs font-medium text-slate-700 mb-2">Response:</p>
                <pre className="text-xs text-slate-600">
{`{
  "streamUrl": "https://secure.example.com/stream?token=abc123&expires=1705123456",
  "expiresAt": "2024-01-15T15:30:56Z"
}`}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );

  const renderContent = () => {
    switch (location) {
      case '/media':
        return renderMedia();
      case '/users':
        return renderUsers();
      case '/analytics':
        return renderAnalytics();
      case '/api-docs':
        return renderApiDocs();
      default:
        return renderDashboard();
    }
  };

  const pageInfo = getPageInfo();

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="ml-64 flex-1">
        <Header title={pageInfo.title} description={pageInfo.description} />
        {renderContent()}
      </div>
      
      <UploadModal isOpen={uploadModalOpen} onClose={() => setUploadModalOpen(false)} />
      <CreateUserModal isOpen={createUserModalOpen} onClose={() => setCreateUserModalOpen(false)} />
    </div>
  );
}
