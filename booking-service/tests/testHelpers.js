import sequelize from "../src/config/db.js";
import Booking from "../src/models/booking.model.js";
import jwt from 'jsonwebtoken'
export const resetDB = async () => {
  await sequelize.sync({ force: true });
};


export const fakeUserToken = () => {
   
  
  return jwt.sign({ id: 1, role: "user" }, process.env.JWT_SECRET || "testsecret", {
    expiresIn: "1h",
  });
};
