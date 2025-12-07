import type { IProduct } from "../../interfaces/product.interface";
import { PRODUCT_CATEGORY } from "../enum/product.enum";

export const productMockData: IProduct[] = [
  // ELECTRONICS - 3 products (1 inactive)
  {
    id: "1",
    name: "Samsung Smart Refrigerator",
    price: 1299,
    description:
      "A premium smart refrigerator with Family Hub, featuring a 21.5-inch touchscreen, internal cameras, and voice control. Keep your food fresh with Twin Cooling Plus technology.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.ELECTRONICS,
    image:
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500&q=80",
  },
  {
    id: "2",
    name: "Sony 65-inch 4K OLED TV",
    price: 1899,
    description:
      "Experience stunning visuals with Sony's BRAVIA XR OLED TV. Features Cognitive Processor XR, Dolby Vision, and immersive 3D surround sound with Acoustic Surface Audio+.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.ELECTRONICS,
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop",
  },
  {
    id: "3",
    name: "Apple MacBook Pro 16-inch",
    price: 2499,
    description:
      "Supercharged by M3 Pro chip for exceptional performance. Features Liquid Retina XDR display, up to 22 hours battery life, and pro connectivity with MagSafe charging.",
    isActive: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.ELECTRONICS,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
  },

  // FASHION - 3 products (1 inactive)
  {
    id: "4",
    name: "Classic Leather Jacket",
    price: 299,
    description:
      "Timeless genuine leather jacket with quilted lining. Features asymmetric zip closure, multiple pockets, and adjustable waist belt. Perfect for any casual or semi-formal occasion.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.FASHION,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop",
  },
  {
    id: "5",
    name: "Designer Silk Dress",
    price: 450,
    description:
      "Elegant silk midi dress with flowing silhouette. Features delicate floral print, V-neckline, and adjustable spaghetti straps. Perfect for special occasions and evening events.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.FASHION,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop",
  },
  {
    id: "6",
    name: "Premium Wool Overcoat",
    price: 599,
    description:
      "Luxurious Italian wool overcoat with classic double-breasted design. Features notched lapels, side pockets, and satin lining. Ideal for winter formal occasions.",
    isActive: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.FASHION,
    image:
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&h=500&fit=crop",
  },

  // HOME - 3 products (1 inactive)
  {
    id: "7",
    name: "Modern Sectional Sofa",
    price: 1599,
    description:
      "Contemporary L-shaped sectional sofa with premium fabric upholstery. Features deep seating, removable cushions, and sturdy hardwood frame. Perfect for modern living spaces.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.HOME,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=500&fit=crop",
  },
  {
    id: "8",
    name: "Scandinavian Dining Table Set",
    price: 899,
    description:
      "Minimalist oak dining table with 6 matching chairs. Features natural wood grain, tapered legs, and scratch-resistant finish. Seats up to 8 people comfortably.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.HOME,
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500&h=500&fit=crop",
  },
  {
    id: "9",
    name: "Luxury King Size Bed Frame",
    price: 1299,
    description:
      "Elegant upholstered bed frame with tufted headboard. Features solid wood construction, whisper-quiet slats, and premium velvet finish. Transforms any bedroom into a sanctuary.",
    isActive: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.HOME,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=500&fit=crop",
  },

  // BEAUTY - 3 products (1 inactive)
  {
    id: "10",
    name: "La Mer Moisturizing Cream",
    price: 380,
    description:
      "Legendary moisturizing cream infused with cell-renewing Miracle Broth. Delivers lasting hydration, softens skin, and reduces the appearance of fine lines and wrinkles.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.BEAUTY,
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500&h=500&fit=crop",
  },
  {
    id: "11",
    name: "Dyson Airwrap Complete",
    price: 599,
    description:
      "Revolutionary hair styling tool using Coanda airflow. Includes multiple attachments for curling, waving, smoothing, and drying. Suitable for all hair types without extreme heat.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.BEAUTY,
    image:
      "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=500&h=500&fit=crop",
  },
  {
    id: "12",
    name: "Charlotte Tilbury Makeup Set",
    price: 275,
    description:
      "Complete makeup collection featuring bestselling products. Includes Pillow Talk lipstick, Hollywood Flawless Filter, and Magic Cream. Everything you need for a flawless look.",
    isActive: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.BEAUTY,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop",
  },

  // SPORTS - 3 products (1 inactive)
  {
    id: "13",
    name: "Nike Air Zoom Running Shoes",
    price: 180,
    description:
      "High-performance running shoes with responsive Zoom Air cushioning. Features breathable Flyknit upper, lightweight design, and durable rubber outsole for maximum traction.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.SPORTS,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
  },
  {
    id: "14",
    name: "Peloton Exercise Bike",
    price: 1445,
    description:
      "Premium indoor cycling bike with 22-inch HD touchscreen. Access thousands of live and on-demand classes. Features auto-follow resistance and real-time performance metrics.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.SPORTS,
    image:
      "https://images.unsplash.com/photo-1520877880798-5ee004e3f11e?w=500&h=500&fit=crop",
  },
  {
    id: "15",
    name: "Wilson Pro Tennis Racket",
    price: 249,
    description:
      "Professional-grade tennis racket used by top players. Features Countervail technology for reduced vibration, spin-friendly string pattern, and optimal power-to-control ratio.",
    isActive: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.SPORTS,
    image:
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=500&h=500&fit=crop",
  },

  // TOOLS - 3 products (1 inactive)
  {
    id: "16",
    name: "DeWalt 20V Drill Driver Kit",
    price: 199,
    description:
      "Powerful cordless drill with brushless motor for maximum efficiency. Includes 2 lithium-ion batteries, charger, and carrying case. Features 2-speed transmission for versatile applications.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.TOOLS,
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500&h=500&fit=crop",
  },
  {
    id: "17",
    name: "Craftsman Mechanics Tool Set",
    price: 349,
    description:
      "Complete 450-piece mechanics tool set with chrome vanadium steel construction. Includes sockets, wrenches, pliers, and screwdrivers. Comes in heavy-duty 3-drawer chest.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.TOOLS,
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=500&h=500&fit=crop",
  },
  {
    id: "18",
    name: "Bosch Laser Level Professional",
    price: 279,
    description:
      "Self-leveling cross-line laser with 360° coverage. Features VisiMax technology for maximum line visibility, IP54 dust and water protection, and professional accuracy of ±1/8 inch at 33 feet.",
    isActive: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.TOOLS,
    image:
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=500&h=500&fit=crop",
  },

  // OTHER - 3 products (1 inactive)
  {
    id: "19",
    name: "DJI Mini 3 Pro Drone",
    price: 759,
    description:
      "Compact and lightweight drone with 4K/60fps video capability. Features obstacle avoidance, 34-minute flight time, and tri-directional obstacle sensing. Perfect for aerial photography.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.OTHER,
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500&h=500&fit=crop",
  },
  {
    id: "20",
    name: "Kindle Paperwhite E-Reader",
    price: 139,
    description:
      "Premium e-reader with 6.8-inch glare-free display and adjustable warm light. Features 8GB storage, waterproof design, and up to 10 weeks of battery life. Read anywhere, anytime.",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.OTHER,
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=500&fit=crop",
  },
  {
    id: "21",
    name: "Nintendo Switch OLED",
    price: 349,
    description:
      "Versatile gaming console with vibrant 7-inch OLED screen. Features enhanced audio, 64GB internal storage, and wide adjustable stand. Play at home or on the go.",
    isActive: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: PRODUCT_CATEGORY.OTHER,
    image:
      "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=500&h=500&fit=crop",
  },
];
