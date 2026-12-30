// Public information only. Phone numbers must include the country code.
export const clinic = {
    name: "Prime Rehab & Physiotherapy Clinic",
    site: process.env.SITE_URL || "http://localhost:3000",
    reviewed: process.env.PUBLISH_REVIEWED === "true",
    address: "Suchittaganj Chauraha, Barun Bazar road Sohwal Ayodhya,faizabad Uttar Pradesh 224001",
    addressVerified: true, phone: "+918052446256", whatsapp: "+918052446256", email: "kashifskhan7@gmail.com", instagram: "https://www.instagram.com/prime_reha_physio",
  mapEmbed: "https://www.google.com/maps?q=Prime+Rehab+%26+Physiotherapy+Clinic%2C+Suchittaganj+Chauraha%2C+Barun+Bazar+Road%2C+Sohawal%2C+Ayodhya%2C+Uttar+Pradesh+224001&output=embed", directions: "https://share.google/QqRFlvNVmJtgVi5Fj",
    fees: "", hours: "Timings / समय: 10 AM – 6 PM", holidays: "", homeFees: "", registration: "99437300170749",
    reviews: [] as { quote: string, hindi: string, author: string }[],
    social: [] as { name: string, url: string }[],
    logo: "/logo.png", doctor: "/doctor.webp", hero: "/therapy.webp", home: "/home.webp",
    gallery: [["/clinic.webp", "Consultation room & equipment", "परामर्श कक्ष और उपकरण"], ["/clinic-entrance.jpg", "Clinic entrance", "क्लिनिक का प्रवेश द्वार"]]
}
