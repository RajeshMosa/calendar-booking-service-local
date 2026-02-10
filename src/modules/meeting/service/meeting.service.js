const { Op } = require("sequelize");
const Meeting = require("../model/meeting.model");

// check if meeting time conflicts
async function hasConflict({ userId, startTime, endTime, excludeId }) {
  const whereClause = {
    userId,
    startTime: { [Op.lt]: endTime },
    endTime: { [Op.gt]: startTime },
  };

  if (excludeId) {
    whereClause.id = { [Op.ne]: excludeId };
  }

  const conflict = await Meeting.findOne({ where: whereClause });
  return conflict;
}

// create meeting
async function createMeeting(data) {
  const { userId, startTime, endTime } = data;

  // check overlap
  const conflict = await hasConflict({
    userId,
    startTime,
    endTime,
  });

  if (conflict) {
    throw new Error("Time slot already booked");
  }

  return Meeting.create(data);
}
// list meetings with optional filters
async function listMeetings(filters) {
  const { userId, startDate, endDate } = filters;

  const where = {};

  if (userId) {
    where.userId = userId;
  }

  if (startDate && endDate) {
    where.startTime = {
      [Op.gte]: startDate,
      [Op.lte]: endDate,
    };
  }

  return Meeting.findAll({ where });
}
// get meeting by id
async function getMeetingById(id) {
  return Meeting.findByPk(id);
}
// update meeting with conflict check
async function updateMeeting(id, data) {
  const meeting = await Meeting.findByPk(id);

  if (!meeting) {
    return null;
  }

  const { userId, startTime, endTime } = data;

  const conflict = await hasConflict({
    userId,
    startTime,
    endTime,
    excludeId: id,
  });

  if (conflict) {
    throw new Error("Time slot already booked");
  }

  await meeting.update(data);
  return meeting;
}


module.exports = {
  createMeeting,
  listMeetings,
  getMeetingById,
  updateMeeting,
};

