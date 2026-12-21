export const sampleProducts = [
  { id: 1, sku: "BB-SER-001", brand: "Glow Theory", name: "Vitamin C Brightening Serum", category: "Serums", price: 18.5, quantity: 42, imageUrl: "" },
  { id: 2, sku: "BB-CLN-002", brand: "Rose & Bloom", name: "Rose Water Cleansing Gel", category: "Cleansers", price: 14.0, quantity: 68, imageUrl: "" },
  { id: 3, sku: "BB-MOI-003", brand: "Hydra Skin", name: "Hydra Bloom Face Cream", category: "Moisturisers", price: 22.0, quantity: 9, imageUrl: "" },
  { id: 4, sku: "BB-SPF-004", brand: "Solace", name: "Daily Mineral SPF 50", category: "Sun Care", price: 20.0, quantity: 35, imageUrl: "" },
  { id: 5, sku: "BB-MAS-005", brand: "Calm Ritual", name: "Calming Oat Sheet Mask", category: "Masks", price: 6.5, quantity: 120, imageUrl: "" },
  { id: 6, sku: "BB-EYE-006", brand: "Peptide Lab", name: "Peptide Renewal Eye Cream", category: "Eye Care", price: 24.0, quantity: 7, imageUrl: "" },
  { id: 7, sku: "BB-TON-007", brand: "Pure Petal", name: "Balance & Glow Toner", category: "Toners", price: 16.0, quantity: 54, imageUrl: "" },
  { id: 8, sku: "BB-BOD-008", brand: "Velvet Earth", name: "Nourishing Body Butter", category: "Body Care", price: 19.5, quantity: 31, imageUrl: "" }
];

export const sampleLocations = [
  { id: 1, name: "Beauty Blossom HQ", address: "14 Petal Lane", city: "London", quantity: 218, status: "Active", manager: "Aisha Bello" },
  { id: 2, name: "North Warehouse", address: "82 Willow Way", city: "Manchester", quantity: 146, status: "Active", manager: "Marcus Lee" },
  { id: 3, name: "Online Fulfilment", address: "7 Blossom Court", city: "Birmingham", quantity: 82, status: "Active", manager: "Sophie Chen" }
];

export const sampleSales = [
  { id: "BB-1048", customer: "The Glow Room", product: "Vitamin C Brightening Serum", quantity: 12, total: 222, date: "21 Dec 2026", location: "Beauty Blossom HQ" },
  { id: "BB-1047", customer: "Luna & Leaf Boutique", product: "Hydra Bloom Face Cream", quantity: 8, total: 176, date: "20 Dec 2026", location: "North Warehouse" },
  { id: "BB-1046", customer: "Skin Rituals UK", product: "Daily Mineral SPF 50", quantity: 15, total: 300, date: "19 Dec 2026", location: "Online Fulfilment" },
  { id: "BB-1045", customer: "Purely You Cosmetics", product: "Calming Oat Sheet Mask", quantity: 30, total: 195, date: "18 Dec 2026", location: "Beauty Blossom HQ" },
  { id: "BB-1044", customer: "Velvet Skincare", product: "Rose Water Cleansing Gel", quantity: 10, total: 140, date: "17 Dec 2026", location: "North Warehouse" }
];

export const sampleTransfers = [
  { id: "TR-2024", source: "Beauty Blossom HQ", destination: "North Warehouse", product: "Vitamin C Brightening Serum", quantity: 20, status: "In transit" },
  { id: "TR-2023", source: "North Warehouse", destination: "Online Fulfilment", product: "Daily Mineral SPF 50", quantity: 15, status: "Completed" },
  { id: "TR-2022", source: "Beauty Blossom HQ", destination: "Online Fulfilment", product: "Hydra Bloom Face Cream", quantity: 10, status: "Completed" },
  { id: "TR-2021", source: "Online Fulfilment", destination: "Beauty Blossom HQ", product: "Rose Water Cleansing Gel", quantity: 12, status: "Draft" }
];

export const sampleStaff = [
  { id: 1, name: "Aisha Bello", email: "aisha@beautyblossom.co", role: "Administrator", status: "Active" },
  { id: 2, name: "Marcus Lee", email: "marcus@beautyblossom.co", role: "Manager", status: "Active" },
  { id: 3, name: "Sophie Chen", email: "sophie@beautyblossom.co", role: "Staff", status: "Active" },
  { id: 4, name: "Daniel Reed", email: "daniel@beautyblossom.co", role: "Staff", status: "Invited" }
];
