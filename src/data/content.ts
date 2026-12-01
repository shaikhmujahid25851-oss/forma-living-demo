import { img } from "@/lib/format";

export const COLLECTIONS = [
  { slug: "warm-minimal", name: "Warm Minimal", image: img(28542161), alt: "A warm living room with a rattan chair and modern art", description: "Soft textures, honest tones and rounded forms — comfort without clutter." },
  { slug: "scandi-calm", name: "Scandi Calm", image: img(37834298), alt: "A bright Scandinavian-style living room with white décor", description: "Light woods, pale palettes and quiet functionality for serene rooms." },
  { slug: "urban-compact", name: "Urban Compact", image: img(18470969), alt: "A small apartment living room with a beige sofa", description: "Smart, space-aware pieces designed for apartments and city living." },
  { slug: "slow-dining", name: "Slow Dining", image: img(14598479), alt: "A modern dining room with a marble table and gold accents", description: "Tables, chairs and tableware made for long meals and longer conversations." },
  { slug: "work-from-home", name: "Work From Home", image: img(15062127), alt: "A bright home office with a minimalist desk and lamp", description: "Desks, chairs and shelves that make focus feel effortless." },
  { slug: "terrace-living", name: "Terrace Living", image: img(11888487), alt: "A sunny rooftop terrace with wicker furniture", description: "Outdoor lounge and dining pieces for balconies, patios and gardens." },
];

export const ROOMS = [
  { slug: "living-room", title: "Living Room Inspiration", image: img(18038065), alt: "A living room with sofa and armchairs on a textured rug", copy: "Layer a deep sofa, a sculptural coffee table and soft lighting for a living room that welcomes everyone in.", href: "/living-room", room: "Living Room" as const },
  { slug: "bedroom", title: "Bedroom Inspiration", image: img(7546281), alt: "A symmetrical beige bedroom with a quilted headboard", copy: "Calm tones, tactile linens and a generous headboard — a bedroom made for slowing down.", href: "/bedroom", room: "Bedroom" as const },
  { slug: "dining-room", title: "Dining Room Inspiration", image: img(14598479), alt: "A luxury dining room with marble table and statement lighting", copy: "A warm table, comfortable chairs and a statement light — the heart of every gathering.", href: "/dining-room", room: "Dining Room" as const },
  { slug: "home-office", title: "Home Office Inspiration", image: img(15062127), alt: "A modern home office with desk, lamp and a cosy blanket by the window", copy: "A clear desk, a supportive chair and daylight — a workspace that keeps you focused.", href: "/office", room: "Home Office" as const },
];

export const PHILOSOPHY = [
  { title: "Timeless Design", text: "Quiet silhouettes and honest proportions that are meant to sit comfortably in your home for years to come." },
  { title: "Everyday Comfort", text: "We shape seats, backs and surfaces around the way people actually sit, rest, dine and work." },
  { title: "Functional Beauty", text: "Every piece should look considered and also earn its place — storage that hides, tables that stretch, chairs that move." },
  { title: "Thoughtful Details", text: "Rounded edges, tapered legs, discreet cable routes and tactile finishes — small decisions that add up." },
  { title: "Modern Living", text: "Designed for apartments, family homes and everything in between, with flexible forms for changing lives." },
];

export const REVIEWS = [
  { name: "Demo Customer A", city: "Delhi NCR", rating: 5, product: "Aria Three-Seater Sofa", text: "Sample testimonial: the sofa proportions looked perfect in our living room and the colour options made choosing easy." },
  { name: "Demo Customer B", city: "Mumbai", rating: 5, product: "Terra Six-Seater Dining Table", text: "Sample testimonial: a warm, welcoming dining table. The WhatsApp ordering flow felt personal and simple." },
  { name: "Demo Customer C", city: "Bengaluru", rating: 4, product: "Studio Work Desk", text: "Sample testimonial: a clean, spacious desk that made our work-from-home corner feel organised." },
  { name: "Demo Customer D", city: "Jaipur", rating: 5, product: "Halden Queen Bed", text: "Sample testimonial: a calm, low-profile bed that completely changed the feel of the bedroom." },
];

export const FAQS = [
  { q: "Is FORMA LIVING a real store?", a: "FORMA LIVING is a fictional brand created as a NEXORA portfolio demonstration. Products, prices, stock and policies shown are illustrative demo content." },
  { q: "How do I place an order?", a: "Add products to your cart, go to checkout, fill in your delivery details and click “Place Order via WhatsApp”. WhatsApp opens with a pre-filled order summary addressed to the store. You must review it and press Send yourself." },
  { q: "Is my order confirmed when WhatsApp opens?", a: "No. Opening WhatsApp only prepares a message. Your order request is not confirmed until the store reviews and accepts it." },
  { q: "Do you accept online payments?", a: "Not at the moment. No payment gateway is connected. Cash on Delivery is shown as an illustrative demo option. We never ask for card details, CVV, UPI PIN or banking passwords on this website." },
  { q: "Are the prices and stock real?", a: "No. All prices, discounts and stock levels are demo data used to demonstrate the shopping experience. The store will confirm real availability and pricing when a genuine business adopts this website." },
  { q: "Can I change my cart after opening WhatsApp?", a: "Yes. Your cart stays intact until you explicitly choose to clear it after the WhatsApp step, so you can return, edit and try again." },
  { q: "How long does delivery take?", a: "Delivery timelines on this website are illustrative placeholders. The store will advise real timelines when confirming your order request." },
  { q: "Can I return or exchange a product?", a: "Our sample return and exchange policy is illustrative. Please read the Return Policy page and confirm details with the store over WhatsApp." },
  { q: "The WhatsApp button did not open. What should I do?", a: "Use the “Copy Order Summary” button and paste the text into WhatsApp manually, or tap “Call Store” to speak with the store directly at +91 82874 42290." },
  { q: "Is the contact form and newsletter live?", a: "They are demo interfaces until a genuine backend or email service is connected. Use WhatsApp or phone to reach the store." },
];

