function Footer() {
  return (
    <footer className="bg-gray-100 mt-10 ">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-sm text-gray-700">

        <div>
          <h3 className="font-semibold mb-3">Customer Care</h3>
          <ul className="space-y-2">
            <li>Help Center</li>
            <li>How to Buy</li>
            <li>Returns & Refunds</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Daraz</h3>
          <ul className="space-y-2">
            <li>About Daraz</li>
            <li>Careers</li>
            <li>Daraz Blog</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Payment Methods</h3>
          <ul className="space-y-2">
            <li>Cash on Delivery</li>
            <li>Visa</li>
            <li>Master Card</li>
            <li>EasyPaisa</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Follow Us</h3>
          <ul className="space-y-2">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
            <li>YouTube</li>
          </ul>
        </div>

      </div>
      <div className="text-center text-xs text-gray-500 py-4 bg-gray-300">
        © {new Date().getFullYear()} Daraz Clone. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
