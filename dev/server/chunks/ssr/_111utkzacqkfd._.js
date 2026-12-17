(() => {
  "use strict";
  module.exports = [
    "[project]/app/DirectMessages.tsx [app-ssr] (ecmascript)",
    (__turbopack_context__) => {
      __turbopack_context__.s(["default", () => DirectMessages]);
      var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i(
          "[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)",
        );
      var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i(
          "[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)",
        );
      var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i("[project]/app/client.ts [app-ssr] (ecmascript)");
      function DirectMessages({ contacts, teacher }) {
        const [recipient, setRecipient] = (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "useState"
        ])("");
        const selectedContact = contacts.find((contact) => contact.name === recipient);
        return /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          "section",
          {
            className: "mb-6",
            children: [
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className: "flex items-center justify-between flex-wrap gap-3",
                  children: [
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "h2",
                      {
                        children: [teacher ? "Students" : "Teachers", " · ", contacts.length],
                      },
                      void 0,
                      true,
                      {
                        fileName: "[project]/app/DirectMessages.tsx",
                        lineNumber: 12,
                        columnNumber: 9,
                      },
                      this,
                    ),
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "select",
                      {
                        "aria-label": "Direct messages",
                        value: selectedContact?.name ?? "",
                        onChange: (event) => setRecipient(event.target.value),
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "option",
                            {
                              value: "",
                              children: "Choose someone to message",
                            },
                            void 0,
                            false,
                            {
                              fileName: "[project]/app/DirectMessages.tsx",
                              lineNumber: 20,
                              columnNumber: 11,
                            },
                            this,
                          ),
                          contacts.map((contact) =>
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "option",
                              {
                                children: contact.name,
                              },
                              contact.name,
                              false,
                              {
                                fileName: "[project]/app/DirectMessages.tsx",
                                lineNumber: 22,
                                columnNumber: 13,
                              },
                              this,
                            ),
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "[project]/app/DirectMessages.tsx",
                        lineNumber: 15,
                        columnNumber: 9,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "[project]/app/DirectMessages.tsx",
                  lineNumber: 11,
                  columnNumber: 7,
                },
                this,
              ),
              selectedContact &&
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  Conversation,
                  {
                    recipient: recipient,
                  },
                  recipient,
                  false,
                  {
                    fileName: "[project]/app/DirectMessages.tsx",
                    lineNumber: 26,
                    columnNumber: 27,
                  },
                  this,
                ),
            ],
          },
          void 0,
          true,
          {
            fileName: "[project]/app/DirectMessages.tsx",
            lineNumber: 10,
            columnNumber: 5,
          },
          this,
        );
      }
      function Conversation({ recipient }) {
        const [messages, setMessages] = (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "useState"
        ])([]);
        const [error, setError] = (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "useState"
        ])("");
        const [sending, setSending] = (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "useState"
        ])(false);
        (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "useEffect"
        ])(() => {
          let closed = false;
          let refreshTimer;
          async function refreshConversation() {
            try {
              const result = await (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "api"
              ])("conversation", {
                name: recipient,
              });
              if (!closed) setMessages(result.messages);
            } catch (reason) {
              if (!closed) setError(String(reason));
            } finally {
              if (!closed) refreshTimer = window.setTimeout(refreshConversation, 2500);
            }
          }
          refreshConversation();
          return () => {
            closed = true;
            clearTimeout(refreshTimer);
          };
        }, [recipient]);
        return /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "Fragment"
          ],
          {
            children: [
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "p",
                {
                  children: ["Private messages with ", recipient],
                },
                void 0,
                true,
                {
                  fileName: "[project]/app/DirectMessages.tsx",
                  lineNumber: 56,
                  columnNumber: 7,
                },
                this,
              ),
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className: "flex flex-col-reverse max-h-64 overflow-auto gap-3 my-4",
                  children: messages.map((message) =>
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "div",
                      {
                        className: "wrap-anywhere whitespace-pre-wrap",
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "b",
                            {
                              children: message.sender,
                            },
                            void 0,
                            false,
                            {
                              fileName: "[project]/app/DirectMessages.tsx",
                              lineNumber: 60,
                              columnNumber: 13,
                            },
                            this,
                          ),
                          " · ",
                          new Date(message.stamp).toLocaleString(),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "br",
                            {},
                            void 0,
                            false,
                            {
                              fileName: "[project]/app/DirectMessages.tsx",
                              lineNumber: 61,
                              columnNumber: 13,
                            },
                            this,
                          ),
                          message.body,
                        ],
                      },
                      message.id,
                      true,
                      {
                        fileName: "[project]/app/DirectMessages.tsx",
                        lineNumber: 59,
                        columnNumber: 11,
                      },
                      this,
                    ),
                  ),
                },
                void 0,
                false,
                {
                  fileName: "[project]/app/DirectMessages.tsx",
                  lineNumber: 57,
                  columnNumber: 7,
                },
                this,
              ),
              error &&
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "p",
                  {
                    role: "alert",
                    children: error,
                  },
                  void 0,
                  false,
                  {
                    fileName: "[project]/app/DirectMessages.tsx",
                    lineNumber: 66,
                    columnNumber: 17,
                  },
                  this,
                ),
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "form",
                {
                  className: "flex gap-2",
                  onSubmit: async (event) => {
                    event.preventDefault();
                    const form = event.currentTarget;
                    setSending(true);
                    try {
                      const result = await (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                        "api"
                      ])("message", {
                        name: recipient,
                        body: new FormData(form).get("body"),
                      });
                      setMessages(result.messages);
                      form.reset();
                      setError("");
                    } catch (reason) {
                      setError(String(reason));
                    } finally {
                      setSending(false);
                    }
                  },
                  children: [
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "input",
                      {
                        name: "body",
                        placeholder: "Write a private message…",
                        maxLength: 2000,
                        required: true,
                        readOnly: sending,
                      },
                      void 0,
                      false,
                      {
                        fileName: "[project]/app/DirectMessages.tsx",
                        lineNumber: 85,
                        columnNumber: 9,
                      },
                      this,
                    ),
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "button",
                      {
                        className: "primary",
                        disabled: sending,
                        children: "Send",
                      },
                      void 0,
                      false,
                      {
                        fileName: "[project]/app/DirectMessages.tsx",
                        lineNumber: 92,
                        columnNumber: 9,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "[project]/app/DirectMessages.tsx",
                  lineNumber: 67,
                  columnNumber: 7,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "[project]/app/DirectMessages.tsx",
            lineNumber: 55,
            columnNumber: 5,
          },
          this,
        );
      }
    },
    "[project]/app/Room.tsx [app-ssr] (ecmascript)",
    (__turbopack_context__) => {
      __turbopack_context__.s(["default", () => Room]);
      var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i(
          "[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)",
        );
      var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i(
          "[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)",
        );
      var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i("[project]/app/client.ts [app-ssr] (ecmascript)");
      function Room({ slot, back }) {
        const id = slot.id,
          teacher = !slot.mine;
        const local = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useRef"
          ])(null),
          remote = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useRef"
          ])(null);
        const [messages, setMessages] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])([]),
          [live, setLive] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(false),
          [joined, setJoined] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(false),
          [status, setStatus] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])("Camera off"),
          [microphoneEnabled, setMicrophoneEnabled] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(true),
          [cameraEnabled, setCameraEnabled] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(true),
          [recording, setRecording] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(false);
        const recorder = (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "useRef"
        ])(null);
        function stopRecording() {
          if (recorder.current?.state === "recording") recorder.current.stop();
        }
        function startRecording() {
          if (
            !confirm("Have both participants agreed to recording? The video will download to this device.")
          )
            return;
          const canvas = document.createElement("canvas");
          canvas.width = 1280;
          canvas.height = 480;
          const drawingContext = canvas.getContext("2d"),
            audio = new AudioContext(),
            mix = audio.createMediaStreamDestination();
          const videos = [local.current, remote.current];
          for (const videoElement of videos) {
            if (!videoElement.srcObject) {
              audio.close();
              alert("Wait for both participants");
              return;
            }
            audio.createMediaStreamSource(videoElement.srcObject).connect(mix);
          }
          const timer = setInterval(() => {
            drawingContext.fillStyle = "#101820";
            drawingContext.fillRect(0, 0, 1280, 480);
            videos.forEach((videoElement, index) => {
              if (videoElement.readyState >= 2)
                drawingContext.drawImage(videoElement, index * 640, 0, 640, 480);
            });
          }, 50);
          const stream = canvas.captureStream(20);
          stream.addTrack(mix.stream.getAudioTracks()[0]);
          const mediaRecorder = (recorder.current = new MediaRecorder(stream)),
            parts = [];
          mediaRecorder.ondataavailable = (event) => parts.push(event.data);
          mediaRecorder.onstop = () => {
            clearInterval(timer);
            audio.close();
            stream.getTracks().forEach((track) => track.stop());
            setRecording(false);
            const downloadLink = document.createElement("a");
            downloadLink.href = URL.createObjectURL(
              new Blob(parts, {
                type: mediaRecorder.mimeType,
              }),
            );
            downloadLink.download =
              "lesson-" + id + (mediaRecorder.mimeType.includes("mp4") ? ".mp4" : ".webm");
            downloadLink.click();
            setTimeout(() => URL.revokeObjectURL(downloadLink.href), 60000);
          };
          mediaRecorder.start(1000);
          setRecording(true);
        }
        (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "useEffect"
        ])(() => {
          let closed = false,
            after = 0,
            stream,
            peerConnection,
            timer,
            peer = "",
            call = "";
          const self = crypto.randomUUID();
          const send = (data) =>
            (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
              "api"
            ])("signal", {
              id,
              data: {
                from: self,
                ...data,
              },
            });
          function connect(ice) {
            peerConnection?.close();
            const connection = (peerConnection = new RTCPeerConnection({
              iceServers: ice,
            }));
            stream.getTracks().forEach((track) => connection.addTrack(track, stream));
            const key = call,
              target = peer;
            const pending = [];
            let sent = false;
            const announce = async (data) => {
              await send(data);
              sent = true;
              for (const candidate of pending)
                await send({
                  to: target,
                  call: key,
                  candidate,
                });
            };
            connection.onicecandidate = (event) => {
              if (event.candidate && !sent) {
                pending.push(event.candidate);
                return;
              }
              if (event.candidate)
                send({
                  to: target,
                  call: key,
                  candidate: event.candidate,
                }).catch(() => setStatus("Connection interrupted"));
            };
            connection.ontrack = (event) => {
              if (remote.current) remote.current.srcObject = event.streams[0];
            };
            connection.onconnectionstatechange = () => {
              if (peerConnection === connection) setStatus(connection.connectionState);
            };
            return Object.assign(connection, {
              announce,
            });
          }
          async function pollRoom() {
            try {
              const room = await (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "api"
              ])("room", {
                id,
                after,
              });
              if (closed) return;
              setLive(room.live);
              setMessages(room.messages);
              if (!room.live && joined) {
                setJoined(false);
                return;
              }
              if (joined && !stream) {
                for (const signal of room.signals) after = signal.seq;
                stream = await navigator.mediaDevices.getUserMedia({
                  video: true,
                  audio: true,
                });
                if (closed) {
                  stream.getTracks().forEach((track) => track.stop());
                  return;
                }
                local.current.srcObject = stream;
                setStatus("Waiting for your partner…");
                await send({
                  type: teacher ? "hello" : "ready",
                });
              } else
                for (const signal of room.signals) {
                  after = signal.seq;
                  if (!stream || closed) continue;
                  const signalData = JSON.parse(signal.body);
                  if (signalData.to && signalData.to !== self) continue;
                  if (signalData.type === "hello" && !teacher)
                    await send({
                      type: "ready",
                      to: signalData.from,
                    });
                  if (
                    signalData.type === "ready" &&
                    teacher &&
                    (peer !== signalData.from || !peerConnection)
                  ) {
                    peer = signalData.from;
                    call = crypto.randomUUID();
                    const connection = connect(room.ice);
                    await connection.setLocalDescription(await connection.createOffer());
                    await connection.announce({
                      to: peer,
                      call,
                      offer: connection.localDescription,
                    });
                  } else if (signalData.offer && !teacher) {
                    peer = signalData.from;
                    call = signalData.call;
                    const connection = connect(room.ice);
                    await connection.setRemoteDescription(signalData.offer);
                    await connection.setLocalDescription(await connection.createAnswer());
                    await connection.announce({
                      to: peer,
                      call,
                      answer: connection.localDescription,
                    });
                  } else if (peerConnection && call === signalData.call && peer === signalData.from) {
                    if (signalData.answer) await peerConnection.setRemoteDescription(signalData.answer);
                    if (signalData.candidate) {
                      if (peerConnection.remoteDescription)
                        await peerConnection.addIceCandidate(signalData.candidate);
                      else queued.push(signalData);
                    }
                    if (peerConnection.remoteDescription)
                      while (queued.length) {
                        const queuedCandidate = queued.shift();
                        if (queuedCandidate.call === call)
                          await peerConnection.addIceCandidate(queuedCandidate.candidate);
                      }
                  }
                }
            } catch (caughtError) {
              if (!closed) {
                setStatus(String(caughtError));
                if (!stream && joined) setJoined(false);
              }
            } finally {
              if (!closed) timer = window.setTimeout(pollRoom, 1000);
            }
          }
          const queued = [];
          pollRoom();
          return () => {
            closed = true;
            clearTimeout(timer);
            stopRecording();
            peerConnection?.close();
            stream?.getTracks().forEach((track) => track.stop());
          };
        }, [joined, id, teacher]);
        function toggleMediaTrack(video) {
          const localStream = local.current?.srcObject;
          if (!localStream) return;
          if (video) setCameraEnabled((localStream.getVideoTracks()[0].enabled = !cameraEnabled));
          else setMicrophoneEnabled((localStream.getAudioTracks()[0].enabled = !microphoneEnabled));
        }
        const transcript = messages
          .map(
            (message) =>
              new Date(message.stamp).toLocaleString() + " · " + message.author + ": " + message.body,
          )
          .join("\n");
        return /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "Fragment"
          ],
          {
            children: [
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "button",
                {
                  onClick: back,
                  children: "← Schedule",
                },
                void 0,
                false,
                {
                  fileName: "[project]/app/Room.tsx",
                  lineNumber: 198,
                  columnNumber: 7,
                },
                this,
              ),
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "h1",
                {
                  children: slot.title,
                },
                void 0,
                false,
                {
                  fileName: "[project]/app/Room.tsx",
                  lineNumber: 199,
                  columnNumber: 7,
                },
                this,
              ),
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className: "grid gap-5 lg:grid-cols-[2fr_1fr]",
                  children: [
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "section",
                      {
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className: "relative bg-slate-950 rounded-2xl overflow-hidden",
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "video",
                                  {
                                    className: "aspect-video w-full",
                                    ref: remote,
                                    autoPlay: true,
                                    playsInline: true,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "[project]/app/Room.tsx",
                                    lineNumber: 203,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "video",
                                  {
                                    className: "absolute w-1/4 bottom-4 right-4 rounded-xl",
                                    ref: local,
                                    muted: true,
                                    autoPlay: true,
                                    playsInline: true,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "[project]/app/Room.tsx",
                                    lineNumber: 204,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName: "[project]/app/Room.tsx",
                              lineNumber: 202,
                              columnNumber: 11,
                            },
                            this,
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "p",
                            {
                              children: live
                                ? status
                                : "Video opens 10 minutes before class and closes after 60 minutes.",
                            },
                            void 0,
                            false,
                            {
                              fileName: "[project]/app/Room.tsx",
                              lineNumber: 212,
                              columnNumber: 11,
                            },
                            this,
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className: "flex flex-wrap gap-2",
                              children: joined
                                ? /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "Fragment"
                                    ],
                                    {
                                      children: [
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "button",
                                          {
                                            onClick: () => toggleMediaTrack(false),
                                            children: microphoneEnabled ? "Mute" : "Unmute",
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "[project]/app/Room.tsx",
                                            lineNumber: 216,
                                            columnNumber: 17,
                                          },
                                          this,
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "button",
                                          {
                                            onClick: () => toggleMediaTrack(true),
                                            children: cameraEnabled ? "Hide video" : "Show video",
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "[project]/app/Room.tsx",
                                            lineNumber: 219,
                                            columnNumber: 17,
                                          },
                                          this,
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "button",
                                          {
                                            onClick: recording ? stopRecording : startRecording,
                                            children: recording ? "Stop & save" : "Record",
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "[project]/app/Room.tsx",
                                            lineNumber: 222,
                                            columnNumber: 17,
                                          },
                                          this,
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "button",
                                          {
                                            onClick: () => setJoined(false),
                                            children: "Leave call",
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "[project]/app/Room.tsx",
                                            lineNumber: 225,
                                            columnNumber: 17,
                                          },
                                          this,
                                        ),
                                      ],
                                    },
                                    void 0,
                                    true,
                                    {
                                      fileName: "[project]/app/Room.tsx",
                                      lineNumber: 215,
                                      columnNumber: 15,
                                    },
                                    this,
                                  )
                                : /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "button",
                                    {
                                      className: "primary",
                                      disabled: !live,
                                      onClick: () => {
                                        setMicrophoneEnabled(true);
                                        setCameraEnabled(true);
                                        setJoined(true);
                                      },
                                      children: "Join video",
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName: "[project]/app/Room.tsx",
                                      lineNumber: 228,
                                      columnNumber: 15,
                                    },
                                    this,
                                  ),
                            },
                            void 0,
                            false,
                            {
                              fileName: "[project]/app/Room.tsx",
                              lineNumber: 213,
                              columnNumber: 11,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "[project]/app/Room.tsx",
                        lineNumber: 201,
                        columnNumber: 9,
                      },
                      this,
                    ),
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "section",
                      {
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className: "flex justify-between items-center",
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "b",
                                  {
                                    children: "Lesson chat",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "[project]/app/Room.tsx",
                                    lineNumber: 244,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "a",
                                  {
                                    download: "chat.txt",
                                    href: "data:text/plain;charset=utf-8," + encodeURIComponent(transcript),
                                    children: "Save .txt ↓",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "[project]/app/Room.tsx",
                                    lineNumber: 245,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName: "[project]/app/Room.tsx",
                              lineNumber: 243,
                              columnNumber: 11,
                            },
                            this,
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className: "h-72 overflow-auto flex flex-col-reverse my-4",
                              children: messages
                                .slice()
                                .reverse()
                                .map((message, index) =>
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "div",
                                    {
                                      className: "py-2 wrap-anywhere",
                                      children: [
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "strong",
                                          {
                                            children: message.author,
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "[project]/app/Room.tsx",
                                            lineNumber: 255,
                                            columnNumber: 19,
                                          },
                                          this,
                                        ),
                                        " · ",
                                        new Date(message.stamp).toLocaleTimeString(),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "br",
                                          {},
                                          void 0,
                                          false,
                                          {
                                            fileName: "[project]/app/Room.tsx",
                                            lineNumber: 256,
                                            columnNumber: 19,
                                          },
                                          this,
                                        ),
                                        message.body,
                                      ],
                                    },
                                    index,
                                    true,
                                    {
                                      fileName: "[project]/app/Room.tsx",
                                      lineNumber: 254,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                ),
                            },
                            void 0,
                            false,
                            {
                              fileName: "[project]/app/Room.tsx",
                              lineNumber: 249,
                              columnNumber: 11,
                            },
                            this,
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "form",
                            {
                              className: "flex gap-2",
                              onSubmit: async (event) => {
                                event.preventDefault();
                                const messageForm = event.currentTarget;
                                try {
                                  await (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                    "api"
                                  ])("send", {
                                    id,
                                    body: new FormData(messageForm).get("message"),
                                  });
                                  messageForm.reset();
                                } catch (caughtError) {
                                  alert(caughtError);
                                }
                              },
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "input",
                                  {
                                    name: "message",
                                    required: true,
                                    maxLength: 2000,
                                    placeholder: "Write a message…",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "[project]/app/Room.tsx",
                                    lineNumber: 274,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "button",
                                  {
                                    className: "primary",
                                    children: "Send",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "[project]/app/Room.tsx",
                                    lineNumber: 275,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName: "[project]/app/Room.tsx",
                              lineNumber: 261,
                              columnNumber: 11,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "[project]/app/Room.tsx",
                        lineNumber: 242,
                        columnNumber: 9,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "[project]/app/Room.tsx",
                  lineNumber: 200,
                  columnNumber: 7,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "[project]/app/Room.tsx",
            lineNumber: 197,
            columnNumber: 5,
          },
          this,
        );
      }
    },
    "[project]/app/client.ts [app-ssr] (ecmascript)",
    (__turbopack_context__) => {
      __turbopack_context__.s(["api", () => api]);
      async function api(action, params = {}) {
        const response = await fetch("/api", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            action,
            ...params,
          }),
        });
        const data = await response.json();
        if (!response.ok) throw Error(data.error);
        return data;
      }
    },
    "[project]/app/page.tsx [app-ssr] (ecmascript)",
    (__turbopack_context__) => {
      __turbopack_context__.s(["default", () => Home]);
      var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i(
          "[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)",
        );
      var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i(
          "[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)",
        );
      var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i("[project]/app/client.ts [app-ssr] (ecmascript)");
      var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Room$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i("[project]/app/Room.tsx [app-ssr] (ecmascript)");
      var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$DirectMessages$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
        __turbopack_context__.i("[project]/app/DirectMessages.tsx [app-ssr] (ecmascript)");
      ("use client");
      function dateKey(calendarDate) {
        return calendarDate.toLocaleDateString("sv-SE");
      }
      function Home() {
        const [data, setDashboard] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(),
          [dark, setDarkMode] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(false),
          [register, setRegistering] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(false),
          [room, setRoom] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(),
          [filter, setSelectedDate] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(""),
          [week, setWeekOffset] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(0),
          [errorMessage, setErrorMessage] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(""),
          [busy, setBusy] = (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "useState"
          ])(false);
        (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "useEffect"
        ])(() => {
          setDarkMode(
            localStorage.theme
              ? localStorage.theme === "dark"
              : matchMedia("(prefers-color-scheme: dark)").matches,
          );
          const refresh = () =>
            (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
              "api"
            ])("state")
              .then(setDashboard)
              .catch((event) => setErrorMessage(event.message));
          refresh();
          const timer = setInterval(refresh, 15000);
          return () => clearInterval(timer);
        }, []);
        async function performAction(action, params = {}) {
          setBusy(true);
          setErrorMessage("");
          try {
            const result = await (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
              "api"
            ])(action, params);
            if (result.url) {
              location.assign(result.url);
              return;
            }
            setDashboard(
              await (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$client$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "api"
              ])("state"),
            );
          } catch (caughtError) {
            setErrorMessage(String(caughtError));
          } finally {
            setBusy(false);
          }
        }
        const currentAccount = data?.me,
          teacher = currentAccount?.role === "teacher",
          admin = currentAccount?.role === "admin";
        const days = Array.from(
          {
            length: 7,
          },
          (_, dayOffset) => {
            const calendarDate = new Date();
            calendarDate.setDate(calendarDate.getDate() + week * 7 + dayOffset);
            return calendarDate;
          },
        );
        const slots = data?.slots || [];
        return /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          "main",
          {
            className: dark ? "dark" : "",
            children: /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "max-w-6xl mx-auto px-5 pb-20",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "header",
                    {
                      className: "flex items-center flex-wrap gap-3 py-6 mb-8",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "strong",
                          {
                            className: "mr-auto text-xl tracking-tight",
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "span",
                                {
                                  className: "logo",
                                  children: "◩",
                                },
                                void 0,
                                false,
                                {
                                  fileName: "[project]/app/page.tsx",
                                  lineNumber: 65,
                                  columnNumber: 13,
                                },
                                this,
                              ),
                              " Lessonhouse",
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 64,
                            columnNumber: 11,
                          },
                          this,
                        ),
                        data?.demo &&
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "small",
                            {
                              children: "DEMO · NO CHARGES",
                            },
                            void 0,
                            false,
                            {
                              fileName: "[project]/app/page.tsx",
                              lineNumber: 67,
                              columnNumber: 26,
                            },
                            this,
                          ),
                        currentAccount &&
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "b",
                            {
                              children: [currentAccount.name, " · ", currentAccount.role],
                            },
                            void 0,
                            true,
                            {
                              fileName: "[project]/app/page.tsx",
                              lineNumber: 69,
                              columnNumber: 13,
                            },
                            this,
                          ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "button",
                          {
                            "aria-label": "Toggle theme",
                            onClick: () => {
                              localStorage.theme = dark ? "light" : "dark";
                              setDarkMode(!dark);
                            },
                            children: dark ? "☀" : "☾",
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 73,
                            columnNumber: 11,
                          },
                          this,
                        ),
                        currentAccount &&
                          !room &&
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "button",
                            {
                              onClick: () => {
                                setSelectedDate("");
                                performAction("logout");
                              },
                              children: "Sign out",
                            },
                            void 0,
                            false,
                            {
                              fileName: "[project]/app/page.tsx",
                              lineNumber: 83,
                              columnNumber: 13,
                            },
                            this,
                          ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "[project]/app/page.tsx",
                      lineNumber: 63,
                      columnNumber: 9,
                    },
                    this,
                  ),
                  errorMessage &&
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "p",
                      {
                        role: "alert",
                        children: errorMessage,
                      },
                      void 0,
                      false,
                      {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 93,
                        columnNumber: 26,
                      },
                      this,
                    ),
                  !data
                    ? /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "p",
                        {
                          children: "Opening your workspace…",
                        },
                        void 0,
                        false,
                        {
                          fileName: "[project]/app/page.tsx",
                          lineNumber: 95,
                          columnNumber: 11,
                        },
                        this,
                      )
                    : !currentAccount
                      ? /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            className: "grid md:grid-cols-2 gap-6 mt-12",
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "div",
                                {
                                  className: "hero",
                                  children: [
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "small",
                                      {
                                        children: "ONE-TO-ONE TUTORING",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 99,
                                        columnNumber: 15,
                                      },
                                      this,
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "h1",
                                      {
                                        children: [
                                          "Make time",
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "br",
                                            {},
                                            void 0,
                                            false,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 102,
                                              columnNumber: 17,
                                            },
                                            this,
                                          ),
                                          "to learn.",
                                        ],
                                      },
                                      void 0,
                                      true,
                                      {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 100,
                                        columnNumber: 15,
                                      },
                                      this,
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "p",
                                      {
                                        children: "Find a time, book a lesson and meet your teacher here.",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 105,
                                        columnNumber: 15,
                                      },
                                      this,
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "div",
                                      {
                                        className: "art",
                                        "aria-hidden": "true",
                                        children: [
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "i",
                                            {},
                                            void 0,
                                            false,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 107,
                                              columnNumber: 17,
                                            },
                                            this,
                                          ),
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "i",
                                            {},
                                            void 0,
                                            false,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 108,
                                              columnNumber: 17,
                                            },
                                            this,
                                          ),
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "i",
                                            {},
                                            void 0,
                                            false,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 109,
                                              columnNumber: 17,
                                            },
                                            this,
                                          ),
                                        ],
                                      },
                                      void 0,
                                      true,
                                      {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 106,
                                        columnNumber: 15,
                                      },
                                      this,
                                    ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName: "[project]/app/page.tsx",
                                  lineNumber: 98,
                                  columnNumber: 13,
                                },
                                this,
                              ),
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "section",
                                {
                                  className: "grid content-center gap-5 md:px-12!",
                                  children: [
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "h2",
                                      {
                                        children: register ? "Create an account" : "Welcome back",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15,
                                      },
                                      this,
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "form",
                                      {
                                        className: "grid gap-4",
                                        onSubmit: (event) => {
                                          event.preventDefault();
                                          performAction(
                                            register ? "register" : "login",
                                            Object.fromEntries(new FormData(event.currentTarget)),
                                          );
                                        },
                                        children: [
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "label",
                                            {
                                              children: [
                                                "Username",
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "input",
                                                  {
                                                    name: "name",
                                                    autoComplete: "username",
                                                    required: true,
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 126,
                                                    columnNumber: 19,
                                                  },
                                                  this,
                                                ),
                                              ],
                                            },
                                            void 0,
                                            true,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 124,
                                              columnNumber: 17,
                                            },
                                            this,
                                          ),
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "label",
                                            {
                                              children: [
                                                "Password",
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "input",
                                                  {
                                                    type: "password",
                                                    name: "pass",
                                                    minLength: 6,
                                                    maxLength: 200,
                                                    required: true,
                                                    autoComplete: register
                                                      ? "new-password"
                                                      : "current-password",
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 130,
                                                    columnNumber: 19,
                                                  },
                                                  this,
                                                ),
                                              ],
                                            },
                                            void 0,
                                            true,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 128,
                                              columnNumber: 17,
                                            },
                                            this,
                                          ),
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "button",
                                            {
                                              className: "primary",
                                              disabled: busy,
                                              children: register ? "Create student account" : "Sign in →",
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 139,
                                              columnNumber: 17,
                                            },
                                            this,
                                          ),
                                        ],
                                      },
                                      void 0,
                                      true,
                                      {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 114,
                                        columnNumber: 15,
                                      },
                                      this,
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "button",
                                      {
                                        onClick: () => {
                                          setRegistering(!register);
                                          setErrorMessage("");
                                        },
                                        children: register
                                          ? "Already registered? Sign in"
                                          : "New here? Create account",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 143,
                                        columnNumber: 15,
                                      },
                                      this,
                                    ),
                                    data.demo &&
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "p",
                                        {
                                          children: [
                                            "Try student or teacher with password ",
                                            /*#__PURE__*/ (0,
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                              "jsxDEV"
                                            ])(
                                              "b",
                                              {
                                                children: "lessonhouse",
                                              },
                                              void 0,
                                              false,
                                              {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 153,
                                                columnNumber: 56,
                                              },
                                              this,
                                            ),
                                          ],
                                        },
                                        void 0,
                                        true,
                                        {
                                          fileName: "[project]/app/page.tsx",
                                          lineNumber: 152,
                                          columnNumber: 17,
                                        },
                                        this,
                                      ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName: "[project]/app/page.tsx",
                                  lineNumber: 112,
                                  columnNumber: 13,
                                },
                                this,
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 97,
                            columnNumber: 11,
                          },
                          this,
                        )
                      : room
                        ? /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$Room$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                              "default"
                            ],
                            {
                              slot: room,
                              back: () => setRoom(undefined),
                            },
                            void 0,
                            false,
                            {
                              fileName: "[project]/app/page.tsx",
                              lineNumber: 159,
                              columnNumber: 11,
                            },
                            this,
                          )
                        : /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                              "Fragment"
                            ],
                            {
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "small",
                                  {
                                    children: new Date().toLocaleDateString("en", {
                                      weekday: "long",
                                      month: "long",
                                      day: "numeric",
                                    }),
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 162,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "h1",
                                  {
                                    children: teacher
                                      ? "Teaching schedule"
                                      : admin
                                        ? "Manage lessons"
                                        : "Your lessons",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 169,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                                !admin &&
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$DirectMessages$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "default"
                                    ],
                                    {
                                      contacts: data.people,
                                      teacher: teacher,
                                    },
                                    currentAccount.name,
                                    false,
                                    {
                                      fileName: "[project]/app/page.tsx",
                                      lineNumber: 171,
                                      columnNumber: 15,
                                    },
                                    this,
                                  ),
                                admin &&
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "section",
                                    {
                                      className: "mb-6",
                                      children: [
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "h2",
                                          {
                                            children: "Members",
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 175,
                                            columnNumber: 17,
                                          },
                                          this,
                                        ),
                                        data.people.map((account) =>
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "div",
                                            {
                                              className: "flex justify-between items-center py-1",
                                              children: [
                                                account.name,
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "select",
                                                  {
                                                    disabled: busy || account.name === currentAccount.name,
                                                    value: account.role,
                                                    onChange: (event) =>
                                                      performAction("role", {
                                                        name: account.name,
                                                        role: event.target.value,
                                                      }),
                                                    children: ["student", "teacher", "admin"].map((role) =>
                                                      /*#__PURE__*/ (0,
                                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                        "jsxDEV"
                                                      ])(
                                                        "option",
                                                        {
                                                          children: role,
                                                        },
                                                        role,
                                                        false,
                                                        {
                                                          fileName: "[project]/app/page.tsx",
                                                          lineNumber: 187,
                                                          columnNumber: 25,
                                                        },
                                                        this,
                                                      ),
                                                    ),
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 21,
                                                  },
                                                  this,
                                                ),
                                              ],
                                            },
                                            account.name,
                                            true,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 177,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                        ),
                                      ],
                                    },
                                    void 0,
                                    true,
                                    {
                                      fileName: "[project]/app/page.tsx",
                                      lineNumber: 174,
                                      columnNumber: 15,
                                    },
                                    this,
                                  ),
                                teacher &&
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "section",
                                    {
                                      className: "mb-6",
                                      children: [
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "h2",
                                          {
                                            children: "Publish availability",
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 196,
                                            columnNumber: 17,
                                          },
                                          this,
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "form",
                                          {
                                            className:
                                              "grid gap-3 md:grid-cols-[2fr_2fr_1fr_auto] items-end",
                                            onSubmit: (event) => {
                                              event.preventDefault();
                                              const formData = new FormData(event.currentTarget);
                                              performAction("add", {
                                                title: formData.get("title"),
                                                start: new Date(String(formData.get("start"))).getTime(),
                                                cost: Number(formData.get("cost")),
                                              });
                                            },
                                            children: [
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "label",
                                                {
                                                  children: [
                                                    "Lesson title",
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "input",
                                                      {
                                                        name: "title",
                                                        required: true,
                                                        maxLength: 65,
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 211,
                                                        columnNumber: 21,
                                                      },
                                                      this,
                                                    ),
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName: "[project]/app/page.tsx",
                                                  lineNumber: 209,
                                                  columnNumber: 19,
                                                },
                                                this,
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "label",
                                                {
                                                  children: [
                                                    "Start · 60 minutes",
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "input",
                                                      {
                                                        name: "start",
                                                        type: "datetime-local",
                                                        required: true,
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 215,
                                                        columnNumber: 21,
                                                      },
                                                      this,
                                                    ),
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName: "[project]/app/page.tsx",
                                                  lineNumber: 213,
                                                  columnNumber: 19,
                                                },
                                                this,
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "label",
                                                {
                                                  children: [
                                                    "USD · 0 for free",
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "input",
                                                      {
                                                        name: "cost",
                                                        type: "number",
                                                        min: "0",
                                                        max: "999",
                                                        defaultValue: "40",
                                                        required: true,
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 219,
                                                        columnNumber: 21,
                                                      },
                                                      this,
                                                    ),
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName: "[project]/app/page.tsx",
                                                  lineNumber: 217,
                                                  columnNumber: 19,
                                                },
                                                this,
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "button",
                                                {
                                                  disabled: busy,
                                                  className: "primary",
                                                  children: "+ Add slot",
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName: "[project]/app/page.tsx",
                                                  lineNumber: 221,
                                                  columnNumber: 19,
                                                },
                                                this,
                                              ),
                                            ],
                                          },
                                          void 0,
                                          true,
                                          {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 197,
                                            columnNumber: 17,
                                          },
                                          this,
                                        ),
                                      ],
                                    },
                                    void 0,
                                    true,
                                    {
                                      fileName: "[project]/app/page.tsx",
                                      lineNumber: 195,
                                      columnNumber: 15,
                                    },
                                    this,
                                  ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "section",
                                  {
                                    children: [
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "div",
                                        {
                                          className: "flex items-center justify-between gap-2",
                                          children: [
                                            /*#__PURE__*/ (0,
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                              "jsxDEV"
                                            ])(
                                              "h2",
                                              {
                                                children: days[0].toLocaleDateString("en", {
                                                  month: "long",
                                                  year: "numeric",
                                                }),
                                              },
                                              void 0,
                                              false,
                                              {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 229,
                                                columnNumber: 17,
                                              },
                                              this,
                                            ),
                                            /*#__PURE__*/ (0,
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                              "jsxDEV"
                                            ])(
                                              "div",
                                              {
                                                className: "flex gap-2",
                                                children: [
                                                  /*#__PURE__*/ (0,
                                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                    "jsxDEV"
                                                  ])(
                                                    "button",
                                                    {
                                                      onClick: () => {
                                                        setWeekOffset(0);
                                                        setSelectedDate("");
                                                      },
                                                      children: "All dates",
                                                    },
                                                    void 0,
                                                    false,
                                                    {
                                                      fileName: "[project]/app/page.tsx",
                                                      lineNumber: 236,
                                                      columnNumber: 19,
                                                    },
                                                    this,
                                                  ),
                                                  [-1, 1].map((weekDirection) =>
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "button",
                                                      {
                                                        onClick: () => {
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
                                                        },
                                                        children: weekDirection < 0 ? "‹" : "›",
                                                      },
                                                      weekDirection,
                                                      false,
                                                      {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 245,
                                                        columnNumber: 21,
                                                      },
                                                      this,
                                                    ),
                                                  ),
                                                ],
                                              },
                                              void 0,
                                              true,
                                              {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 235,
                                                columnNumber: 17,
                                              },
                                              this,
                                            ),
                                          ],
                                        },
                                        void 0,
                                        true,
                                        {
                                          fileName: "[project]/app/page.tsx",
                                          lineNumber: 228,
                                          columnNumber: 15,
                                        },
                                        this,
                                      ),
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "div",
                                        {
                                          className: "grid grid-cols-7 gap-1 mt-4",
                                          children: days.map((calendarDate) =>
                                            /*#__PURE__*/ (0,
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                              "jsxDEV"
                                            ])(
                                              "button",
                                              {
                                                className:
                                                  "date " +
                                                  (filter === dateKey(calendarDate) ? "primary" : ""),
                                                onClick: () =>
                                                  setSelectedDate(
                                                    dateKey(calendarDate) === filter
                                                      ? ""
                                                      : dateKey(calendarDate),
                                                  ),
                                                children: [
                                                  calendarDate.toLocaleDateString("en", {
                                                    weekday: "short",
                                                  }),
                                                  /*#__PURE__*/ (0,
                                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                    "jsxDEV"
                                                  ])(
                                                    "strong",
                                                    {
                                                      className: "block text-xl",
                                                      children: calendarDate.getDate(),
                                                    },
                                                    void 0,
                                                    false,
                                                    {
                                                      fileName: "[project]/app/page.tsx",
                                                      lineNumber: 275,
                                                      columnNumber: 21,
                                                    },
                                                    this,
                                                  ),
                                                  slots.some(
                                                    (lesson) =>
                                                      dateKey(new Date(lesson.start)) ===
                                                      dateKey(calendarDate),
                                                  )
                                                    ? "•"
                                                    : " ",
                                                ],
                                              },
                                              dateKey(calendarDate),
                                              true,
                                              {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 267,
                                                columnNumber: 19,
                                              },
                                              this,
                                            ),
                                          ),
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName: "[project]/app/page.tsx",
                                          lineNumber: 265,
                                          columnNumber: 15,
                                        },
                                        this,
                                      ),
                                    ],
                                  },
                                  void 0,
                                  true,
                                  {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "p",
                                  {
                                    children: [
                                      filter || "All dates",
                                      " · ",
                                      Intl.DateTimeFormat().resolvedOptions().timeZone,
                                      " · 60 min per lesson",
                                    ],
                                  },
                                  void 0,
                                  true,
                                  {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 283,
                                    columnNumber: 13,
                                  },
                                  this,
                                ),
                                !slots.some(
                                  (lesson) => !filter || dateKey(new Date(lesson.start)) === filter,
                                ) &&
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "section",
                                    {
                                      children: "No lessons scheduled for this view.",
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName: "[project]/app/page.tsx",
                                      lineNumber: 288,
                                      columnNumber: 15,
                                    },
                                    this,
                                  ),
                                slots
                                  .filter((lesson) => !filter || dateKey(new Date(lesson.start)) === filter)
                                  .map((lesson) =>
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "section",
                                      {
                                        className: "flex flex-wrap gap-5 items-center mb-3",
                                        children: [
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "strong",
                                            {
                                              children: [
                                                new Date(lesson.start).toLocaleDateString("en", {
                                                  month: "short",
                                                  day: "numeric",
                                                }),
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "br",
                                                  {},
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 299,
                                                    columnNumber: 21,
                                                  },
                                                  this,
                                                ),
                                                new Date(lesson.start).toLocaleTimeString([], {
                                                  hour: "2-digit",
                                                  minute: "2-digit",
                                                }),
                                              ],
                                            },
                                            void 0,
                                            true,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 294,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "div",
                                            {
                                              className: "mr-auto",
                                              children: [
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "small",
                                                  {
                                                    children: lesson.paid
                                                      ? lesson.cost === 0
                                                        ? "BOOKED"
                                                        : "PAID"
                                                      : lesson.taken
                                                        ? "RESERVED"
                                                        : "AVAILABLE",
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 306,
                                                    columnNumber: 21,
                                                  },
                                                  this,
                                                ),
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "h2",
                                                  {
                                                    children: lesson.title,
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 315,
                                                    columnNumber: 21,
                                                  },
                                                  this,
                                                ),
                                                "with ",
                                                lesson.teacher,
                                              ],
                                            },
                                            void 0,
                                            true,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 305,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "b",
                                            {
                                              children: lesson.cost === 0 ? "Free" : "$" + lesson.cost,
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName: "[project]/app/page.tsx",
                                              lineNumber: 317,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                          lesson.paid
                                            ? (lesson.mine || currentAccount.name === lesson.teacher) &&
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "button",
                                                {
                                                  className: "primary",
                                                  onClick: () => setRoom(lesson),
                                                  children: "Open room →",
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName: "[project]/app/page.tsx",
                                                  lineNumber: 320,
                                                  columnNumber: 23,
                                                },
                                                this,
                                              )
                                            : teacher || admin
                                              ? !lesson.taken &&
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "button",
                                                  {
                                                    disabled: busy,
                                                    onClick: () =>
                                                      performAction("remove", {
                                                        id: lesson.id,
                                                      }),
                                                    children: "Remove",
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 326,
                                                    columnNumber: 23,
                                                  },
                                                  this,
                                                )
                                              : /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "button",
                                                  {
                                                    className: "primary",
                                                    disabled: busy,
                                                    onClick: () =>
                                                      performAction("book", {
                                                        id: lesson.id,
                                                      }),
                                                    children:
                                                      lesson.cost === 0
                                                        ? "Book free"
                                                        : data.demo
                                                          ? "Simulate payment"
                                                          : lesson.mine
                                                            ? "Resume checkout"
                                                            : "Book & pay",
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 331,
                                                    columnNumber: 21,
                                                  },
                                                  this,
                                                ),
                                        ],
                                      },
                                      lesson.id,
                                      true,
                                      {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 293,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                  ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName: "[project]/app/page.tsx",
                              lineNumber: 161,
                              columnNumber: 11,
                            },
                            this,
                          ),
                ],
              },
              void 0,
              true,
              {
                fileName: "[project]/app/page.tsx",
                lineNumber: 62,
                columnNumber: 7,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "[project]/app/page.tsx",
            lineNumber: 61,
            columnNumber: 5,
          },
          this,
        );
      }
    },
    "[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)",
    (__turbopack_context__, module, exports) => {
      module.exports = __turbopack_context__.r(
        "[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)",
      ).vendored["react-ssr"].ReactJsxDevRuntime;
    },
  ];
})();

//# sourceMappingURL=_111utkzacqkfd._.js.map
