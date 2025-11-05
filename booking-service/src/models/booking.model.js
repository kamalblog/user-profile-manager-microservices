import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Booking = sequelize.define("Booking", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  carId: { type: DataTypes.INTEGER, allowNull: false },
  startDate: { type: DataTypes.DATE, allowNull: false },
  endDate: { type: DataTypes.DATE, allowNull: false },
  status: { type: DataTypes.ENUM("confirmed", "cancelled"), defaultValue: "confirmed" },
},
  {
    indexes: [
      {
        name: "booking_car_date_index",
        unique: false,
        fields: ["carId", "startDate", "endDate"], 
      },
    ],
  },

{ timestamps: true });

export default Booking;

