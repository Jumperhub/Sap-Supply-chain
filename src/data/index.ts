import { Product, Supplier, PurchaseOrder, Shipment, DashboardMetrics } from '@/types';

export const products: Product[] = [
  { id: '1', sku: 'SKU-001', name: 'Tornillo M8x50', category: 'Ferretería', quantity: 15000, unit: 'pzas', minStock: 5000, maxStock: 25000, location: 'A-01-02', status: 'in_stock' },
  { id: '2', sku: 'SKU-002', name: 'Tuerca M8', category: 'Ferretería', quantity: 12000, unit: 'pzas', minStock: 5000, maxStock: 20000, location: 'A-01-03', status: 'in_stock' },
  { id: '3', sku: 'SKU-003', name: 'Arandel Plana 8mm', category: 'Ferretería', quantity: 3000, unit: 'pzas', minStock: 5000, maxStock: 15000, location: 'A-01-04', status: 'low_stock' },
  { id: '4', sku: 'SKU-004', name: 'Cable UTP Cat6', category: 'Electricidad', quantity: 500, unit: 'mts', minStock: 200, maxStock: 2000, location: 'B-02-01', status: 'in_stock' },
  { id: '5', sku: 'SKU-005', name: 'Tubo PVC 2"', category: 'Plomería', quantity: 800, unit: 'mts', minStock: 300, maxStock: 1500, location: 'C-01-01', status: 'in_stock' },
  { id: '6', sku: 'SKU-006', name: 'Codo PVC 90°', category: 'Plomería', quantity: 150, unit: 'pzas', minStock: 200, maxStock: 800, location: 'C-01-02', status: 'low_stock' },
  { id: '7', sku: 'SKU-007', name: 'Pintura Esmalte', category: 'Pinturas', quantity: 0, unit: 'lt', minStock: 50, maxStock: 300, location: 'D-01-01', status: 'out_of_stock' },
  { id: '8', sku: 'SKU-008', name: 'Lija Fina 180', category: 'Herramientas', quantity: 450, unit: 'pzas', minStock: 100, maxStock: 500, location: 'E-01-01', status: 'in_stock' },
];

export const suppliers: Supplier[] = [
  { id: '1', name: 'Ferretería El Tornillo S.A.', contact: 'Carlos Mendoza', email: 'carlos@eltornillo.com', phone: '555-123-4567', address: 'Av. Industrial 123, CDMX', rating: 4.5, products: ['SKU-001', 'SKU-002', 'SKU-003'], status: 'active' },
  { id: '2', name: 'CableMax Industries', contact: 'María López', email: 'maria@cablemax.com', phone: '555-234-5678', address: 'Calle Eléctrica 456, Monterrey', rating: 4.8, products: ['SKU-004'], status: 'active' },
  { id: '3', name: 'Plomería Integral', contact: 'Juan Pérez', email: 'juan@plomeria.mx', phone: '555-345-6789', address: 'Blvd. Sanitarios 789, Guadalajara', rating: 4.2, products: ['SKU-005', 'SKU-006'], status: 'active' },
  { id: '4', name: 'Pinturas del Norte', contact: 'Ana García', email: 'ana@pinturasnorte.com', phone: '555-456-7890', address: 'Av. Colores 321, Tijuana', rating: 4.6, products: ['SKU-007'], status: 'active' },
  { id: '5', name: 'Herramientas Premium', contact: 'Roberto Sánchez', email: 'roberto@hpremium.com', phone: '555-567-8901', address: 'Carretera Herramientas 654, Puebla', rating: 3.9, products: ['SKU-008'], status: 'inactive' },
];

