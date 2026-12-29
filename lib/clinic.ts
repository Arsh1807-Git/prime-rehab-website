// Public information only. Phone numbers must include the country code.
export const clinic = {
    name: "Prime Rehab & Physiotherapy Clinic",
    site: process.env.SITE_URL || "http://localhost:3000",
    reviewed: process.env.PUBLISH_REVIEWED === "true",
    address: "Suchittaganj Chauraha, Barun Bazar road Sohwal Ayodhya,faizabad Uttar Pradesh 224001",
    addressVerified: true, phone: "+918052446256", whatsapp: "+918052446256", email: "kashifskhan7@gmail.com", mapEmbed: "", directions: "https://share.google/M7kwB5hq1FFevs1IG",
    fees: "", hours: "", holidays: "", homeFees: "", registration: "",
    reviews: [] as { quote: string, hindi: string, author: string }[],
    social: [] as { name: string, url: string }[],
    logo: "/logo.png", doctor: "/doctor.png", hero: "/therapy.webp", home: "/home.webp",
    gallery: [["/clinic.png", "Consultation room & equipment", "परामर्श कक्ष और उपकरण"], ["/clinic-entrance.jpg", "Clinic entrance", "क्लिनिक का प्रवेश द्वार"]]
}
