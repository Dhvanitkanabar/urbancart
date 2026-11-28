import { Schema, model, models, type Model, Types } from "mongoose";

export interface ICartItem {
  product: Types.ObjectId;
  variant: string;
  quantity: number;
}

export interface ICart {
  user: Types.ObjectId;
  items: ICartItem[];
  createdAt: Date;
  updatedAt: Date;
}

const CartSchema = new Schema<ICart>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    items: {
      type: [
        {
          product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
          variant: { type: String, required: true, default: "Default" },
          quantity: { type: Number, required: true, min: 1, default: 1 },
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
);

export const Cart: Model<ICart> = (models.Cart as Model<ICart>) || model<ICart>("Cart", CartSchema);