export const purchaseOrders: PurchaseOrder[] = [
  { id: '1', orderNumber: 'PO-2026-001', supplier: 'Ferretería El Tornillo S.A.', products: [{ productId: '1', productName: 'Tornillo M8x50', quantity: 5000, unitPrice: 0.15, total: 750 }, { productId: '3', productName: 'Arandel Plana 8mm', quantity: 3000, unitPrice: 0.05, total: 150 }], total: 900, status: 'pending', orderDate: '2026-03-20', deliveryDate: '2026-03-27', priority: 'high' },
  { id: '2', orderNumber: 'PO-2026-002', supplier: 'Plomería Integral', products: [{ productId: '6', productName: 'Codo PVC 90°', quantity: 500, unitPrice: 8.50, total: 4250 }], total: 4250, status: 'approved', orderDate: '2026-03-19', deliveryDate: '2026-03-26', priority: 'medium' },
  { id: '3', orderNumber: 'PO-2026-003', supplier: 'Pinturas del Norte', products: [{ productId: '7', productName: 'Pintura Esmalte', quantity: 100, unitPrice: 85.00, total: 8500 }], total: 8500, status: 'shipped', orderDate: '2026-03-15', deliveryDate: '2026-03-22', priority: 'high' },
  { id: '4', orderNumber: 'PO-2026-004', supplier: 'CableMax Industries', products: [{ productId: '4', productName: 'Cable UTP Cat6', quantity: 1000, unitPrice: 12.00, total: 12000 }], total: 12000, status: 'delivered', orderDate: '2026-03-01', deliveryDate: '2026-03-10', priority: 'low' },
  { id: '5', orderNumber: 'PO-2026-005', supplier: 'Herramientas Premium', products: [{ productId: '8', productName: 'Lija Fina 180', quantity: 200, unitPrice: 3.50, total: 700 }], total: 700, status: 'cancelled', orderDate: '2026-03-18', deliveryDate: '2026-03-25', priority: 'low' },
];

export const shipments: Shipment[] = [
  { id: '1', trackingNumber: 'TRK-2026-1001', orderId: 'PO-2026-003', carrier: 'FedEx', status: 'in_transit', origin: 'Tijuana, BC', destination: 'CDMX', estimatedDelivery: '2026-03-22', events: [{ date: '2026-03-21 08:00', location: 'Tijuana, BC', status: 'departed', description: 'Paquete salido de origen' }, { date: '2026-03-21 15:30', location: 'Hermosillo, SON', status: 'in_transit', description: 'En tránsito hacia destino' }] },
  { id: '2', trackingNumber: 'TRK-2026-1002', orderId: 'PO-2026-002', carrier: 'DHL', status: 'processing', origin: 'Guadalajara, JAL', destination: 'CDMX', estimatedDelivery: '2026-03-26', events: [{ date: '2026-03-20 10:00', location: 'Guadalajara, JAL', status: 'received', description: 'Paquete recibido en almacén' }] },
  { id: '3', trackingNumber: 'TRK-2026-1003', orderId: 'PO-2026-001', carrier: 'UPS', status: 'delivered', origin: 'CDMX', destination: 'Querétaro, QRO', estimatedDelivery: '2026-03-19', actualDelivery: '2026-03-19', events: [{ date: '2026-03-18 09:00', location: 'CDMX', status: 'shipped', description: 'Paquete recogido' }, { date: '2026-03-19 14:20', location: 'Querétaro, QRO', status: 'delivered', description: 'Entregado exitosamente' }] },
];

export const dashboardMetrics: DashboardMetrics = {
  totalProducts: 847,
  totalOrders: 156,
  pendingOrders: 12,
  activeSuppliers: 23,
  lowStockItems: 8,
  totalInventoryValue: 1250000,
  ordersTrend: [
    { month: 'Ene', orders: 45 },
    { month: 'Feb', orders: 52 },
    { month: 'Mar', orders: 59 },
  ],
  inventoryByCategory: [
    { category: 'Ferretería', value: 350000 },
    { category: 'Electricidad', value: 280000 },
    { category: 'Plomería', value: 220000 },
    { category: 'Pinturas', value: 180000 },
    { category: 'Herramientas', value: 120000 },
  ],
};
