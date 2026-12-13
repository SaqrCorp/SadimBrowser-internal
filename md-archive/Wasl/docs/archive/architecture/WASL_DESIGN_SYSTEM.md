# Wasl — Design System Specification#

**Based on:** 31 inspiration images (DeepSeek, Kimi, ChatGPT, Claude, Qwen)  
**Project:** Wasl (وصل) — Saqr Corp  
**Designer:** Karim  
**Date:** May 2026  

---

## Design Principles (From Research)

### What the Images Taught Us:

1. **DeepSeek-style:** Clean, minimal chat bubbles. User messages right-aligned (dark bg), AI left-aligned (white bg). Subtle borders. No clutter.
2. **Kimi-style:** Model selector as a pill/topbar dropdown. Clean, functional. Settings as modal with tabs.
3. **ChatGPT-style:** Suggested prompts as cards (not just chips). Bold title + subtitle format. 3-4 cards max.
4. **Claude-style:** Softer, warmer palette for therapy/sensitive modes. More whitespace. Serif headers.
5. **Qwen-style:** Sidebar with workspaces, folders, search. Right panel for context/memory.

### Wasl's Unique Blend:

- **Warmth** (Claude) + **Functionality** (Kimi) + **Clarity** (ChatGPT) + **Culture** (Arabic-first)
- Not a copy — inspired by the best, built for MENA

---

## Color Palette (Wasl Brand)

### Primary Colors (From `Wasl_Project_Document.md` Section 7)

```css
:root {
  /* Backgrounds */
  --bg-primary: #FAFAF8;        /* Main background - warm off-white */
  --bg-sidebar: #F4F3EE;      /* Sidebar background - warmer */
  --surface: #FFFFFF;           /* Card/panel surfaces */
  
  /* Brand & Accent */
  --accent: #C8955A;            /* Warm amber - buttons, active states */
  --accent-hover: #B5844A;      /* Darker amber for hover */
  --accent-light: #F5E6D3;     /* Light amber for subtle backgrounds */
   
  /* Text */
  --text-primary: #2C2C2A;     /* Dark charcoal - main text */
  --text-secondary: #5A5A58;   /* Medium gray - secondary text */
  --text-muted: #8A8A88;       /* Light gray - placeholders, timestamps */
   
  /* Borders & Dividers */
  --border: #E8E6E1;           /* Very subtle - 0.5px borders */
  --border-strong: #D0CEC4;      /* Slightly stronger for focus */
   
  /* States */
  --success: #4CAF50;            /* Green - success states */
  --warning: #FF9800;            /* Orange - warnings */
  --error: #F44336;              /* Red - errors */
  --info: #2196F3;               /* Blue - info */
   
  /* Special */
  --therapy-bg: #FDF6EE;         /* Soft warm beige for therapy mode */
  --therapy-accent: #E8D5C4;    /* Therapy accent */
  --unfinished-thread: #FFF3E0; /* Amber tint for stale threads */
}
```

### Dark Mode (Auto-generated from above)

```css
[data-theme='dark'] {
  --bg-primary: #1A1A18;        /* Dark warm gray */
  --bg-sidebar: #22221F;      /* Darker sidebar */
  --surface: #2C2C2A;         /* Dark surface */
  --accent: #C8955A;            /* Amber stays same */
  --text-primary: #FAFAF8;     /* Light text */
  --text-secondary: #B0AEA0;   /* Muted light */
  --border: #3A3A38;           /* Dark border */
}
```

---

## Typography (From `another-instru.md`)

### Font Stack

```css
:root {
  /* Headers & Logo */
  --font-heading: 'Lora', 'Times New Roman', serif;
   
  /* UI Text (buttons, labels, body) */
  --font-ui: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
   
  /* Code blocks */
  --font-mono: 'Fira Code', 'Cascadia Code', 'Consolas', monospace;
}
```

### Font Weights (DM Sans — limited to these only)

| Weight | Usage |
|--------|-------|
| **300** (Light) | Large hero text, decorative |
| **400** (Regular) | Body text, message content |
| **500** (Medium) | Buttons, labels, active states |

### Lora (Serif) Usage

| Element | Size | Weight |
|----------|------|--------|
| Logo "وصل" | 28px | 600 |
| Page headers | 24px | 500 |
| Section headers | 18px | 500 |
| Message speaker names | 14px | 500 |

