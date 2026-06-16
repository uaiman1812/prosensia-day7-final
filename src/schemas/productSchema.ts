import { z } from 'zod';

export const productSchema = z.object({
  title: z.string()
    .min(3, 'Product name must be at least 3 characters')
    .max(100, 'Product name must be less than 100 characters'),
  price: z.number()
    .positive('Price must be a positive number')
    .min(0.01, 'Price must be greater than 0'),
  category: z.string()
    .min(2, 'Category must be at least 2 characters'),
  image: z.string()
    .url('Must be a valid URL'),
  description: z.string()
    .min(10, 'Description must be at least 10 characters')
    .optional(),
});

export type ProductFormData = z.infer<typeof productSchema>;