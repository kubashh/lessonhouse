// Run against a fresh local demo with bun smoke.mjs
import assert from "node:assert/strict";

const origin = "http://localhost:3000";

function client(name) {
  let cookie = "";
  return async (action, params = {}) => {
    const response = await fetch(origin + "/api", {
      method: "POST",
      headers: { origin, cookie, "Content-Type": "application/json" },
      body: JSON.stringify({
        action,
        name,
        pass: name === "admin" ? process.env.ADMIN_PASSWORD || "lessonhouse" : "lessonhouse",
        ...params,
      }),
    });
    cookie = response.headers.get("set-cookie")?.split(";")[0] ?? cookie;
    return response.json();
  };
}

const teacher = client("teacher"),
  student = client("student"),
  admin = client("admin");

assert.equal((await student("state")).demo, true);
for (const request of [teacher, student, admin]) assert.deepEqual(await request("login"), {});
const slot = (await student("state")).slots.find((lesson) => !lesson.taken);
assert.ok(slot, "Need a free demo lesson");
const room = { id: slot.id };
assert.ok((await student("room", room)).error);
assert.ok((await student("role", { role: "admin" })).error);
assert.deepEqual(await student("book", room), {});
assert.ok((await admin("room", room)).error);
await student("send", { ...room, body: "Smoke test" });
assert.equal((await teacher("room", room)).messages.at(-1).body, "Smoke test");
console.log("Passed access, demo booking and chat checks");
assert.ok((await student("state")).people.some((person) => person.name === "teacher"));
assert.ok((await teacher("state")).people.some((person) => person.name === "student"));
assert.ok((await admin("conversation", { name: "student" })).error);
assert.ok((await student("message", { name: "student", body: "Invalid" })).error);
await student("message", { name: "teacher", body: "Private test" });
assert.equal((await teacher("conversation", { name: "student" })).messages[0].body, "Private test");
assert.equal((await teacher("room", room)).messages.at(-1).body, "Smoke test");
const freeStart = Date.now() + 1000 * 60 * 60 * 24 * 20;
assert.deepEqual(await teacher("add", { start: freeStart, title: "Free lesson", cost: 0 }), {});
assert.ok((await teacher("add", { start: freeStart, title: "Duplicate", cost: 12 })).error);
const freeLesson = (await student("state")).slots.find((lesson) => lesson.start === freeStart);
assert.deepEqual(await student("book", { id: freeLesson.id }), {});
assert.ok((await student("room", { id: freeLesson.id })).messages);
const secondStudent = client("test_" + Date.now());
assert.deepEqual(await secondStudent("register"), {});
assert.ok((await secondStudent("book", { id: freeLesson.id })).error);
assert.ok((await secondStudent("room", { id: freeLesson.id })).error);
assert.equal((await secondStudent("conversation", { name: "teacher" })).messages.length, 0);
console.log("Passed directory, private chat, free booking and double-booking checks");
