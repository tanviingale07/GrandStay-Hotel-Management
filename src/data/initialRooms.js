const initialRooms = [
  {
    id: "1",
    name: "Grande Room",
    type: "Grande",
    size: "262 sq ft",
    capacity: 2,
    status: "Available",
    location: "1 Cascade, Pune",
    image:
      "https://cfstatic.staah.net/h*600/medium_13174_1762329853175.jpeg?k=203NTYKMpq1grfZTzNDk=",
    description:
      "Enjoy a comfortable and relaxing stay in our Grande Room, designed with modern facilities and elegant interiors.",
    amenities: [
      "Hand Soap",
      "Private Bathroom",
      "Shower",
      "Toiletries",
      "Towels",
      "Air-conditioning",
      "Flat Screen TV",
      "Satellite/Cable TV",
      "TV",
      "Alarm Clock"
    ],
    packages: [
      {
        id: "room-only",
        name: "Room Only",
        originalPrice: 15840,
        price: 13939,
        discount: "12% off",
        meals: "No meals included"
      },
      {
        id: "breakfast",
        name: "Room With Free Breakfast",
        originalPrice: 16340,
        price: 14379,
        discount: "12% off",
        meals: "Free breakfast included"
      },
      {
        id: "breakfast-dinner",
        name: "Room With Free Breakfast and Dinner",
        originalPrice: 16090,
        price: 16090,
        discount: "",
        meals: "Breakfast and dinner included"
      }
    ],
    price: 13939
  },
  {
    id: "2",
    name: "Deluxe Room",
    type: "Deluxe",
    size: "300 sq ft",
    capacity: 2,
    status: "Available",
    location: "1 Cascade, Pune",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    description:
      "A stylish room with comfortable bedding, elegant interiors and modern amenities.",
    amenities: [
      "Private Bathroom",
      "Shower",
      "Toiletries",
      "Towels",
      "Air-conditioning",
      "Flat Screen TV",
      "Free Wi-Fi",
      "Wardrobe"
    ],
    packages: [
      {
        id: "room-only",
        name: "Room Only",
        originalPrice: 12000,
        price: 10500,
        discount: "12% off",
        meals: "No meals included"
      },
      {
        id: "breakfast",
        name: "Room With Free Breakfast",
        originalPrice: 13000,
        price: 11500,
        discount: "12% off",
        meals: "Free breakfast included"
      }
    ],
    price: 10500
  },
  {
    id: "3",
    name: "Luxury Suite",
    type: "Suite",
    size: "450 sq ft",
    capacity: 4,
    status: "Available",
    location: "1 Cascade, Pune",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427",
    description:
      "Experience extra space and luxury with a beautifully designed suite for a memorable stay.",
    amenities: [
      "Private Bathroom",
      "Bathtub",
      "Shower",
      "Premium Toiletries",
      "Towels",
      "Air-conditioning",
      "Smart TV",
      "Free Wi-Fi",
      "Mini Refrigerator",
      "Sofa"
    ],
    packages: [
      {
        id: "room-only",
        name: "Room Only",
        originalPrice: 20000,
        price: 18000,
        discount: "10% off",
        meals: "No meals included"
      },
      {
        id: "breakfast",
        name: "Room With Free Breakfast",
        originalPrice: 22000,
        price: 19500,
        discount: "11% off",
        meals: "Free breakfast included"
      }
    ],
    price: 18000
  }
];

export default initialRooms;