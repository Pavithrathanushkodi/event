
import React, { useState, useMemo } from 'react';
import { ShoppingCart, Heart, MapPin, Phone, User, X, Check, ArrowRight, Star, ChevronRight, Menu, Instagram, MessageCircle, Quote, Sparkles, PartyPopper, Briefcase, Camera, Music } from 'lucide-react';
import { Service, CartItem, BookingDetails, EventCategory } from './types';
import { SERVICES, OWNERS } from './constants';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails>({
    name: '',
    venue: '',
    date: '',
    phone: ''
  });
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const addToCart = (service: Service) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === service.id);
      if (existing) return prev;
      return [...prev, { ...service, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const totalAmount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price, 0);
  }, [cart]);

  const generateWhatsAppLink = (ownerNumber: string) => {
    const servicesList = cart.map(item => `- ${item.name} (₹${item.price})`).join('\n');
    const message = `*NEW EVENT BOOKING REQUEST*\n\n*Client Details:*\nName: ${bookingDetails.name}\nVenue: ${bookingDetails.venue}\nDate: ${bookingDetails.date}\nPhone: ${bookingDetails.phone}\n\n*Selected Items:*\n${servicesList}\n\n*Total Estimated:* ₹${totalAmount}\n\n_Owners: Please click below to respond to the client:_ \n\n✅ Accept: https://wa.me/${bookingDetails.phone}?text=${encodeURIComponent(`Happy to work your special day! Here is your quotation for the selected services from NNM Wedding Events:\n\n${servicesList}\n\n*Total:* ₹${totalAmount}\nWe look forward to making your event royal and rich!`)}\n\n❌ Reject: https://wa.me/${bookingDetails.phone}?text=${encodeURIComponent(`Wishing you the very best for your special day! This is NNM Wedding Events. We are sorry, but we are already booked for ${bookingDetails.date}. Best of luck with your event!`)}`;
    
    return `https://wa.me/${ownerNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Please select at least one service.");
      return;
    }
    OWNERS.forEach(owner => {
      window.open(generateWhatsAppLink(owner.number), '_blank');
    });
  };

  const categories = ['All', ...Object.values(EventCategory)];
  
  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return SERVICES;
    return SERVICES.filter(s => s.category === activeCategory);
  }, [activeCategory]);

  const instaUrl = "https://www.instagram.com/nnm_wedding_events_planners?igsh=aG1jYTFrMzk4Zmps";

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-purple-200">
      {/* Sticky Header */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 royal-purple rounded-full flex items-center justify-center shadow-lg transform rotate-3">
                <Heart className="text-white fill-white" size={24} />
              </div>
              <div>
                <span className="text-xl md:text-2xl font-bold font-serif tracking-tighter royal-text-purple">NNM WEDDING EVENTS</span>
                <p className="text-[9px] uppercase tracking-[0.2em] font-medium text-purple-800/60 -mt-1">& TN50 DECORS CRACKERS</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              {categories.map((cat) => (
                <a key={cat} href="#services" onClick={() => setActiveCategory(cat)} className={`text-xs font-bold transition-colors uppercase tracking-widest ${activeCategory === cat ? 'text-purple-700 underline underline-offset-8 decoration-2' : 'text-slate-600 hover:text-purple-700'}`}>{cat.split(' ')[0]}</a>
              ))}
              <div className="h-6 w-px bg-slate-200"></div>
              <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-slate-700 hover:text-purple-700 transition-colors">
                <ShoppingCart size={22} />
                {cart.length > 0 && <span className="absolute top-0 right-0 bg-purple-600 text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-bold">{cart.length}</span>}
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="lg:hidden flex items-center gap-2">
               <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-slate-700">
                <ShoppingCart size={24} />
                {cart.length > 0 && <span className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">{cart.length}</span>}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-700"><Menu size={24} /></button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[650px] overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover brightness-[0.35]" alt="Grand Event" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/20 to-purple-950/90"></div>
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4 max-w-6xl mx-auto">
          <div className="animate-float mb-8">
             <div className="w-24 h-24 border-2 border-purple-400 rounded-full flex items-center justify-center p-3 backdrop-blur-md bg-white/10 shadow-2xl">
                <Star className="text-purple-400 fill-purple-400" size={40} />
             </div>
          </div>
          <h1 className="text-5xl md:text-9xl font-black text-white mb-6 drop-shadow-2xl leading-tight">Elite <br/> <span className="royal-text-purple italic font-serif">A-Z Planning</span></h1>
          <p className="text-lg md:text-2xl text-slate-200 mb-10 max-w-3xl font-light leading-relaxed">The premier choice for Weddings & Grand Celebrations in Nannilam. We bring royalty to every event.</p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="#services" onClick={() => setActiveCategory(EventCategory.MARRIAGE)} className="px-12 py-5 royal-purple text-white font-black rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center gap-3 text-lg">WEDDING SPECIAL <ArrowRight size={24} /></a>
            <a href={instaUrl} target="_blank" className="px-12 py-5 bg-white/10 backdrop-blur-md text-white border border-white/30 font-bold rounded-full hover:bg-white/20 transition-all flex items-center gap-3">INSTAGRAM WORK</a>
          </div>
        </div>
      </section>

      {/* Detailed Wedding Service Flow (New Section) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-purple-600 font-black tracking-[0.4em] uppercase text-xs mb-4 block">Wedding Excellence</span>
              <h2 className="text-4xl md:text-6xl font-bold text-slate-900 font-serif leading-tight">Our A-Z Wedding <br/>Experience</h2>
            </div>
            <p className="text-slate-500 font-medium italic md:text-right max-w-xs">Handcrafted details for a lifetime of memories.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { icon: Heart, title: 'Bridal Art', desc: 'Mehandi, Professional Makeup & Nail Art Studio.' },
              { icon: Music, title: 'Entertainment', desc: 'Welcome Dance, Punjabi Dhol & High-end Sound Systems.' },
              { icon: Briefcase, title: 'Catering', desc: 'Kalyana Biriyani & Elite Vegetarian Feasts.' },
              { icon: Camera, title: 'Media', desc: 'Cinematic Photography & Videography to capture the soul.' },
              { icon: PartyPopper, title: 'Effects', desc: 'Sivakasi Crackers & CO2 Blasters for a grand impact.' },
              { icon: MapPin, title: 'Logistics', desc: 'Premium Bouncers, Horse Chariot & Professional Hosting.' }
            ].map((feature, i) => (
              <div key={i} className="group p-10 rounded-[40px] bg-slate-50 hover:bg-white hover:shadow-2xl transition-all border border-transparent hover:border-purple-100">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-purple-600 mb-6 shadow-sm group-hover:royal-purple group-hover:text-white transition-all">
                  <feature.icon size={30} />
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-3">{feature.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services/Filterable Packages Section */}
      <section id="services" className="py-24 px-4 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-purple-600 font-black tracking-[0.5em] uppercase text-xs mb-4 block">Our Portfolio</span>
            <h2 className="text-4xl md:text-7xl font-bold text-slate-900 mb-8 font-serif">Service Collection</h2>
            
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)} 
                  className={`px-10 py-4 rounded-full text-xs font-black tracking-widest transition-all uppercase border-2 shadow-sm ${
                    activeCategory === cat 
                    ? 'royal-purple text-white border-transparent shadow-purple-200' 
                    : 'bg-white text-slate-500 hover:bg-purple-50 border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {filteredServices.map(service => (
              <div key={service.id} className="service-card-hover group bg-white rounded-[50px] overflow-hidden shadow-sm hover:shadow-2xl border border-slate-100 flex flex-col">
                <div className="relative h-80 overflow-hidden">
                  <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  {service.isPackage && (
                    <div className="absolute top-8 left-8">
                      <span className="bg-amber-400 text-amber-950 text-[10px] font-black px-5 py-2 rounded-full uppercase tracking-widest shadow-xl flex items-center gap-2">
                        <Sparkles size={12} fill="currentColor" /> PACKAGE
                      </span>
                    </div>
                  )}
                  <div className="absolute top-8 right-8">
                    <span className="bg-white/95 backdrop-blur-md text-purple-700 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg">{service.category}</span>
                  </div>
                </div>
                <div className="p-10 flex flex-col flex-grow">
                  <h3 className="text-2xl font-black text-slate-900 mb-4 leading-tight min-h-[4rem]">{service.name}</h3>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed font-medium">{service.description}</p>
                  
                  {service.packageDetails && (
                    <div className="mb-8 bg-slate-50/80 p-5 rounded-3xl border border-slate-100">
                      <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest mb-3">What's Inside:</p>
                      <ul className="text-xs space-y-2 text-slate-700">
                        {service.packageDetails.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2"><Check size={14} className="text-green-500 flex-shrink-0 mt-0.5" /> <span>{detail}</span></li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-8 border-t border-slate-50 mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Starting At</span>
                      <span className="text-3xl font-black text-purple-700">₹{service.price.toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={() => addToCart(service)} 
                      disabled={cart.some(item => item.id === service.id)} 
                      className={`w-16 h-16 rounded-[24px] flex items-center justify-center transition-all ${
                        cart.some(item => item.id === service.id) 
                        ? 'bg-green-500 text-white cursor-default shadow-lg' 
                        : 'bg-slate-900 text-white hover:bg-purple-600 hover:rotate-6 shadow-xl'
                      }`}
                    >
                      {cart.some(item => item.id === service.id) ? <Check size={28} /> : <ShoppingCart size={28} />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Reviews Section with Instagram Feel */}
      <section id="reviews" className="py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-16">
            <div className="w-16 h-16 royal-purple rounded-3xl flex items-center justify-center text-white mb-6 shadow-xl">
              <Instagram size={36} />
            </div>
            <h2 className="text-4xl md:text-7xl font-bold text-slate-900 mb-6 font-serif text-center">Loved by Clients</h2>
            <p className="text-slate-500 text-center max-w-2xl font-medium uppercase tracking-[0.2em] text-xs">Direct from our Instagram Feed @nnm_wedding_events</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: 'Sathish Kumar', review: 'Managed the whole wedding A-Z. The Mehandi artist and catering were the talk of the town!', location: 'Nannilam', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
              { name: 'Priya Dharshini', review: 'Birthday decoration was next level. The cake was delicious and the theme was exactly what we wanted.', location: 'Tiruvarur', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
              { name: 'Vijay Anand', review: 'The honeymoon trip to Kerala was perfectly planned. Every resort was premium. Best event planners!', location: 'Kumbakonam', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' }
            ].map((rev, i) => (
              <div key={i} className="group p-10 bg-slate-50 rounded-[50px] border border-slate-100 relative hover:bg-white hover:shadow-2xl transition-all duration-500">
                <Quote className="absolute top-10 right-10 text-purple-100 group-hover:text-purple-200 transition-colors" size={50} />
                <p className="text-slate-600 italic text-lg leading-relaxed mb-10 relative z-10">"{rev.review}"</p>
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img src={rev.img} alt={rev.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-lg">{rev.name}</h4>
                    <p className="text-[10px] text-purple-600 font-black uppercase tracking-widest">{rev.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-20">
            <a href={instaUrl} target="_blank" className="inline-flex items-center gap-4 px-12 py-5 bg-slate-900 text-white font-black rounded-full shadow-2xl hover:bg-purple-600 transition-all hover:scale-105 tracking-widest">
               SEE FULL PORTFOLIO ON INSTAGRAM <Instagram size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-purple-950/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
            <div className="p-10 border-b border-slate-100 flex items-center justify-between">
              <div className="flex flex-col">
                <h2 className="text-3xl font-black font-serif flex items-center gap-4 royal-text-purple">Selected Events</h2>
                <p className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-black">Professional Quotation Request</p>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-4 hover:bg-slate-100 rounded-full transition-colors text-slate-400"><X size={32} /></button>
            </div>

            <div className="flex-grow overflow-y-auto p-10 space-y-10">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center pb-20">
                  <div className="w-32 h-32 bg-slate-50 rounded-[40px] flex items-center justify-center mb-8 shadow-inner"><ShoppingCart size={48} className="text-slate-200" /></div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4 font-serif">Selection is empty</h3>
                  <button onClick={() => setIsCartOpen(false)} className="px-12 py-5 royal-purple text-white font-black rounded-full shadow-2xl">BROWSE OUR CATALOG</button>
                </div>
              ) : (
                <>
                  <div className="space-y-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-8 p-6 rounded-[40px] border border-slate-100 bg-slate-50 hover:bg-white transition-all hover:shadow-xl group">
                        <img src={item.image} className="w-28 h-28 rounded-3xl object-cover shadow-md group-hover:scale-105 transition-transform" alt={item.name} />
                        <div className="flex-grow flex flex-col justify-center">
                          <h4 className="font-black text-slate-900 leading-tight mb-3 text-xl">{item.name}</h4>
                          <span className="text-purple-700 font-black text-2xl">₹{item.price.toLocaleString()}</span>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-slate-300 hover:text-red-500 self-center p-3 transition-colors"><X size={32} /></button>
                      </div>
                    ))}
                  </div>

                  <div className="pt-12 border-t border-slate-100">
                    <h3 className="text-2xl font-black mb-10 flex items-center gap-4 font-serif text-slate-900 underline underline-offset-8 decoration-purple-100">Booking Information</h3>
                    <form onSubmit={handleCheckout} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Client Name</label>
                           <input required type="text" placeholder="Full Name" className="w-full px-6 py-5 rounded-[24px] border border-slate-200 focus:outline-none focus:ring-4 focus:ring-purple-50 transition-all font-bold" value={bookingDetails.name} onChange={(e) => setBookingDetails({...bookingDetails, name: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">WhatsApp Number</label>
                           <input required type="tel" placeholder="Mobile Number" className="w-full px-6 py-5 rounded-[24px] border border-slate-200 focus:outline-none focus:ring-4 focus:ring-purple-50 transition-all font-bold" value={bookingDetails.phone} onChange={(e) => setBookingDetails({...bookingDetails, phone: e.target.value})} />
                        </div>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Hall / Venue Name</label>
                         <input required type="text" placeholder="Full Location Details" className="w-full px-6 py-5 rounded-[24px] border border-slate-200 focus:outline-none focus:ring-4 focus:ring-purple-50 transition-all font-bold" value={bookingDetails.venue} onChange={(e) => setBookingDetails({...bookingDetails, venue: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Event Date</label>
                         <input required type="date" className="w-full px-6 py-5 rounded-[24px] border border-slate-200 focus:outline-none focus:ring-4 focus:ring-purple-50 transition-all font-bold" value={bookingDetails.date} onChange={(e) => setBookingDetails({...bookingDetails, date: e.target.value})} />
                      </div>
                      
                      <div className="pt-12 border-t border-slate-100 sticky bottom-0 bg-white pb-6">
                        <div className="flex justify-between items-end mb-10">
                          <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Estimated Package Total</span>
                            <span className="text-5xl font-black text-purple-800 tracking-tighter">₹{totalAmount.toLocaleString()}</span>
                          </div>
                        </div>
                        <button type="submit" className="w-full py-8 royal-purple text-white font-black rounded-[32px] shadow-2xl hover:shadow-purple-300 transform active:scale-95 transition-all flex items-center justify-center gap-6 text-2xl uppercase tracking-widest">REQUEST QUOTE <ChevronRight size={32} /></button>
                      </div>
                    </form>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer (Already exists, just kept consistent) */}
      <footer className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2 space-y-8">
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <div className="w-14 h-14 royal-purple rounded-2xl flex items-center justify-center shadow-lg transform rotate-6 border-2 border-white/20"><Heart className="text-white fill-white" size={28} /></div>
                <div>
                   <span className="text-3xl font-black font-serif tracking-tighter royal-text-purple">NNM WEDDING EVENTS</span>
                   <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500">& TN50 DECORS CRACKERS</p>
                </div>
              </div>
              <p className="text-slate-400 max-w-md text-lg leading-relaxed font-medium italic mx-auto md:mx-0 font-serif">"Crafting royal legacies with precision and passion in Nannilam & Beyond."</p>
              <div className="flex flex-wrap gap-6 pt-4 justify-center md:justify-start">
                 {OWNERS.map(owner => (
                   <a key={owner.number} href={`tel:${owner.number}`} className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors group">
                     <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-purple-600/20 group-hover:border-purple-600"><Phone size={18} /></div>
                     <div className="flex flex-col text-left">
                        <span className="text-[10px] uppercase font-black text-slate-500">{owner.name}</span>
                        <span className="font-bold">{owner.number}</span>
                     </div>
                   </a>
                 ))}
              </div>
            </div>
            
            <div className="space-y-8">
              <h4 className="text-lg font-black font-serif text-purple-400 uppercase tracking-widest">Expertise</h4>
              <ul className="space-y-4 text-slate-400 font-bold text-sm">
                <li>Royal Marriage Events</li>
                <li>Tiered Birthday Packages</li>
                <li>TN50 Decors & Sivakasi Crackers</li>
                <li>Premium Tour Packages</li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-lg font-black font-serif text-purple-400 uppercase tracking-widest">Find Us</h4>
              <div className="space-y-6 text-slate-400">
                <div className="flex items-start gap-4 justify-center md:justify-start">
                  <MapPin size={20} className="text-purple-500" />
                  <p className="font-bold leading-relaxed text-left">Nannilam Main Road, <br/><span className="text-white">Tiruvarur District</span> <br/>TN - 610105</p>
                </div>
                <div className="pt-4 flex justify-center md:justify-start">
                  <a href={instaUrl} target="_blank" className="flex items-center gap-3 text-purple-400 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white"><Instagram size={20} /></div>
                    <span className="font-black text-xs uppercase tracking-widest">Follow Our Work</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs font-black tracking-widest uppercase">
            <p>© 2024 NNM Wedding Events & TN50 Decors. Royal Planning Experts.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-white transition-colors">Nannilam</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
