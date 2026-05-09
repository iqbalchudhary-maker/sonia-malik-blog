export const metadata = { title: "Contact Sonia Malik" };

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-20 text-center">
      <div className="max-w-xl mx-auto bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
        <h1 className="text-3xl font-bold mb-4">Let's Build Something Great</h1>
        <p className="text-slate-600 mb-8">
          Have a project in mind or just want to say hello? Reach out directly to me on WhatsApp.
        </p>
        <a 
          href="https://wa.me/923711724533" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform"
        >
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}