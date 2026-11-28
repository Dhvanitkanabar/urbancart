import { Schema, model, models, type Model, Types } from "mongoose";
import type { ShippingAddress, StatusHistoryEntry } from "@/types";

export interface IOrderItem {
  product: Types.ObjectId;
  name: string;
  image: string;
  price: number;
  variant: string;
  quantity: number;
}

export interface IOrder {
  orderNumber: string;
  user: Types.ObjectId;
  items: IOrderItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: "COD";
  status: string;
  statusHistory: StatusHistoryEntry[];
  deliveredAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    items: {
      type: [
        {
          product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
          name: { type: String, required: true },
          image: { type: String, required: true },
          price: { type: Number, required: true },
          variant: { type: String, required: true },
          quantity: { type: Number, required: true, min: 1 },
        },
      ],
      default: [],
    },
    shippingAddress: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    subtotal: { type: Number, required: true },
    shippingFee: { type: Number, required: true, default: 0 },
    total: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["COD"], default: "COD" },
    status: { type: String, required: true, default: "PENDING", index: true },
    statusHistory: {
      type: [
        {
          status: { type: String, required: true },
          changedBy: { type: String, required: true },
          role: { type: String, enum: ["USER", "ADMIN"], required: true },
          note: { type: String },
          changedAt: { type: Date, default: Date.now },
        },
      ],
      default: [],
    },
    deliveredAt: { type: Date },
  },
  { timestamps: true },
);

OrderSchema.index({ user: 1, createdAt: -1 });
OrderSchema.index({ status: 1, createdAt: -1 });

export const Order: Model<IOrder> = (models.Order as Model<IOrder>) || model<IOrder>("Order", OrderSchema);
