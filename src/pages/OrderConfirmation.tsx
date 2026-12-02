import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  PackageCheck,
  Receipt,
  Truck,
  Utensils,
  ArrowRight,
  FastForward,
} from 'lucide-react';
import { ORDER_STEPS, useAuth } from '../context/AuthContext';
import { OrderStatusStep } from '../types';
import { formatDateTime, formatINR } from '../utils/format';
import { VegBadge } from '../components/VegBadge';

const STEP_META: Record<
  OrderStatusStep,
  { label: string; sublabel: string; Icon: typeof CheckCircle2 }
> = {
  placed: {
    label: 'Order placed',
    sublabel: 'We have received your order details.',
    Icon: Receipt,
  },
  confirmed: {
    label: 'Restaurant confirmed',
    sublabel: 'The kitchen has accepted your order.',
    Icon: CheckCircle2,
  },
  preparing: {
    label: 'Food being prepared',
    sublabel: 'Chefs are freshly cooking and packing your dishes.',
    Icon: ChefHat,
  },
  out_for_delivery: {
    label: 'Out for delivery',
    sublabel: 'Delivery partner is on the way to your doorstep.',
    Icon: Truck,
  },
  delivered: {
    label: 'Delivered',
    sublabel: 'Enjoy your meal! Good food, better moments.',
    Icon: PackageCheck,
  },
};

