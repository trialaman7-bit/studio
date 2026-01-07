'use client';

import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { collection, query, orderBy } from 'firebase/firestore';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { ListOrdered } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageId: string;
}

interface Order {
  id: string;
  shippingInfo: {
    name: string;
    address: string;
    city: string;
    pincode: string;
  };
  items: OrderItem[];
  totalAmount: number;
  status: 'Placed' | 'Shipped' | 'Delivered' | 'Cancelled';
  orderDate: {
    seconds: number;
    nanoseconds: number;
  };
}

export default function OrdersPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const ordersQuery = useMemoFirebase(
    () => {
      if (!user || !firestore) return null;
      return query(collection(firestore, 'users', user.uid, 'orders'), orderBy('orderDate', 'desc'));
    },
    [user, firestore]
  );
  
  const { data: orders, isLoading } = useCollection<Order>(ordersQuery);

  if (isLoading) {
    return <div className="text-center p-8">Loading your orders...</div>;
  }

  if (!orders || orders.length === 0) {
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <ListOrdered className="mx-auto h-24 w-24 text-muted-foreground" />
            <h1 className="font-headline text-4xl mt-6">No Orders Yet</h1>
            <p className="text-muted-foreground mt-2">You haven&apos;t placed any orders. Let&apos;s change that!</p>
            <Button asChild className="mt-6">
            <Link href="/dashboard/products">Start Shopping</Link>
            </Button>
      </div>
    );
  }

  const getStatusVariant = (status: Order['status']) => {
    switch (status) {
        case 'Delivered': return 'default';
        case 'Shipped': return 'secondary';
        case 'Cancelled': return 'destructive';
        default: return 'outline';
    }
  }

  return (
    <div>
      <h1 className="font-headline text-3xl md:text-4xl font-bold mb-8">My Orders</h1>
      <div className="space-y-6">
        {orders.map((order) => (
          <Card key={order.id}>
            <CardHeader className="flex flex-row justify-between items-start">
              <div>
                <CardTitle className="font-headline">Order #{order.id.slice(0, 7)}</CardTitle>
                <CardDescription>
                  Placed on: {new Date(order.orderDate.seconds * 1000).toLocaleDateString()}
                </CardDescription>
              </div>
              <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px] hidden sm:table-cell">Image</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead className="text-center">Quantity</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.items.map((item) => {
                    const image = PlaceHolderImages.find(p => p.id === item.imageId);
                    return (
                      <TableRow key={item.id}>
                        <TableCell className="hidden sm:table-cell">
                          {image && (
                            <Image
                              src={image.imageUrl}
                              alt={item.name}
                              width={64}
                              height={64}
                              className="rounded-md object-cover"
                              data-ai-hint={image.imageHint}
                            />
                          )}
                        </TableCell>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell className="text-center">{item.quantity}</TableCell>
                        <TableCell className="text-right">₹{(item.price * item.quantity).toFixed(2)}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
              <div className='text-sm text-muted-foreground'>
                  Delivering to: {order.shippingInfo.name}, {order.shippingInfo.address}
              </div>
              <div className="text-lg font-semibold">
                Total: ₹{order.totalAmount.toFixed(2)}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
