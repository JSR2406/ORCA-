"use client";

interface DashboardMetrics {
  activeFloats: number;
  totalProfiles: number;
  recentObservations: number;
  activeHazards: number;
  activeRoutes: number;
  dataFreshness: string;
  systemStatus: "healthy" | "degraded" | "warning";
  lastUpdate: string;
}

export function CommandCenterDashboard() {
  const metrics: DashboardMetrics = {
    activeFloats: 16,
    totalProfiles: 1184,
    recentObservations: 35520,
    activeHazards: 3,
    activeRoutes: 2,
    dataFreshness: "6 hours",
    systemStatus: "healthy",
    lastUpdate: "2026-08-28 14:30 UTC",
  };

  return (
    <div className="h-screen w-full bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white font-bold">
              ORCA
            </div>
            <h1 className="text-xl font-semibold text-gray-900">Marine Intelligence Platform — Demo</h1>
            <span className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-900">SIMULATED</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs text-gray-500">Sample timestamp</div>
              <div className="text-sm font-mono text-gray-900">{metrics.lastUpdate}</div>
            </div>
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="text-right">
              <div className="text-xs text-gray-500">Sample data age</div>
              <div className="text-sm font-mono text-gray-900">{metrics.dataFreshness}</div>
            </div>
          </div>
        </div>
      </header>
      
      <div role="note" className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950">
        Demonstration only. All displayed metrics and system indicators are simulated examples. Map layers are unavailable; no live marine feeds are connected here. Not for navigation or safety decisions.
      </div>
      {/* Metrics Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-6 gap-4">
          <MetricCard 
            label="Sample floats"
            value={metrics.activeFloats} 
            icon="🛰️"
            trend="+2 this week"
            trendUp={true}
          />
          <MetricCard 
            label="Sample profiles"
            value={metrics.totalProfiles.toLocaleString()} 
            icon="📊"
            trend="+45 today"
            trendUp={true}
          />
          <MetricCard 
            label="Sample observations"
            value={metrics.recentObservations.toLocaleString()} 
            icon="📈"
            trend="+1,240 today"
            trendUp={true}
          />
          <MetricCard 
            label="Sample hazards"
            value={metrics.activeHazards} 
            icon="⚠️"
            trend={metrics.activeHazards > 0 ? "Example alerts" : "No sample alerts"}
            trendUp={metrics.activeHazards === 0}
            alert={metrics.activeHazards > 0}
          />
          <MetricCard 
            label="Sample routes"
            value={metrics.activeRoutes} 
            icon="🗺️"
            trend="2 planned"
          />
          <MetricCard 
            label="Sample data age"
            value={metrics.dataFreshness} 
            icon="🕐"
            trend="Fixed example (not refreshed)"
          />
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4 border-t border-gray-200">
            <div className="font-semibold text-sm mb-2">Example actions (unavailable)</div>
            <div className="space-y-2">
              <button disabled aria-disabled="true" className="cursor-not-allowed opacity-60 w-full px-3 py-2 text-left bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm">
                🔍 New Route Analysis
              </button>
              <button disabled aria-disabled="true" className="cursor-not-allowed opacity-60 w-full px-3 py-2 text-left bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm">
                ⚠️ Hazard Assessment
              </button>
              <button disabled aria-disabled="true" className="cursor-not-allowed opacity-60 w-full px-3 py-2 text-left bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors text-sm">
                📈 Scenario Projection
              </button>
              <button disabled aria-disabled="true" className="cursor-not-allowed opacity-60 w-full px-3 py-2 text-left bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors text-sm">
                📋 Export Data
              </button>
            </div>
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="font-semibold text-sm mb-2">Example Queries</div>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="p-2 bg-gray-50 rounded-lg">
                <div className="font-medium">Temperature in Arabian Sea</div>
                <div className="text-xs text-gray-500">2 min ago • en-IN</div>
              </div>
              <div className="p-2 bg-gray-50 rounded-lg">
                <div className="font-medium">Mumbai to Goa Route Safety</div>
                <div className="text-xs text-gray-500">15 min ago • hi-IN</div>
              </div>
              <div className="p-2 bg-gray-50 rounded-lg">
                <div className="font-medium">Cyclone Alert - Bay of Bengal</div>
                <div className="text-xs text-gray-500">1 hour ago • en-IN</div>
              </div>
            </div>
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="font-semibold text-sm mb-2">Example system components (not monitored)</div>
            <div className="space-y-1 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>API Gateway</span>
                <span className="text-amber-700">● Simulated</span>
              </div>
              <div className="flex justify-between">
                <span>Database</span>
                <span className="text-amber-700">● Simulated</span>
              </div>
              <div className="flex justify-between">
                <span>ARGO Pipeline</span>
                <span className="text-amber-700">● Simulated</span>
              </div>
              <div className="flex justify-between">
                <span>Voice Services</span>
                <span className="text-amber-700">● Simulated</span>
              </div>
            </div>
          </div>
        </aside>
        
        {/* The old dashboard imported placeholder layer components that rendered null.
            Do not invent map, hazard or route layers to satisfy a build. */}
        <main className="flex-1 relative min-h-[20rem] flex items-center justify-center bg-slate-100">
          <div className="max-w-md p-6 text-center border border-slate-200 rounded-lg bg-white">
            <h2 className="text-lg font-semibold text-slate-900">Marine map unavailable</h2>
            <p className="mt-2 text-sm text-slate-600">
              This dashboard has no verified marine feed. Map layers, routes, geofences and forecasts are not connected.
              The values shown above are fixed demonstration examples only.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

function MetricCard({ 
  label, 
  value, 
  icon, 
  trend, 
  trendUp = true, 
  alert = false 
}: { 
  label: string; 
  value: string | number; 
  icon: string; 
  trend: string; 
  trendUp?: boolean; 
  alert?: boolean; 
}) {
  return (
    <div className={`p-3 rounded-lg border ${alert ? "border-red-200 bg-red-50" : "border-gray-200 bg-white"}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <div>
            <div className="text-xs text-gray-500">{label}</div>
            <div className="text-2xl font-bold text-gray-900">{value}</div>
          </div>
        </div>
        <div className={`text-xs ${trendUp ? "text-green-600" : "text-red-600"}`}>
          {trendUp ? "↑ " : "↓ "}{trend}
        </div>
      </div>
    </div>
  );
}

export default CommandCenterDashboard;