import mongoose from "mongoose";

const serviceSchema = mongoose.Schema({
  serviceName: { type: String, required: true, unique: true },
  priceUSD: { type: Number, required: true, default: 0 },
  pricePHP: { type: Number, required: true, default: 0 },
  slots: { type: Number, required: true, default: 0 },
  group: { type: String, required: true, enum: ["standard", "others"] },
  description: { type: String, default: "" },
});

const Service = mongoose.model("Service", serviceSchema);
export default Service;
