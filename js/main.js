
//   const range = document.getElementById("priceRange");
//   const priceValue = document.getElementById("priceValue");

//   function formatPrice(value) {
//     return "$" + Number(value).toLocaleString();
//   }

//   range.addEventListener("input", () => {
//     priceValue.textContent = formatPrice(range.value);
//   });

// document.addEventListener("DOMContentLoaded", () => {
//   console.log("Main JS loaded");
// });

import { createCarCard } from "../components/CarCard.js";
import {
  createBrowseTypeCard,
  createBrandCard
} from "../components/uiCards.js";

import { createTestimonialCard } from "../components/testimonials.js";

document.addEventListener("DOMContentLoaded", () => {
  /* ---------------- FEATURED LISTINGS ---------------- */
  const featuredGrid = document.getElementById("featured-cards");

  const featuredCars = [
    {
      image: "./assets/cars/car1.jpg",
      badge: "Great Price",
      badgeColor: "green",
      title: "Ford Transit – 2021",
      specs: "2500 Miles · Diesel · Manual",
      price: "$22,000"
    },
    {
      image: "./assets/cars/car2.jpg",
      badge: "Low Mileage",
      badgeColor: "blue",
      title: "New GLC – 2023",
      specs: "50 Miles · Petrol · Automatic",
      price: "$95,000"
    },
    {
      image: "./assets/cars/car3.jpg",
      title: "Audi A6 3.5 – New",
      specs: "100 Miles · Petrol · Automatic",
      price: "$58,000"
    },
    {
      image: "./assets/cars/car4.jpg",
      title: "Corolla Altis – 2023",
      specs: "15000 Miles · Petrol · CVT",
      price: "$45,000"
    }
  ];

  if (featuredGrid) {
    featuredGrid.innerHTML = featuredCars
      .map(createCarCard)
      .join("");
  }

  /* ---------------- RECENTLY ADDED ---------------- */
  const recentGrid = document.getElementById("recent-cards");

  const recentCars = [
    {
      image: "./assets/cars/car5.jpg",
      badge: "New",
      badgeColor: "green",
      title: "T-Cross – 2023",
      specs: "15 Miles · Petrol · CVT",
      price: "$15,000"
    },
    {
      image: "./assets/cars/car6.jpg",
      title: "T-Cross – 2023",
      specs: "15 Miles · Petrol · CVT",
      price: "$15,000"
    },
    {
      image: "./assets/cars/car7.jpg",
      badge: "Great Price",
      badgeColor: "green",
      title: "T-Cross – 2023",
      specs: "15 Miles · Petrol · CVT",
      price: "$15,000"
    },
    {
      image: "./assets/cars/car8.jpg",
      badge: "Low Mileage",
      badgeColor: "blue",
      title: "T-Cross – 2023",
      specs: "15 Miles · Petrol · CVT",
      price: "$15,000"
    }
  ];

  if (recentGrid) {
    recentGrid.innerHTML = recentCars
      .map(createCarCard)
      .join("");
  }
});


const browseTypes = [
  { image: "./assets/vans/Link.png", alt: "SUV" },
  { image: "./assets/vans/Link (1).png", alt: "Sedan" },
  { image: "./assets/vans/Link (2).png", alt: "Hatchback" },
  { image: "./assets/vans/Link (3).png", alt: "Coupe" },
  { image: "./assets/vans/Link (4).png", alt: "Hybrid" },
  { image: "./assets/vans/Link (5).png", alt: "Convertible" },
  { image: "./assets/vans/Link (7).png", alt: "Van" },
  { image: "./assets/vans/Link (6).png", alt: "Truck" },
  { image: "./assets/vans/Link (8).png", alt: "Electric" }
];

const browseGrid = document.getElementById("browse-type-cards");
if (browseGrid) {
  browseGrid.innerHTML = browseTypes
    .map(createBrowseTypeCard)
    .join("");
}

const brands = [
  { image: "./assets/brands/Container.png", alt: "Audi" },
  { image: "./assets/brands/Container (1).png", alt: "BMW" },
  { image: "./assets/brands/Container (2).png", alt: "Ford" },
  { image: "./assets/brands/Container (3).png", alt: "Mercedes" },
  { image: "./assets/brands/Container (4).png", alt: "Peugeot" },
  { image: "./assets/brands/Container (5).png", alt: "Volkswagen" },
  { image: "./assets/brands/Container (6).png", alt: "Bentley" },
  { image: "./assets/brands/Container (7).png", alt: "Nissan" },
  { image: "./assets/brands/Container (8).png", alt: "Jeep" },
  { image: "./assets/brands/Container (9).png", alt: "Skoda" }
];

const brandGrid = document.getElementById("brand-cards");
if (brandGrid) {
  brandGrid.innerHTML = brands
    .map(createBrandCard)
    .join("");
}




const testimonialsData = [
  {
    title: "Great Work",
    message:
      "Amazing design, easy to customize and a design quality superlative account on its cloud platform for the optimized performance.",
    author: "Leslie Alexander",
    role: "Facebook",
    image: "./assets/profiles/pro1.jpg"
  },
  {
    title: "Awesome Design",
    message:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    author: "Floyd Miles",
    role: "Designer",
    image: "./assets/profiles/pro2.jpg"
  },
  {
    title: "Good Job",
    message:
      "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born.",
    author: "Dianne Russell",
    role: "Marketing",
    image: "./assets/profiles/pro3.jpg"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("testimonials-container");
  if (!container) return;

  container.innerHTML = testimonialsData
    .map(createTestimonialCard)
    .join("");
});
