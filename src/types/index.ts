export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  minStock: number;
  maxStock: number;
  location: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
  rating: number;
  products: string[];
  status: 'active' | 'inactive';
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  supplier: string;
  products: OrderItem[];
  total: number;
  status: 'pending' | 'approved' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  deliveryDate: string;
  priority: 'low' | 'medium' | 'high';
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface InventoryMovement {
  id: string;
  productId: string;
  type: 'in' | 'out' | 'transfer';
  quantity: number;
  date: string;
  reference: string;
  notes: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  orderId: string;
  carrier: string;
  status: 'processing' | 'in_transit' | 'delivered' | 'delayed';
  origin: string;
  destination: string;
  estimatedDelivery: string;
  actualDelivery?: string;
  events: TrackingEvent[];
}

export interface TrackingEvent {
  date: string;
  location: string;
  status: string;
  description: string;
}

export interface DashboardMetrics {
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  activeSuppliers: number;
  lowStockItems: number;
  totalInventoryValue: number;
  ordersTrend: { month: string; orders: number }[];
  inventoryByCategory: { category: string; value: number }[];
}
