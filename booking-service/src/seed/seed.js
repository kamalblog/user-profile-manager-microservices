import Booking from "../models/booking.model.js";

export const seedData = async () => {
  try {
    const bookingCount = await Booking.count();
    if (bookingCount === 0) {
    
      await Booking.bulkCreate([
        { userId: 1, carId: 1, startDate:"2025-11-04", endDate: "2025-11-15", status:"confirmed" },
        { userId: 1, carId: 1, startDate:"2025-11-08", endDate: "2025-11-17" , status:"confirmed"},
      ]);
      console.log(" Booking seeded");
    }

  } catch (err) {
    console.error(" Seeding failed:", err.message);
  }
};
