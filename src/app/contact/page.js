export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with OWR team.',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-serif font-bold text-center mb-12">Contact Us</h1>
      
      <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-bold mb-4">Get In Touch</h2>
          <p className="text-gray-600 mb-6">
            We are here to help you. If you have any questions about our products, orders, or just want to say hello, feel free to reach out.
          </p>
          <div className="space-y-4 text-sm text-gray-600">
            <p><strong>Email:</strong> support@owr.com</p>
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>Address:</strong> 123 Fashion St, New York, NY 10001</p>
          </div>
        </div>
        
        <div>
           <form className="space-y-4">
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                 <input type="text" className="w-full border-gray-300 px-4 py-2 border focus:ring-black focus:border-black" placeholder="Your Name" />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                 <input type="email" className="w-full border-gray-300 px-4 py-2 border focus:ring-black focus:border-black" placeholder="Your Email" />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                 <textarea rows={4} className="w-full border-gray-300 px-4 py-2 border focus:ring-black focus:border-black" placeholder="How can we help?"></textarea>
              </div>
              <button className="bg-black text-white px-6 py-3 text-sm font-medium uppercase hover:bg-gray-800 transition-colors">
                 Send Message
              </button>
           </form>
        </div>
      </div>
    </div>
  );
}
