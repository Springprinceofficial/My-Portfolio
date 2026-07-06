# Image slots

Drop files into this folder using these exact names and they'll appear on the
site automatically — no code changes needed.

| Filename                              | Where it shows              | Recommended size / ratio     |
|----------------------------------------|------------------------------|-------------------------------|
| `profile.jpg`                          | About section, portrait      | Square, min 800×800px         |
| `project-forgetless.jpg`               | Featured project (ForgetLess)| 4:3, min 1600×1200px          |
| `project-subscription-reminder.jpg`    | AI Subscription Reminder card| 16:10, min 1600×1000px        |
| `project-content-detector.jpg`         | AI Content Detector card     | 16:10, min 1600×1000px        |
| `project-food-waste.jpg`               | Food Waste Platform card     | 16:10, min 1600×1000px        |
| `project-medical-assistant.jpg`        | Medical Symptom Assistant card| 16:10, min 1600×1000px       |

## Notes

- `.jpg` or `.png` both work — just keep the filename (without extension changes)
  or tell me the extension you used and I'll update the reference.
- Until a file is added, each slot gracefully shows a designed placeholder
  (gradient tint or initials) instead of a broken image icon.
- Images are cropped with `object-fit: cover`, so center your subject —
  edges may get trimmed on very wide or very narrow screens.
- For the profile photo: a plain, well-lit headshot works best. It's shown in
  soft grayscale by default and shifts to full color on hover.
