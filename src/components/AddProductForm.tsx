import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { productSchema, ProductFormData } from '../schemas/productSchema';
import { useProductStore } from '../store/productStore';

export default function AddProductForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: '',
      price: 0,
      category: '',
      image: '',
      description: '',
    },
  });

  const addProduct = useProductStore((state) => state.addProduct);

  const onSubmit = async (data: ProductFormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    addProduct(data);
    reset();
    alert('Product added successfully!');
  };

  return (
    <div className="form-container">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Product Name *</label>
          <input
            {...register('title')}
            className={errors.title ? 'error' : ''}
            placeholder="Enter product name"
          />
          {errors.title && <span className="error-message">{errors.title.message}</span>}
        </div>

        <div className="form-group">
          <label>Price *</label>
          <input
            type="number"
            step="0.01"
            {...register('price', { valueAsNumber: true })}
            className={errors.price ? 'error' : ''}
            placeholder="Enter price"
          />
          {errors.price && <span className="error-message">{errors.price.message}</span>}
        </div>

        <div className="form-group">
          <label>Category *</label>
          <input
            {...register('category')}
            className={errors.category ? 'error' : ''}
            placeholder="e.g., Electronics, Clothing"
          />
          {errors.category && <span className="error-message">{errors.category.message}</span>}
        </div>

        <div className="form-group">
          <label>Image URL *</label>
          <input
            {...register('image')}
            className={errors.image ? 'error' : ''}
            placeholder="https://example.com/image.jpg"
          />
          {errors.image && <span className="error-message">{errors.image.message}</span>}
        </div>

        <div className="form-group">
          <label>Description (Optional)</label>
          <textarea
            {...register('description')}
            rows={3}
            placeholder="Enter product description"
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : '➕ Add Product'}
        </button>
      </form>
    </div>
  );
}