type Policy = { title: string; description: string; intro: string; sections: { heading: string; body: string[] }[] };

export const POLICY_BANNER =
  "Illustrative placeholder content — this policy is a sample created for the NEXORA demonstration. It must be reviewed and verified by the actual business owner before use.";

export const POLICIES: Record<"shipping" | "returns" | "privacy" | "terms", Policy> = {
  shipping: {
    title: "Shipping Policy",
    description: "Sample shipping, delivery estimate and furniture-handling information for FORMA LIVING (demo).",
    intro: "This sample policy explains how deliveries could work for FORMA LIVING. No real delivery operation is configured.",
    sections: [
      { heading: "Shipping information", body: ["Orders are requested through WhatsApp and reviewed by the store. Once the store accepts a request, it will share delivery details with you directly.", "Shipping charges shown in the cart are illustrative estimates only: a flat demo charge applies, and orders above a demo threshold show free delivery."] },
      { heading: "Delivery estimates", body: ["Delivery timelines are placeholders and not promises. The store will confirm a realistic window based on product availability and your location when it accepts your request.", "Large furniture items may be delivered in more than one shipment."] },
      { heading: "Furniture handling", body: ["Please make sure access routes — lifts, staircases and doorways — are suitable for large items.", "Inspect packages when they arrive and share any visible damage with the store promptly, ideally with photographs.", "Assembly services, if offered, will be confirmed by the store."] },
      { heading: "Delivery areas", body: ["Serviceable PIN codes are not configured in this demonstration. The store will confirm whether it can deliver to your address."] },
    ],
  },
  returns: {
    title: "Return Policy",
    description: "Sample return, exchange, refund and cancellation information for FORMA LIVING (demo).",
    intro: "This sample policy shows how returns, exchanges and refunds could be presented. No real refund process is configured.",
    sections: [
      { heading: "Return conditions", body: ["Items could be eligible for return if unused, in original packaging and reported to the store within a stated period once the real business confirms it.", "Made-to-order, customised or clearance items could be excluded — the store will define this."] },
      { heading: "Exchange information", body: ["If an item arrives damaged or incorrect, contact the store on WhatsApp with your Product ID and photographs. The store will advise exchange options subject to availability."] },
      { heading: "Refund information", body: ["No refund timelines are promised on this demo website. If a genuine business adopts this policy, the owner will define refund methods and timelines."] },
      { heading: "Cancellation policy", body: ["Because orders are requested via WhatsApp and are not confirmed until the store accepts them, you can cancel a request before acceptance by messaging the store.", "Cancellations after acceptance would depend on the store's real processing status."] },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    description: "Sample privacy policy for the FORMA LIVING demo website.",
    intro: "This sample privacy policy describes how this demonstration website handles information.",
    sections: [
      { heading: "Information we handle", body: ["Cart and wishlist selections are stored in your own browser using localStorage. They are not sent to a server.", "Checkout details you type are used only to prepare the WhatsApp message on your device. This demo does not store them on a server."] },
      { heading: "WhatsApp", body: ["When you place an order, WhatsApp opens with a message that includes the details you entered. Sending it shares those details with the store through WhatsApp, which has its own privacy terms."] },
      { heading: "Payments", body: ["We never collect card numbers, CVV, UPI PIN, banking passwords or other payment credentials on this website."] },
      { heading: "Contact form and newsletter", body: ["Both are demonstration interfaces and do not store or transmit data unless a real backend is connected by the business owner."] },
      { heading: "Your choices", body: ["You can clear your cart and wishlist at any time, or clear your browser's site data to remove everything saved."] },
    ],
  },
  terms: {
    title: "Terms and Conditions",
    description: "Sample terms and conditions for the FORMA LIVING demo website.",
    intro: "These sample terms outline how this demonstration website should be used.",
    sections: [
      { heading: "Demonstration website", body: ["FORMA LIVING is a fictional brand created for the NEXORA portfolio. Products, prices, stock, reviews and policies are illustrative."] },
      { heading: "Orders", body: ["Placing an order opens WhatsApp with a pre-filled message. The message is not sent automatically, and an order is not confirmed until the store reviews and accepts it."] },
      { heading: "Pricing and availability", body: ["Prices and availability are subject to confirmation by the store. Errors or changes may occur before acceptance."] },
      { heading: "Images and content", body: ["Photography is illustrative lifestyle imagery from stock libraries and may not depict the exact product listed."] },
      { heading: "Changes", body: ["These sample terms may be replaced by terms provided by a real business owner."] },
    ],
  },
};
