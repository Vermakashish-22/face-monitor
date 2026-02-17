from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import threading
import time
import cv2
from deepface import DeepFace
import winsound
import pyttsx3
from fastapi.responses import StreamingResponse
app = FastAPI()
app.add_middleware(
     CORSMiddleware,
     allow_origins=["*"],
     allow_methods=["*"],
     allow_headers=["*"],
)

@app.get("/api/status")
def get_status():
    return {
        "camera": "online",
        "gpu_usage": 59,
        "connected": True,
        "detected_today": 142,
        "active_zones": 3,
        "accuracy": 98.6,
        "processing_ms": 24,
    }

@app.get("/api/detections")
def get_detections():
    return [
        {"id": "DET-001", "time": "19:35:12", "confidence": "97.2%"},
        {"id": "DET-002", "time": "19:33:45", "confidence": "94.8%"},
        {"id": "DET-003", "time": "19:30:22", "confidence": "99.1%"},
    ]
def generate_frames():
    cap = cv2.VideoCapture(0)
    while True:
        ret, frame = cap.read()
        if not ret:
            break
        _, buffer = cv2.imencode(".jpg", frame)
        yield (b"--frame\r\n"
               b"Content-Type: image/jpeg\r\n\r\n" + buffer.tobytes() + b"\r\n")
@app.get("/api/camera/stream")
def video_feed():
    return StreamingResponse(generate_frames(), media_type="multipart/x-mixed-replace; boundary=frame")


# engine = pyttsx3.init()
# engine.setProperty('rate', 150)
# engine.setProperty('volume', 1.0)

# def speak_alert(text):
#     def run_voice():
#         engine.say(text)
#         engine.runAndWait()

#     voice_thread = threading.Thread(target=run_voice)
#     voice_thread.daemon = True
#     voice_thread.start()


# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )


# monitor_state = {
#     "status": "Idle",
#     "emotion": "Neutral",
#     "focus_score": 0,
#     "posture": "Unknown"
# }

# last_reported_status = None
# last_face_time = time.time()
# relax_threshold = 5
# distract_count = 0
# alert_active = False   


# cap = cv2.VideoCapture(0)

# face_cascade = cv2.CascadeClassifier(
#     cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
# )


# def detect_attention(frame, faces):
#     h, w, _ = frame.shape

#     if len(faces) == 0:
#         return "Idle"

#     (x, y, fw, fh) = faces[0]

#     face_center_x = x + fw // 2
#     face_center_y = y + fh // 2

#     if face_center_x < w * 0.3:
#         return "Distracted Left"
#     elif face_center_x > w * 0.7:
#         return "Distracted Right"

#     if face_center_y > h * 0.65:
#         return "Phone Usage"

#     return "Working"



# def draw_ai_overlay(frame, state, alert):
#     cv2.putText(frame, f"Emotion : {state['emotion']}", (20,30),
#                 cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0,255,255), 2)

#     cv2.putText(frame, f"Status  : {state['status']}", (20,60),
#                 cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0,255,0), 2)

#     cv2.putText(frame, f"Focus Score : {state['focus_score']}", (20,90),
#                 cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255,255,0), 2)

#     if alert:
#         cv2.putText(frame, "PLEASE FOCUS!", (50,150),
#                     cv2.FONT_HERSHEY_SIMPLEX, 1.2, (0,0,255), 3)



# def play_focus_alert():
#     winsound.Beep(1000,500)



# def monitoring_loop():
#     global cap, last_face_time, last_reported_status
#     global distract_count, alert_active

#     if not cap.isOpened():
#         print("Camera not opened")
#         return

#     print("Monitoring loop started")

#     while True:
#         ret, frame = cap.read()
#         if not ret:
#             continue

#         gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

#         faces = face_cascade.detectMultiScale(gray,1.3,5)

#         attention_state = detect_attention(frame, faces)

       
#         emotion = "Neutral"
#         if len(faces) > 0:
#             try:
#                 analysis = DeepFace.analyze(frame,
#                                             actions=["emotion"],
#                                             enforce_detection=False)
#                 emotion = analysis[0]["dominant_emotion"]
#             except:
#                 emotion = "Neutral"

#         monitor_state["emotion"] = emotion

#         current_time = time.time()

#         if len(faces) > 0:
#             monitor_state["status"] = attention_state
#             monitor_state["focus_score"] = 80
#             last_face_time = current_time
#         else:
#             monitor_state["status"] = "Idle"
#             monitor_state["focus_score"] = 20

#         monitor_state["posture"] = "Unknown"

        
#         current_status = monitor_state["status"]

#         if current_status != last_reported_status:
#             print("Behaviour Changed →", monitor_state)

#             if "Distracted" in current_status:
#                 distract_count += 1
#                 print(f"⚠ Distracted Count: {distract_count}")

#                 if distract_count >= 3:
#                     print("🔊 Please focus!")
#                     play_focus_alert()
#                     speak_alert("Please focus on your work")
#                     alert_active = True
#                     distract_count = 0

#             last_reported_status = current_status

       
#         for (x,y,w,h) in faces:
#             cv2.rectangle(frame,(x,y),(x+w,y+h),(0,255,0),2)

       
#         draw_ai_overlay(frame, monitor_state, alert_active)

#         cv2.imshow("Monitoring Camera", frame)

#         if cv2.waitKey(1) & 0xFF == ord('q'):
#             break

#         time.sleep(0.03)

#     cap.release()
#     cv2.destroyAllWindows()



# @app.on_event("startup")
# def start_monitoring():
#     print("Starting monitoring thread...")
#     thread = threading.Thread(target=monitoring_loop)
#     thread.daemon = True
#     thread.start()

# @app.get("/")
# def home():
#     return {"message":"Backend is running"}

# @app.get("/status")
# def get_status():
#     return monitor_state
