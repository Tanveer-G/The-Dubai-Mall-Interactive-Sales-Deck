# Asset Videos

Place video assets here. CDN fallbacks are configured in each component.

| Filename | Section | Description |
|---|---|---|
| `asset-1-1.mp4` | §1 Hero | Aerial Downtown Dubai — blue hour cinematic |
| `asset-2-1v.mp4` | §2 Why | Mall facade sunset→night timelapse |
| `asset-6-1.mp4` | §6 Attractions | Aquarium tunnel slow-motion |

All videos use `muted loop playsInline preload="metadata"` and only
play when ≥20% in viewport via IntersectionObserver.
