import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Image src="/martlogo.png" alt="ShahdolMart Logo" width={336} height={168} className="object-contain h-48" />
          </div>
          <nav className="flex gap-6 mb-4 md:mb-0">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">Home</Link>
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">Businesses</Link>
            <Link href="/dashboard/products" className="text-sm text-muted-foreground hover:text-foreground">Products</Link>
            <Link href="/cart" className="text-sm text-muted-foreground hover:text-foreground">Cart</Link>
          </nav>
          <div className="text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} ShahdolMart. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
