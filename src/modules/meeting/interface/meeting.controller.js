const meetingService = require("../service/meeting.service");

// POST /meetings
async function createMeeting(req, res) {
  try {
    const { userId, title, startTime, endTime } = req.body;

    // validation
    if (!userId || !title || !startTime || !endTime) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (new Date(startTime) >= new Date(endTime)) {
      return res
        .status(400)
        .json({ message: "startTime must be before endTime" });
    }

    const meeting = await meetingService.createMeeting({
      userId,
      title,
      startTime,
      endTime,
    });

    return res.status(201).json(meeting);
  } catch (error) {
    if (error.message === "Time slot already booked") {
      return res.status(400).json({ message: error.message });
    }

    return res.status(500).json({ message: "Something went wrong" });
  }
}
// GET /meetings
async function getMeetings(req, res) {
  try {
    const meetings = await meetingService.listMeetings(req.query);
    return res.status(200).json(meetings);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
}
// GET /meetings/:id
async function getMeetingById(req, res) {
  try {
    const { id } = req.params;

    const meeting = await meetingService.getMeetingById(id);

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    return res.status(200).json(meeting);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
}
// PUT /meetings/:id
async function updateMeeting(req, res) {
  try {
    const { id } = req.params;
    const { userId, title, startTime, endTime } = req.body;

    if (!userId || !title || !startTime || !endTime) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (new Date(startTime) >= new Date(endTime)) {
      return res
        .status(400)
        .json({ message: "startTime must be before endTime" });
    }

    const meeting = await meetingService.updateMeeting(id, {
      userId,
      title,
      startTime,
      endTime,
    });

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    return res.status(200).json(meeting);
  } catch (error) {
    if (error.message === "Time slot already booked") {
      return res.status(400).json({ message: error.message });
    }

    return res.status(500).json({ message: "Something went wrong" });
  }
}



module.exports = {
  createMeeting,
  getMeetings,
  getMeetingById,
  updateMeeting,
};
