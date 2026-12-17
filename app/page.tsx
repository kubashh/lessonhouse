"use client";

import { useEffect, useState } from "react";
import { api, type Slot, type Person } from "./client";
import Room from "./Room";
import DirectMessages from "./DirectMessages";

type DashboardState = { demo: boolean; me?: Person; slots: Slot[]; people: Person[] };
function dateKey(calendarDate: Date) {
  return calendarDate.toLocaleDateString("sv-SE");
}
export default function Home() {
  const [data, setDashboard] = useState<DashboardState>(),
    [dark, setDarkMode] = useState(false),
    [register, setRegistering] = useState(false),
    [room, setRoom] = useState<Slot>(),
    [filter, setSelectedDate] = useState(""),
    [week, setWeekOffset] = useState(0),
    [errorMessage, setErrorMessage] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    setDarkMode(
      localStorage.theme
        ? localStorage.theme === "dark"
        : matchMedia("(prefers-color-scheme: dark)").matches,
    );
    const refresh = () =>
      api("state")
        .then(setDashboard)
        .catch((event) => setErrorMessage(event.message));
    refresh();
    const timer = setInterval(refresh, 15000);
    return () => clearInterval(timer);
  }, []);
  async function performAction(action: string, params: object = {}) {
    setBusy(true);
    setErrorMessage("");
    try {
      const result = await api(action, params);
      if (result.url) {
        location.assign(result.url);
        return;
      }
      setDashboard(await api("state"));
    } catch (caughtError) {
      setErrorMessage(String(caughtError));
    } finally {
      setBusy(false);
    }
  }
  const currentAccount = data?.me,
    teacher = currentAccount?.role === "teacher",
    admin = currentAccount?.role === "admin";
  const days = Array.from({ length: 7 }, (_, dayOffset) => {
    const calendarDate = new Date();
    calendarDate.setDate(calendarDate.getDate() + week * 7 + dayOffset);
    return calendarDate;
  });
  const slots = data?.slots || [];
  return (
    <main className={dark ? "dark" : ""}>
      <div className="max-w-6xl mx-auto px-5 pb-20">
        <header className="flex items-center flex-wrap gap-3 py-6 mb-8">
          <strong className="mr-auto text-xl tracking-tight">
            <span className="logo">◩</span> Lessonhouse
          </strong>
          {data?.demo && <small>DEMO · NO CHARGES</small>}
          {currentAccount && (
            <b>
              {currentAccount.name} · {currentAccount.role}
            </b>
          )}
          <button
            aria-label="Toggle theme"
            onClick={() => {
              localStorage.theme = dark ? "light" : "dark";
              setDarkMode(!dark);
            }}
          >
            {dark ? "☀" : "☾"}
          </button>
          {currentAccount && !room && (
            <button
              onClick={() => {
                setSelectedDate("");
                performAction("logout");
              }}
            >
              Sign out
            </button>
          )}
        </header>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        {!data ? (
          <p>Opening your workspace…</p>
        ) : !currentAccount ? (
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="hero">
              <small>ONE-TO-ONE TUTORING</small>
              <h1>
                Make time
                <br />
                to learn.
              </h1>
              <p>Find a time, book a lesson and meet your teacher here.</p>
              <div className="art" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </div>
            <section className="grid content-center gap-5 md:px-12!">
              <h2>{register ? "Create an account" : "Welcome back"}</h2>
              <form
                className="grid gap-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  performAction(
                    register ? "register" : "login",
                    Object.fromEntries(new FormData(event.currentTarget)),
                  );
                }}
              >
                <label>
                  Username
                  <input name="name" autoComplete="username" required />
                </label>
                <label>
                  Password
                  <input
                    type="password"
                    name="pass"
                    minLength={6}
                    maxLength={200}
                    required
                    autoComplete={register ? "new-password" : "current-password"}
                  />
                </label>
                <button className="primary" disabled={busy}>
                  {register ? "Create student account" : "Sign in →"}
                </button>
              </form>
              <button
                onClick={() => {
                  setRegistering(!register);
                  setErrorMessage("");
                }}
              >
                {register ? "Already registered? Sign in" : "New here? Create account"}
              </button>
              {data.demo && (
                <p>
                  Try student or teacher with password <b>lessonhouse</b>
                </p>
              )}
            </section>
          </div>
        ) : room ? (
          <Room slot={room} back={() => setRoom(undefined)} />
        ) : (
          <>
            <small>
              {new Date().toLocaleDateString("en", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </small>
            <h1>{teacher ? "Teaching schedule" : admin ? "Manage lessons" : "Your lessons"}</h1>
            {!admin && (
              <DirectMessages key={currentAccount.name} contacts={data.people} teacher={teacher} />
            )}
            {admin && (
              <section className="mb-6">
                <h2>Members</h2>
                {data.people.map((account) => (
                  <div key={account.name} className="flex justify-between items-center py-1">
                    {account.name}
                    <select
                      disabled={busy || account.name === currentAccount.name}
                      value={account.role}
                      onChange={(event) =>
                        performAction("role", { name: account.name, role: event.target.value })
                      }
                    >
                      {["student", "teacher", "admin"].map((role) => (
                        <option key={role}>{role}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </section>
            )}
            {teacher && (
              <section className="mb-6">
                <h2>Publish availability</h2>
                <form
                  className="grid gap-3 md:grid-cols-[2fr_2fr_1fr_auto] items-end"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    performAction("add", {
                      title: formData.get("title"),
                      start: new Date(String(formData.get("start"))).getTime(),
                      cost: Number(formData.get("cost")),
                    });
                  }}
                >
                  <label>
                    Lesson title
                    <input name="title" required maxLength={65} />
                  </label>
                  <label>
                    Start · 60 minutes
                    <input name="start" type="datetime-local" required />
                  </label>
                  <label>
                    USD · 0 for free
                    <input name="cost" type="number" min="0" max="999" defaultValue="40" required />
                  </label>
                  <button disabled={busy} className="primary">
                    + Add slot
                  </button>
                </form>
              </section>
            )}
            <section>
              <div className="flex items-center justify-between gap-2">
                <h2>
                  {days[0].toLocaleDateString("en", {
                    month: "long",
                    year: "numeric",
                  })}
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setWeekOffset(0);
                      setSelectedDate("");
                    }}
                  >
                    All dates
                  </button>
                  {[-1, 1].map((weekDirection) => (
                    <button
                      key={weekDirection}
                      onClick={() => {
                        setWeekOffset(week + weekDirection);
                        setSelectedDate(
                          dateKey(
                            new Date(
                              days[0].getFullYear(),
                              days[0].getMonth(),
                              days[0].getDate() + 7 * weekDirection,
                            ),
                          ),
                        );
                      }}
                    >
                      {weekDirection < 0 ? "‹" : "›"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 mt-4">
                {days.map((calendarDate) => (
                  <button
                    key={dateKey(calendarDate)}
                    className={"date " + (filter === dateKey(calendarDate) ? "primary" : "")}
                    onClick={() =>
                      setSelectedDate(dateKey(calendarDate) === filter ? "" : dateKey(calendarDate))
                    }
                  >
                    {calendarDate.toLocaleDateString("en", { weekday: "short" })}
                    <strong className="block text-xl">{calendarDate.getDate()}</strong>
                    {slots.some((lesson) => dateKey(new Date(lesson.start)) === dateKey(calendarDate))
                      ? "•"
                      : " "}
                  </button>
                ))}
              </div>
            </section>
            <p>
              {filter || "All dates"} · {Intl.DateTimeFormat().resolvedOptions().timeZone} · 60 min per
              lesson
            </p>
            {!slots.some((lesson) => !filter || dateKey(new Date(lesson.start)) === filter) && (
              <section>No lessons scheduled for this view.</section>
            )}
            {slots
              .filter((lesson) => !filter || dateKey(new Date(lesson.start)) === filter)
              .map((lesson) => (
                <section key={lesson.id} className="flex flex-wrap gap-5 items-center mb-3">
                  <strong>
                    {new Date(lesson.start).toLocaleDateString("en", {
                      month: "short",
                      day: "numeric",
                    })}
                    <br />
                    {new Date(lesson.start).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </strong>
                  <div className="mr-auto">
                    <small>
                      {lesson.paid
                        ? lesson.cost === 0
                          ? "BOOKED"
                          : "PAID"
                        : lesson.taken
                          ? "RESERVED"
                          : "AVAILABLE"}
                    </small>
                    <h2>{lesson.title}</h2>with {lesson.teacher}
                  </div>
                  <b>{lesson.cost === 0 ? "Free" : "$" + lesson.cost}</b>
                  {lesson.paid ? (
                    (lesson.mine || currentAccount.name === lesson.teacher) && (
                      <button className="primary" onClick={() => setRoom(lesson)}>
                        Open room →
                      </button>
                    )
                  ) : teacher || admin ? (
                    !lesson.taken && (
                      <button disabled={busy} onClick={() => performAction("remove", { id: lesson.id })}>
                        Remove
                      </button>
                    )
                  ) : (
                    <button
                      className="primary"
                      disabled={busy}
                      onClick={() => performAction("book", { id: lesson.id })}
                    >
                      {lesson.cost === 0
                        ? "Book free"
                        : data.demo
                          ? "Simulate payment"
                          : lesson.mine
                            ? "Resume checkout"
                            : "Book & pay"}
                    </button>
                  )}
                </section>
              ))}
          </>
        )}
      </div>
    </main>
  );
}
