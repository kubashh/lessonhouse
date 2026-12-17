import { useEffect, useRef, useState } from "react";
import { api, type Slot } from "./client";

type Message = { author: string; body: string; stamp: number };
type Signal = { seq: number; body: string };

export default function Room({ slot, back }: { slot: Slot; back: () => void }) {
  const id = slot.id,
    teacher = !slot.mine;
  const local = useRef<HTMLVideoElement>(null),
    remote = useRef<HTMLVideoElement>(null);
  const [messages, setMessages] = useState<Message[]>([]),
    [live, setLive] = useState(false),
    [joined, setJoined] = useState(false),
    [status, setStatus] = useState("Camera off"),
    [microphoneEnabled, setMicrophoneEnabled] = useState(true),
    [cameraEnabled, setCameraEnabled] = useState(true),
    [recording, setRecording] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);
  function stopRecording() {
    if (recorder.current?.state === "recording") recorder.current.stop();
  }
  function startRecording() {
    if (!confirm("Have both participants agreed to recording? The video will download to this device."))
      return;
    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = 480;
    const drawingContext = canvas.getContext("2d")!,
      audio = new AudioContext(),
      mix = audio.createMediaStreamDestination();
    const videos = [local.current!, remote.current!];
    for (const videoElement of videos) {
      if (!videoElement.srcObject) {
        audio.close();
        alert("Wait for both participants");
        return;
      }
      audio.createMediaStreamSource(videoElement.srcObject as MediaStream).connect(mix);
    }
    const timer = setInterval(() => {
      drawingContext.fillStyle = "#101820";
      drawingContext.fillRect(0, 0, 1280, 480);
      videos.forEach((videoElement, index) => {
        if (videoElement.readyState >= 2) drawingContext.drawImage(videoElement, index * 640, 0, 640, 480);
      });
    }, 50);
    const stream = canvas.captureStream(20);
    stream.addTrack(mix.stream.getAudioTracks()[0]);
    const mediaRecorder = (recorder.current = new MediaRecorder(stream)),
      parts: Blob[] = [];
    mediaRecorder.ondataavailable = (event) => parts.push(event.data);
    mediaRecorder.onstop = () => {
      clearInterval(timer);
      audio.close();
      stream.getTracks().forEach((track) => track.stop());
      setRecording(false);
      const downloadLink = document.createElement("a");
      downloadLink.href = URL.createObjectURL(new Blob(parts, { type: mediaRecorder.mimeType }));
      downloadLink.download = "lesson-" + id + (mediaRecorder.mimeType.includes("mp4") ? ".mp4" : ".webm");
      downloadLink.click();
      setTimeout(() => URL.revokeObjectURL(downloadLink.href), 60000);
    };
    mediaRecorder.start(1000);
    setRecording(true);
  }
  useEffect(() => {
    let closed = false,
      after = 0,
      stream: MediaStream | undefined,
      peerConnection: RTCPeerConnection | undefined,
      timer: number,
      peer = "",
      call = "";
    const self = crypto.randomUUID();
    const send = (data: object) => api("signal", { id, data: { from: self, ...data } });
    function connect(ice: RTCIceServer[]) {
      peerConnection?.close();
      const connection = (peerConnection = new RTCPeerConnection({ iceServers: ice }));
      stream!.getTracks().forEach((track) => connection.addTrack(track, stream!));
      const key = call,
        target = peer;
      const pending: RTCIceCandidate[] = [];
      let sent = false;
      const announce = async (data: object) => {
        await send(data);
        sent = true;
        for (const candidate of pending) await send({ to: target, call: key, candidate });
      };
      connection.onicecandidate = (event) => {
        if (event.candidate && !sent) {
          pending.push(event.candidate);
          return;
        }
        if (event.candidate)
          send({ to: target, call: key, candidate: event.candidate }).catch(() =>
            setStatus("Connection interrupted"),
          );
      };
      connection.ontrack = (event) => {
        if (remote.current) remote.current.srcObject = event.streams[0];
      };
      connection.onconnectionstatechange = () => {
        if (peerConnection === connection) setStatus(connection.connectionState);
      };
      return Object.assign(connection, { announce });
    }
    async function pollRoom() {
      try {
        const room = await api("room", { id, after });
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
          local.current!.srcObject = stream;
          setStatus("Waiting for your partner…");
          await send({ type: teacher ? "hello" : "ready" });
        } else
          for (const signal of room.signals as Signal[]) {
            after = signal.seq;
            if (!stream || closed) continue;
            const signalData = JSON.parse(signal.body);
            if (signalData.to && signalData.to !== self) continue;
            if (signalData.type === "hello" && !teacher) await send({ type: "ready", to: signalData.from });
            if (signalData.type === "ready" && teacher && (peer !== signalData.from || !peerConnection)) {
              peer = signalData.from;
              call = crypto.randomUUID();
              const connection = connect(room.ice);
              await connection.setLocalDescription(await connection.createOffer());
              await connection.announce({ to: peer, call, offer: connection.localDescription });
            } else if (signalData.offer && !teacher) {
              peer = signalData.from;
              call = signalData.call;
              const connection = connect(room.ice);
              await connection.setRemoteDescription(signalData.offer);
              await connection.setLocalDescription(await connection.createAnswer());
              await connection.announce({ to: peer, call, answer: connection.localDescription });
            } else if (peerConnection && call === signalData.call && peer === signalData.from) {
              if (signalData.answer) await peerConnection.setRemoteDescription(signalData.answer);
              if (signalData.candidate) {
                if (peerConnection.remoteDescription)
                  await peerConnection.addIceCandidate(signalData.candidate);
                else queued.push(signalData);
              }
              if (peerConnection.remoteDescription)
                while (queued.length) {
                  const queuedCandidate = queued.shift()!;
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
    const queued: { call: string; candidate: RTCIceCandidateInit }[] = [];
    pollRoom();
    return () => {
      closed = true;
      clearTimeout(timer);
      stopRecording();
      peerConnection?.close();
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [joined, id, teacher]);
  function toggleMediaTrack(video: boolean) {
    const localStream = local.current?.srcObject as MediaStream;
    if (!localStream) return;
    if (video) setCameraEnabled((localStream.getVideoTracks()[0].enabled = !cameraEnabled));
    else setMicrophoneEnabled((localStream.getAudioTracks()[0].enabled = !microphoneEnabled));
  }
  const transcript = messages
    .map(
      (message) => new Date(message.stamp).toLocaleString() + " · " + message.author + ": " + message.body,
    )
    .join("\n");
  return (
    <>
      <button onClick={back}>← Schedule</button>
      <h1>{slot.title}</h1>
      <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <section>
          <div className="relative bg-slate-950 rounded-2xl overflow-hidden">
            <video className="aspect-video w-full" ref={remote} autoPlay playsInline />
            <video
              className="absolute w-1/4 bottom-4 right-4 rounded-xl"
              ref={local}
              muted
              autoPlay
              playsInline
            />
          </div>
          <p>{live ? status : "Video opens 10 minutes before class and closes after 60 minutes."}</p>
          <div className="flex flex-wrap gap-2">
            {joined ? (
              <>
                <button onClick={() => toggleMediaTrack(false)}>
                  {microphoneEnabled ? "Mute" : "Unmute"}
                </button>
                <button onClick={() => toggleMediaTrack(true)}>
                  {cameraEnabled ? "Hide video" : "Show video"}
                </button>
                <button onClick={recording ? stopRecording : startRecording}>
                  {recording ? "Stop & save" : "Record"}
                </button>
                <button onClick={() => setJoined(false)}>Leave call</button>
              </>
            ) : (
              <button
                className="primary"
                disabled={!live}
                onClick={() => {
                  setMicrophoneEnabled(true);
                  setCameraEnabled(true);
                  setJoined(true);
                }}
              >
                Join video
              </button>
            )}
          </div>
        </section>
        <section>
          <div className="flex justify-between items-center">
            <b>Lesson chat</b>
            <a download="chat.txt" href={"data:text/plain;charset=utf-8," + encodeURIComponent(transcript)}>
              Save .txt ↓
            </a>
          </div>
          <div className="h-72 overflow-auto flex flex-col-reverse my-4">
            {messages
              .slice()
              .reverse()
              .map((message, index) => (
                <div className="py-2 wrap-anywhere" key={index}>
                  <strong>{message.author}</strong> · {new Date(message.stamp).toLocaleTimeString()}
                  <br />
                  {message.body}
                </div>
              ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={async (event) => {
              event.preventDefault();
              const messageForm = event.currentTarget;
              try {
                await api("send", { id, body: new FormData(messageForm).get("message") });
                messageForm.reset();
              } catch (caughtError) {
                alert(caughtError);
              }
            }}
          >
            <input name="message" required maxLength={2000} placeholder="Write a message…" />
            <button className="primary">Send</button>
          </form>
        </section>
      </div>
    </>
  );
}
