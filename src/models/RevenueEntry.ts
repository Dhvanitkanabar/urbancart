import { Schema, model, models, type Model, Types } from "mongoose";

export type RevenueType = "SALE" | "REFUND";

export interface IRevenueEntry {
  order: Types.ObjectId;
  type: RevenueType;
  amount: number;
  createdAt: Date;
  updatedAt: Date;
}

const RevenueEntrySchema = new Schema<IRevenueEntry>(
  {
    order: { type: Schema.Types.ObjectId, ref: "Order", required: true, index: true },
    type: { type: String, enum: ["SALE", "REFUND"], required: true },
    amount: { type: Number, required: true },
  },
  { timestamps: true },
);

RevenueEntrySchema.index({ createdAt: 1 });
RevenueEntrySchema.index({ type: 1, createdAt: 1 });

export const RevenueEntry: Model<IRevenueEntry> =
  (models.RevenueEntry as Model<IRevenueEntry>) || model<IRevenueEntry>("RevenueEntry", RevenueEntrySchema);
