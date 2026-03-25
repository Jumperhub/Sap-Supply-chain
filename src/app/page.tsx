'use client';

import { 
  Package, ShoppingCart, Users, AlertTriangle, 
  TrendingUp, DollarSign, Truck, Clock 
} from 'lucide-react';
import { dashboardMetrics, purchaseOrders, shipments } from '@/data';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const metrics = [
  { name: 'Total Productos', value: dashboardMetrics.totalProducts.toLocaleString(), icon: Package, color: 'blue', change: '+12%' },
  { name: 'Pedidos Totales', value: dashboardMetrics.totalOrders.toLocaleString(), icon: ShoppingCart, color: 'green', change: '+8%' },
  { name: 'Pedidos Pendientes', value: dashboardMetrics.pendingOrders.toLocaleString(), icon: Clock, color: 'yellow', change: '-3%' },
  { name: 'Proveedores Activos', value: dashboardMetrics.activeSuppliers.toLocaleString(), icon: Users, color: 'purple', change: '+5%' },
  { name: 'Items Bajo Stock', value: dashboardMetrics.lowStockItems.toLocaleString(), icon: AlertTriangle, color: 'red', change: '+2' },
  { name: 'Valor Inventario', value: `$${(dashboardMetrics.totalInventoryValue / 1000000).toFixed(2)}M`, icon: DollarSign, color: 'indigo', change: '+15%' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function DashboardPage() {
  const recentOrders = purchaseOrders.slice(0, 5);
  const recentShipments = shipments.slice(0, 3);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 lg:ml-64">
        <Header title="Dashboard" subtitle="Resumen de la cadena de suministros" />
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {metrics.map((metric) => (
              <div key={metric.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">{metric.name}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">{metric.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg bg-${metric.color}-100 flex items-center justify-center`}>
                    <metric.icon className={`text-${metric.color}-600`} size={24} />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1">
                  <TrendingUp size={16} className="text-green-500" />
                  <span className="text-sm text-green-600 font-medium">{metric.change}</span>
                  <span className="text-sm text-gray-400">vs mes anterior</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tendencia de Pedidos</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dashboardMetrics.ordersTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="orders" 
                      stroke="#3b82f6" 
                      fill="#3b82f6" 
                      fillOpacity={0.1}
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventario por Categoría</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dashboardMetrics.inventoryByCategory}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {dashboardMetrics.inventoryByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => `$${(Number(value) / 1000).toFixed(0)}K`}
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {dashboardMetrics.inventoryByCategory.map((item, index) => (
                  <div key={item.category} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-xs text-gray-600">{item.category}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Pedidos Recientes</h3>
                <a href="/orders" className="text-sm text-blue-600 hover:text-blue-700">Ver todos</a>
              </div>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{order.orderNumber}</p>
                      <p className="text-sm text-gray-500">{order.supplier}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                      <p className="text-sm text-gray-900 mt-1">${order.total.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Seguimiento de Envíos</h3>
                <a href="/logistics" className="text-sm text-blue-600 hover:text-blue-700">Ver todos</a>
              </div>
              <div className="space-y-4">
                {recentShipments.map((shipment) => (
                  <div key={shipment.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Truck size={16} className="text-gray-400" />
                        <span className="font-medium text-gray-900">{shipment.trackingNumber}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        shipment.status === 'delivered' ? 'bg-green-100 text-green-800' :
                        shipment.status === 'in_transit' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {shipment.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      {shipment.origin} → {shipment.destination}
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                      <span>{shipment.carrier}</span>
                      <span>•</span>
                      <span>ETA: {shipment.estimatedDelivery}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
