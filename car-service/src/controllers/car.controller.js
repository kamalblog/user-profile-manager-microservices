import  Car  from "../models/car.model.js";
import { encryptData, decryptData } from "../utils/crypto.js";

export const getCars = async (req, res) => {
  const cars = await Car.findAll();
  res.json({ cars });
};

export const addCar = async (req, res) => {
  const { plateNumber, make, model, type, pricePerDay, city } = req.body;
  const car = await Car.create({ plateNumber, make, model, type, pricePerDay, city });
  res.status(201).json({ message: "Car added successfully", car });
};

export const getCarsId = async (req, res) => {
  try {
     const { id } = req.params;
    const cars = await Car.findOne({ where: { id } });
    if (!cars) return res.status(401).json({ message: "Invalid credentials" });

    res.json({ message: "cars Get successful",plateNumber: cars.plateNumber,make: cars.make,model:cars.model,id:cars.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }


};

export const internalGetCar = async (req, res) => {
  try {
    const { payload } = req.body;
    const decrypted = decryptData(payload);
    const { carId } = decrypted;

    const car = await Car.findByPk(carId);
    if (!car) return res.status(404).json({ message: "Car not found" });

    const encryptedResponse = encryptData({
      id: car.id,
      plateNumber: car.plateNumber,
      make: car.make,
      model: car.model,
      pricePerDay: car.pricePerDay,
      city: car.city,
    });

    res.status(200).json({ encrypted: encryptedResponse });
  } catch (err) {
    console.error("internalGetCar error:", err.message);
    res.status(500).json({ error: err.message });
  }
};