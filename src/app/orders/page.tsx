'use client';

import { useState } from 'react';
import { Search, Plus, Eye, Check, X, Truck, Clock, FileText } from 'lucide-react';
import { purchaseOrders } from '@/data';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  pending: { label: 'Pendiente', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  approved: { label: 'Aprobado', color: 'bg-blue-100 text-blue-800', icon: Check },
  shipped: { label: 'Enviado', color: 'bg-purple-100 text-purple-800', icon: Truck },
  delivered: { label: 'Entregado', color: 'bg-green-100 text-green-800', icon: Check },
  cancelled: { label: 'Cancelado', color: 'bg-red-100 text-red-800', icon: X },
};

const priorityConfig: Record<string, { label: string; color: string }> = {
  low: { label: 'Baja', color: 'text-gray-600' },
  medium: { label: 'Media', color: 'text-yellow-600' },
  high: { label: 'Alta', color: 'text-red-600' },
};

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<typeof purchaseOrders[0] | null>(null);

  const filteredOrders = purchaseOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          order.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 lg:ml-64">
        <Header title="Gestión de Pedidos" subtitle="Órdenes de compra y seguimiento" />
        
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {Object.entries(statusConfig).map(([key, config]) => {
              const count = purchaseOrders.filter(o => o.status === key).length;
              return (
                <div key={key} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <p className="text-2xl font-bold text-gray-900">{count}</p>
                  <p className="text-sm text-gray-500">{config.label}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex flex-col sm:flex-row gap-3 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      placeholder="Buscar por orden o proveedor..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  >
                    <option value="all">Todos los estados</option>
                    {Object.entries(statusConfig).map(([key, config]) => (
                      <option key={key} value={key}>{config.label}</option>
                    ))}
                  </select>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus size={18} />
                  <span>Nuevo Pedido</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 divide-y xl:divide-y-0 xl:divide-x divide-gray-100">
              <div className="xl:col-span-2">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orden</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Proveedor</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                      {filteredOrders.map((order) => {
                        const status = statusConfig[order.status];
                        const StatusIcon = status.icon;
                        return (
                          <tr 
                            key={order.id} 
                            className={`hover:bg-gray-50 transition-colors cursor-pointer ${selectedOrder?.id === order.id ? 'bg-blue-50' : ''}`}
                            onClick={() => setSelectedOrder(order)}
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <p className="font-medium text-gray-900">{order.orderNumber}</p>
                                <p className="text-xs text-gray-400">
                                  Prioridad: <span className={priorityConfig[order.priority].color}>{priorityConfig[order.priority].label}</span>
                                </p>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-700">{order.supplier}</td>
                            <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">${order.total.toLocaleString()}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                                <StatusIcon size={12} />
                                {status.label}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                <Eye size={16} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="p-6">
                {selectedOrder ? (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Detalle de Orden</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig[selectedOrder.status].color}`}>
                        {statusConfig[selectedOrder.status].label}
                      </span>
                    </div>
                    
                    <div className="space-y-4 mb-6">
                      <div>
                        <p className="text-sm text-gray-500">Número de Orden</p>
                        <p className="font-medium text-gray-900">{selectedOrder.orderNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Proveedor</p>
                        <p className="font-medium text-gray-900">{selectedOrder.supplier}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-500">Fecha de Orden</p>
                          <p className="font-medium text-gray-900">{selectedOrder.orderDate}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Entrega Esperada</p>
                          <p className="font-medium text-gray-900">{selectedOrder.deliveryDate}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-medium text-gray-900 mb-3">Productos</h4>
                      <div className="space-y-2">
                        {selectedOrder.products.map((item, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-medium text-gray-900">{item.productName}</p>
                                <p className="text-sm text-gray-500">{item.quantity} x ${item.unitPrice.toFixed(2)}</p>
                              </div>
                              <p className="font-medium text-gray-900">${item.total.toLocaleString()}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between items-center">
                        <p className="font-semibold text-gray-900">Total</p>
                        <p className="text-xl font-bold text-blue-600">${selectedOrder.total.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-2">
                      {selectedOrder.status === 'pending' && (
                        <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                          <Check size={18} />
                          Aprobar Orden
                        </button>
                      )}
                      {selectedOrder.status === 'approved' && (
                        <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                          <Truck size={18} />
                          Marcar como Enviado
                        </button>
                      )}
                      <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                        <FileText size={18} />
                        Generar PDF
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <Eye size={48} className="mx-auto mb-2 opacity-50" />
                      <p>Selecciona una orden para ver los detalles</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
