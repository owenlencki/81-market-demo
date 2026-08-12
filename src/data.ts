export const business = {
  name: "81 Market",
  spokenName: "Eight One Market",
  address: "N2728 County Rd QQ, Waupaca, WI 54981",
  phoneDisplay: "(920) 572-4208",
  phoneHref: "tel:+19205724208",
  email: "sassyblond68@yahoo.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=81%20Market%2C%20N2728%20County%20Rd%20QQ%2C%20Waupaca%2C%20WI%2054981&query_place_id=ChIJIaEyDzILAYgRbAGRCA5rpTA",
  reviewUrl:
    "https://www.google.com/search?q=81+Market+Waupaca&ludocid=3505325592995234156#lrd=0x88010b320f32a121:0x30a56b0e0891016c,3,,,",
  facebookUrl: "https://www.facebook.com/EightOneMarket",
  instagramUrl: "https://www.instagram.com/eightyone_market/",
  officialUrl: "https://the81market.com/",
} as const;

export const hours = [
  { days: "Monday–Tuesday", time: "Closed" },
  { days: "Wednesday", time: "10 AM–5 PM" },
  { days: "Thursday", time: "10 AM–6 PM" },
  { days: "Friday–Saturday", time: "10 AM–5 PM" },
  { days: "Sunday", time: "10 AM–3 PM" },
] as const;

export type Review = {
  author: string;
  quote: string;
  stars: 5;
  age: string;
};

export const reviews: Review[] = [
  {
    author: "Sarah Ogden",
    stars: 5,
    age: "a year ago",
    quote:
      "What a fun store! Wide variety of home decor, gourmet foods, perfect baby gifts, and the best selection of sweatshirts and T-shirts! An added bonus is being able to have a cocktail or mocktail while you shop!",
  },
  {
    author: "Charlotte Rogan",
    stars: 5,
    age: "4 years ago",
    quote:
      "This shop is a gem. Not only does it carry unusual items (try the balsamic vinegar!) it is gorgeous inside--one of those shops that is both friendly and serene. And if all you want is a t-shirt, the quality is great. I wish I lived closer!",
  },
  {
    author: "Mr. Willy",
    stars: 5,
    age: "edited a month ago",
    quote:
      "An amazing place, lots of choices, very courteous and friendly staff. Sara and Erica are absolute jewels. A very unique shop. A must see when you visit King!!! You will NOT be disappointed. Lori, the owner is wonderfully kind and sweet. Keep up the great work ladies.... Three thumbs up!!!",
  },
  {
    author: "Molly Stone",
    stars: 5,
    age: "3 years ago",
    quote:
      "This great boutique/classy al fresco bar is definitely a Can't Miss on your next Chain O'Lakes excursion. The proprietors are friendly and funny and helpful, the items available for purchase are unique and beautiful, and the collection is super-eclectic. There's a gift for everyone on your list at 81 Market!",
  },
  {
    author: "Julie Morgan",
    stars: 5,
    age: "5 years ago",
    quote:
      "Wonderful Experience! Love this shop it has a little bit of everything. The setup is just right, very clean, the Owner and Staff are very Pleasant. Also Chain Link next door i highly recommend!",
  },
  {
    author: "Gail Pro",
    stars: 5,
    age: "3 years ago",
    quote:
      "I love this place! The owner is wonderful, the items she sells are unique. We always find something to buy every time we go there. Thank you for opening this shop.",
  },
];

export const faqs = [
  {
    question: "What can I shop for at 81 Market?",
    answer:
      "Explore olive oils and balsamics, gourmet pantry finds, specialty liquor and wine, gifts, clothing, décor, books, barware, kitchen goods, and lake-day essentials. The selection is intentionally varied, so it works just as well for a hostess gift as it does for a little something for yourself.",
  },
  {
    question: "Can I have a drink while I shop?",
    answer:
      "Yes. 81 Market has a full bar with cocktails, wine, and patio seating, making it easy to turn a shopping stop into time with friends. Public Google reviews also mention cocktails and mocktails while browsing. Availability can vary, so call ahead if a particular option matters to your visit.",
  },
  {
    question: "What are the current weekly hours?",
    answer:
      "81 Market is closed Monday and Tuesday, open Wednesday from 10 AM to 5 PM, Thursday from 10 AM to 6 PM, Friday and Saturday from 10 AM to 5 PM, and Sunday from 10 AM to 3 PM. Holiday hours may vary; call before a special trip.",
  },
  {
    question: "Does 81 Market rent space for private events?",
    answer:
      "Yes. The market welcomes inquiries for private gatherings, showers, and intimate events in its event space. Plans, capacity, and availability are arranged directly with the business. Email sassyblond68@yahoo.com or call (920) 572-4208 to start a conversation about the kind of gathering you have in mind.",
  },
] as const;
