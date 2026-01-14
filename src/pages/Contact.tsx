import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <form className="space-y-4 max-w-lg">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input type="text" className="w-full border p-2 rounded" placeholder="Your name" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" className="w-full border p-2 rounded" placeholder="Your email" />
        </div>
        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea className="w-full border p-2 rounded" rows={4} placeholder="Your message" />
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
      </form>
    </div>
  );
};

export default Contact;
