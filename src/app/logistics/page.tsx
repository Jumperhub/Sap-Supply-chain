'use client';

import { useState } from 'react';
import { Search, Truck, MapPin, Clock, CheckCircle, AlertCircle, Package, ChevronDown, ChevronUp } from 'lucide-react';
import { shipments } from '@/data';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  processing: { label: 'Procesando', color: 'bg-yellow-100 text-yellow-800', icon: Package },
  in_transit: { label: 'En Tránsito', color: 'bg-blue-100 text-blue-800', icon: Truck },
  delivered: { label: 'Entregado', color: 'bg-green-100 text-green-800', icon: CheckCircle },
  delayed: { label: 'Retrasado', color: 'bg-red-100 text-red-800', icon: AlertCircle },
};

export default function LogisticsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [expandedShipment, setExpandedShipment] = useState<string | null>(null);

  const filteredShipments = shipments.filter(shipment => {
    const matchesSearch = shipment.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          shipment.orderId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || shipment.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 lg:ml-64">
        <Header title="Logística y Envíos" subtitle="Seguimiento de entregas y rutas" />
        
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {Object.entries(statusConfig).map(([key, config]) => {
              const count = shipments.filter(s => s.status === key).length;
              return (
                <div key={key} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.color}`}>
                      <config.icon size={20} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{count}</p>
                      <p className="text-sm text-gray-500">{config.label}</p>
                    </div>
                  </div>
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
                      placeholder="Buscar por tracking u orden..."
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
              </div>
            </div>

            <div className="p-6 space-y-4">
              {filteredShipments.map((shipment) => {
                const status = statusConfig[shipment.status];
                const StatusIcon = status.icon;
                const isExpanded = expandedShipment === shipment.id;

                return (
                  <div key={shipment.id} className="border border-gray-200 rounded-xl overflow-hidden">
                    <div 
                      className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => setExpandedShipment(isExpanded ? null : shipment.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${status.color}`}>
                            <Truck size={24} />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{shipment.trackingNumber}</p>
                            <p className="text-sm text-gray-500">Orden: {shipment.orderId}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-6">
                          <div className="hidden md:block text-right">
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin size={14} className="text-gray-400" />
                              <span className="text-gray-600">{shipment.origin}</span>
                              <span className="text-gray-400">→</span>
                              <span className="text-gray-900 font-medium">{shipment.destination}</span>
                            </div>
                          </div>
                          
                          <div className="hidden md:block text-right">
                            <p className="text-sm text-gray-500">Transportista</p>
                            <p className="font-medium text-gray-900">{shipment.carrier}</p>
                          </div>
                          
                          <div className="text-right">
                            <p className="text-sm text-gray-500">Entrega Estimada</p>
                            <p className="font-medium text-gray-900">{shipment.estimatedDelivery}</p>
                          </div>
                          
                          <div className="px-4">
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                              <StatusIcon size={12} />
                              {status.label}
                            </span>
                          </div>
                          
                          <button className="p-2 text-gray-400 hover:text-gray-600">
                            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                          </button>
                        </div>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-gray-200 bg-gray-50 p-6">
                        <h4 className="font-medium text-gray-900 mb-4">Historial de Seguimiento</h4>
                        <div className="space-y-4">
                          {shipment.events.map((event, index) => (
                            <div key={index} className="flex gap-4">
                              <div className="flex flex-col items-center">
                                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                                {index < shipment.events.length - 1 && (
                                  <div className="w-0.5 h-full bg-gray-300 mt-1"></div>
                                )}
                              </div>
                              <div className="flex-1 pb-4">
                                <div className="flex items-center gap-2">
                                  <p className="font-medium text-gray-900">{event.status}</p>
                                  <span className="text-gray-400">•</span>
                                  <p className="text-sm text-gray-500 flex items-center gap-1">
                                    <Clock size={12} />
                                    {event.date}
                                  </p>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                                  <MapPin size={10} />
                                  {event.location}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {shipment.actualDelivery && (
                          <div className="mt-4 p-4 bg-green-50 rounded-lg">
                            <p className="text-green-800 font-medium">
                              ✓ Entregado el {shipment.actualDelivery}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
