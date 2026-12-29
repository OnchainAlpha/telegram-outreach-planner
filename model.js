"use strict";

// Each record describes one fictional attendee. A reminder needs its own opt-in.
function sampleAttendees() {
  return [
    ...["Bea", "Amir", "Tao", "Mia", "Noor"].map(name => ({ name, optedIn: true })),
    { name: "Kit", optedIn: true, reminder: true, sentDaysAgo: 4 },
    { name: "Ana", optedIn: true, reminder: true, sentDaysAgo: 2 },
    { name: "Raj", optedIn: true, optedOut: true },
    { name: "Liv", optedIn: false },
    { name: "Sam", optedIn: true, replied: true, sentDaysAgo: 1 },
  ];
}

function planReviews(attendees, { capacity = 3, gap = 3, reminders = true } = {}) {
  if (!Array.isArray(attendees)) throw new TypeError("Expected an attendee list");
  if (![capacity, gap].every(n => Number.isSafeInteger(n) && n > 0 && n <= 365)) {
    throw new RangeError("Capacity and gap must be whole numbers from 1 to 365");
  }
  if (typeof reminders !== "boolean") throw new TypeError("Expected a reminder toggle");

  const seen = new Set();
  const held = [];
  const eligible = [];
  for (const person of attendees) {
    const { name, optedIn, optedOut, replied, sentDaysAgo, reminder, reminded } = person ?? {};
    if (typeof name !== "string" || !name.trim()) throw new TypeError("Missing attendee name");
    const key = name.trim().toLowerCase();
    if (seen.has(key)) throw new Error("Duplicate attendee name");
    seen.add(key);
    const followUp = sentDaysAgo !== undefined;
    if (followUp && (!Number.isSafeInteger(sentDaysAgo) || sentDaysAgo < 0)) {
      throw new TypeError("Expected days since the invitation");
    }

    let reason;
    if (optedOut) reason = "Opted out";
    else if (optedIn !== true) reason = "No opt-in";
    else if (replied) reason = "Already replied";
    else if (reminded) reason = "Already reminded";
    else if (followUp && reminder !== true) reason = "No reminder opt-in";
    else if (followUp && !reminders) reason = "Reminders off";
    if (reason) held.push({ name, reason });
    else eligible.push({
      name,
      kind: followUp ? "Reminder" : "Invitation",
      earliest: followUp ? Math.max(1, 1 + gap - sentDaysAgo) : 1,
    });
  }

  // Day 1 is today. Fill review slots in order of eligibility, skipping empty days.
  const batches = [];
  for (const item of eligible.sort((a, b) => a.earliest - b.earliest)) {
    let batch = batches.at(-1);
    if (!batch || batch.day < item.earliest || batch.items.length === capacity) {
      batch = { day: Math.max(item.earliest, (batch?.day ?? 0) + 1), items: [] };
      batches.push(batch);
    }
    batch.items.push(item);
  }
  return { batches, held, count: eligible.length, days: batches.at(-1)?.day ?? 0 };
}

if (typeof module !== "undefined") module.exports = { sampleAttendees, planReviews };
