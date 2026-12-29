const test = require("node:test");
const assert = require("node:assert/strict");
const { sampleAttendees, planReviews } = require("./model.js");

test("the sample fills three days without changing the source", () => {
  const attendees = sampleAttendees();
  const plan = planReviews(attendees);
  assert.deepEqual(plan.batches.map(b => b.items.map(i => i.name)), [
    ["Bea", "Amir", "Tao"], ["Mia", "Noor", "Kit"], ["Ana"],
  ]);
  assert.deepEqual(plan.held.map(i => i.reason), ["Opted out", "No opt-in", "Already replied"]);
  assert.equal(plan.days, 3);
  assert.deepEqual(attendees, sampleAttendees());
});

test("reminders respect their own opt-in, prior replies and a single reminder limit", () => {
  const people = [undefined, false, true].map((reminder, i) => ({
    name: String(i), optedIn: true, sentDaysAgo: 8, reminder, reminded: i === 2,
  }));
  people.push({ name: "Y", optedIn: "true" }, { name: "Z", optedIn: true, replied: true });
  assert.equal(planReviews(people).count, 0);
  assert.equal(planReviews(sampleAttendees(), { reminders: false }).count, 5);
  assert.equal(planReviews([], {}).days, 0);
});

test("day one is today and later eligibility can leave empty days", () => {
  const { batches } = planReviews(sampleAttendees(), { gap: 7, capacity: 5 });
  assert.deepEqual(batches.map(b => b.day), [1, 4, 6]);
  assert.equal(planReviews(sampleAttendees(), { capacity: 1 }).days, 7);
});

test("rejects ambiguous records and invalid settings", () => {
  assert.throws(() => planReviews([{ name: "Bo" }, { name: " BO " }]), /Duplicate/);
  assert.throws(() => planReviews([{ name: "M", sentDaysAgo: null }]), /days/);
  for (const opts of [{ capacity: 0 }, { gap: 1.5 }, { reminders: "true" }]) {
    assert.throws(() => planReviews([], opts));
  }
});
