import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Bot, CheckCircle, Package, ShoppingBasket, Store } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const categories = [
  { name: 'Groceries', icon: <ShoppingBasket className="w-12 h-12" />, imageId: 'product1' },
  { name: 'Handicrafts', icon: <Package className="w-12 h-12" />, imageId: 'product2' },
  { name: 'Fashion', icon: <Bot className="w-12 h-12" />, imageId: 'product3' },
  { name: 'Electronics', icon: <Store className="w-12 h-12" />, imageId: 'product4' },
];

const features = [
  {
    title: 'Support Local',
    description: 'Every purchase empowers a local business in Shahdol. Shop with purpose and grow our community together.',
    icon: <Store className="w-10 h-10 text-primary" />,
  },
  {
    title: 'Quality Assured',
    description: 'We partner with the best local vendors to bring you high-quality products you can trust.',
    icon: <CheckCircle className="w-10 h-10 text-primary" />,
  },
  {
    title: 'Fast & Reliable Delivery',
    description: 'Get your favorite local products delivered to your doorstep, quickly and safely.',
    icon: <Package className="w-10 h-10 text-primary" />,
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero1');
  
  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold">
            Discover the Heart of Shahdol
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">
            Your one-stop destination for authentic local products, direct from the businesses you love.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg">
            <Link href="/dashboard/products">
              Start Shopping <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="categories" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">
            Featured Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => {
              const categoryImage = PlaceHolderImages.find(p => p.id === category.imageId);
              return (
                <Link href="/dashboard/products" key={category.name}>
                  <Card className="text-center overflow-hidden hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
                    <CardContent className="p-0">
                      {categoryImage && (
                        <Image
                          src={categoryImage.imageUrl}
                          alt={category.name}
                          width={400}
                          height={300}
                          className="w-full h-48 object-cover"
                          data-ai-hint={categoryImage.imageHint}
                        />
                      )}
                      <div className="p-6">
                        <h3 className="font-headline text-xl font-semibold">{category.name}</h3>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="features" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">
            Why Shop with ShahdolMart?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center p-6">
                {feature.icon}
                <h3 className="font-headline text-2xl font-semibold mt-4 mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
