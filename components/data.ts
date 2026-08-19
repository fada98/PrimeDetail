export const services = [
  {
    id: "ceramic",
    number: "01",
    title: "Ceramic Coating",
    description: "Long-term paint protection, deeper gloss and effortless maintenance.",
    price: "1 499 zł",
    image: "/images/service-ceramic-detailing.webp",
    imageWidth: 1122,
    imageHeight: 1402,
  },
  {
    id: "correction",
    number: "02",
    title: "Paint Correction",
    description: "Measured removal of swirls, oxidation and light scratches.",
    price: "899 zł",
    image: "/images/paint-correction.jpg",
    imageWidth: 1536,
    imageHeight: 1024,
  },
  {
    id: "interior",
    number: "03",
    title: "Interior Detailing",
    description: "Deep cleaning and restoration for leather, fabric and every surface.",
    price: "499 zł",
    image: "/images/service-interior.jpg",
    imageWidth: 1200,
    imageHeight: 1800,
  },
  {
    id: "exterior",
    number: "04",
    title: "Exterior Detail",
    description: "A complete exterior reset for renewed shine and protection.",
    price: "399 zł",
    image: "/images/service-exterior.jpg",
    imageWidth: 1200,
    imageHeight: 960,
  },
];

export const packages = [
  {
    name: "Essential Detail",
    price: "399 zł",
    note: "A precise seasonal reset",
    features: ["Hand wash", "Wheels & tires", "Exterior decontamination", "Basic interior cleaning", "Paint protection"],
  },
  {
    name: "Premium Detail",
    price: "899 zł",
    note: "Our complete restoration",
    popular: true,
    features: ["Everything in Essential", "One-stage paint correction", "Deep interior detail", "Premium wax / sealant", "Glass protection"],
  },
  {
    name: "Signature Protection",
    price: "1 699 zł",
    note: "Maximum correction and protection",
    features: ["Full paint correction", "Ceramic coating", "Wheel protection", "Glass coating", "Full interior detail", "Maintenance consultation"],
  },
];

export const testimonials = [
  { quote: "The paint finally has the depth it had on delivery day. Clear communication and a genuinely meticulous handover.", name: "Michał S.", car: "BMW M340i" },
  { quote: "They were honest about what could be corrected and the finish exceeded my expectations. I’ll be back for maintenance.", name: "Katarzyna W.", car: "Audi RS5" },
  { quote: "The interior feels new again, without the shiny residue cheaper products leave behind. Very professional work.", name: "Piotr K.", car: "Porsche Macan" },
];

export const faqs = [
  { q: "How long does detailing take?", a: "An exterior or interior detail usually takes one working day. Paint correction and ceramic protection typically require two to three days, including curing time." },
  { q: "How long does ceramic coating last?", a: "With correct maintenance, our ceramic protection can last from two to five years. We recommend a yearly inspection and a safe maintenance wash routine." },
  { q: "Do I need to prepare my car?", a: "No. Bring the car as it is and remove only personal valuables. We assess its condition together before any work begins." },
  { q: "Can you remove every scratch?", a: "Not safely. We measure paint depth and correct only what can be removed without compromising the clear coat. Deeper damage may require a body shop." },
  { q: "How often should a car be professionally detailed?", a: "Most well-kept cars benefit from a complete detail once or twice a year, supported by regular safe washing and protection maintenance." },
];
