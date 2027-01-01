import type { Preset } from "./payload";

export interface Guide {
  slug: string;
  label: string;
  cardTitle: string;
  cardDescription: string;
  title: string;
  description: string;
  intro: string;
  mode: Preset;
  steps: { title: string; detail: string }[];
  tips: string[];
  questions: { question: string; answer: string }[];
}

export const guides: Guide[] = [
  {
    slug: "google-review-qr-code",
    label: "GOOGLE REVIEWS",
    cardTitle: "Help customers leave a review",
    cardDescription: "Turn your Google Place ID into a direct review QR code.",
    title: "Free Google Review QR Code Generator",
    description: "Make a direct Google Review QR code from your business Place ID. Customize it in your browser and download a print-ready PNG or SVG.",
    intro: "Give customers a simple way to reach your Google review form. Enter your business Place ID below; QR Studio builds the review link and puts that exact link in the QR code.",
    mode: "review",
    steps: [
      { title: "Find your Place ID", detail: "Use Google's Place ID Finder and copy the ID for the correct business location. Check the address if your business has several locations." },
      { title: "Paste it below", detail: "The Google Review option builds a direct search.google.com review URL from your Place ID. Preview and customize the QR code." },
      { title: "Download and test", detail: "Use PNG for a digital sign or SVG for print. Scan the finished code with a phone to confirm it opens the right business review form." },
    ],
    tips: [
      "Put the QR code beside a short, neutral request for an honest review.",
      "Test the printed code at its actual size and from a normal scanning distance.",
      "Google controls the review page, so its availability and appearance can change.",
    ],
    questions: [
      { question: "Does the QR code expire?", answer: "The QR image itself has no expiry or redirect service. It will work while Google keeps the destination available and your Place ID remains valid." },
      { question: "Do you store my Place ID?", answer: "The generator runs in your browser. QR Studio does not send your Place ID to an app server while creating the code." },
    ],
  },
  {
    slug: "menu-qr-code",
    label: "MENUS & LINKS",
    cardTitle: "Share your menu with one scan",
    cardDescription: "Link straight to your hosted menu or ordering page.",
    title: "Free Menu QR Code Generator",
    description: "Create a direct, static QR code for your restaurant menu URL. Customize the design and download a PNG or SVG for print.",
    intro: "Make a menu QR code that points straight to the menu you already host. Paste the full menu URL below, then download a code for tables, windows, or takeaway packaging.",
    mode: "url",
    steps: [
      { title: "Get your menu URL", detail: "Open the public menu page or PDF on your website and copy its full https:// address. Check that a customer can open it without signing in." },
      { title: "Paste the direct link", detail: "Enter the URL below. If it looks like a shortener or advertising redirect, the generator warns you so you can use the original destination." },
      { title: "Download and test", detail: "Download SVG for a print shop or a large PNG for other uses. Scan a sample from a table-sized distance before printing a batch." },
    ],
    tips: [
      "Keep the menu at the same URL when you update its content; the printed QR can then keep pointing to it.",
      "Use high contrast colors and leave a clear margin around the code.",
      "If you delete or move the menu URL, an existing static QR code cannot be edited. Keep the old URL working or print a new code.",
    ],
    questions: [
      { question: "Can I change the menu without reprinting?", answer: "Yes, if you update the menu content at the same URL. The QR code stores that URL, not the menu contents." },
      { question: "Does QR Studio host my menu?", answer: "No. You need a public menu page or file hosted elsewhere. QR Studio only creates a code for its direct URL." },
    ],
  },
  {
    slug: "wifi-qr-code",
    label: "WI-FI ACCESS",
    cardTitle: "Let guests join your Wi-Fi",
    cardDescription: "Create a QR code from your guest network details.",
    title: "Free Wi-Fi QR Code Generator",
    description: "Create a Wi-Fi QR code for a guest network in your browser. Enter the network name and password, then download a PNG or SVG.",
    intro: "Help guests connect without typing a long password. Enter your guest network details below; the QR code stores those details directly and is generated in your browser.",
    mode: "wifi",
    steps: [
      { title: "Choose the guest network", detail: "Use the exact network name shown on devices. A separate guest network is a good choice for a code displayed publicly." },
      { title: "Enter the credentials", detail: "Select WPA/WPA2, WEP, or an open network and enter the password when needed. Check capitalization and punctuation." },
      { title: "Download and test", detail: "Scan the code with a second device to confirm that it recognizes the network. Print it where guests can see it." },
    ],
    tips: [
      "Anyone who can scan the code can read the Wi-Fi credentials; avoid displaying a private network password.",
      "If you change the network name or password, make and print a new code.",
      "Wi-Fi QR support varies by device and scanner app, so test on the devices your guests use.",
    ],
    questions: [
      { question: "Is my Wi-Fi password uploaded?", answer: "No. QR Studio makes the code in your browser. The finished QR code itself contains the credentials, so display it only where you want to share them." },
      { question: "Will the same code work after I change my password?", answer: "No. A static Wi-Fi QR code stores the password you entered. Generate a new one after changing it." },
    ],
  },
];