---

## Layout System (3-Column)

### Desktop (>1024px)

```
┌──────────┬──────────────────────────┬──────────┐
│          │                          │          │
│ SIDEBAR │     MAIN CHAT AREA      │ RIGHT    │
│ 240px   │     flex: 1               │ 220px   │
│          │                          │          │
│ - Logo   │  ┌────────────────────┐ │ - Memory │
│ - New    │  │ TopBar:             │   tags     │
│   Chat    │  │ Model selector pill │ │ - Idea    │
│ - Unfin. │  ├────────────────────┤ │   Inbox   │
│   threads │  │ Messages             │ │ - Active  │
│ - Chat    │  │ (scrollable)         │ │   tasks   │
│   history │  │                      │ │          │
│ - User   │  ├────────────────────┤ │          │
│   profile │  │ Input area          │ │          │
│          │  │ (rounded, shadow)     │ │          │
│          │  └────────────────────┘ │          │
└──────────┴──────────────────────────┴──────────┘
```

### Mobile (<768px)

```
┌──────────────────────────────────────┐
│  [Hamburger]  Wasl          [Settings] │
├──────────────────────────────────────┤
│                                          │
│         MAIN CHAT AREA                   │
│         (full width)                       │
│                                          │
│  ┌────────────────────────────┐    │
│  │ Messages (scrollable)         │    │
│  ├────────────────────────────┤    │
│  │ Input area                     │    │
│  └────────────────────────────┘    │
└──────────────────────────────────────┘

SIDEBAR: Slide-in from left (overlay)
RIGHT PANEL: Slide-in from right (overlay)
```

---

## Component Specifications#

### 1. Message Bubbles#

#### User Message#

```css
.user-message {
  background: #2C2C2A;           /* Dark charcoal */
  color: #FAFAF8;              /* Off-white text */
  border-radius: 18px 18px 4px 18px;  /* Softer on bottom-right */
  padding: 12px 16px;
  max-width: 70%;               /* Not full width */
  margin-left: auto;            /* Push to right */
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.6;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}
```

#### Wasl (AI) Message#

```css
.wasl-message {
  background: #FFFFFF;              /* White surface */
  color: #2C2C2A;              /* Dark text */
  border: 1px solid #E8E6E1;     /* Subtle border */
  border-radius: 18px 18px 18px 4px;  /* Softer on bottom-left */
  padding: 12px 16px;
  max-width: 70%;
  margin-right: auto;           /* Push to left */
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.6;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.wasl-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #C8955A;            /* Amber circle */
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Lora', serif;
  font-size: 18px;
  font-weight: 600;             /* The Arabic "و" */
}
```

### 2. Model Selector (Pill in TopBar)#

```css
.model-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px 6px 8px;
  background: #FFFFFF;
  border: 1px solid #E8E6E1;
  border-radius: 999px;           /* Pill shape */
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 13px;
  color: #2C2C2A;
  cursor: pointer;
  transition: all 0.2s;
}

.model-pill:hover {
  border-color: #C8955A;
  box-shadow: 0 2px 8px rgba(200, 149, 90, 0.15);
}

.model-pill .model-icon {
  width: 20px;
  height: 20px;
  border-radius: 4px;
}
```

### 3. Suggested Prompts (Bold Title + Subtitle Cards)#

```css
.suggested-prompt-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: #FFFFFF;
  border: 1px solid #E8E6E1;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  max-width: 280px;
}

.suggested-prompt-card:hover {
  border-color: #C8955A;
  box-shadow: 0 4px 12px rgba(200, 149, 90, 0.12);
  transform: translateY(-2px);
}

.suggested-prompt-card .title {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #2C2C2A;
}

.suggested-prompt-card .subtitle {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 12px;
  color: #8A8A88;
  line-height: 1.4;
}
```

### 4. Input Box#

```css
.input-container {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  padding: 12px 16px;
  background: #FFFFFF;
  border: 1px solid #E8E6E1;
  border-radius: 24px;           /* Rounded */
  box-shadow: 0 4px 16px rgba(0,0,0,0.06);
  max-width: 768px;
  margin: 0 auto;              /* Center */
}

.input-container textarea {
  flex: 1;
  border: none;
  outline: none;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.6;
  resize: none;
  max-height: 200px;
  background: transparent;
}

.input-container .send-button {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #2C2C2A;          /* Dark square */
  color: #FFFFFF;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.input-container .send-button:hover {
  background: #C8955A;          /* Amber on hover */
}
```

