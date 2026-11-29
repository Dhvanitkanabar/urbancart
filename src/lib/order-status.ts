import type { Role } from "@/types";

export const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "REJECTED",
  "RETURN_REQUESTED",
  "RETURNED",
  "RETURN_REJECTED",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

type Transition = {
  to: OrderStatus;
  actors: Role[];
  requiresReason: boolean;
  label: string;
};

export const STATUS_TRANSITIONS: Record<OrderStatus, Transition[]> = {
  PENDING: [
    { to: "CONFIRMED", actors: ["ADMIN"], requiresReason: false, label: "Confirm order" },
    { to: "REJECTED", actors: ["ADMIN"], requiresReason: true, label: "Reject order" },
    { to: "CANCELLED", actors: ["USER", "ADMIN"], requiresReason: true, label: "Cancel order" },
  ],
  CONFIRMED: [
    { to: "SHIPPED", actors: ["ADMIN"], requiresReason: false, label: "Mark shipped" },
    { to: "REJECTED", actors: ["ADMIN"], requiresReason: true, label: "Reject order" },
    { to: "CANCELLED", actors: ["USER", "ADMIN"], requiresReason: true, label: "Cancel order" },
  ],
  SHIPPED: [{ to: "DELIVERED", actors: ["ADMIN"], requiresReason: false, label: "Mark delivered" }],
  DELIVERED: [{ to: "RETURN_REQUESTED", actors: ["USER"], requiresReason: true, label: "Request return" }],
  RETURN_REQUESTED: [
    { to: "RETURNED", actors: ["ADMIN"], requiresReason: true, label: "Approve return" },
    { to: "RETURN_REJECTED", actors: ["ADMIN"], requiresReason: true, label: "Reject return" },
  ],
  CANCELLED: [],
  REJECTED: [],
  RETURNED: [],
  RETURN_REJECTED: [],
};

export const TERMINAL_STATUSES: OrderStatus[] = [
  "CANCELLED",
  "REJECTED",
  "RETURNED",
  "RETURN_REJECTED",
];

export const STATUS_META: Record<
  OrderStatus,
  { label: string; tone: string; dot: string; description: string }
> = {
  PENDING: {
    label: "Pending",
    tone: "bg-[#fef9c2] text-[#874b00]",
    dot: "bg-warning",
    description: "Placed and waiting for admin confirmation.",
  },
  CONFIRMED: {
    label: "Confirmed",
    tone: "bg-[#dbeafe] text-[#1447e6]",
    dot: "bg-info",
    description: "Accepted by the operations team.",
  },
  SHIPPED: {
    label: "Shipped",
    tone: "bg-[#ede9fe] text-[#5b21b6]",
    dot: "bg-[#7c3aed]",
    description: "Handed to the courier partner.",
  },
  DELIVERED: {
    label: "Delivered",
    tone: "bg-[#dcfce7] text-[#016630]",
    dot: "bg-success",
    description: "Delivered to the customer.",
  },
  CANCELLED: {
    label: "Cancelled",
    tone: "bg-[#fee2e2] text-[#991b1b]",
    dot: "bg-danger",
    description: "Cancelled before shipping.",
  },
  REJECTED: {
    label: "Rejected",
    tone: "bg-[#fee2e2] text-[#991b1b]",
    dot: "bg-danger",
    description: "Rejected by the operations team.",
  },
  RETURN_REQUESTED: {
    label: "Return requested",
    tone: "bg-[#f3e8ff] text-[#8200da]",
    dot: "bg-[#a855f7]",
    description: "Awaiting return review.",
  },
  RETURNED: {
    label: "Returned",
    tone: "bg-[#f3f4f6] text-[#364153]",
    dot: "bg-muted",
    description: "Return approved and stock restored.",
  },
  RETURN_REJECTED: {
    label: "Return rejected",
    tone: "bg-[#fee2e2] text-[#991b1b]",
    dot: "bg-danger",
    description: "Return request was declined.",
  },
};

export const RETURN_WINDOW_DAYS = 7;

export function getAllowedTransitions(status: string, role: Role) {
  const key = status as OrderStatus;
  if (!STATUS_TRANSITIONS[key]) return [];
  return STATUS_TRANSITIONS[key].filter((transition) => transition.actors.includes(role));
}

export function canTransition(from: string, to: string, role: Role) {
  return getAllowedTransitions(from, role).some((transition) => transition.to === to);
}

export function isTerminal(status: string) {
  return TERMINAL_STATUSES.includes(status as OrderStatus);
}

export function transitionRequiresReason(from: string, to: string) {
  const transition = STATUS_TRANSITIONS[from as OrderStatus]?.find((item) => item.to === to);
  return transition?.requiresReason ?? false;
}

export function isWithinReturnWindow(deliveredAt?: string | Date) {
  if (!deliveredAt) return false;
  const deadline = new Date(deliveredAt).getTime() + RETURN_WINDOW_DAYS * 24 * 60 * 60 * 1000;
  return Date.now() <= deadline;
}

export function statusMeta(status: string) {
  return STATUS_META[status as OrderStatus] ?? {
    label: status.replaceAll("_", " "),
    tone: "bg-surface text-muted",
    dot: "bg-muted",
    description: "",
  };
}

export function restoresStock(status: string) {
  return ["CANCELLED", "REJECTED", "RETURNED"].includes(status);
}
