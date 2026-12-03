
import express from "express";
import mongoose from "mongoose";
import WarrantyClaim from "../models/WarrantyClaim.js";

const router = express.Router();

// Configuration
const MAX_PHOTO_SIZE = 5 * 1024 * 1024; // 5 MB
const MAX_PROBLEM_PHOTOS = 5;

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

// Normalize text input
const normalizeText = (value) => {
  if (typeof value !== "string") return "";
  return value.trim();
};

// Validate photo object
const normalizePhotoObject = (photo) => {
  if (!photo || typeof photo !== "object" || Array.isArray(photo)) {
    return null;
  }

  const name = normalizeText(photo.name);
  const mimeType = normalizeText(photo.mimeType || photo.type);
  const dataUrl = normalizeText(photo.dataUrl);

  if (!dataUrl) return null;

  // Validate MIME type
  if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
    throw new Error(`Unsupported photo type: ${mimeType}`);
  }

  // Validate data URL format
  const base64Regex =
    /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/;

  const match = dataUrl.match(base64Regex);

  if (!match) {
    throw new Error("Invalid photo data URL");
  }

  const base64Data = match[2];

  // Approximate decoded size
  const photoSize = Math.floor((base64Data.length * 3) / 4);

  if (photoSize > MAX_PHOTO_SIZE) {
    throw new Error("Photo size must not exceed 5 MB");
  }

  // Ensure MIME type matches data URL
  const dataUrlMime = `image/${match[1]}`;

  if (dataUrlMime !== mimeType) {
    throw new Error("Photo MIME type does not match data URL");
  }

  return {
    name: name || "warranty-photo",
    mimeType,
    dataUrl,
  };
};

// Normalize photos
const normalizePhotos = (photos = {}) => {
  if (!photos || typeof photos !== "object" || Array.isArray(photos)) {
    throw new Error("Invalid photos format");
  }

  const problemPhotos = Array.isArray(photos.problem)
    ? photos.problem
    : [];

  if (problemPhotos.length > MAX_PROBLEM_PHOTOS) {
    throw new Error(
      `Maximum ${MAX_PROBLEM_PHOTOS} problem photos are allowed`
    );
  }

  return {
    problem: problemPhotos
      .map(normalizePhotoObject)
      .filter(Boolean),

    warranty: normalizePhotoObject(photos.warranty),
    invoice: normalizePhotoObject(photos.invoice),
    serial: normalizePhotoObject(photos.serial),
  };
};

// POST: Create Warranty Claim
router.post("/claims", async (req, res) => {
  try {
    const body = req.body || {};

    console.log("[Warranty Claim] New request:", {
      contentType: req.headers["content-type"],
      bodyKeys: Object.keys(body),
    });

    const productName = normalizeText(body.productName);
    const modelNo = normalizeText(body.modelNo);
    const customerEmail = normalizeText(body.customerEmail).toLowerCase();

    const customerName =
      normalizeText(body.customerName || body.name) ||
      customerEmail.split("@")[0] ||
      "Customer";

    const contactPhone = normalizeText(
      body.contactPhone || body.phone
    );

    const invoiceNo = normalizeText(body.invoiceNo);
    const address = normalizeText(body.address);
    const description = normalizeText(
      body.description || body.mainIssue
    );

    // Required field validation
    if (!productName || !modelNo || !customerEmail) {
      return res.status(400).json({
        success: false,
        error: "Product name, model number and customer email are required.",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(customerEmail)) {
      return res.status(400).json({
        success: false,
        error: "Please provide a valid email address.",
      });
    }

    // Reasons validation
    const reasons = Array.isArray(body.reasons)
      ? body.reasons
          .filter((reason) => typeof reason === "string")
          .map((reason) => reason.trim())
          .filter(Boolean)
      : [];

    const allowedSeverity = ["Low", "Medium", "High", "Critical"];

    const severity = allowedSeverity.includes(body.severity)
      ? body.severity
      : "Medium";

    // Photo validation
    const photos = normalizePhotos(body.photos);

    // Purchase date validation
    let purchaseDate;

    if (body.purchaseDate) {
      purchaseDate = new Date(body.purchaseDate);

      if (Number.isNaN(purchaseDate.getTime())) {
        return res.status(400).json({
          success: false,
          error: "Invalid purchase date.",
        });
      }

      if (purchaseDate > new Date()) {
        return res.status(400).json({
          success: false,
          error: "Purchase date cannot be in the future.",
        });
      }
    }

    // Create claim
    const claim = await WarrantyClaim.create({
      productName,
      modelNo,
      invoiceNo,
      customerName,
      customerEmail,
      contactPhone,
      address,
      purchaseDate,
      reasons,
      description,
      severity,
      photos,
      status: "Pending",
    });

    console.log("[Warranty Claim] Successfully created:", {
      claimId: claim.claimId,
      id: claim._id,
    });

    return res.status(201).json({
      success: true,
      message: "Warranty claim submitted successfully.",
      data: claim,
    });

  } catch (error) {
    console.error("[Warranty Claim] Create error:", error);

    if (
      error.message.includes("photo") ||
      error.message.includes("Photo") ||
      error.message.includes("MIME") ||
      error.message.includes("Unsupported")
    ) {
      return res.status(400).json({
        success: false,
        error: error.message,
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        error: "Validation failed.",
        details: Object.values(error.errors).map(
          (item) => item.message
        ),
      });
    }

    if (error.name === "MongoServerError" && error.code === 11000) {
      return res.status(409).json({
        success: false,
        error: "A duplicate claim record was detected.",
      });
    }

    return res.status(500).json({
      success: false,
      error: "Unable to submit warranty claim. Please try again.",
    });
  }
});

// GET: Fetch Warranty Claim
router.get("/claims/:claimId", async (req, res) => {
  try {
    const { claimId } = req.params;

    if (!claimId || claimId.length > 100) {
      return res.status(400).json({
        success: false,
        error: "Invalid claim ID.",
      });
    }

    const conditions = [{ claimId }];

    if (mongoose.isValidObjectId(claimId)) {
      conditions.push({ _id: claimId });
    }

    const claim = await WarrantyClaim.findOne({
      $or: conditions,
    }).lean();

    if (!claim) {
      return res.status(404).json({
        success: false,
        error: "Warranty claim not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: claim,
    });

  } catch (error) {
    console.error("[Warranty Claim] Fetch error:", error);

    return res.status(500).json({
      success: false,
      error: "Unable to retrieve warranty claim.",
    });
  }
});

export default router;
