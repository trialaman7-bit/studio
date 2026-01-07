'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import AddToCartButton from './_components/AddToCartButton';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { Product } from '@/lib/types';
import { collection, query, where } from 'firebase/firestore';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useSearchParams } from 'next/navigation';

function ProductsGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p>No products found for this business.</p>
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => {
        const image = PlaceHolderImages.find(p => p.id === product.imageId);
        return (
          <Card key={product.id} className="flex flex-col">
            <CardHeader className="p-0">
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover rounded-t-lg"
                  data-ai-hint={image.imageHint}
                />
              )}
            </CardHeader>
            <CardContent className="pt-4 flex-grow">
              <CardTitle className="font-headline text-xl h-14">{product.name}</CardTitle>
              <CardDescription className="mt-2 text-lg font-semibold">₹{product.price.toFixed(2)}</CardDescription>
            </CardContent>
            <CardFooter>
              <AddToCartButton product={product} />
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}


export default function ProductsPage() {
  const firestore = useFirestore();
  const searchParams = useSearchParams();
  const businessId = searchParams.get('businessId');

  const productsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    const productsCollection = collection(firestore, 'products');
    if (businessId) {
      return query(productsCollection, where('businessId', '==', businessId));
    }
    return productsCollection;
  }, [firestore, businessId]);

  const { data: products, isLoading } = useCollection<Product>(productsQuery);

  if (isLoading) {
    return <div>Loading products...</div>;
  }
  
  if (!products) {
    return <div>No products available.</div>;
  }

  return (
    <div>
      <h1 className="font-headline text-3xl md:text-4xl font-bold mb-8">
        {businessId ? 'Products From This Business' : 'All Products'}
      </h1>
      <ProductsGrid products={products} />
    </div>
  );
}
