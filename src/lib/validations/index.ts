import { z } from "zod";
import { ORDER_STATUSES } from "@/lib/order-status";

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
    email: z.string().trim().email("Enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters.").max(128),
    confirmPassword: z.string().min(8, "Please confirm your password."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export const productSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters.").max(120),
  slug: z.string().trim().min(3).max(140).optional(),
  description: z.string().trim().min(20, "Description must be at least 20 characters.").max(2000),
  price: z.coerce.number().positive("Price must be greater than zero."),
  stock: z.coerce.number().int("Stock must be a whole number.").min(0, "Stock cannot be negative."),
  category: z.string().trim().min(2),
  subCategory: z.string().trim().min(2),
  brand: z.string().trim().min(2),
  images: z.array(z.string().url("Every image must be a valid URL.")).min(1, "Add at least one image."),
  variants: z
    .array(
      z.object({
        label: z.string().trim().min(1, "Variant label is required."),
        sku: z.string().trim().min(1, "Variant SKU is required."),
      }),
    )
    .min(1, "Add at least one variant."),
  rating: z.coerce.number().min(0).max(5).default(0),
  numReviews: z.coerce.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
  badge: z.string().trim().max(40).optional(),
  featured: z.boolean().default(false),
  newArrival: z.boolean().default(false),
});

export const productFormSchema = productSchema.extend({
  images: z.string().min(1, "Add at least one image URL."),
  variants: z.string().min(1, "Add at least one variant."),
  price: z.coerce.number().positive("Price must be greater than zero."),
  stock: z.coerce.number().int().min(0),
  rating: z.coerce.number().min(0).max(5),
  numReviews: z.coerce.number().int().min(0),
});

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1),
  price: z.number().nonnegative(),
  image: z.string().min(1),
  variant: z.string().min(1),
  quantity: z.number().int().positive().max(99),
  stock: z.number().int().nonnegative().optional(),
  slug: z.string().optional(),
});

export const cartSchema = z.object({
  items: z.array(cartItemSchema).max(50),
});

export const shippingAddressSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(100),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number."),
  address: z.string().trim().min(8, "Address is too short.").max(250),
  city: z.string().trim().min(2, "City is required.").max(80),
  state: z.string().trim().min(2, "State is required.").max(80),
  pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit pincode."),
});

export const checkoutSchema = shippingAddressSchema.extend({
  paymentMethod: z.literal("COD"),
});

export const reviewSchema = z.object({
  productId: z.string().min(1),
  rating: z.coerce.number().int().min(1, "Choose a rating from 1 to 5.").max(5),
  comment: z.string().trim().min(10, "Review must be at least 10 characters.").max(1000),
});

export const reasonSchema = z.object({
  orderId: z.string().min(1),
  reason: z.string().trim().min(5, "Please enter a short reason.").max(300),
});

export const orderStatusSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum(ORDER_STATUSES),
  reason: z.string().trim().max(300).optional(),
});

export const productQuerySchema = z.object({
  search: z.string().trim().max(120).optional(),
  category: z.string().trim().max(80).optional(),
  subCategory: z.string().trim().max(80).optional(),
  brand: z.string().trim().max(80).optional(),
  sort: z.enum(["newest", "price-asc", "price-desc", "rating", "name"]).optional(),
  page: z.coerce.number().int().min(1).max(1000).optional(),
  limit: z.coerce.number().int().min(1).max(48).optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  ids: z.string().optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type ProductFormInput = z.infer<typeof productFormSchema>;
export type CartInput = z.infer<typeof cartSchema>;
export type CartItemInput = z.infer<typeof cartItemSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type OrderStatusInput = z.infer<typeof orderStatusSchema>;
