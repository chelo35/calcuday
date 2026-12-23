---
title: Video Bitrate & File Size Calculator (4K/1080p) | CalcuDay
description: Calculate video file size per minute or hour from bitrate, upload time, and storage for 4K, 1080p, H.264, H.265, streaming & ProRes. Free & instant.
h1: Video & Podcast Bitrate Storage Calculator
lead: Bitrate decides everything that follows: how big each file is, how long the upload takes, how fast your drive or cloud bucket fills and how much traffic your audience pulls.
---
## how | How to use it
1. Choose a format preset such as a YouTube 1080p upload or an MP3 podcast, or enter the video and audio bitrates from your encoder or camera settings.
2. Add the length of one file, how many you publish per month and how often each is played or downloaded.
3. Enter your upload speed and how long you keep the files. The cards show size, upload time, the final library and the monthly delivery traffic.

## formula | The bitrate formula
Bitrate is data per second, so size is bitrate multiplied by time. Network speeds use bits, storage uses bytes, and one byte has eight bits:

```
total bitrate (Mbps) = video Mbps + audio kbps ÷ 1000
file size (GB)       = total Mbps × seconds ÷ 8 ÷ 1000 × 1.01
upload time (s)      = file size (GB) × 8000 ÷ upload Mbps
library (GB)         = file size × files per month × months
traffic (GB/month)   = file size × files × plays per file
```

The 1% term covers container overhead (MP4, MOV, MP3 headers and indexes). Sizes use decimal units, as drive makers and cloud providers do: 1 GB = 1,000 MB.

## example | Example: a channel with eight uploads a month
A creator uploads **8 videos a month**, each **20 minutes** long, at the 1080p setting of **12 Mbps video plus 384 kbps audio**. Each file weighs **1.88 GB**, or 5.63 GB per hour of footage.

On a **20 Mbps** upload line, each file takes about **13 minutes** to send. Keeping the masters for a year adds 15 GB a month and ends at **180 GB**. If every video gets 2,000 plays and you served them yourself, delivery would be **30 TB a month**; that is why platforms re-encode to lower bitrates for viewers.

Switching to 4K at 45 Mbps makes each file 6.9 GB and the yearly archive 660 GB. A one-hour audio podcast at 128 kbps, by contrast, is only 58 MB.

### Quick file size & 500 MB duration table (video only, +1 % container)
| Preset | Bitrate | MB / minute | GB / hour | 500 MB holds |
| --- | --- | --- | --- | --- |
| 1080p streaming | 6 Mbps | 45 MB | 2.73 GB | ~11.0 min |
| 1080p recording | 12 Mbps | 91 MB | 5.45 GB | ~5.5 min |
| 4K 30 fps | 25 Mbps | 189 MB | 11.36 GB | ~2.6 min |
| 4K YouTube | 45 Mbps | 341 MB | 20.45 GB | ~1.5 min |

## tips | Tips for bitrate and storage
- Upload at the platform’s recommended bitrate or a little above it; it re-encodes anyway, so a huge master only slows your upload.
- Use H.265 or AV1 for archives. At equal quality they need roughly 30–50% less bitrate than H.264.
- Speech podcasts sound clean at 96–128 kbps in MP3 or 64 kbps in AAC mono; music needs more.
- Building an AI transcription or video summarization workflow? Check cloud hardware needs in the [GPU VRAM calculator](/gpu-vram-calculator-llm/) and API pricing in the [LLM token cost calculator](/llm-token-api-cost-calculator/).

## faq | Bitrate questions
### Why is my file a different size than calculated?
Most encoders use variable bitrate, so busy scenes get more data and still scenes less. The calculator assumes the average bitrate you entered.

### What is the difference between Mbps and MB/s?
Mbps is megabits per second, MB/s is megabytes per second. Divide Mbps by eight: a 100 Mbps connection moves about 12.5 MB per second.

### How do I find a video’s bitrate?
Divide the file size by its length, or check the encoder settings. Media players such as VLC also show it under media information.

### Does the upload time include slow-downs?
No. It assumes your full line speed. Wi-Fi, other devices and server limits often add 10–30%.

### How big is 1 minute or 1 hour of 4K video?
At a typical YouTube 4K bitrate of 45 Mbps, 1 minute of video is roughly 340 MB and 1 hour is about 20.5 GB (including audio and container overhead). High-efficiency H.265 or AV1 cuts that roughly in half.

### How long is a 500 MB video file?
It depends on bitrate: at **6 Mbps** (1080p stream) 500 MB lasts about **11 minutes**, at **12 Mbps** (1080p recording) about **5.5 minutes**, and at **45 Mbps** (4K YouTube) roughly **1.5 minutes**.

### Does H.265 or AV1 use less storage than H.264?
Yes. At equal visual quality, H.265 (HEVC) and AV1 typically need roughly **30–50 % less bitrate** than H.264, cutting both storage size and upload time.

### What bitrate should I choose for recording vs. live streaming?
For **live streaming** on YouTube or Twitch, keep 1080p around **4.5–6 Mbps** so viewers and your upload line stay stable. For **local recording** you plan to edit later, use a higher bitrate (such as **12–25 Mbps** for 1080p or **45 Mbps** for 4K) to preserve detail.
