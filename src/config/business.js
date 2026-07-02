export const BUSINESS = {
  name: "Sunflower Spa",
  shortName: "Sunflower Spa",
  tagline: "Relax • Refresh • Rejuvenate",
  category: "Premium Spa & Wellness Center",

  phone: "6362216429",
  whatsapp: "916362216429",
  email: "contact@sunflowerspa.com",

  address: "Sunflower Spa, 1st Floor, Opposite K.C.B. Minerals Fresh and Pure Drinking Factory, Kaithota Cross, Nagondanahalli Main Rd, Whitefield, Bengaluru, Karnataka 560066",

  mapQuery: "Sunflower Spa, 1st Floor, Opposite K.C.B. Minerals Fresh and Pure Drinking Factory, Kaithota Cross, Nagondanahalli Main Road, Whitefield, Bengaluru, Karnataka 560066",

  locationShort: "Whitefield, Bengaluru",

  openingHours: "Monday – Sunday | 10:00 AM – 10:00 PM",

  rating: "4.8",
  totalReviews: "18",

  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    twitter: "https://x.com",
  },

  seo: {
    title: "Sunflower Spa | Premium Spa in Whitefield, Bengaluru",

    description: "Experience premium spa therapies, relaxing body massage, wellness treatments and rejuvenating spa services at Sunflower Spa in Whitefield, Bengaluru.",

    keywords: "Sunflower Spa, Spa in Whitefield, Spa Bengaluru, Body Massage Whitefield, Wellness Spa Bengaluru, Luxury Spa Whitefield, Aroma Therapy, Deep Tissue Massage, Spa Near Nagondanahalli, Spa Near Kaithota Cross",
  },
};

export const whatsappBookingLink = (service = "spa appointment") => {
  const message = `Hello ${BUSINESS.name},

I would like to book a ${service}.

Please share today's availability.`;

  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
};

export const callLink = `tel:${BUSINESS.phone}`;
