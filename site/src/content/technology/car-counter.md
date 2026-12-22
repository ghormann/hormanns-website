---
title: "Counting Cars"
description: "Cameras and AI object detection count the cars parked to watch the show, powering live and historical traffic stats."
heroImage: /images/car_counter_night.jpg
heroImageAlt: "Night camera view over the lit front yard and driveway, with 15 cars along the street outlined in red detection boxes"
order: 7.5
navGroup: 2
videos: []
photos:
  - src: "images/car_counter_detection.jpg"
    caption: "A stationary truck detected (red) with ignore regions (blue) - Sep 2026"
  - src: "images/car_counter_tunnel.jpg"
    caption: "The second camera, by the light tunnel, covers a different stretch of the street: 6 parked cars counted - December 21, 2026"
  - src: "images/car_counter_max_cars.png"
    caption: "Max cars viewing over the last hour, 8 hours, 24 hours, and season on vote-now.org - December 22, 2026"
  - src: "images/car_counter_stats.png"
    caption: "Live car estimate in the vote-now.org statistics summary"
  - src: "images/car_counter_night.jpg"
    caption: "The garage camera on a busy night: 15 parked cars detected (red) - December 20, 2026"
showLiveCarCount: true
sectionSidebars:
  - heading: "How it Works"
    photoIndices: [0, 1, 2, 3]
    maxPhotos: 4
---

In [2026](/christmas/2026/), we added a car counter to the display. We had always been curious about how many people were actually watching and what the traffic patterns looked like across a night and across the season. Just as importantly, we wanted to give people planning a visit some idea of how busy we are before they get in the car. The live count is shown on our [home page](/) and [Plan Your Visit](/christmas/visit/) page so visitors can check traffic before driving over, and a summary is on [vote-now.org](https://vote-now.org) along with the other show stats.

## How it Works

Two security cameras watch different sections of the street in front of the house. Each camera has its own instance of the car counter, running as a separate pod in our home [k3s](https://k3s.io/) cluster.

1. Each pod reads the camera's video stream over RTSPS and processes one frame about every 8 seconds. The rest of the frames are read and thrown away so the stream never falls behind. Only the street is checked: each camera has scan regions drawn to follow the road, so cars parked in driveways aren't counted.
2. Each frame goes through [YOLOv8](https://docs.ultralytics.com/models/yolov8/), an AI object detection model that finds cars, trucks, and buses in the image. We use the extra-large version of the model because the smaller ones weren't reliable enough at night. The garage camera covers a cross street far from the house, so its frames are analyzed at twice the usual resolution to pick up those distant cars. It all runs on regular CPUs, so no GPU is needed.
3. After dark, frames are brightened and sharpened before detection. Dark color frames and black-and-white infrared frames each get their own contrast boost ([CLAHE](https://en.wikipedia.org/wiki/Adaptive_histogram_equalization)). The counter checks each frame's brightness, so there is no time-of-day schedule to maintain.
4. When the count changes, the pod publishes an MQTT message with the camera name and the new count, and sends a heartbeat every few seconds even when nothing changes. If the camera stream drops, it publishes a "disconnected" status so a missing camera never looks like an empty street.
5. The [vote-now.org](https://vote-now.org) server listens for these messages and adds up the cameras to get the live total shown there and on this website. At the same time, the [ChristmasStats](https://github.com/ghormann/ChristmasStats) server records every count in its database along with the votes, names, and songs it already tracks. The vote-now.org statistics page uses that history to show the most cars seen in the last hour, 8 hours, 24 hours, and so far this year.
6. For deeper analysis, the full history is available in Grafana. There we can compare nights, see how quickly traffic builds after the show starts, and see what the weather does to attendance.

When the count changes, the counter also saves an annotated screenshot (like the one here) to shared storage in the cluster, at most once every 30 seconds. A small image viewer lets us browse them by camera and date to check what the counter actually saw.

## Dealing with False Positives

Object detection isn't perfect. A counter that just counted every car it saw would have been wrong in several ways:

- **Passing traffic.** A car driving down the street is still a car, but it isn't watching the show. To fix this, a vehicle only counts once it has been seen in the same spot in two scans in a row, about 8 seconds apart. The counter matches each car's detection box from one scan to the next by how much the boxes overlap. If a car moves, its timer starts over.
- **Things that aren't cars.** Parts of the frame, like the lawn, trees, and the edge of a neighbor's yard, sometimes produce phantom detections, especially at night. Each camera has "exclude" regions (the blue areas in the photo), drawn as polygons that follow the curb and yard lines. A detection that falls almost entirely inside the exclude regions is ignored, even if it straddles two of them.
- **Night and infrared.** Detection confidence drops a lot in the dark. We use a lower confidence threshold than normal and brighten frames before detection to make up for it. This lets through some of the false positives described above, and the stationary check and exclude regions catch most of them.

It still isn't perfect, so treat the numbers as a good estimate rather than an exact count. It is accurate enough to show when the street is quiet and when it's packed.

## Running in Kubernetes

The counter is built to run as a well-behaved Kubernetes service:

- Each camera's settings (stream URL, scan and exclude regions, thresholds) are in its own ConfigMap. MQTT credentials are in a shared Secret.
- Liveness and readiness probes restart a pod automatically if it stops processing frames.
- On shutdown, the pod sends any MQTT messages still waiting and publishes a final "shutdown" status.
- [Prometheus](https://prometheus.io/) metrics track processing time per frame, stream and MQTT connection health, and reconnects, so we know right away if a camera goes offline.

## Source Code

- [Car Counter](https://github.com/ghormann/car-counter)
- [Stats Tracker](https://github.com/ghormann/ChristmasStats)
