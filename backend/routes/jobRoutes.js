
const express = require("express");
const Job = require("../models/Job");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// All job routes require login
router.use(authMiddleware);

// ==================================
// GET ALL JOBS OF LOGGED-IN USER
// ==================================

router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.userId })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ==================================
// GET SINGLE JOB
// ==================================

router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ==================================
// ADD NEW JOB
// ==================================

router.post("/", async (req, res) => {
  try {
    const { company, role, location, date, status } = req.body;

    if (!company || !role || !location || !date) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const newJob = await Job.create({
      company,
      role,
      location,
      date,
      status,
      user: req.userId,
    });

    res.status(201).json({
      success: true,
      message: "Job application added successfully",
      data: newJob,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ==================================
// UPDATE JOB
// ==================================

router.put("/:id", async (req, res) => {
  try {
    const allowedFields = ["company", "role", "location", "date", "status"];
    const updates = req.body;

    if (
      !updates ||
      typeof updates !== "object" ||
      Array.isArray(updates) ||
      Object.keys(updates).length === 0 ||
      Object.keys(updates).some((field) => !allowedFields.includes(field))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid job fields",
      });
    }

    for (const field of ["company", "role", "location"]) {
      if (
        Object.hasOwn(updates, field) &&
        (typeof updates[field] !== "string" || !updates[field].trim())
      ) {
        return res.status(400).json({
          success: false,
          message: `${field} must be a non-empty string`,
        });
      }
    }

    if (Object.hasOwn(updates, "date")) {
      const date = updates.date;
      const parsedDate =
        typeof date === "string" &&
        /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
      const parsedDateValue = parsedDate
        ? new Date(`${date}T00:00:00.000Z`)
        : null;

      if (
        !parsedDateValue ||
        Number.isNaN(parsedDateValue.getTime()) ||
        parsedDateValue.toISOString().slice(0, 10) !== date
      ) {
        return res.status(400).json({
          success: false,
          message: "date must be a valid YYYY-MM-DD date",
        });
      }
    }

    if (
      Object.hasOwn(updates, "status") &&
      !["Applied", "Interview", "Selected", "Rejected"].includes(updates.status)
    ) {
      return res.status(400).json({
        success: false,
        message: "status must be a valid application status",
      });
    }

    const validatedUpdates = Object.fromEntries(
      Object.entries(updates).map(([field, value]) => [
        field,
        typeof value === "string" ? value.trim() : value,
      ])
    );

    const updatedJob = await Job.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      validatedUpdates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedJob) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      data: updatedJob,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ==================================
// DELETE JOB
// ==================================

router.delete("/:id", async (req, res) => {
  try {
    const deletedJob = await Job.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!deletedJob) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
