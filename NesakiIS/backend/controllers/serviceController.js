import Service from "../models/Service.js";
const getServicePrice = async (req, res) => {
  const { serviceName } = req.body;

  if (!serviceName) {
    return res.status(400).json({ message: "Service name is required" });
  }

  try {
    const service = await Service.findOne({ serviceName: serviceName });
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json({
      priceUSD: service.priceUSD,
      pricePHP: service.pricePHP,
    });
  } catch (error) {
    console.error("Error fetching service price:", error);
    res.status(500).json({ message: "Server error during price lookup" });
  }
};
const getServices = async (req, res) => {
  try {
    const services = await Service.find({});
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch services" });
  }
};

const updateServicePrice = async (req, res) => {
  const { serviceId } = req.params;
  const { price_usd, price_php, service_name, description } = req.body;

  try {
    const service = await Service.findById(serviceId);
    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    }

    if (service_name !== undefined) service.serviceName = service_name;
    if (description !== undefined) service.description = description;

    service.priceUSD = price_usd;
    service.pricePHP = price_php;

    await service.save();
    res.json({ success: true, message: "Service updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Update failed" });
  }
};

const updateSlotsGroup = async (req, res) => {
  const { group } = req.params;
  const { slots } = req.body;

  if (!["standard", "others"].includes(group)) {
    return res.status(400).json({ success: false, error: "Invalid group" });
  }

  try {
    const result = await Service.updateMany({ group }, { $set: { slots } });

    if (result.modifiedCount > 0) {
      res.json({
        success: true,
        message: `${result.modifiedCount} services updated.`,
      });
    } else {
      res
        .status(404)
        .json({ success: false, message: "No services found for this group" });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to update slots" });
  }
};

export { getServicePrice, getServices, updateServicePrice, updateSlotsGroup };
