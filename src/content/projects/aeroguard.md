---
title: AeroGuard
summary: A drone-assisted traffic prototype that spots vehicles, adapts a traffic light, flags possible crashes and estimates idling CO₂.
status: Built
tags: [Computer vision, Drones, Hardware, Sustainability]
year: 2026
order: 1
featured: true
award: 1st place, Hack the Ridge 2026 (about 200 participants, 65 projects)
role: Came up with the concept; built and wired the Arduino traffic signal and alarm, wrote its serial firmware, and helped connect the YOLO11 detection pipeline.
video: https://www.youtube.com/embed/wI2W8-XvqP8
links:
  - label: Devpost
    url: https://devpost.com/software/aeroguard-6clr4u
  - label: GitHub
    url: https://github.com/rugved-codes/aeroguard
---

## Problem

In 2025, Peel Region recorded 40,682 motor vehicle collisions, 1,815 personal injury collisions and 20 traffic deaths (Peel Regional Police 2025 Annual Report). A crash also blocks lanes and leaves vehicles idling, burning fuel without moving. We treated road safety and emissions as one connected problem: what if a city could send a temporary eye in the sky to a trouble spot and help the road respond?

## What it does

AeroGuard works in four steps.

- **See:** reads a live drone camera feed, detects cars, motorcycles, buses and trucks, tracks each vehicle between frames and rates congestion.
- **Control:** drives a physical red, yellow and green traffic light, giving longer green time when queues build.
- **Alert:** flags a possible crash when vehicles overlap and suddenly slow, or one stalls. It strobes the red light, sounds a buzzer, saves a snapshot and raises a simulated emergency alert.
- **Measure:** estimates CO₂ from idling vehicles and shows counts, alerts and emissions on a dashboard.

## System design

```
Drone camera → scrcpy → OpenCV → YOLO11 + ByteTrack → decision rules → Arduino + dashboard
```

- **Video:** the drone feed is mirrored to a laptop with scrcpy and captured from the screen.
- **Detection:** a pretrained YOLO11 model identifies vehicle types.
- **Tracking:** ByteTrack gives each vehicle an ID so its movement can be followed.
- **Hardware:** Python sends serial commands to an Arduino UNO R3 with three LEDs and a buzzer.
- **Interface:** a Streamlit dashboard shows the video and live data.

## Electronics

My part of the build. The Arduino UNO R3 drives red, yellow and green LEDs and a piezo buzzer. The firmware is non-blocking, so the lights keep responding to queue changes while also listening for crash commands over serial.

<div class="todo">Add a wiring diagram and a photo of the signal board here.</div>

## The math

Overlap between two vehicle boxes uses Intersection over Union: IoU = area of overlap ÷ area of union. Overlap alone doesn't mean a crash, since vehicles can appear to overlap from the camera's angle, so the rules also look for sudden slowing.

Idling emissions are estimated as CO₂ (kg) ≈ 0.069 × N × t, where N is the number of idling cars and t is idling time in minutes, based on Natural Resources Canada figures. This is an illustration, not a measured result.

## Testing and limitations

We tested by pointing the drone at aerial footage on a screen, not over real roads. Emergency alerts are simulated, and we haven't yet measured detection accuracy or real-world emissions savings. Glare and camera angle made detection from a screen harder than expected.

## Next steps

- Measure detection accuracy and false alerts
- Test on more aerial footage
- Blur faces and licence plates
- Speak with city transportation teams
