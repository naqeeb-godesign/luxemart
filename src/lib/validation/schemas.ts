import { z } from "zod";

const required = (message: string) => z.string().trim().min(1, message);
const money = (message: string) => z.number(message).min(0, "Enter zero or more");
const wholeNumber = (message: string) => z.number(message).int("Use a whole number").min(0, "Enter zero or more");
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens");
const imageSource = z.string().refine((v) => /^(\/|https:\/\/|data:image\/)/.test(v), "Use an https:// image address");
const optionalUrl = z.union([z.literal(""), z.url("Enter a full web address, starting with https://")]);

const UK_POSTCODE = /^([A-Z]{1,2}\d[A-Z\d]?) ?(\d[A-Z]{2})$/;
export const postcodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(UK_POSTCODE, "Enter a UK postcode, such as SW1A 1AA")
  .transform((value) => value.replace(UK_POSTCODE, "$1 $2"));

const UK_PHONE = /^(?:\+44|0)\d{9,10}$/;
export const contactSchema = z.object({
  firstName: required("Enter a first name"),
  lastName: required("Enter a last name"),
  email: z.email("Enter an email address, such as name@example.com"),
  phone: z
    .string()
    .trim()
    .refine((v) => UK_PHONE.test(v.replace(/[\s()-]/g, "")), "Enter a UK phone number"),
});

export const addressSchema = z.object({
  line1: required("Enter the first line of the address"),
  line2: z.string().trim(),
  city: required("Enter a town or city"),
  county: z.string().trim(),
  postcode: postcodeSchema,
});

export const checkoutSchema = z.object({
  contact: contactSchema,
  address: addressSchema,
  shippingMethod: z.enum(["standard", "express"]),
  paymentMethod: z.enum(["card", "apple-pay", "google-pay"]),
  acceptTerms: z.boolean().refine(Boolean, "Accept the terms to place your order"),
});
export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const emailOnlySchema = z.object({
  email: z.email("Enter an email address, such as name@example.com"),
});

export const registerSchema = contactSchema.extend({ address: addressSchema });
export type RegisterValues = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email("Enter your email address"),
  password: required("Enter your password"),
});

export const messageSchema = z.object({
  name: required("Enter your name"),
  email: z.email("Enter an email address, such as name@example.com"),
  message: z.string().trim().min(10, "Tell us a little more, at least 10 characters"),
});

export const reviewSchema = z.object({
  author: required("Enter your name"),
  rating: z.number().min(1, "Choose a rating").max(5),
  title: required("Add a short title"),
  body: z.string().trim().min(10, "Write at least 10 characters"),
});

export const discountCodeSchema = z.object({ code: required("Enter a code") });

export const variantSchema = z.object({
  id: z.string(),
  name: required("Name this variant"),
  sku: required("Add a SKU"),
  priceAdjustment: z.number("Enter an amount, or 0"),
  stock: wholeNumber("Enter a stock level"),
});

export const productSchema = z
  .object({
    name: required("Enter a product name"),
    slug,
    sku: required("Enter a SKU"),
    brand: z.string().trim(),
    categoryId: required("Choose a category"),
    description: z.string().trim().min(20, "Write at least 20 characters"),
    price: money("Enter a price").min(0.01, "Enter a price above zero"),
    salePrice: z.number("Enter a sale price, or leave it empty").min(0.01, "Enter a price above zero").nullable(),
    images: z.array(imageSource).min(1, "Add at least one image"),
    stock: wholeNumber("Enter a stock level"),
    variantLabel: z.string().trim(),
    variants: z.array(variantSchema),
    specifications: z.array(
      z.object({ label: required("Add a label"), value: required("Add a value") }),
    ),
    featured: z.boolean(),
    badge: z.enum(["New", "Bestseller", "Limited"]).nullable(),
    status: z.enum(["active", "draft"]),
    seoTitle: z.string().trim().max(70, "Keep this to 70 characters"),
    seoDescription: z.string().trim().max(160, "Keep this to 160 characters"),
  })
  .refine((p) => p.salePrice === null || p.salePrice < p.price, {
    path: ["salePrice"],
    message: "The sale price must be lower than the price",
  })
  .superRefine((p, ctx) => {
    p.variants.forEach((variant, index) => {
      if ((p.salePrice ?? p.price) + variant.priceAdjustment <= 0) {
        ctx.addIssue({
          code: "custom",
          path: ["variants", index, "priceAdjustment"],
          message: "This takes the price to zero or below",
        });
      }
    });
  });
export type ProductValues = z.infer<typeof productSchema>;

export const categorySchema = z.object({
  name: required("Enter a category name"),
  slug,
  description: required("Add a short description"),
  image: imageSource,
  status: z.enum(["active", "draft"]),
});
export type CategoryValues = z.infer<typeof categorySchema>;

export const discountSchema = z
  .object({
    code: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{3,20}$/, "Use 3 to 20 letters and numbers, no spaces"),
    type: z.enum(["percentage", "fixed"]),
    value: z.number("Enter a value").min(0.01, "Enter a value above zero"),
    minimumPurchase: money("Enter an amount, or 0"),
    expiresAt: z.string(),
    enabled: z.boolean(),
  })
  .refine((d) => d.type !== "percentage" || d.value <= 100, {
    path: ["value"],
    message: "A percentage can't be more than 100",
  });
export type DiscountValues = z.infer<typeof discountSchema>;

export const settingsSchema = z.object({
  storeName: required("Enter a store name").max(24, "Keep this to 24 characters"),
  tagline: z.string().trim(),
  logo: z.union([z.literal(""), imageSource]),
  email: z.email("Enter an email address"),
  phone: required("Enter a phone number"),
  address: required("Enter an address"),
  currency: z.enum(["GBP", "EUR", "USD"]),
  standardShippingRate: money("Enter a rate, or 0"),
  expressShippingRate: money("Enter a rate, or 0"),
  freeShippingThreshold: money("Enter an amount, or 0"),
  taxRate: z.number("Enter a rate, or 0").min(0, "Enter zero or more").max(100, "Enter 100 or less"),
  pricesIncludeTax: z.boolean(),
  lowStockThreshold: wholeNumber("Enter a number"),
  social: z.object({ instagram: optionalUrl, facebook: optionalUrl, pinterest: optionalUrl, tiktok: optionalUrl }),
  announcements: z.array(z.object({ text: required("Write a message, or remove this line") })),
  promoBanner: z.object({
    enabled: z.boolean(),
    title: required("Enter a title"),
    text: z.string().trim(),
    linkLabel: required("Enter a button label"),
    linkHref: z.string().regex(/^\//, "Use a page on this site, starting with /"),
  }),
});
export type SettingsValues = z.infer<typeof settingsSchema>;
