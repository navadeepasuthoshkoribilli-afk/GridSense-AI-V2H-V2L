import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Battery, Car, Home, Zap, Thermometer, Cpu,
  Shield, Wifi, Activity, Clock, CheckCircle,
  AlertTriangle, Lightbulb, Bell, User,
  ChevronRight, Monitor, WifiOff, Lock,
  TrendingUp, Gauge, Plug, Lamp, Refrigerator,
  Laptop, Wrench, Tent, Radio
} from 'lucide-react';

// Types
type TabType = 'dashboard' | 'v2h' | 'v2l' | 'health' | 'prototype';
type ThemeType = 'dark' | 'light';

// Navigation
const Navigation = ({ activeTab, setActiveTab }: { activeTab: TabType; setActiveTab: (t: TabType) => void }) => {
  const tabs: { id: TabType; label: string; icon: typeof Car }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Gauge },
    { id: 'v2h', label: 'V2H', icon: Home },
    { id: 'v2l', label: 'V2L', icon: Zap },
    { id: 'health', label: 'Battery Health', icon: Shield },
    { id: 'prototype', label: 'Prototype', icon: Cpu },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-white/10">
      <div className="max-w-lg mx-auto px-2 py-2 flex items-center justify-around">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${
              activeTab === tab.id
                ? 'text-emerald-400'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-xs font-medium">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-emerald-400"
              />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

// Header
const Header = ({ theme, setTheme }: { theme: ThemeType; setTheme: (t: ThemeType) => void }) => {
  return (
    <header className="sticky top-0 z-40 glass-header border-b border-white/10">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
            <Zap className="w-5 h-5 text-gray-900" />
          </div>
          <div>
            <h1 className="font-orbitron font-bold text-base tracking-wide">GridSense AI</h1>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-400">AI Energy Assistant Active</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-9 h-9 rounded-xl glass-button flex items-center justify-center"
          >
            {theme === 'dark' ? (
              <Lightbulb className="w-4 h-4 text-yellow-400" />
            ) : (
              <Monitor className="w-4 h-4 text-gray-400" />
            )}
          </button>
          <button className="w-9 h-9 rounded-xl glass-button flex items-center justify-center relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          </button>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
};

// Vehicle Status Card
const VehicleStatusCard = () => {
  return (
    <div className="glass-card rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <Car className="w-7 h-7 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Tata EV Concept</h3>
            <p className="text-xs text-gray-400">Connected Vehicle</p>
          </div>
        </div>
        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 font-medium">Online</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <div className="glass-inner rounded-xl p-3 text-center">
          <Battery className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
          <div className="text-lg font-bold text-white">72%</div>
          <div className="text-xs text-gray-500">Battery</div>
        </div>
        <div className="glass-inner rounded-xl p-3 text-center">
          <Shield className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
          <div className="text-lg font-bold text-white">96%</div>
          <div className="text-xs text-gray-500">Health</div>
        </div>
        <div className="glass-inner rounded-xl p-3 text-center">
          <Thermometer className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
          <div className="text-lg font-bold text-white">32°</div>
          <div className="text-xs text-gray-500">Temp</div>
        </div>
        <div className="glass-inner rounded-xl p-3 text-center">
          <Cpu className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
          <div className="text-lg font-bold text-emerald-400">AI</div>
          <div className="text-xs text-gray-500">Optimal</div>
        </div>
      </div>
    </div>
  );
};

// Range Intelligence Card
const RangeIntelligenceCard = () => {
  const [range ] = useState(286);
  const plannedTrip = 120;
  const energyRequired = 38;
  const remaining = 34;

  return (
    <div className="glass-card rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Where can I go?</h2>
          <p className="text-xs text-gray-400">AI Range Intelligence</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
        </div>
      </div>

      {/* Range Circle */}
      <div className="relative flex justify-center mb-6">
        <div className="relative w-48 h-48">
          {/* Range Rings */}
          <div className="absolute inset-0 rounded-full border border-gray-700/50" />
          <div className="absolute inset-4 rounded-full border border-gray-700/30" />
          <div className="absolute inset-8 rounded-full border border-gray-700/20" />

          {/* Range Arc */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              fill="none"
              stroke="url(#rangeGradient)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(range / 400) * 553} 553`}
            />
            <defs>
              <linearGradient id="rangeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Car className="w-8 h-8 text-emerald-400 mb-1" />
            <div className="text-3xl font-bold text-white font-orbitron">{range}</div>
            <div className="text-xs text-gray-400">km Range</div>
          </div>
        </div>
      </div>

      {/* Trip Details */}
      <div className="space-y-3">
        <div className="flex items-center justify-between py-2 border-b border-gray-700/50">
          <span className="text-sm text-gray-400">Tomorrow's Planned Trip</span>
          <span className="text-sm font-semibold text-white">{plannedTrip} km</span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-gray-700/50">
          <span className="text-sm text-gray-400">Energy Required</span>
          <span className="text-sm font-semibold text-cyan-400">{energyRequired}%</span>
        </div>
        <div className="flex items-center justify-between py-2">
          <span className="text-sm text-gray-400">Remaining After Trip</span>
          <span className="text-sm font-semibold text-emerald-400">{remaining}%</span>
        </div>
      </div>

      {/* AI Message */}
      <div className="mt-4 p-3 rounded-xl bg-emerald-400/5 border border-emerald-400/20">
        <div className="flex items-start gap-2">
          <Lightbulb className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
          <p className="text-sm text-emerald-400">"Your planned journey is safe. Extra energy available."</p>
        </div>
      </div>
    </div>
  );
};

// V2H Card
const V2HCard = () => {
  const devices = [
    { name: 'Lights', icon: Lamp, status: true },
    { name: 'WiFi Router', icon: Wifi, status: true },
    { name: 'Refrigerator', icon: Refrigerator, status: true },
    { name: 'Emergency Loads', icon: AlertTriangle, status: true },
  ];

  return (
    <div className="glass-card rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Vehicle-To-Home</h2>
          <p className="text-xs text-gray-400">Smart Home Energy Backup</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 font-medium">Available</span>
        </div>
      </div>

      {/* Home Visual */}
      <div className="relative glass-inner rounded-xl p-4 mb-4">
        <div className="flex items-center justify-center gap-6">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center"
          >
            <Car className="w-12 h-12 text-cyan-400" />
            <span className="text-xs text-gray-400 mt-1">EV</span>
          </motion.div>

          <div className="flex items-center gap-1">
            <motion.div
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-8 h-0.5 bg-emerald-400"
            />
            <motion.div
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
              className="w-8 h-0.5 bg-emerald-400"
            />
            <motion.div
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
              className="w-8 h-0.5 bg-emerald-400"
            />
          </div>

          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center"
          >
            <Home className="w-12 h-12 text-emerald-400" />
            <span className="text-xs text-gray-400 mt-1">Home</span>
          </motion.div>
        </div>

        {/* Energy Flow */}
        <div className="flex justify-center mt-3">
          <motion.div
            animate={{ x: [-20, 20, -20] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Zap className="w-4 h-4 text-yellow-400" />
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="glass-inner rounded-xl p-3">
          <div className="text-xs text-gray-400 mb-1">Available Backup</div>
          <div className="text-xl font-bold text-white">14.5 kWh</div>
        </div>
        <div className="glass-inner rounded-xl p-3">
          <div className="text-xs text-gray-400 mb-1">Estimated Backup</div>
          <div className="text-xl font-bold text-emerald-400">8 Hours</div>
        </div>
      </div>

      {/* Devices */}
      <div className="mb-4">
        <div className="text-xs text-gray-500 mb-2">Devices Supported</div>
        <div className="grid grid-cols-4 gap-2">
          {devices.map((device, index) => (
            <div key={index} className="glass-inner rounded-lg p-2 flex flex-col items-center">
              <device.icon className="w-4 h-4 text-emerald-400 mb-1" />
              <span className="text-xs text-gray-400">{device.name}</span>
              <CheckCircle className="w-3 h-3 text-emerald-400 mt-1" />
            </div>
          ))}
        </div>
      </div>

      {/* AI Message */}
      <div className="p-3 rounded-xl bg-cyan-400/5 border border-cyan-400/20">
        <div className="flex items-start gap-2">
          <Cpu className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
          <p className="text-sm text-gray-300">"You can power your home tonight while keeping enough range for tomorrow."</p>
        </div>
      </div>
    </div>
  );
};

// V2L Card
const V2LCard = () => {
  const appliances = [
    { name: 'Laptop', icon: Laptop, power: '65W' },
    { name: 'Camping', icon: Tent, power: '120W' },
    { name: 'Tools', icon: Wrench, power: '500W' },
    { name: 'Outdoor', icon: Radio, power: '50W' },
  ];

  return (
    <div className="glass-card rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Vehicle-To-Load</h2>
          <p className="text-xs text-gray-400">External Device Power</p>
        </div>
        <div className="px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30">
          <span className="text-xs text-emerald-400 font-medium">V2L Available</span>
        </div>
      </div>

      {/* Plug Visual */}
      <div className="glass-inner rounded-xl p-6 mb-4">
        <div className="flex justify-center">
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-orange-400/20 flex items-center justify-center"
            >
              <Plug className="w-12 h-12 text-yellow-400" />
            </motion.div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-2xl border border-dashed border-yellow-400/30"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="glass-inner rounded-xl p-3">
          <div className="text-xs text-gray-400 mb-1">Available Energy</div>
          <div className="text-xl font-bold text-yellow-400">6.8 kWh</div>
        </div>
        <div className="glass-inner rounded-xl p-3">
          <div className="text-xs text-gray-400 mb-1">Safe Usage Time</div>
          <div className="text-xl font-bold text-white">12 Hours</div>
        </div>
      </div>

      {/* Appliances */}
      <div className="mb-4">
        <div className="text-xs text-gray-500 mb-2">Connected Appliances</div>
        <div className="grid grid-cols-4 gap-2">
          {appliances.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="glass-inner rounded-lg p-2 flex flex-col items-center"
            >
              <item.icon className="w-5 h-5 text-gray-400 mb-1" />
              <span className="text-xs text-gray-300">{item.name}</span>
              <span className="text-xs text-emerald-400">{item.power}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Enable Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold flex items-center justify-center gap-2"
      >
        <Zap className="w-5 h-5" />
        Enable V2L Mode
      </motion.button>
    </div>
  );
};

// Battery Allocation
const BatteryAllocation = () => {
  const allocation = [
    { label: 'Driving Reserve', percent: 45, color: 'emerald', icon: Car },
    { label: 'Home Backup', percent: 15, color: 'cyan', icon: Home },
    { label: 'External Devices', percent: 7, color: 'yellow', icon: Zap },
    { label: 'Safety Reserve', percent: 5, color: 'gray', icon: Lock },
  ];

  return (
    <div className="glass-card rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Energy Allocation</h2>
          <p className="text-xs text-gray-400">AI Optimized Distribution</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">72%</div>
          <div className="text-xs text-gray-400">Total Battery</div>
        </div>
      </div>

      {/* Battery Bar */}
      <div className="h-8 rounded-xl bg-gray-800 overflow-hidden flex mb-4">
        {allocation.map((item, index) => (
          <motion.div
            key={index}
            initial={{ width: 0 }}
            animate={{ width: `${(item.percent / 72) * 100}%` }}
            transition={{ duration: 1, delay: index * 0.1 }}
            className={`h-full ${
              item.color === 'emerald' ? 'bg-emerald-500' :
              item.color === 'cyan' ? 'bg-cyan-500' :
              item.color === 'yellow' ? 'bg-yellow-500' :
              'bg-gray-600'
            }`}
          />
        ))}
      </div>

      {/* Allocation List */}
      <div className="space-y-2">
        {allocation.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
              <item.icon className={`w-4 h-4 ${
                item.color === 'emerald' ? 'text-emerald-400' :
                item.color === 'cyan' ? 'text-cyan-400' :
                item.color === 'yellow' ? 'text-yellow-400' :
                'text-gray-400'
              }`} />
              <span className="text-sm text-gray-300">{item.label}</span>
            </div>
            <span className="text-sm font-semibold text-white">{item.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// AI Recommendation Panel
const AIRecommendationPanel = () => {
  const [isOptimizing, setIsOptimizing] = useState(false);

  return (
    <div className="glass-card rounded-2xl p-4 mb-4 border border-emerald-400/20">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
          <Cpu className="w-4 h-4 text-gray-900" />
        </div>
        <div>
          <h3 className="font-semibold text-white">GridSense AI</h3>
          <span className="text-xs text-emerald-400">Energy Assistant</span>
        </div>
      </div>

      <div className="glass-inner rounded-xl p-4 mb-4">
        <p className="text-sm text-gray-300 leading-relaxed">
          "Tomorrow you have a long drive. I recommend keeping <span className="text-emerald-400 font-semibold">45% battery</span> reserved.
          <span className="text-cyan-400 font-semibold"> 15% can safely</span> be used for home backup."
        </p>
      </div>

      <div className="flex gap-2">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOptimizing(!isOptimizing)}
          className={`flex-1 py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 ${
            isOptimizing
              ? 'bg-emerald-500 text-gray-900'
              : 'glass-button text-white'
          }`}
        >
          {isOptimizing ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Activity className="w-4 h-4" />
              </motion.div>
              Optimizing...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Optimize Auto
            </>
          )}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="flex-1 py-2.5 rounded-xl glass-button text-white font-medium text-sm flex items-center justify-center gap-2"
        >
          <Car className="w-4 h-4" />
          Save More
        </motion.button>
      </div>
    </div>
  );
};

// Battery Health Screen
const BatteryHealthScreen = () => {
  const healthMetrics = [
    { label: 'Battery Life', value: 'Healthy', color: 'emerald', icon: Battery },
    { label: 'Temperature', value: 'Normal', color: 'cyan', icon: Thermometer },
    { label: 'Charging Habit', value: 'Good', color: 'emerald', icon: Zap },
    { label: 'AI Protection', value: 'Enabled', color: 'emerald', icon: Shield },
  ];

  const weeklyHealth = [94, 94.5, 95, 95.2, 95.5, 95.8, 96];

  return (
    <div className="glass-card rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Battery Health</h2>
          <p className="text-xs text-gray-400">AI Protected Lifespan</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center">
          <Shield className="w-5 h-5 text-emerald-400" />
        </div>
      </div>

      {/* Health Overview */}
      <div className="glass-inner rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Overall Health Score</span>
          <span className="text-xs text-emerald-400">Excellent</span>
        </div>
        <div className="flex items-end gap-2">
          <div className="text-4xl font-bold text-white font-orbitron">96%</div>
          <div className="flex items-center gap-1 text-emerald-400 text-sm mb-1">
            <TrendingUp className="w-4 h-4" />
            +0.5%
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {healthMetrics.map((metric, index) => (
          <div key={index} className="glass-inner rounded-xl p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${
              metric.color === 'emerald' ? 'bg-emerald-400/10' : 'bg-cyan-400/10'
            } flex items-center justify-center`}>
              <metric.icon className={`w-5 h-5 ${
                metric.color === 'emerald' ? 'text-emerald-400' : 'text-cyan-400'
              }`} />
            </div>
            <div>
              <div className="text-xs text-gray-400">{metric.label}</div>
              <div className="text-sm font-semibold text-white">{metric.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Health Trend */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400">7-Day Trend</span>
          <span className="text-xs text-emerald-400">Improving</span>
        </div>
        <div className="h-24 glass-inner rounded-xl p-3 flex items-end justify-around gap-2">
          {weeklyHealth.map((value, index) => (
            <motion.div
              key={index}
              initial={{ height: 0 }}
              animate={{ height: `${(value / 100) * 60}px` }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-6 rounded-t bg-gradient-to-t from-emerald-500 to-cyan-400"
            />
          ))}
        </div>
        <div className="flex justify-around mt-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
            <span key={index} className="text-xs text-gray-500">{day}</span>
          ))}
        </div>
      </div>

      {/* AI Protection Banner */}
      <div className="p-3 rounded-xl bg-emerald-400/5 border border-emerald-400/20 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-400/20 flex items-center justify-center">
          <Shield className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium text-white">AI Protection Active</div>
          <div className="text-xs text-gray-400">Battery health is being optimized</div>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400" />
      </div>
    </div>
  );
};

// Edge AI Status
const EdgeAIStatus = () => {
  return (
    <div className="glass-card rounded-xl p-3 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-gray-400">Edge AI</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs text-gray-300">Active</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-cyan-400" />
            <span className="text-xs text-gray-300">Real-Time</span>
          </div>
          <div className="flex items-center gap-1">
            <WifiOff className="w-3 h-3 text-emerald-400" />
            <span className="text-xs text-gray-300">Offline</span>
          </div>
          <div className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-emerald-400" />
            <span className="text-xs text-gray-300">Private</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Prototype Section
const PrototypeSection = () => {
  const sensors = [
    { name: 'Battery', value: '72%', icon: Battery, color: 'emerald' },
    { name: 'Temp', value: '32°C', icon: Thermometer, color: 'cyan' },
    { name: 'Demand', value: '38%', icon: Gauge, color: 'yellow' },
  ];

  const hardware = [
    { name: 'ESP32', desc: 'Edge Controller', icon: Cpu },
    { name: 'DHT22', desc: 'Environment', icon: Thermometer },
    { name: 'DS18B20', desc: 'Battery Temp', icon: Activity },
    { name: 'OLED', desc: 'Display', icon: Monitor },
    { name: 'RGB LED', desc: 'Status', icon: Lightbulb },
  ];

  return (
    <div className="glass-card rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">ESP32 Prototype</h2>
          <p className="text-xs text-gray-400">Edge Intelligence Engine</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs text-cyan-400">Live</span>
        </div>
      </div>

      {/* Live Sensors */}
      <div className="mb-4">
        <div className="text-xs text-gray-500 mb-2">Live Sensor Data</div>
        <div className="grid grid-cols-3 gap-2">
          {sensors.map((sensor, index) => (
            <motion.div
              key={index}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              className="glass-inner rounded-xl p-3 text-center"
            >
              <sensor.icon className={`w-5 h-5 mx-auto mb-1 ${
                sensor.color === 'emerald' ? 'text-emerald-400' :
                sensor.color === 'cyan' ? 'text-cyan-400' : 'text-yellow-400'
              }`} />
              <div className="text-lg font-bold text-white">{sensor.value}</div>
              <div className="text-xs text-gray-500">{sensor.name}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hardware List */}
      <div className="mb-4">
        <div className="text-xs text-gray-500 mb-2">Hardware Components</div>
        <div className="space-y-2">
          {hardware.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-inner rounded-lg p-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-white">{item.name}</span>
              </div>
              <span className="text-xs text-gray-500">{item.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Explanation */}
      <div className="p-3 rounded-xl bg-gray-800/50 text-center">
        <p className="text-xs text-gray-400">
          Prototype demonstrates the edge intelligence engine powering GridSense AI.
        </p>
      </div>
    </div>
  );
};

// Dashboard Screen
const DashboardScreen = () => {
  return (
    <div className="space-y-4">
      <VehicleStatusCard />
      <RangeIntelligenceCard />
      <BatteryAllocation />
      <AIRecommendationPanel />
      <EdgeAIStatus />
    </div>
  );
};

// V2H Screen
const V2HScreen = () => {
  return (
    <div className="space-y-4">
      <V2HCard />
      <AIRecommendationPanel />
    </div>
  );
};

// V2L Screen
const V2LScreen = () => {
  return (
    <div className="space-y-4">
      <V2LCard />
      <BatteryAllocation />
    </div>
  );
};

// Main App
function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [theme, setTheme] = useState<ThemeType>('dark');

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-950' : 'bg-gray-100'}`}>
      <Header theme={theme} setTheme={setTheme} />

      <main className="pb-24 pt-2 px-4 max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <DashboardScreen />
            </motion.div>
          )}
          {activeTab === 'v2h' && (
            <motion.div
              key="v2h"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <V2HScreen />
            </motion.div>
          )}
          {activeTab === 'v2l' && (
            <motion.div
              key="v2l"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <V2LScreen />
            </motion.div>
          )}
          {activeTab === 'health' && (
            <motion.div
              key="health"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <BatteryHealthScreen />
            </motion.div>
          )}
          {activeTab === 'prototype' && (
            <motion.div
              key="prototype"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <PrototypeSection />
              <EdgeAIStatus />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;