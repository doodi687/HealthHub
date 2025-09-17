import mongoose from "mongoose";
import doctorModel from "./models/doctorModel.js";
import bcrypt from "bcrypt";
import "dotenv/config";

const sampleDoctors = [
  {
    name: "Dr. Richard James",
    email: "richard@gmail.com",
    password: "password123",
    speciality: "General physician",
    degree: "MBBS",
    experience: "4 Years",
    about: "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 50,
    address: { line1: "17th Cross, Richmond", line2: "Circle, Ring Road, London" },
    image: "https://res.cloudinary.com/merncourse/image/upload/v1234567890/doc1.png"
  },
  {
    name: "Dr. Emily Larson",
    email: "emily@gmail.com", 
    password: "password123",
    speciality: "Gynecologist",
    degree: "MBBS",
    experience: "3 Years",
    about: "Dr. Larson has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 60,
    address: { line1: "27th Cross, Richmond", line2: "Circle, Ring Road, London" },
    image: "https://res.cloudinary.com/merncourse/image/upload/v1234567890/doc2.png"
  },
  {
    name: "Dr. Sarah Patel",
    email: "sarah@gmail.com",
    password: "password123", 
    speciality: "Dermatologist",
    degree: "MBBS",
    experience: "1 Years",
    about: "Dr. Patel has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    fees: 30,
    address: { line1: "37th Cross, Richmond", line2: "Circle, Ring Road, London" },
    image: "https://res.cloudinary.com/merncourse/image/upload/v1234567890/doc3.png"
  }
];

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to database");

    const existingDoctors = await doctorModel.countDocuments();
    if (existingDoctors > 0) {
      console.log("Doctors already exist in database");
      return;
    }

    for (const doctor of sampleDoctors) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(doctor.password, salt);
      
      const newDoctor = new doctorModel({
        ...doctor,
        password: hashedPassword,
        date: Date.now()
      });
      
      await newDoctor.save();
      console.log(`Added doctor: ${doctor.name}`);
    }

    console.log("Sample doctors seeded successfully!");
  } catch (error) {
    console.error("Error seeding doctors:", error);
  } finally {
    await mongoose.disconnect();
  }
};

seedDoctors();