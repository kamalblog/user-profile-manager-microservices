import  Booking  from "../models/booking.model.js"; 
import sequelize from "../config/db.js";
import { Op } from "sequelize";
import axios from 'axios';
const CAR_SERVICE_URL = process.env.CAR_SERVICE_URL || "http://localhost:4002";
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || "http://localhost:4000";
import { encryptData, decryptData } from "../utils/crypto.js";

export const createBooking = async (req, res) => {
  const { carId, startDate, endDate } = req.body;
  const userId = req.user.id;

  const transaction = await sequelize.transaction();
  try {
    
    const encryptedPayload = encryptData({ carId });
    const carResponse = await axios.get(`${CAR_SERVICE_URL}/cars/${carId}`,{
    headers: {
    Authorization: req.headers.authorization,  // forward user token
  },
});
    console.log('mmmmmmmmmm',carResponse.data);
    //const car = carResponse.data;
    const car = decryptData(carResponse.data.encrypted);
    if (!car || !car.id) throw new Error("Car not found");
    // check overlapping booking
    const conflict = await Booking.findOne({
      where: {
        carId,
        status: "confirmed",
        [Op.or]: [
          { startDate: { [Op.between]: [startDate, endDate] } },
          { endDate: { [Op.between]: [startDate, endDate] } },
          {
            [Op.and]: [
              { startDate: { [Op.lte]: startDate } },
              { endDate: { [Op.gte]: endDate } },
            ],
          },
        ],
      },
      transaction,
    });

    if (conflict) {
      await transaction.rollback();
      return res.status(409).json({ message: "Car already booked for selected dates" });
    }

    const booking = await Booking.create({ userId, carId, startDate, endDate }, { transaction });
    await transaction.commit();

    res.status(201).json({ message: "Booking confirmed", booking });
  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ error: err.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const userId = req.user.id;
    const token = req.headers.authorization; 
    const bookings = await Booking.findAll({ where: { userId } });
       const enriched = await Promise.all(
      bookings.map(async (b) => {
        let car = {};
        let user = {};

        try {
        console.log(`${CAR_SERVICE_URL}/cars/${b.carId}`);
        console.log(`${AUTH_SERVICE_URL}/auth/${b.userId}`);

const [carRes, userRes] = await Promise.all([
  
  axios.get(`${CAR_SERVICE_URL}/cars/${b.carId}`, {
    headers: { Authorization: token },
  }),
  axios.get(`${AUTH_SERVICE_URL}/auth/${b.userId}`, {
    headers: { Authorization: token },
  }),
]);
          car = carRes.data;
          user = userRes.data;
        } catch (err) {
          console.log("Data fetch error:", err.message);
        }
           
        return {
          id: b.id,
          startDate: b.startDate,
          endDate: b.endDate,
          status: b.status,
          car,
          user,
        };
      })
    );

   res.json({ total: enriched.length, bookings: enriched });
  } catch (err) {
     console.error("Error fetching bookings:", err.message);
    res.status(500).json({ error: err.message });
  }
};





export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByPk(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.status = "cancelled";
    await booking.save();
    res.json({ message: "Booking cancelled successfully", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
