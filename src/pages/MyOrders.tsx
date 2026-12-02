import { Link, useNavigate } from 'react-router-dom';
import { Package, RotateCcw, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatDateTime, formatINR } from '../utils/format';
import { FoodImage } from '../components/FoodImage';
import { VegBadge } from '../components/VegBadge';

const STATUS_LABELS: Record<string, string> = {
  placed: 'Order Placed',
  confirmed: 'Kitchen Confirmed',
  preparing: 'Preparing Food',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
};

export function MyOrders() {
  const { orders } = useAuth();
  const { replaceCartWithItems } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleReorder = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    replaceCartWithItems(order.items);
    showToast({
      type: 'success',
      title: 'Items added to cart',
      description: `Reordering from ${order.restaurantName}`,
    });
    navigate('/cart');
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="border-b border-[#DCE3D8] pb-5">
        <h1 className="font-display text-[30px] font-bold tracking-tight text-[#252923] sm:text-[34px]">
          My Orders
        </h1>
        <p className="mt-1 text-sm text-[#596154]">
          Track active deliveries or reorder your past favourites in one tap
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-[20px] border border-[#DCE3D8] bg-white px-6 py-16 text-center shadow-card">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EDE5] text-[#174C3C]">
            <Package className="h-8 w-8" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-[#252923]">
            No orders yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#596154]">
            Once you place an order, you can track its live status and view receipts right here.
          </p>
          <Link
            to="/explore"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-6 py-3 text-sm font-bold text-white hover:bg-[#103A2D]"
          >
            Explore Restaurants
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {orders.map((order) => {
            const delivered = order.status === 'delivered';
            return (
              <div
                key={order.id}
                className="rounded-[20px] border border-[#DCE3D8] bg-white p-5 shadow-card sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3D8] pb-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
                      <FoodImage
                        src={order.restaurantImage}
                        alt={order.restaurantName}
                        className="h-full w-full"
                      />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/restaurant/${order.restaurantId}`}
                          className="text-lg font-bold text-[#252923] hover:text-[#174C3C]"
                        >
                          {order.restaurantName}
                        </Link>
                        <span className="font-mono text-xs font-semibold text-[#596154]">
                          #{order.id}
                        </span>
                      </div>
                      <p className="text-xs text-[#596154]">
                        {order.restaurantArea} • {formatDateTime(order.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-center">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        delivered
                          ? 'bg-[#E8EDE5] text-[#174C3C]'
                          : 'bg-[#174C3C] text-[#E6B88A]'
                      }`}
                    >
                      {delivered ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                      {STATUS_LABELS[order.status] ?? order.status}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#252923]">
                  {order.items.map((item) => (
                    <span
                      key={item.menuItem.id}
                      className="inline-flex items-center gap-1.5"
                    >
                      <VegBadge isVeg={item.menuItem.isVeg} />
                      <span className="font-medium">
                        {item.menuItem.name} × {item.quantity}
                      </span>
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE3D8] pt-4">
                  <div className="text-sm">
                    <span className="text-[#596154]">Total Paid: </span>
                    <span className="font-bold text-[#252923]">
                      {formatINR(order.total)}
                    </span>
                    <span className="ml-2 text-xs text-[#596154]">
                      ({order.paymentMethod})
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleReorder(order.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE3D8] bg-white px-4 py-2 text-xs font-bold text-[#252923] transition-colors duration-200 hover:border-[#174C3C] hover:text-[#174C3C]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reorder
                    </button>
                    <Link
                      to={`/order/${order.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#174C3C] px-4 py-2 text-xs font-bold text-white transition-colors duration-200 hover:bg-[#103A2D]"
                    >
                      {delivered ? 'View Receipt' : 'Track Live'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
