export interface Faq {
  id: string;
  question: string;
  answer: string;
}

const confirm = "Please contact our team on WhatsApp to confirm the latest details.";

export const faqs: Faq[] = [
  {
    id: "pesticide-free",
    question: "Are your vegetables pesticide-free?",
    answer:
      "Yes. We follow pesticide-free growing practices. Our produce is grown hydroponically in a controlled environment, which helps us manage growing conditions closely. If you would like to know more about how we grow, message us on WhatsApp.",
  },
  {
    id: "freshness",
    question: "How fresh is the produce when delivered?",
    answer:
      "We harvest and pack our produce with care so it reaches you fresh. Harvest and delivery timing depends on your order and location. " +
      confirm,
  },
  { id: "delivery-areas", question: "What areas do you deliver to?", answer: confirm },
  {
    id: "how-to-order",
    question: "How do I place an order?",
    answer:
      "Browse our produce, then send us your requirements on WhatsApp at +91 90599 55499. Our team will confirm availability, quantity, price and delivery details with you.",
  },
  {
    id: "what-is-hydroponics",
    question: "What exactly is hydroponics?",
    answer:
      "Hydroponics is a way of growing plants without soil. The roots receive water and dissolved nutrients directly, and the plants are supported by a growing medium or channel system. Growing this way allows conditions such as nutrients, water and light to be managed closely.",
  },
  {
    id: "shelf-life",
    question: "How long do vegetables stay fresh at home?",
    answer:
      "Freshness at home depends on the vegetable and how it is stored. As a general guide, keep leafy greens refrigerated, loosely wrapped and dry, and use them within a few days. Ask our team on WhatsApp for storage tips on specific produce.",
  },
  { id: "subscriptions", question: "Do you offer daily or weekly subscriptions?", answer: confirm },
  { id: "minimum-order", question: "What is your minimum order quantity?", answer: confirm },
  {
    id: "businesses",
    question: "Do you supply restaurants and businesses?",
    answer:
      "Yes, we welcome enquiries from restaurants, hotels, cafés, retail stores and other food businesses. Share your requirements through the enquiry form on our Business & Franchise page or message us on WhatsApp.",
  },
  { id: "delivery-charge", question: "Is there a delivery charge?", answer: confirm },
  {
    id: "franchise",
    question: "How can I enquire about a franchise?",
    answer:
      "Visit our Business & Franchise page and submit the enquiry form with “Franchise” selected, or message us directly on WhatsApp. Our team will share details with you.",
  },
];

export const homeFaqIds = ["pesticide-free", "how-to-order", "what-is-hydroponics", "delivery-areas", "businesses"];
