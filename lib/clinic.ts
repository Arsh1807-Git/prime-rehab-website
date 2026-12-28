// Public information only. Phone numbers must include the country code.
export const clinic={
 name:"Prime Rehab & Physiotherapy Clinic",
 site:process.env.SITE_URL || "http://localhost:3000",
 reviewed:process.env.PUBLISH_REVIEWED==="true",
 address:"Suchittaganj Chauraha, Barun Bazar Road, Sohawal, Ayodhya, Faizabad, Uttar Pradesh – 224001",
 addressVerified:false, phone:"+918052446256", whatsapp:"+918052446256",email:"", mapEmbed:"", directions:"",
 fees:"",hours:"",holidays:"",homeFees:"",registration:"",
 reviews:[] as {quote:string,hindi:string,author:string}[],
 social:[] as {name:string,url:string}[],
 logo:"/logo.png",doctor:"/doctor.png",hero:"/therapy.webp",home:"/home.webp",
 gallery:[["/clinic.png","Consultation room & equipment","परामर्श कक्ष और उपकरण"],["/entrance.png","Clinic entrance","क्लिनिक का प्रवेश द्वार"]]
}
