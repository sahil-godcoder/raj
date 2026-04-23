export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tag?: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export const CATEGORIES = [
  "Stretchers",
  "👕 Medical Clothing",
  "🛡️ Protective Products",
  "🛏️ Hospital Linen & Covers",
  "🪟 Hospital Accessories",
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Emergency Folding Stretcher",
    description: "Lightweight and durable aluminum folding stretcher for emergency patient transport.",
    price: 4500,
    category: "Stretchers",
    image: "https://medical-stretchers.com/35-large_default/mobi-a1-folding-stretcher.jpg",
    tag: "Best Seller",
    rating: 4.8,
    reviews: 42,
  },
  {
    id: "2",
    name: "Cotton Patient Gown",
    description: "Breathable and comfortable cotton gowns with back ties for easy wear.",
    price: 350,
    category: "👕 Medical Clothing",
    image: "https://imgs.search.brave.com/hCMlzF0EwKAorZMBrpQYJHL-gVJG0HKSfb55RLBwuPc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFxSU9QYXBKMEwu/anBn",
    rating: 4.7,
    reviews: 156,
  },
  {
    id: "3",
    name: "Doctor's Surgical Apron",
    description: "Premium quality waterproof sterile aprons for surgical procedures.",
    price: 1200,
    category: "👕 Medical Clothing",
    image: "https://imgs.search.brave.com/LiRbYA07LVBh49mW3Qtdd3dnKhDHWc3vlF1N04weJrA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb29s/dmliZS5pbi93cC1j/b250ZW50L3VwbG9h/ZHMvMjAyMy8wMS9o/YWxmLUFycG9uLW5h/bWUtYi5qcGc",
    tag: "Professional",
    rating: 4.9,
    reviews: 88,
  },
  {
    id: "4",
    name: "Full Body PPE Kit",
    description: "Complete personal protective equipment kit including coveralls, mask, and gloves.",
    price: 850,
    category: "👕 Medical Clothing",
    image: "https://imgs.search.brave.com/GJWNu9kMj8eIuRCFaCArBE77SVE4N1mowU1sUGHOI84/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NTFTRFNSRUJNOVMu/anBn",
    tag: "Essential",
    rating: 4.6,
    reviews: 210,
  },
  {
    id: "5",
    name: "Waterproof Rubberized Sheets",
    description: "Durable waterproof sheets (Mackintosh) designed for bed protection.",
    price: 250,
    category: "🛡️ Protective Products",
    image: "https://imgs.search.brave.com/NsM6akSSohqHx8MU29BArFgLxncu7jrhIDV4oIgBUXI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTIuZmxpeGNh/cnQuY29tL2ltYWdl/LzI4MC8zNzAveGlm/MHEvbWF0dHJlc3Mv/cy83L3Ivc2luZ2xl/LWJlZC0zOC14LTcy/LWluY2hlcy13YXRl/cnByb29mLXJ1YmJl/ci1iZWQtc2hlZXQt/bWFja2ludG9zaC1v/cmlnaW5hbC1pbWFo/OGRrdWdoZGJqdHhu/LmpwZWc_cT05MA",
    rating: 4.5,
    reviews: 67,
  },
  {
    id: "6",
    name: "Quilted Mattress Cover",
    description: "Protective and comfortable quilted cover for hospital mattresses.",
    price: 1800,
    category: "🛡️ Protective Products",
    image: "https://imgs.search.brave.com/0uTulV9mTNiHmCMGzwo52hSgNVZIyvJz3LBvLEMFsWs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zaG9w/aG9tZW1lZC5jb20v/Y2RuL3Nob3AvZmls/ZXMvaG9zcGl0YWwt/YmVkLWNvdmVyLXdp/dGgtZGVmaW5lZC1i/ZWQtcmFpbC1mb3It/YWlyLW1hdHRyZXNz/LXNob3AtaG9tZS1t/ZWQtMV81MTJ4NTEy/LmpwZz92PTE3NjIx/OTgwODI",
    rating: 4.4,
    reviews: 34,
  },
  {
    id: "7",
    name: "Standard Bed Sheet",
    description: "High-thread count white cotton bed sheets for hospital beds.",
    price: 450,
    category: "🛏️ Hospital Linen & Covers",
    image: "https://imgs.search.brave.com/YXyRXUHqes-YrdjCvQPwtIlIgnj0R_4qsm3fMdRJ7hU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y3hkcXRleHRpbGUu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDIzLzA0L1N0YW5k/YXJkLUhvc3BpdGFs/LUJlZC1TaGVldC1T/aXplLTYwMHg0NzYu/anBn",
    rating: 4.8,
    reviews: 112,
  },
  {
    id: "8",
    name: "Hygienic Pillow Cover",
    description: "Disposable and washable pillow covers for patient comfort and hygiene.",
    price: 120,
    category: "🛏️ Hospital Linen & Covers",
    image: "https://imgs.search.brave.com/q0z-Q7RnYrVFbPwxVCrcI60RLpG7XeOzVA4L63N1yfM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NTFqbDhIbnlobEwu/anBn",
    rating: 4.7,
    reviews: 95,
  },
  {
    id: "9",
    name: "Disposable Stretcher Cover",
    description: "Non-woven protective covers designed specifically for standard stretchers.",
    price: 350,
    category: "🛏️ Hospital Linen & Covers",
    image: "https://imgs.search.brave.com/i-GqbJQ1OPsq34VajvNah8rOoOrognHnjjFVCPL0sMw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oYWlu/ZXNtZWRpY2FsLmNv/bS5hdS9jZG4vc2hv/cC9wcm9kdWN0cy9E/LURCRVMtRGlzcG9z/YWJsZS1XYXRlcnBy/b29mLU1hdHRyZXNz/LVByb3RlY3Rvcl8y/NTB4MjUwX2Nyb3Bf/Y2VudGVyLnBuZz92/PTE1NTI5Njk2Mjk",
    rating: 4.6,
    reviews: 45,
  },
  {
    id: "10",
    name: "Window Privacy Curtains",
    description: "Antimicrobial privacy curtains for hospital rooms and partitions.",
    price: 2500,
    category: "🪟 Hospital Accessories",
    image: "https://imgs.search.brave.com/z3wZyRyHlIICgyBTSVBaT6abYmR98lWb4PB4g-Q6f4E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zLmFs/aWNkbi5jb20vQHNj/MDQva2YvSGY3ODFk/ZDQ0NDE2MjQ4ZWI4/NzdiMTE1YmM1YmY2/MjYxVy5qcGdfMzAw/eDMwMC5qcGc",
    tag: "Hospital Grade",
    rating: 4.9,
    reviews: 28,
  },
];
