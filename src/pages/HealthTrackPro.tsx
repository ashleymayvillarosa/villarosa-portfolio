import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Users, Calendar, Activity, FileText,
  Search, Bell, Settings, ChevronRight, Clock,
  Heart, Thermometer, Droplets, TrendingUp, Plus,
  Phone, Mail, Edit, Trash2, Filter, LucideIcon
} from 'lucide-react';

interface Stat {
  label: string;
  value: string;
  icon: LucideIcon;
  color: string;
  change: string;
}

interface Appointment {
  id: number;
  patient: string;
  time: string;
  type: string;
  status: 'confirmed' | 'pending';
  avatar: string;
}

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  lastVisit: string;
  condition: string;
}

interface RecentActivity {
  action: string;
  patient: string;
  time: string;
}

interface VitalSign {
  label: string;
  value: string;
  unit: string;
  icon: LucideIcon;
  color: string;
}

interface NavItem {
  key: string;
  label: string;
  icon: LucideIcon;
}

interface Report {
  name: string;
  patient: string;
  date: string;
  status: 'completed' | 'pending';
}

type TabType = 'dashboard' | 'patients' | 'appointments' | 'reports';

export default function HealthTrackPro() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const stats: Stat[] = [
    { label: 'Total Patients', value: '1,247', icon: Users, color: 'bg-blue-500', change: '+12%' },
    { label: 'Appointments Today', value: '28', icon: Calendar, color: 'bg-green-500', change: '+5%' },
    { label: 'Pending Reports', value: '15', icon: FileText, color: 'bg-yellow-500', change: '-3%' },
    { label: 'Critical Cases', value: '3', icon: Activity, color: 'bg-red-500', change: '0%' },
  ];

  const appointments: Appointment[] = [
    { id: 1, patient: 'John Smith', time: '09:00 AM', type: 'Check-up', status: 'confirmed', avatar: 'JS' },
    { id: 2, patient: 'Emily Davis', time: '10:30 AM', type: 'Follow-up', status: 'confirmed', avatar: 'ED' },
    { id: 3, patient: 'Michael Brown', time: '11:45 AM', type: 'Consultation', status: 'pending', avatar: 'MB' },
    { id: 4, patient: 'Sarah Wilson', time: '02:00 PM', type: 'Lab Results', status: 'confirmed', avatar: 'SW' },
    { id: 5, patient: 'David Lee', time: '03:30 PM', type: 'Check-up', status: 'pending', avatar: 'DL' },
  ];

  const patients: Patient[] = [
    { id: 1, name: 'John Smith', age: 45, gender: 'Male', phone: '(555) 123-4567', email: 'john.smith@email.com', lastVisit: '2026-04-01', condition: 'Hypertension' },
    { id: 2, name: 'Emily Davis', age: 32, gender: 'Female', phone: '(555) 234-5678', email: 'emily.davis@email.com', lastVisit: '2026-03-28', condition: 'Diabetes Type 2' },
    { id: 3, name: 'Michael Brown', age: 58, gender: 'Male', phone: '(555) 345-6789', email: 'michael.b@email.com', lastVisit: '2026-03-25', condition: 'Arthritis' },
    { id: 4, name: 'Sarah Wilson', age: 27, gender: 'Female', phone: '(555) 456-7890', email: 'sarah.w@email.com', lastVisit: '2026-04-05', condition: 'Asthma' },
    { id: 5, name: 'David Lee', age: 41, gender: 'Male', phone: '(555) 567-8901', email: 'david.lee@email.com', lastVisit: '2026-04-02', condition: 'Back Pain' },
  ];

  const recentActivities: RecentActivity[] = [
    { action: 'New patient registered', patient: 'Alex Johnson', time: '5 min ago' },
    { action: 'Lab results uploaded', patient: 'Sarah Wilson', time: '15 min ago' },
    { action: 'Appointment completed', patient: 'John Smith', time: '1 hour ago' },
    { action: 'Prescription issued', patient: 'Emily Davis', time: '2 hours ago' },
  ];

  const vitalSigns: VitalSign[] = [
    { label: 'Heart Rate', value: '72', unit: 'bpm', icon: Heart, color: 'text-red-500' },
    { label: 'Temperature', value: '98.6', unit: '°F', icon: Thermometer, color: 'text-orange-500' },
    { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', icon: Activity, color: 'text-blue-500' },
    { label: 'Oxygen Level', value: '98', unit: '%', icon: Droplets, color: 'text-cyan-500' },
  ];

  const navItems: NavItem[] = [
    { key: 'dashboard', label: 'Dashboard', icon: Activity },
    { key: 'patients', label: 'Patients', icon: Users },
    { key: 'appointments', label: 'Appointments', icon: Calendar },
    { key: 'reports', label: 'Reports', icon: FileText },
  ];

  const reports: Report[] = [
    { name: 'Blood Test Results', patient: 'John Smith', date: '2026-04-05', status: 'completed' },
    { name: 'X-Ray Analysis', patient: 'Emily Davis', date: '2026-04-03', status: 'pending' },
    { name: 'MRI Scan Report', patient: 'Michael Brown', date: '2026-04-01', status: 'completed' },
    { name: 'ECG Report', patient: 'Sarah Wilson', date: '2026-03-28', status: 'completed' },
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-500' : stat.change.startsWith('-') ? 'text-red-500' : 'text-gray-500'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon size={24} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">Today's Appointments</h2>
            <button className="text-teal-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="divide-y divide-gray-100">
            {appointments.map((apt) => (
              <div key={apt.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-semibold text-sm">
                    {apt.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{apt.patient}</p>
                    <p className="text-sm text-gray-500">{apt.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-800 flex items-center gap-1">
                      <Clock size={14} />
                      {apt.time}
                    </p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">Recent Activity</h2>
          </div>
          <div className="p-4 space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-teal-500 mt-2"></div>
                <div>
                  <p className="text-sm text-gray-800">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.patient} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">Patient Analytics</h2>
          <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
          </select>
        </div>
        <div className="h-64 flex items-end justify-between gap-2 px-4">
          {[65, 45, 78, 52, 89, 67, 94].map((height, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-gradient-to-t from-teal-500 to-cyan-400 rounded-t-lg transition-all duration-500"
                style={{ height: `${height}%` }}
              ></div>
              <span className="text-xs text-gray-500">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPatients = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search patients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            <Filter size={18} />
            Filters
          </button>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-500 transition">
          <Plus size={18} />
          Add Patient
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Patient</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Age</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Contact</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Condition</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Last Visit</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {patients.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map((patient) => (
              <tr key={patient.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-semibold">
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{patient.name}</p>
                      <p className="text-sm text-gray-500">{patient.gender}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{patient.age}</td>
                <td className="px-6 py-4">
                  <div className="text-sm">
                    <p className="text-gray-800 flex items-center gap-1"><Phone size={14} /> {patient.phone}</p>
                    <p className="text-gray-500 flex items-center gap-1"><Mail size={14} /> {patient.email}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    {patient.condition}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">{patient.lastVisit}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition">
                      <Edit size={18} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">April 2026</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-500 transition">
          <Plus size={18} />
          New Appointment
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-sm font-semibold text-gray-500 py-2">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
            <div
              key={day}
              className={`aspect-square p-2 rounded-lg border cursor-pointer transition ${
                day === 7
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'border-gray-100 hover:border-teal-300 hover:bg-teal-50'
              }`}
            >
              <span className="text-sm font-medium">{day}</span>
              {[7, 12, 15, 22, 28].includes(day) && (
                <div className={`w-1.5 h-1.5 rounded-full mt-1 ${day === 7 ? 'bg-white' : 'bg-teal-500'}`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Appointments for April 7, 2026</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {appointments.map((apt) => (
            <div key={apt.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-semibold">
                  {apt.avatar}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{apt.patient}</p>
                  <p className="text-sm text-gray-500">{apt.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="font-medium text-gray-800">{apt.time}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {apt.status}
                  </span>
                </div>
                <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {vitalSigns.map((vital, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <vital.icon size={24} className={vital.color} />
              <TrendingUp size={16} className="text-green-500" />
            </div>
            <p className="text-gray-500 text-sm">{vital.label}</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">
              {vital.value} <span className="text-sm font-normal text-gray-500">{vital.unit}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Medical Reports</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-500 transition">
            <Plus size={18} />
            Generate Report
          </button>
        </div>
        <div className="divide-y divide-gray-100">
          {reports.map((report, index) => (
            <div key={index} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <FileText size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{report.name}</p>
                  <p className="text-sm text-gray-500">{report.patient}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-gray-600">{report.date}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    report.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {report.status}
                  </span>
                </div>
                <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-10">
        <div className="p-6 border-b border-gray-200">
          <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-gray-800 transition mb-4 text-sm">
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
          <h1 className="text-xl font-bold text-gray-800">HealthTrack Pro</h1>
          <p className="text-sm text-gray-500">Healthcare Management</p>
        </div>

        <nav className="p-4">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key as TabType)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition ${
                activeTab === item.key
                  ? 'bg-teal-50 text-teal-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-semibold">
              DR
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-800 text-sm">Dr. Ashley</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <Settings size={18} />
            </button>
          </div>
        </div>
      </aside>

      <main className="ml-64">
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 capitalize">{activeTab}</h1>
            <p className="text-sm text-gray-500">Welcome back, Dr. Ashley</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition">
              <Bell size={22} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'patients' && renderPatients()}
          {activeTab === 'appointments' && renderAppointments()}
          {activeTab === 'reports' && renderReports()}
        </div>
      </main>
    </div>
  );
}