### 5. Sidebar#

```css
.sidebar {
  width: 240px;
  height: 100vh;
  background: #F4F3EE;
  border-right: 1px solid #E8E6E1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.sidebar-logo {
  padding: 16px;
  font-family: 'Lora', serif;
  font-size: 28px;
  font-weight: 600;
  color: #C8955A;
}

.sidebar-section-title {
  padding: 8px 16px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #8A8A88;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.sidebar-item:hover {
  background: rgba(200, 149, 90, 0.08);
}

.sidebar-item.active {
  background: rgba(200, 149, 90, 0.15);
  color: #C8955A;
}
```

### 6. Unfinished Threads Widget#

```css
.thread-widget {
  background: #FFFFFF;
  border: 1px solid #E8E6E1;
  border-left: 3px solid #C8955A;
  border-radius: 8px;
  padding: 12px;
  margin: 8px 0;
  cursor: pointer;
  transition: all 0.2s;
}

.thread-widget:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.thread-widget .thread-title {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 13px;
  color: #2C2C2A;
}

.thread-widget .thread-time {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 11px;
  color: #8A8A88;
}

.thread-widget.stale {
  border-left-color: #F4E6D3;  /* Light amber for stale >7 days */
}
```

### 7. Therapy Mode (Distinct UI)#

```css
.therapy-mode {
  background: #FDF6EE;             /* Soft beige */
}

.therapy-mode .wasl-message {
  background: #FFFFFF;
  border-color: #E8D5C4;       /* Therapy accent border */
  border-radius: 24px;           /* More rounded = softer */
}

.therapy-mode .input-container {
  border-color: #E8D5C4;
}

.therapy-banner {
  background: #C8955A;
  color: #FFFFFF;
  padding: 12px 16px;
  text-align: center;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 13px;
}
```

---

## Spacing System#

### 8px Grid#

| Token | Value | Usage |
|--------|-------|-------|
| `--space-1` | 4px | Tight gaps (icon + text) |
| `--space-2` | 8px | Standard gaps, padding |
| `--space-3` | 12px | Component padding |
| `--space-4` | 16px | Section padding |
| `--space-5` | 24px | Large section gaps |
| `--space-6` | 32px | Page margins |
| `--space-7` | 48px | Major sections |

---

## Icon System#

### Wasl Logo (و)

```
- Font: Lora Bold (600)
- Size: 28px (sidebar), 32px (login page)
- Color: #C8955A (accent)
- The Arabic letter "و" (Waw) = "Connection"
```

### UI Icons#

- **Library:** Lucide React (lightweight, clean)
- **Size:** 16px (inline), 20px (buttons), 24px (panels)
- **Stroke width:** 1.5px (matches DM Sans weight)

---

## Accessibility (WCAG AA)#

| Element | Requirement |
|----------|--------------|
| **Text contrast** | 4.5:1 minimum (all text vs background) |
| **Focus indicators** | 2px solid #C8955A, offset 2px |
| **Touch targets** | 44×44px minimum (Material Design) |
| **Font size** | 14px minimum (body), 12px (labels, captions) |
| **Line height** | 1.6 for body text (readability) |
| **aria-live** | `polite` on streaming responses |
| **Keyboard nav** | Tab order: close → input → send |

---

## Animation & Transition#

```css
:root {
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
  --transition-slow: 350ms ease;
}

/* Examples */
.sidebar-item { transition: background var(--transition-fast); }
.suggested-prompt-card { transition: all var(--transition-normal); }
.thread-widget { transition: all var(--transition-normal); }
```

### Key Animations#

| Animation | Duration | Easing | Usage |
|------------|----------|--------|-------|
| **Fade in** | 250ms | ease-out | New messages, banners |
| **Slide down** | 300ms | ease-out | Stitching banner, alerts |
| **Scale up** | 200ms | ease-out | Button press feedback |
| **Slide in (sidebar)** | 300ms | ease-out | Mobile sidebar open |

