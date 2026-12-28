import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { Contact } from "../models/Contact";
import { sendContactEmail } from "../services/email.service";

// POST /api/contact
export const submitContact = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      });
      return;
    }

    const { name, email, subject, message } = req.body;

    // Keep a copy for the admin inbox when the database is up; email must not depend on it
    const contact = await Contact.create({ name, email, subject, message, status: "unread" }).catch(
      (error: unknown) => {
        console.error("[Contact] Could not save the message:", error);
        return null;
      },
    );

    const emailSent = await sendContactEmail({ name, email, subject, message }).then(
      () => true,
      (error: unknown) => {
        console.error("[Contact] Email delivery failed:", error);
        return false;
      },
    );

    if (!contact && !emailSent) {
      res.status(503).json({
        success: false,
        message: "Your message could not be delivered. Please send it with Gmail instead.",
      });
      return;
    }

    res.status(201).json({
      success: true,
      message: "Your message was received successfully.",
      data: {
        id: contact?._id,
        emailSent,
        name,
        email,
        subject,
        createdAt: contact?.createdAt ?? new Date(),
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/contact (Protected Admin)
export const getContactMessages = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const messages = await Contact.find({}, { orderBy: `"createdAt" DESC` });
    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/contact/:id/status (Protected Admin)
export const updateContactStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { status } = req.body;

    if (!["unread", "read", "replied"].includes(status)) {
      res.status(400).json({ success: false, message: "Invalid status value" });
      return;
    }

    const message = await Contact.update(id, { status });

    if (!message) {
      res.status(404).json({ success: false, message: "Message not found" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Message status updated",
      data: message,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/contact/:id (Protected Admin)
export const deleteContactMessage = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!(await Contact.remove(id))) {
      res.status(404).json({ success: false, message: "Message not found" });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Message deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
