import Service from "../models/Service.js";
import Waitlist from "../models/Waitlist.js";
import sendEmail from "../utils/sendEmail.js";

const getServiceGroup = (category) => {
  const standard = ["Headshot", "Half Body", "Full Body"];
  const others = ["Chibi", "Pixel Art", "Pets", "Assets"];
  if (standard.includes(category)) return "standard";
  if (others.includes(category)) return "others";
  return null;
};

const submitCommission = async (req, res) => {
  const {
    client,
    subject,
    service,
    description,
    reference_url,
    basePriceUSD,
    basePricePHP,
  } = req.body;

  const userId = req.user._id;
  const userEmail = req.user.email;

  try {
    const group = getServiceGroup(service);
    if (!group) {
      throw new Error("Invalid service category");
    }

    const serviceSlots = await Service.findOne({ group });

    if (!serviceSlots || serviceSlots.slots <= 0) {
      return res.json({ status: "full", message: "All slots are full" });
    }

    const updateResult = await Service.updateMany(
      { group, slots: { $gt: 0 } },
      { $inc: { slots: -1 } }
    );

    if (updateResult.modifiedCount === 0) {
      throw new Error(
        "Failed to deduct slots or slots were just taken. Slot check failed."
      );
    }

    const waitlistItem = new Waitlist({
      user: userId,
      client: client,
      email: userEmail,
      subject,
      category: service,
      description,
      referenceURL: reference_url,
      status: "PENDING",
      basePriceUSD: basePriceUSD,
      basePricePHP: basePricePHP,
    });
    await waitlistItem.save();

    const usdPrice = parseFloat(basePriceUSD).toFixed(2);
    const phpPrice = parseFloat(basePricePHP).toFixed(0);

    const invoiceHTML = `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #c5062e; padding: 20px; border-radius: 8px;">
        <h1 style="color: #c5062e; text-align: center;">Commission Request & Base Invoice</h1>
        <p>Hello <strong>${client}</strong>,</p>
        <p>Thank you for your commission request! Your submission has been successfully received and added to the queue.</p>
        
        <h2 style="color: #333; border-bottom: 2px solid #c5062e; padding-bottom: 5px;">Request Summary (Waitlist ID: ${
          waitlistItem._id
        })</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
                <td style="padding: 8px; border: 1px solid #eee;"><strong>Service Type:</strong></td>
                <td style="padding: 8px; border: 1px solid #eee;">${service}</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #eee;"><strong>Subject/Title:</strong></td>
                <td style="padding: 8px; border: 1px solid #eee;">${
                  subject || "N/A"
                }</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #eee;"><strong>Base Price (USD):</strong></td>
                <td style="padding: 8px; border: 1px solid #eee;">$${usdPrice}</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #eee;"><strong>Base Price (PHP):</strong></td>
                <td style="padding: 8px; border: 1px solid #eee;">₱${phpPrice}</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #eee;"><strong>Reference URL:</strong></td>
                <td style="padding: 8px; border: 1px solid #eee;">
                  <a href="${reference_url}" style="color: #c5062e;">View Reference</a>
                </td>
            </tr>
        </table>
        
        <h2 style="color: #333;">Description</h2>
        <p style="padding: 10px; border: 1px solid #ddd; background-color: #f9f9f9; white-space: pre-wrap;">${description}</p>
        
        <p style="margin-top: 25px;"><strong>IMPORTANT:</strong> This invoice reflects the BASE price. The final invoice, 
        which may include additional fees for complex elements (e.g., detailed background, commercial use), 
        will be sent in a separate email after the details are reviewed and confirmed. We will contact you soon!</p>
        <p>Best Regards,</p>
        <p><strong>Nesaki18</strong></p>
      </div>
    `;

    try {
      await sendEmail({
        email: userEmail,
        subject: `Commission Request Received & Base Invoice: ${client} - ${service}`,
        html: invoiceHTML,
      });
      console.log(`Invoice email sent successfully to ${userEmail}`);
    } catch (emailError) {
      console.error("--- EMAIL FAILED TO SEND ---:", emailError);
    }

    res.status(201).json({ status: "success", waitlist_id: waitlistItem._id });
  } catch (error) {
    console.error("Waitlist Submission Error:", error);
    res.status(500).json({
      status: "error",
      message:
        error.message || "Server error during submission. Check server logs.",
    });
  }
};

const getWaitlist = async (req, res) => {
  try {
    const queue = await Waitlist.find({})
      .select(
        "client category status createdAt updatedAt email description referenceURL subject"
      )
      .sort({ createdAt: -1 });

    const formattedQueue = queue.map((item) => ({
      id: item._id,
      client: item.client,
      email: item.email,
      subject: item.subject,
      service: item.category,
      description: item.description,
      reference_url: item.referenceURL,
      status: item.status.toLowerCase(),
      created_at: item.createdAt.toISOString().slice(0, 10),
      last_updated: item.updatedAt.toISOString().slice(0, 10),
    }));

    res.json(formattedQueue);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch waitlist" });
  }
};

const updateWaitlistStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (
    !["PENDING", "READY", "WORK IN PROGRESS", "COMPLETED"].includes(
      status.toUpperCase()
    )
  ) {
    return res.status(400).json({ success: false, message: "Invalid status" });
  }

  try {
    const updatedItem = await Waitlist.findByIdAndUpdate(
      id,
      { status: status.toUpperCase() },
      { new: true }
    );

    if (updatedItem) {
      res.json({ success: true, message: "Status updated successfully" });
    } else {
      res
        .status(404)
        .json({ success: false, message: "Waitlist item not found" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to update status" });
  }
};

const deleteWaitlistItem = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedItem = await Waitlist.findByIdAndDelete(id);

    if (deletedItem) {
      res.json({
        success: true,
        message: "Waitlist item deleted successfully",
      });
    } else {
      res
        .status(404)
        .json({ success: false, error: "Waitlist item not found" });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to delete item" });
  }
};

export {
  deleteWaitlistItem,
  getWaitlist,
  submitCommission,
  updateWaitlistStatus,
};
