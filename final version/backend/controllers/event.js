import mongoose from "mongoose";
import Event from "../models/event.js";

export const createEventController = async (req, res) => {
  try {
    const { title, description = "", date, venue = "" } = req.body || {};
    const userId = req.user?.id;

    if (!title || !date) {
      return res.status(400).json({
        status: false,
        message: "Event title and date are required.",
      });
    }

    const created = await Event.create({
      title: title.trim(),
      description: description.trim(),
      date,
      venue: venue.trim(),
      createdby: userId,
    });

    const populated = await created.populate("createdby", "name email role");

    return res.status(201).json({
      status: true,
      message: "Event created successfully.",
      data: populated,
    });
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

export const getAllEventsController = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("createdby", "name email role")
      .sort({ date: 1 });

    return res.status(200).json({
      status: true,
      message: "Events fetched successfully.",
      data: events,
    });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

export const deleteEventController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ status: false, message: "Invalid event ID format." });
    }

    const existing = await Event.findById(id);
    if (!existing) {
      return res.status(404).json({ status: false, message: "Event not found." });
    }

    if (
      existing.createdby.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ status: false, message: "Not authorized to delete this event." });
    }

    await Event.findByIdAndDelete(id);
    return res.status(200).json({ status: true, message: "Event deleted successfully." });
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};