export function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById, advanceOrderStatus } = useAuth();
  const order = orderId ? getOrderById(orderId) : undefined;

  useEffect(() => {
    if (!order || order.status === 'delivered') return;
    const timer = window.setInterval(() => {
      advanceOrderStatus(order.id);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [order, advanceOrderStatus]);

  if (!order) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="type-feature text-[26px] text-[#252923] sm:text-[30px]">
          Order not found
        </h1>
        <p className="mt-2 text-sm text-[#596154]">
          We couldn&apos;t find an order with ID {orderId}.
        </p>
        <Link
          to="/orders"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-6 py-3 text-sm font-bold text-white hover:bg-[#103A2D]"
        >
          View My Orders
        </Link>
      </main>
    );
  }

  const currentStepIdx = ORDER_STEPS.indexOf(order.status);
  const isDelivered = order.status === 'delivered';

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Confirmation Banner */}
      <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3D8] pb-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                isDelivered
                  ? 'bg-[#174C3C] text-[#E6B88A]'
                  : 'bg-[#E8EDE5] text-[#174C3C]'
              }`}
            >
              {isDelivered ? (
                <PackageCheck className="h-7 w-7" />
              ) : (
                <Utensils className="h-7 w-7" />
              )}
            </div>
            <div>
              <span className="inline-block rounded-lg bg-[#E6B88A]/45 px-2.5 py-0.5 font-mono text-xs font-bold text-[#252923]">
                Order ID: {order.id}
              </span>
              <h1 className="mt-2 type-feature text-[26px] text-[#252923] sm:text-[32px]">
                {isDelivered
                  ? 'Order Delivered'
                  : 'Thank you! Your order is confirmed'}
              </h1>
              <p className="mt-1 text-sm text-[#596154]">
                Placed on {formatDateTime(order.createdAt)} •{' '}
                <span className="font-semibold text-[#252923]">
                  {order.restaurantName}
                </span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB] px-4 py-3 text-left sm:text-right">
            <p className="text-xs font-semibold text-[#596154]">
              {isDelivered ? 'Delivered in' : 'Estimated Delivery'}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-lg font-bold text-[#174C3C] sm:justify-end">
              <Clock className="h-4 w-4" />
              {order.estimatedDeliveryMins} mins
            </p>
          </div>
        </div>

        {/* 5-Step Live Status Timeline */}
        <div className="mt-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[#252923]">
              Live Order Status
            </h2>
            {!isDelivered && (
              <button
                type="button"
                onClick={() => advanceOrderStatus(order.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#174C3C]/30 bg-[#E8EDE5] px-3 py-1.5 text-xs font-bold text-[#174C3C] transition-colors duration-200 hover:bg-[#174C3C] hover:text-white"
              >
                <FastForward className="h-3.5 w-3.5" />
                Simulate Next Stage
              </button>
            )}
          </div>

          <div className="mt-6 space-y-5">
            {ORDER_STEPS.map((step, index) => {
              const meta = STEP_META[step];
              const Icon = meta.Icon;
              const completed = index <= currentStepIdx;
              const isCurrent = index === currentStepIdx;

              return (
                <div key={step} className="relative flex items-start gap-4">
                  {index < ORDER_STEPS.length - 1 && (
                    <div
                      className={`absolute left-[19px] top-10 h-7 w-0.5 ${
                        index < currentStepIdx ? 'bg-[#174C3C]' : 'bg-[#DCE3D8]'
                      }`}
                    />
                  )}

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200 ${
                      completed
                        ? isCurrent && !isDelivered
                          ? 'border-[#174C3C] bg-[#174C3C] text-[#E6B88A] shadow-float'
                          : 'border-[#174C3C] bg-[#174C3C] text-white'
                        : 'border-[#DCE3D8] bg-white text-[#596154]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="pt-1">
                    <p
                      className={`text-sm font-bold ${
                        completed ? 'text-[#252923]' : 'text-[#596154]'
                      }`}
                    >
                      {meta.label}
                      {isCurrent && !isDelivered && (
                        <span className="ml-2 inline-block rounded-full bg-[#E8EDE5] px-2.5 py-0.5 text-[10px] font-bold text-[#174C3C]">
                          In progress
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-[#596154]">{meta.sublabel}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-card">
          <h3 className="flex items-center gap-2 text-base font-bold text-[#252923]">
            <MapPin className="h-4 w-4 text-[#174C3C]" />
            Delivery Details
          </h3>
          <div className="mt-3 space-y-1 text-sm text-[#596154]">
            <p className="font-bold text-[#252923]">{order.customerName}</p>
            <p>+91 {order.customerPhone}</p>
            <p className="pt-1">
              {order.deliveryAddress.line1}
              {order.deliveryAddress.line2 ? `, ${order.deliveryAddress.line2}` : ''}
            </p>
            <p>
              {order.deliveryAddress.city} - {order.deliveryAddress.pincode}
            </p>
            {order.deliveryInstructions && (
              <p className="pt-2 text-xs font-medium text-[#174C3C]">
                Note: &ldquo;{order.deliveryInstructions}&rdquo;
              </p>
            )}
          </div>
          <div className="mt-4 border-t border-[#DCE3D8] pt-3 text-xs text-[#596154]">
            Payment Method:{' '}
            <span className="font-bold text-[#252923]">{order.paymentMethod}</span>
          </div>
        </div>

        <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-card">
          <h3 className="text-base font-bold text-[#252923]">Order Receipt</h3>
          <div className="mt-3 space-y-2 border-b border-[#DCE3D8] pb-3 text-sm">
            {order.items.map((item) => (
              <div
                key={item.menuItem.id}
                className="flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2 text-[#252923]">
                  <VegBadge isVeg={item.menuItem.isVeg} />
                  <span>
                    {item.menuItem.name} × {item.quantity}
                  </span>
                </span>
                <span className="font-semibold text-[#252923]">
                  {formatINR(item.menuItem.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 space-y-1.5 text-xs text-[#596154]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatINR(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery &amp; Platform Fee</span>
              <span>{formatINR(order.deliveryFee + order.platformFee)}</span>
            </div>
            <div className="flex justify-between">
              <span>GST</span>
              <span>{formatINR(order.gst)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#174C3C]">
                <span>Discount ({order.couponCode})</span>
                <span>−{formatINR(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-[#DCE3D8] pt-2 text-base font-bold text-[#174C3C]">
              <span>Total Paid</span>
              <span>{formatINR(order.total)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/orders"
          className="rounded-xl border border-[#DCE3D8] bg-white px-6 py-3 text-sm font-bold text-[#252923] transition-colors hover:border-[#174C3C]"
        >
          View All Orders
        </Link>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-6 py-3 text-sm font-bold text-white shadow-float transition-colors hover:bg-[#103A2D]"
        >
          Order More Food
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
