import bcrypt from "bcryptjs";
import  User  from "../models/user.model.js";

export const seedData = async () => {
  try {
    const userCount = await User.count();
    if (userCount === 0) {
      const password = await bcrypt.hash("123456", 10);
      await User.bulkCreate([
        { name: "Admin User", email: "admin@example.com", password, role: "admin" },
        { name: "Regular User", email: "user@example.com", password, role: "user" },
      ]);
      console.log(" Users seeded");
    }

    
  } catch (err) {
    console.error(" Seeding failed:", err.message);
  }
};
