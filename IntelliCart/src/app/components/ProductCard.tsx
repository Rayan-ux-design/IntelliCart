import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import { useState } from 'react';

interface ProductCardProps {
  brand: string;
  name: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  aiConfidence?: number;
  isWishlisted?: boolean;
  onClick?: () => void;
}

export function ProductCard({
  brand,
  name,
  price,
  originalPrice,
  imageUrl,
  aiConfidence,
  isWishlisted = false,
  onClick,
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(isWishlisted);
  const discount = Math.round((1 - price / originalPrice) * 100);

  return (
    <div className="relative cursor-pointer" onClick={onClick}>
      <div className="relative aspect-[3/4] bg-muted overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <button
          className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center"
          style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }}
          onClick={(e) => {
            e.stopPropagation();
            setWishlisted(!wishlisted);
          }}
        >
          {wishlisted
            ? <FavoriteRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
            : <FavoriteBorderRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
          }
        </button>
        {discount >= 10 && (
          <div
            className="absolute bottom-0 left-0 right-0 text-center text-xs py-1 text-white"
            style={{ background: 'rgba(0,0,0,0.55)' }}
          >
            {discount}% OFF
          </div>
        )}
      </div>
      <div className="pt-2 pb-1">
        <p className="text-xs text-text-secondary uppercase tracking-wider truncate">{brand}</p>
        <p className="text-sm text-foreground truncate mt-0.5">{name}</p>
        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
          <span className="text-sm" style={{ fontWeight: 600 }}>
            ₹{price.toLocaleString('en-IN')}
          </span>
          <span className="text-xs text-text-secondary line-through">
            ₹{originalPrice.toLocaleString('en-IN')}
          </span>
          <span className="text-xs" style={{ color: '#6c47ff', fontWeight: 500 }}>
            ({discount}% off)
          </span>
        </div>
        {aiConfidence && (
          <div className="mt-1 flex items-center gap-1">
            <AutoAwesomeRounded sx={{ fontSize: 12, color: '#9CA3AF' }} />
            <span className="text-xs" style={{ color: '#9CA3AF' }}>
              {aiConfidence}% match
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  aiConfidence?: number;
  category: 'women' | 'men' | 'kids' | 'beauty' | 'sports' | 'home';
  tags?: string[];
  sizes?: string[];
  rating?: number;
  reviewCount?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'w1',
    brand: 'Zara',
    name: 'Oversized Trench Coat',
    price: 4999,
    originalPrice: 7999,
    imageUrl: 'https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?w=400&h=533&fit=crop&auto=format&q=80',
    aiConfidence: 94,
    category: 'women',
    tags: ['Trending', 'New'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.5,
    reviewCount: 312,
  },
  {
    id: 'w2',
    brand: 'Mango',
    name: 'Structured Linen Blazer',
    price: 5499,
    originalPrice: 8999,
    imageUrl: 'https://images.unsplash.com/photo-1653875842174-429c1b467548?w=400&h=533&fit=crop&auto=format&q=80',
    aiConfidence: 88,
    category: 'women',
    tags: ['Bestseller'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.7,
    reviewCount: 201,
  },
  {
    id: 'w3',
    brand: 'H&M',
    name: 'Cotton Minimal Shirtdress',
    price: 2499,
    originalPrice: 3999,
    imageUrl: 'https://images.unsplash.com/photo-1627130697816-4d71dbfe6a5b?w=400&h=533&fit=crop&auto=format&q=80',
    aiConfidence: 81,
    category: 'women',
    tags: ['New'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.3,
    reviewCount: 487,
  },
  {
    id: 'w4',
    brand: '& Other Stories',
    name: 'Wool Blend Longline Coat',
    price: 8999,
    originalPrice: 13999,
    imageUrl: 'https://images.unsplash.com/photo-1618333452884-5c8d211ed2ad?w=400&h=533&fit=crop&auto=format&q=80',
    aiConfidence: 92,
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.8,
    reviewCount: 156,
  },
  {
    id: 'w5',
    brand: 'Uniqlo',
    name: 'Cashmere Turtleneck Sweater',
    price: 3999,
    originalPrice: 5999,
    imageUrl: 'https://images.unsplash.com/photo-1618244965061-1d27b208d6e8?w=400&h=533&fit=crop&auto=format&q=80',
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.6,
    reviewCount: 890,
  },
  {
    id: 'w6',
    brand: 'Massimo Dutti',
    name: 'Tailored Wide-Leg Trousers',
    price: 6499,
    originalPrice: 9999,
    imageUrl: 'https://images.unsplash.com/photo-1647218947427-d783309440d2?w=400&h=533&fit=crop&auto=format&q=80',
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.4,
    reviewCount: 223,
  },
  {
    id: 'm1',
    brand: 'Nike',
    name: 'Essential Cotton Polo',
    price: 2499,
    originalPrice: 3999,
    imageUrl: 'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?w=400&h=533&fit=crop&auto=format&q=80',
    aiConfidence: 87,
    category: 'men',
    tags: ['Bestseller'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.5,
    reviewCount: 1203,
  },
  {
    id: 'm2',
    brand: "Levi's",
    name: 'Slim Fit Check Shirt',
    price: 1999,
    originalPrice: 3499,
    imageUrl: 'https://images.unsplash.com/photo-1617662408044-cda3ab7134c9?w=400&h=533&fit=crop&auto=format&q=80',
    aiConfidence: 79,
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.3,
    reviewCount: 678,
  },
  {
    id: 'm3',
    brand: 'Allen Solly',
    name: 'Classic Crew Neck Tee',
    price: 1299,
    originalPrice: 1999,
    imageUrl: 'https://images.unsplash.com/photo-1618001789159-ffffe6f96ef2?w=400&h=533&fit=crop&auto=format&q=80',
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.2,
    reviewCount: 2341,
  },
  {
    id: 'm4',
    brand: 'Jack & Jones',
    name: 'Linen Resort Shirt',
    price: 2299,
    originalPrice: 3499,
    imageUrl: 'https://images.unsplash.com/photo-1626557981101-aae6f84aa6ff?w=400&h=533&fit=crop&auto=format&q=80',
    aiConfidence: 83,
    category: 'men',
    tags: ['New'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.4,
    reviewCount: 445,
  },
  {
    id: 's1',
    brand: 'Clarks',
    name: 'Heritage Derby Shoes',
    price: 4999,
    originalPrice: 7999,
    imageUrl: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=400&h=533&fit=crop&auto=format&q=80',
    category: 'men',
    sizes: ['6', '7', '8', '9', '10', '11'],
    rating: 4.6,
    reviewCount: 334,
  },
  {
    id: 's2',
    brand: 'Adidas',
    name: 'Ultraboost 22 Sneakers',
    price: 8999,
    originalPrice: 12999,
    imageUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=533&fit=crop&auto=format&q=80',
    aiConfidence: 91,
    category: 'men',
    tags: ['Trending'],
    sizes: ['6', '7', '8', '9', '10', '11'],
    rating: 4.8,
    reviewCount: 1890,
  },
];
