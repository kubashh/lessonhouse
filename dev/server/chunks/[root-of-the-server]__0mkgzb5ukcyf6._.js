module.exports = [
  "[project]/app/api/route.ts [app-route] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["POST", () => POST]);
    var __TURBOPACK__url__external__node$3a$sqlite__ = __turbopack_context__.x(
      "node:sqlite",
      () => require("node:sqlite"),
      true,
    );
    var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ =
      __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
    const demo =
      ("TURBOPACK compile-time value", "development") === "development" && process.env.DEMO === "1";
    const origin = process.env.APP_URL || "http://localhost:3000";
    const hour = 3600000;
    let connection;
    function hashPassword(
      plainPassword,
      salt = (0,
      __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__[
        "randomBytes"
      ])(16).toString("hex"),
    ) {
      return (
        salt +
        "." +
        (0,
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__[
          "scryptSync"
        ])(plainPassword, salt, 64).toString("hex")
      );
    }
    function database() {
      if (connection) return connection;
      const databaseConnection = new __TURBOPACK__url__external__node$3a$sqlite__["DatabaseSync"](
        demo ? "demo.sqlite" : "lessons.sqlite",
      );
      databaseConnection.exec(`pragma busy_timeout=5000;
 create table if not exists people(name text primary key,hash text,role text);
 update people set role='student' where role='user';
 create table if not exists direct_messages(sender text,recipient text,body text,stamp integer);
 create index if not exists conversation on direct_messages(sender,recipient,stamp);
 create table if not exists sessions(token text primary key,name text,expires integer);
 create table if not exists slots(id text primary key,title text,teacher text,start integer,cost integer,student text,paid integer default 0,checkout text,held integer);
 create table if not exists chat(id text,author text,body text,stamp integer);
 create table if not exists signals(seq integer primary key,id text,author text,body text,stamp integer);`);
      const insertAccount = databaseConnection.prepare("insert or ignore into people values(?,?,?)");
      if (demo) {
        for (const role of ["teacher", "student"])
          insertAccount.run(role, hashPassword("lessonhouse"), role);
        for (let dayOffset = 0; dayOffset < 7; dayOffset++)
          databaseConnection
            .prepare("insert or ignore into slots(id,title,teacher,start,cost) values(?,?,?,?,?)")
            .run(
              "demo" + dayOffset,
              ["Conversational English", "Algebra essentials", "Modern literature"][dayOffset % 3],
              "teacher",
              Date.now() + dayOffset * 24 * hour + 300000,
              25 + dayOffset * 5,
            );
      }
      // Next.js loads .env.local on the server. Reconcile the reserved account on startup.
      const adminPassword = process.env.ADMIN_PASSWORD || (demo ? "lessonhouse" : "");
      if (adminPassword.length >= 6 && adminPassword.length <= 200) {
        const adminAccount = databaseConnection
          .prepare("select hash,role from people where name='admin'")
          .get();
        const storedHash = String(adminAccount?.hash ?? "");
        if (
          adminAccount?.role !== "admin" ||
          storedHash !== hashPassword(adminPassword, storedHash.split(".")[0])
        ) {
          databaseConnection.exec("begin immediate");
          try {
            databaseConnection
              .prepare(
                "insert into people(name,hash,role) values('admin',?,'admin') on conflict(name) do update set hash=excluded.hash,role='admin'",
              )
              .run(hashPassword(adminPassword));
            databaseConnection.exec("delete from sessions where name='admin'; commit");
          } catch (error) {
            databaseConnection.exec("rollback");
            throw error;
          }
        }
      } else if (adminPassword) {
        console.error("ADMIN_PASSWORD must contain 6–200 characters. No admin credentials were changed.");
      }
      return (connection = databaseConnection);
    }
    async function requestCheckoutSession(path, body) {
      const response = await fetch("https://api.stripe.com/v1/checkout/sessions" + path, {
        method: body ? "POST" : "GET",
        headers: {
          Authorization: "Bearer " + process.env.STRIPE_SECRET_KEY,
        },
        body,
        cache: "no-store",
      });
      if (!response.ok) throw Error("Checkout unavailable");
      return response.json();
    }
    async function POST(request) {
      const errorResponse = (error) =>
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__[
          "NextResponse"
        ].json(
          {
            error,
          },
          {
            status: 400,
          },
        );
      const successResponse = (data = {}) =>
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__[
          "NextResponse"
        ].json(data);
      if (
        request.headers.get("origin") !== origin ||
        !request.headers.get("content-type")?.startsWith("application/json")
      )
        return errorResponse("Check APP_URL");
      try {
        const databaseConnection = database(),
          now = Date.now(),
          token = request.cookies.get("sid")?.value || "";
        const payload = await request.json(),
          action = payload.action,
          id = String(payload.id || ""),
          name = String(payload.name || "")
            .trim()
            .toLowerCase();
        if (action === "logout") {
          databaseConnection.prepare("delete from sessions where token=?").run(token);
          const response = successResponse();
          response.cookies.delete("sid");
          return response;
        }
        if (action === "login" || action === "register") {
          if (
            !/^[a-z0-9_-]{3,30}$/.test(name) ||
            typeof payload.pass !== "string" ||
            payload.pass.length < 6 ||
            payload.pass.length > 200
          )
            return errorResponse(
              "Use a 3–30 character username (letters, numbers, _ or -) and 6–200 character password.",
            );
          if (action === "register") {
            if (
              name === "admin" ||
              !databaseConnection
                .prepare("insert or ignore into people values(?,?,'student')")
                .run(name, hashPassword(payload.pass)).changes
            )
              return errorResponse("Name taken");
          }
          const account = databaseConnection.prepare("select * from people where name=?").get(name);
          if (
            !account ||
            !(0,
            __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__[
              "timingSafeEqual"
            ])(
              Buffer.from(String(account.hash)),
              Buffer.from(hashPassword(payload.pass, String(account.hash).split(".")[0])),
            )
          )
            return errorResponse("Incorrect credentials");
          const sessionToken = (0,
            __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__[
              "randomUUID"
            ])(),
            response = successResponse();
          databaseConnection
            .prepare("insert into sessions values(?,?,?)")
            .run(sessionToken, name, now + 24 * hour);
          response.cookies.set("sid", sessionToken, {
            httpOnly: true,
            sameSite: "lax",
            secure: origin.startsWith("https:"),
            maxAge: 86400,
            path: "/",
          });
          return response;
        }
        const currentAccount = databaseConnection
          .prepare(
            "select p.name,p.role from sessions s join people p on p.name=s.name where token=? and expires>?",
          )
          .get(token, now);
        if (!currentAccount)
          return action === "state"
            ? successResponse({
                demo,
              })
            : errorResponse("Sign in again");
        const currentUsername = String(currentAccount.name),
          admin = currentAccount.role === "admin";
        const contactRole = currentAccount.role === "teacher" ? "student" : "teacher";
        if (action === "conversation" || action === "message") {
          if (
            admin ||
            !databaseConnection
              .prepare("select 1 from people where name=? and role=?")
              .get(name, contactRole)
          )
            return errorResponse("Contact unavailable");
          if (action === "message") {
            if (typeof payload.body !== "string" || !payload.body.trim() || payload.body.length > 2000)
              return errorResponse("Enter 1–2000 characters");
            databaseConnection
              .prepare("insert into direct_messages values(?,?,?,?)")
              .run(currentUsername, name, payload.body.trim(), now);
          }
          return successResponse({
            messages: databaseConnection
              .prepare(
                "select rowid as id,sender,body,stamp from direct_messages where (sender=? and recipient=?) or (sender=? and recipient=?) order by rowid desc",
              )
              .all(currentUsername, name, name, currentUsername),
          });
        }
        if (
          action === "role" &&
          admin &&
          ["teacher", "student", "admin"].includes(payload.role) &&
          name !== currentUsername
        ) {
          databaseConnection.prepare("update people set role=? where name=?").run(payload.role, name);
          return successResponse();
        }
        if (action === "add" && currentAccount.role === "teacher") {
          if (
            !Number.isSafeInteger(payload.start) ||
            payload.start <= now ||
            !Number.isInteger(payload.cost) ||
            payload.cost < 0 ||
            payload.cost > 999 ||
            !String(payload.title || "").trim()
          )
            return errorResponse("Choose a future time and price from $0 to $999");
          if (
            !databaseConnection
              .prepare(
                "insert into slots(id,title,teacher,start,cost) select ?,?,?,?,? where not exists(select 1 from slots where teacher=? and abs(start-?)<?)",
              )
              .run(
                (0,
                __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__[
                  "randomUUID"
                ])(),
                String(payload.title).slice(0, 65),
                currentUsername,
                payload.start,
                payload.cost,
                currentUsername,
                payload.start,
                hour,
              ).changes
          )
            return errorResponse("Overlapping lesson");
          return successResponse();
        }
        if (action === "state") {
          if (!demo) {
            const pending = databaseConnection
              .prepare("select * from slots where paid=0 and student is not null and (student=? or held<?)")
              .all(currentUsername, now - 31 * 60000);
            await Promise.all(
              pending
                .map(async (lesson) => {
                  if (!lesson.checkout) {
                    if (Number(lesson.held) < now - 60000)
                      databaseConnection
                        .prepare("update slots set student=null where id=? and held=? and checkout is null")
                        .run(lesson.id, lesson.held);
                    return;
                  }
                  const checkoutSession = await requestCheckoutSession("/" + lesson.checkout);
                  if (
                    checkoutSession.payment_status === "paid" &&
                    checkoutSession.amount_total === Number(lesson.cost) * 100 &&
                    checkoutSession.currency === "usd" &&
                    checkoutSession.client_reference_id === lesson.id
                  )
                    databaseConnection
                      .prepare("update slots set paid=1 where checkout=?")
                      .run(lesson.checkout);
                  else if (checkoutSession.status === "expired")
                    databaseConnection
                      .prepare("update slots set student=null,checkout=null where checkout=?")
                      .run(lesson.checkout);
                })
                .map((pendingRequest) => pendingRequest.catch(() => null)),
            );
          }
          return successResponse({
            demo,
            me: currentAccount,
            people: admin
              ? databaseConnection.prepare("select name,role from people order by name").all()
              : databaseConnection
                  .prepare("select name, role from people where role=? order by name")
                  .all(contactRole),
            slots: databaseConnection
              .prepare(
                "select id,title,teacher,start,cost,paid,student is not null as taken,student=? as mine from slots where teacher=? or student=? or ?=1 or (start>? and student is null) order by start",
              )
              .all(
                currentUsername,
                currentUsername,
                currentUsername,
                Number(admin),
                currentAccount.role === "teacher" ? Number.MAX_SAFE_INTEGER : now,
              ),
          });
        }
        const lesson = databaseConnection.prepare("select * from slots where id=?").get(id);
        if (!lesson) return errorResponse("Lesson unavailable");
        if (action === "remove" && (admin || currentUsername === lesson.teacher)) {
          databaseConnection.prepare("delete from slots where id=? and student is null").run(id);
          return successResponse();
        }
        if (action === "book" && currentAccount.role === "student" && currentUsername !== lesson.teacher) {
          const immediatelyConfirmed = demo || lesson.cost === 0;
          if (!immediatelyConfirmed && !process.env.STRIPE_SECRET_KEY)
            return errorResponse("Configure Stripe first");
          if (lesson.student === currentUsername && !lesson.paid && lesson.checkout)
            return successResponse({
              url: (await requestCheckoutSession("/" + lesson.checkout)).url,
            });
          if (
            !databaseConnection
              .prepare(
                "update slots set student=?,held=?,paid=? where id=? and student is null and start>?",
              )
              .run(currentUsername, now, Number(immediatelyConfirmed), id, now).changes
          )
            return errorResponse("Slot unavailable");
          if (immediatelyConfirmed) return successResponse();
          const checkoutSession = await requestCheckoutSession(
            "",
            new URLSearchParams({
              mode: "payment",
              client_reference_id: id,
              success_url: origin + "/",
              cancel_url: origin + "/",
              "payment_method_types[0]": "card",
              "line_items[0][price_data][currency]": "usd",
              "line_items[0][price_data][product_data][name]": String(lesson.title),
              "line_items[0][price_data][unit_amount]": String(Number(lesson.cost) * 100),
              "line_items[0][quantity]": "1",
              expires_at: String(Math.floor(now / 1000) + 1860),
            }),
          );
          if (
            !databaseConnection
              .prepare("update slots set checkout=? where id=? and held=? and student=?")
              .run(checkoutSession.id, id, now, currentUsername).changes
          )
            return errorResponse("Reservation expired");
          return successResponse({
            url: checkoutSession.url,
          });
        }
        if (!lesson.paid || (currentUsername !== lesson.student && currentUsername !== lesson.teacher))
          return errorResponse("Paid participants only");
        if (action === "send" && typeof payload.body === "string" && payload.body.trim())
          databaseConnection
            .prepare("insert into chat values(?,?,?,?)")
            .run(id, currentUsername, payload.body.slice(0, 2000), now);
        if (action === "send") return successResponse();
        const live = now >= Number(lesson.start) - 600000 && now < Number(lesson.start) + hour;
        if (action === "signal" && live) {
          databaseConnection.prepare("delete from signals where stamp<?").run(now - 2 * hour);
          databaseConnection
            .prepare("insert into signals(id,author,body,stamp) values(?,?,?,?)")
            .run(id, currentUsername, JSON.stringify(payload.data).slice(0, 50000), now);
          return successResponse();
        }
        if (action === "room")
          return successResponse({
            live,
            messages: databaseConnection.prepare("select * from chat where id=? order by rowid").all(id),
            signals: live
              ? databaseConnection
                  .prepare(
                    "select seq,body from signals where id=? and author<>? and seq>? and stamp>? order by seq",
                  )
                  .all(id, currentUsername, Number(payload.after || 0), now - 120000)
              : [],
            ice: live
              ? JSON.parse(process.env.ICE_SERVERS || '[{"urls":"stun:stun.l.google.com:19302"}]')
              : [],
          });
        return errorResponse("Action unavailable");
      } catch (caughtError) {
        console.error(caughtError);
        return errorResponse("Request failed. Check server configuration or retry.");
      }
    }
  },
  "[externals]/crypto [external] (crypto, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("crypto", () => require("crypto"));

    module.exports = mod;
  },
  "[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () =>
      require("next/dist/compiled/@opentelemetry/api"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () =>
      require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () =>
      require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () =>
      require("next/dist/server/app-render/action-async-storage.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x(
      "next/dist/server/app-render/after-task-async-storage.external.js",
      () => require("next/dist/server/app-render/after-task-async-storage.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () =>
      require("next/dist/server/app-render/work-async-storage.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x(
      "next/dist/server/app-render/work-unit-async-storage.external.js",
      () => require("next/dist/server/app-render/work-unit-async-storage.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () =>
      require("next/dist/server/runtime-reacts.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () =>
      require("next/dist/shared/lib/no-fallback-error.external.js"),
    );

    module.exports = mod;
  },
  "[externals]/node:crypto [external] (node:crypto, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

    module.exports = mod;
  },
  "[externals]/node:stream [external] (node:stream, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

    module.exports = mod;
  },
  "[externals]/path [external] (path, cjs)",
  (__turbopack_context__, module, exports) => {
    var mod = __turbopack_context__.x("path", () => require("path"));

    module.exports = mod;
  },
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0mkgzb5ukcyf6._.js.map
