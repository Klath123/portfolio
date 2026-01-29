// src/components/AdminAnalytics.jsx
import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  limit, 
  onSnapshot,
  getCountFromServer,
  where
} from 'firebase/firestore';
import { db } from '@/firebase/analytics';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Monitor, 
  Smartphone, 
  Globe, 
  Calendar,
  Clock,
  Laptop,
  Tablet
} from 'lucide-react';

export default function AdminAnalytics() {
  const [visitors, setVisitors] = useState([]);
  const [totalVisits, setTotalVisits] = useState(0);
  const [stats, setStats] = useState({
    browsers: {},
    devices: {},
    os: {},
    referrers: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        // Query for latest 50 visitors - FIX: timestamp might be serverTimestamp object
        const q = query(
          collection(db, "visitors"),
          orderBy("timestamp", "desc"),
          limit(50)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
          const visitorsData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          setVisitors(visitorsData);
          calculateStats(visitorsData);
          setLoading(false);
        });

        // Get total count
        const countSnapshot = await getCountFromServer(collection(db, "visitors"));
        setTotalVisits(countSnapshot.data().count);

        return () => unsubscribe();
      } catch (error) {
        console.error("Error fetching visitors:", error);
        // If timestamp ordering fails, try without order
        const fallbackQ = query(collection(db, "visitors"), limit(50));
        const unsubscribe = onSnapshot(fallbackQ, (snapshot) => {
          const visitorsData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })).sort((a, b) => {
            // Sort manually by timestamp if available
            const timeA = a.timestamp?.seconds || 0;
            const timeB = b.timestamp?.seconds || 0;
            return timeB - timeA;
          });
          setVisitors(visitorsData);
          calculateStats(visitorsData);
          setLoading(false);
        });
        return () => unsubscribe();
      }
    };

    fetchVisitors();
  }, []);
  
  console.log("Visitors data", visitors);

  const calculateStats = (data) => {
    const browsers = {};
    const devices = {};
    const os = {};
    const referrers = {};

    data.forEach(visitor => {
      // Browser stats
      if (visitor.browser && visitor.browser !== 'Unknown') {
        browsers[visitor.browser] = (browsers[visitor.browser] || 0) + 1;
      }

      // Device stats - use deviceType field from hook
      if (visitor.deviceType) {
        devices[visitor.deviceType] = (devices[visitor.deviceType] || 0) + 1;
      }

      // OS stats
      if (visitor.os && visitor.os !== 'Unknown') {
        os[visitor.os] = (os[visitor.os] || 0) + 1;
      }

      // Referrer stats
      if (visitor.referrer) {
        referrers[visitor.referrer] = (referrers[visitor.referrer] || 0) + 1;
      }
    });

    setStats({ browsers, devices, os, referrers });
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A';
    
    try {
      // Handle Firestore timestamp object
      if (timestamp.toDate) {
        const date = timestamp.toDate();
        return date.toLocaleString();
      }
      
      // Handle if it's already a Date or string
      const date = new Date(timestamp);
      return date.toLocaleString();
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const getBrowserIcon = (browser) => {
    if (!browser || browser === 'Unknown') return '🌐';
    const lower = browser.toLowerCase();
    if (lower.includes('chrome')) return '🟢';
    if (lower.includes('firefox')) return '🦊';
    if (lower.includes('safari')) return '🟠';
    if (lower.includes('edge')) return '🔵';
    if (lower.includes('opera')) return '🔴';
    return '🌐';
  };

  const getDeviceIcon = (deviceType) => {
    if (!deviceType) return <Laptop className="w-4 h-4" />;
    if (deviceType === 'mobile') return <Smartphone className="w-4 h-4" />;
    if (deviceType === 'tablet') return <Tablet className="w-4 h-4" />;
    return <Laptop className="w-4 h-4" />;
  };

  const getDeviceName = (deviceType) => {
    if (!deviceType) return 'Desktop';
    return deviceType.charAt(0).toUpperCase() + deviceType.slice(1);
  };

  // Calculate percentages for charts
  const calculatePercentage = (value, total) => {
    return total > 0 ? Math.round((value / total) * 100) : 0;
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-400">Loading analytics...</p>
      </div>
    );
  }

//   console.log("data: ", visitors, stats);
console.log("time:", formatTime(Date.now()));
// console.log("time2:", formatTime(time.Date.now()));
  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-white">Website Analytics</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">
              Total Visits
            </CardTitle>
            <Users className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{totalVisits}</div>
            <p className="text-xs text-gray-400 mt-1">All time visits</p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">
              Recent Visitors
            </CardTitle>
            <Monitor className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{visitors.length}</div>
            <p className="text-xs text-gray-400 mt-1">Last 50 visits</p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">
              Mobile Users
            </CardTitle>
            <Smartphone className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {(stats.devices.mobile || 0) + (stats.devices.tablet || 0)}
            </div>
            <p className="text-xs text-gray-400 mt-1">
              {calculatePercentage((stats.devices.mobile || 0) + (stats.devices.tablet || 0), visitors.length)}%
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">
              Browsers
            </CardTitle>
            <Globe className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {Object.keys(stats.browsers).length}
            </div>
            <p className="text-xs text-gray-400 mt-1">Unique browsers</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Visitors Table */}
      <Card className="bg-gray-800 border-gray-700 mb-8">
        <CardHeader>
          <CardTitle className="text-white">Recent Visitors ({visitors.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {visitors.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No visitor data yet. Visit your site to generate analytics.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-700">
                    <TableHead className="text-gray-300">Time</TableHead>
                    <TableHead className="text-gray-300">Device</TableHead>
                    <TableHead className="text-gray-300">Browser</TableHead>
                    <TableHead className="text-gray-300">OS</TableHead>
                    <TableHead className="text-gray-300">Resolution</TableHead>
                    <TableHead className="text-gray-300">Timezone</TableHead>
                    <TableHead className="text-gray-300">Referrer</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visitors.map((visitor) => (
                    <TableRow key={visitor.id} className="border-gray-700 hover:bg-gray-700/50">
                      <TableCell className="text-gray-300 text-sm">
                        {formatTime(visitor.timestamp)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getDeviceIcon(visitor.deviceType)}
                          <Badge variant="outline" className="border-gray-600">
                            {getDeviceName(visitor.deviceType)}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getBrowserIcon(visitor.browser)}</span>
                          <div>
                            <div className="text-gray-300 text-sm">{visitor.browser || 'Unknown'}</div>
                            {visitor.browserVersion && visitor.browserVersion !== 'Unknown' && (
                              <div className="text-xs text-gray-500">{visitor.browserVersion}</div>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-300 text-sm">
                        {visitor.os || 'Unknown'}
                        {visitor.osVersion && visitor.osVersion !== 'Unknown' && (
                          <div className="text-xs text-gray-500">{visitor.osVersion}</div>
                        )}
                      </TableCell>
                      <TableCell className="text-gray-300 text-sm">
                        {visitor.screenResolution || 'N/A'}
                      </TableCell>
                      <TableCell className="text-gray-300 text-sm">
                        {visitor.timezone || 'Unknown'}
                      </TableCell>
                      <TableCell className="text-gray-300 text-sm max-w-[150px] truncate" title={visitor.referrer}>
                        {visitor.referrer === 'Direct' ? (
                          <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">Direct</Badge>
                        ) : visitor.referrer ? (
                          <span className="truncate block">{visitor.referrer}</span>
                        ) : (
                          'Direct'
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Browsers */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Globe className="w-5 h-5" /> Browsers
            </CardTitle>
          </CardHeader>
          <CardContent>
            {Object.entries(stats.browsers).length === 0 ? (
              <p className="text-gray-400 text-center py-4">No browser data</p>
            ) : (
              Object.entries(stats.browsers)
                .sort((a, b) => b[1] - a[1])
                .map(([browser, count]) => (
                  <div key={browser} className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300 text-sm flex items-center gap-2">
                        {getBrowserIcon(browser)} {browser}
                      </span>
                      <span className="text-gray-400 text-sm">{count}</span>
                    </div>
                    <Progress 
                      value={calculatePercentage(count, visitors.length)} 
                      className="h-2 bg-gray-700"
                    />
                  </div>
                ))
            )}
          </CardContent>
        </Card>

        {/* Devices */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Monitor className="w-5 h-5" /> Devices
            </CardTitle>
          </CardHeader>
          <CardContent>
            {Object.entries(stats.devices).length === 0 ? (
              <p className="text-gray-400 text-center py-4">No device data</p>
            ) : (
              Object.entries(stats.devices)
                .sort((a, b) => b[1] - a[1])
                .map(([device, count]) => (
                  <div key={device} className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300 text-sm flex items-center gap-2">
                        {getDeviceIcon(device)} {getDeviceName(device)}
                      </span>
                      <span className="text-gray-400 text-sm">{count}</span>
                    </div>
                    <Progress 
                      value={calculatePercentage(count, visitors.length)} 
                      className="h-2 bg-gray-700"
                    />
                  </div>
                ))
            )}
          </CardContent>
        </Card>

        {/* Operating Systems */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Laptop className="w-5 h-5" /> Operating Systems
            </CardTitle>
          </CardHeader>
          <CardContent>
            {Object.entries(stats.os).length === 0 ? (
              <p className="text-gray-400 text-center py-4">No OS data</p>
            ) : (
              Object.entries(stats.os)
                .sort((a, b) => b[1] - a[1])
                .map(([os, count]) => (
                  <div key={os} className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300 text-sm">{os}</span>
                      <span className="text-gray-400 text-sm">{count}</span>
                    </div>
                    <Progress 
                      value={calculatePercentage(count, visitors.length)} 
                      className="h-2 bg-gray-700"
                    />
                  </div>
                ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Additional Info */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Referrers */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white text-sm">Top Referrers</CardTitle>
          </CardHeader>
          <CardContent>
            {Object.entries(stats.referrers).length === 0 ? (
              <p className="text-gray-400">No referrer data</p>
            ) : (
              Object.entries(stats.referrers)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([referrer, count]) => (
                  <div key={referrer} className="flex justify-between py-2 border-b border-gray-700 last:border-0">
                    <span className="text-gray-300 text-sm truncate max-w-[200px]" title={referrer}>
                      {referrer === 'Direct' ? (
                        <span className="text-blue-300">Direct Traffic</span>
                      ) : referrer.length > 30 ? (
                        referrer.substring(0, 30) + '...'
                      ) : (
                        referrer
                      )}
                    </span>
                    <Badge variant="secondary">{count}</Badge>
                  </div>
                ))
            )}
          </CardContent>
        </Card>

        {/* System Info */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white text-sm">System Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Average Resolution:</span>
              <span className="text-gray-300">
                {visitors.length > 0 
                  ? visitors.reduce((acc, v) => {
                      if (v.screenResolution) {
                        const [width, height] = v.screenResolution.split('x').map(Number);
                        return acc + width;
                      }
                      return acc;
                    }, 0) / visitors.filter(v => v.screenResolution).length
                  : 'N/A'}px
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Languages:</span>
              <span className="text-gray-300">
                {[...new Set(visitors.map(v => v.language).filter(Boolean))].length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Timezones:</span>
              <span className="text-gray-300">
                {[...new Set(visitors.map(v => v.timezone).filter(Boolean))].length}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}