---

## RTL (Arabic) Layout#

### Auto-Flipping with `[dir="rtl"]`#

```css
[dir="rtl"] .sidebar {
  border-right: none;
  border-left: 1px solid var(--border);
  order: 2;  /* Move sidebar to right */
}

[dir="rtl"] .user-message {
  margin-left: 0;
  margin-right: auto;
  border-radius: 18px 18px 4px 18px;  /* Flip radius */
}

[dir="rtl"] .wasl-message {
  margin-right: 0;
  margin-left: auto;
  border-radius: 18px 18px 18px 4px;  /* Flip radius */
}

[dir="rtl"] .input-container {
  flex-direction: row-reverse;  /* Icons on left in RTL */
}
```

### Testing Checklist#

- [ ] Arabic text renders correctly (Lora for headers, DM Sans for UI)
- [ ] Layout flips when `[dir="rtl"]` is set
- [ ] Text alignment correct (right-aligned for Arabic)
- [ ] Timestamps and metadata position correct
- [ ] Scroll direction correct (pull-to-refresh from right in RTL)

---

## Component Hierarchy (React)#

```
AppLayout
├── Sidebar (240px)
│   ├── Logo ("وصل" in Lora)
│   ├── NewChatButton
│   ├── UnfinishedThreadsWidget
│   │   ├── ThreadItem (stale indicator)
│   │   └── ThreadItem (active)
│   ├── ConversationList
│   │   └── ConversationItem (active/hover states)
│   └── UserProfile (avatar, name, settings link)
│
├── MainChat (flex: 1)
│   ├── TopBar
│   │   ├── ModelPill (clicable dropdown)
│   │   ├── MemoryToggle (on/off)
│   │   └── ThemeToggle (light/dark)
│   ├── MessageList (scrollable)
│   │   ├── WelcomeScreen
│   │   │   ├── SuggestedPromptCard (×3-4)
│   │   │   │   ├── Title (bold)
│   │   │   │   └── Subtitle (muted)
│   │   │   └── [More prompts button]
│   │   ├── UserMessageBubble
│   │   ├── WaslMessageBubble
│   │   │   ├── Avatar ("و")
│   │   │   ├── MessageContent (markdown)
│   │   │   ├── MessageActions (thumbs, copy, edit)
│   │   │   └── StreamingCursor
│   │   └── DateDivider
│   ├── StitchingBanner (amber, slide-down)
│   │   ├── BannerText ("You were working on X...")
│   │   ├── ContinueButton
│   │   └── DismissButton
│   └── MessageInput
│       ├── AttachmentButton
│       ├── IdeaCaptureButton (+)
│       ├── TextArea (auto-resize)
│       ├── StopButton (during streaming)
│       └── SendButton (dark square)
│
└── RightPanel (220px)
    ├── MemoryTags (active memory indicators)
    ├── IdeaInboxPanel
    │   ├── IdeaItem (processed/unprocessed)
    │   └── OrganizeButton
    └── ActiveIntegrations (Notion, Drive icons)
```

---

## Implementation Checklist (Phase C)#

- [ ] Install fonts: Lora (Google Fonts) + DM Sans (Google Fonts)
- [ ] Set up CSS custom properties (`:root` and `[data-theme='dark']`)
- [ ] Build Sidebar component (240px, `#F4F3EE`)
- [ ] Build MessageBubble components (user: `#2C2C2A`, Wasl: `#FFFFFF`)
- [ ] Build ModelPill (topbar dropdown)
- [ ] Build SuggestedPromptCard (bold title + subtitle)
- [ ] Build MessageInput (rounded, `#FFFFFF`, shadow)
- [ ] Build UnfinishedThreadsWidget (sidebar)
- [ ] Build StitchingBanner (amber `#FDF6EE`)
- [ ] Implement RTL flip (`[dir="rtl"]` CSS)
- [ ] Implement dark mode (`next-themes`)
- [ ] Build Therapy mode layout (softer, `#FDF6EE`)
- [ ] Accessibility audit (WCAG AA)
- [ ] Mobile responsive (sidebar collapse, bottom nav)

---

*Document prepared by Saqr Corp — Design Division*  
*Version: 1.0 | May 2026*  
*Next review: After Phase C completion (Weeks 4-5)*
