import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">✨ Lustre & Loop</h3>
            <p className="text-gray-400">Handmade with love for timeless elegance.</p>
            <p className="text-gray-500 text-sm mt-4">Supporting artisanal craftsmanship since 2024</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-rose-dark">Quick Links</h4>
            <ul className="text-gray-400 space-y-2">
              <li><Link href="/#collections" className="hover:text-white transition">Shop</Link></li>
              <li><Link href="/custom-order" className="hover:text-white transition">Custom Order</Link></li>
              <li><Link href="#about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-rose-dark">Contact</h4>
            <ul className="text-gray-400 space-y-2">
              <li>📧 hello@lustreandloop.com</li>
              <li>📱 (555) 123-4567</li>
              <li>📍 Handmade with ❤️</li>
              <li className="mt-4">Follow us on social media</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Lustre & Loop. All rights reserved. | <Link href="#" className="hover:text-white">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  );
}
