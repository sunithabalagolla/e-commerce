import { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle, Phone, Mail, Package, RefreshCw, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FAQS = [
  {
    category: 'Orders & Delivery',
    icon: <Truck size={18} />,
    color: '#008080',
    items: [
      { q: 'How do I track my order?', a: 'Once your order is shipped, you will receive a tracking link via email. You can also check your order status in My Account → Your Orders.' },
      { q: 'How long does delivery take?', a: 'Standard delivery takes 3–7 business days. Express delivery (if available) takes 1–2 business days.' },
      { q: 'Can I change my delivery address?', a: 'You can change the delivery address within 1 hour of placing the order by contacting our support team.' },
    ],
  },
  {
    category: 'Returns & Refunds',
    icon: <RefreshCw size={18} />,
    color: '#F59E0B',
    items: [
      { q: 'What is the return policy?', a: 'We offer a 7-day return policy for most items. Products must be unused, in original packaging, and with all tags intact.' },
      { q: 'How long does a refund take?', a: 'Refunds are processed within 5–7 business days after we receive the returned item. The amount is credited to your original payment method.' },
      { q: 'What items cannot be returned?', a: 'Customised/personalised items, perishable goods, and items marked as non-returnable cannot be returned.' },
    ],
  },
  {
    category: 'Payments',
    icon: <CreditCard size={18} />,
    color: '#00b3b3',
    items: [
      { q: 'What payment methods are accepted?', a: 'We accept UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery (COD).' },
      { q: 'Is my payment information secure?', a: 'Yes. All payments are processed through Razorpay which is PCI-DSS compliant. We never store your card details.' },
      { q: 'My payment failed but money was deducted. What do I do?', a: 'If money was deducted but the order was not placed, the amount will be automatically refunded within 5–7 business days. Contact support if it takes longer.' },
    ],
  },
  {
    category: 'Products',
    icon: <Package size={18} />,
    color: '#006666',
    items: [
      { q: 'Are the 3D printed products durable?', a: 'Yes, our products are printed using high-quality PLA/resin materials that are durable for everyday use.' },
      { q: 'Can I request a custom 3D print?', a: 'Yes! Contact us via email or WhatsApp with your design requirements and we will get back to you with a quote.' },
      { q: 'Do products come with a warranty?', a: 'All products come with a 30-day manufacturing defect warranty. Damage due to misuse is not covered.' },
    ],
  },
  {
    category: 'Account & Security',
    icon: <ShieldCheck size={18} />,
    color: '#F43F5E',
    items: [
      { q: 'How do I reset my password?', a: 'Click "Forgot Password" on the login page and enter your registered email. You will receive a reset link within a few minutes.' },
      { q: 'How do I delete my account?', a: 'To delete your account, please contact our support team. Note that this action is irreversible and all your data will be removed.' },
    ],
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b last:border-0" style={{ borderColor: 'rgba(0,128,128,0.1)' }}>
      <button onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 text-left gap-4">
        <span className="text-sm font-medium text-snow">{q}</span>
        {open
          ? <ChevronUp size={16} style={{ color: '#008080' }} className="flex-shrink-0" />
          : <ChevronDown size={16} className="text-slate-500 flex-shrink-0" />}
      </button>
      {open && <p className="text-sm text-slate-400 pb-4 leading-relaxed">{a}</p>}
    </div>
  );
}

export default function CustomerService() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl font-bold text-snow mb-2" style={{ fontFamily: 'Sora, sans-serif' }}>Customer Service</h1>
        <p className="text-slate-400 text-sm mb-8">How can we help you today?</p>

        {/* Contact options */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { icon: <MessageCircle size={22} />, label: 'Live Chat', desc: 'Chat with us now', color: '#008080', action: 'Available 9am–6pm' },
            { icon: <Mail size={22} />, label: 'Email Us', desc: 'support@shopnova.com', color: '#00b3b3', action: 'Reply within 24hrs' },
            { icon: <Phone size={22} />, label: 'Call Us', desc: '+91 98765 43210', color: '#F59E0B', action: 'Mon–Sat 9am–6pm' },
          ].map(({ icon, label, desc, color, action }) => (
            <div key={label} className="rounded-2xl p-5 flex flex-col gap-2 cursor-pointer transition-all hover:scale-[1.02]"
              style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${color}18`, color }}>
                {icon}
              </div>
              <p className="text-sm font-semibold text-snow">{label}</p>
              <p className="text-xs text-slate-400">{desc}</p>
              <p className="text-xs mt-1 font-medium" style={{ color }}>{action}</p>
            </div>
          ))}
        </div>

        {/* FAQ section */}
        <h2 className="text-lg font-bold text-snow mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>Frequently Asked Questions</h2>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          {FAQS.map(({ category, color }, i) => (
            <button key={category} onClick={() => setActiveCategory(i)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: activeCategory === i ? color : 'rgba(0,128,128,0.08)',
                color: activeCategory === i ? '#fff' : '#94A3B8',
                border: `1px solid ${activeCategory === i ? color : 'rgba(0,128,128,0.15)'}`,
              }}>
              {category}
            </button>
          ))}
        </div>

        {/* FAQ items */}
        <div className="rounded-2xl px-6" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
          {FAQS[activeCategory].items.map(({ q, a }) => (
            <FAQItem key={q} q={q} a={a} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
