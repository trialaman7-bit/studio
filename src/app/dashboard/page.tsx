'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { Business } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { collection } from 'firebase/firestore';

export default function DashboardPage() {
  const firestore = useFirestore();

  const businessesQuery = useMemoFirebase(
    () => {
      if (!firestore) return null;
      return collection(firestore, 'businesses');
    },
    [firestore]
  );
  
  const { data: businesses, isLoading } = useCollection<Business>(businessesQuery);

  if (isLoading) {
    return <div>Loading businesses...</div>;
  }
  
  if (!businesses || businesses.length === 0) {
    return <div>No businesses found.</div>;
  }

  return (
    <div>
      <h1 className="font-headline text-3xl md:text-4xl font-bold mb-8">Our Local Businesses</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {businesses.map((business) => {
          const image = PlaceHolderImages.find(p => p.id === business.imageId);
          return (
            <Card key={business.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-start gap-4">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={business.name}
                      width={80}
                      height={80}
                      className="rounded-lg border"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div>
                    <CardTitle className="font-headline text-2xl">{business.name}</CardTitle>
                    <CardDescription className="mt-1">{business.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Link href={`/dashboard/products?businessId=${business.id}`} className="text-sm font-semibold text-primary hover:underline flex items-center">
                  View Products <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
