# Love Story Website – Page Description & Steps

## Overview
A simple 4-step, bilingual (English / العربية) website. Users can switch language with **EN | العربية** at the top. Language choice is saved in the browser.

---

## Page 1 – Airport & the decision at 30,000 feet

**Purpose:** Set the scene: you’re at the airport, about to fly, and you’ve turned the trip into a chance for “an unexpected beginning.”

**Content (idea):**
- You’re at the airport, travelling.
- 3-hour flight, two options: sleep or do something a bit smart.
- You decided: instead of travel only changing place, why not also make it a chance for an unexpected beginning?
- So this is a “decision at 30,000 feet.”

**Step for the user:** Read the text, then click **👉 Continue (you can still change your mind 😌)** to go to Page 2.

**Technical:** One “Continue” button; click advances to Page 2.

---

## Page 2 – Sudden decisions

**Purpose:** Light, short transition. Some decisions are sudden; this is one. The trip is long, so you’re turning it into a “simple idea.”

**Content (idea):**
- Some decisions are made suddenly; this is one of them.
- Since the trip is a bit long, let’s see what could come from a simple idea.

**Step for the user:** Read, then click **👉 Next** to go to Page 3.

**Technical:** One “Next” button; click advances to Page 3.

---

## Page 3 – The real question

**Purpose:** The main question: not “the start of something,” not promises, not a big story—just getting to know each other and seeing where it could lead.

**Content (idea):**
- Now the real question: not the start of something, not promises, not a big story.
- Just getting to know each other on the way; we talk and see if the path could lead somewhere nice.
- **Question:** Would you like us to get to know each other and see where it could lead?

**Choices:**
- 😄 Yes  
- 🙂 No  
- 😂 Let me ask mom  

**Step for the user:** Read the question and choose one of the three options.

**Technical:** Three buttons; the chosen value (yes / no / mom) is stored and used on Page 4.

---

## Page 4 – The final touch (after choice)

**Purpose:** One short, playful reply based on the choice. Shown only after an option is picked on Page 3.

**Content by choice:**

| Choice            | Message (idea)                                                                 |
|-------------------|---------------------------------------------------------------------------------|
| **Yes**           | Perfect. Fasten your seatbelt… takeoff has begun ✈️😌                          |
| **No**            | I’ll ask the pilot to make a landing ✌️                                        |
| **Let me ask mom**| Wise answer 😄 Let’s consider it preliminary approval, pending higher management 👩‍👧 |

**Step for the user:** None; they just read the message that matches their answer.

**Technical:** Only the block for the selected choice (yes / no / mom) is shown; the others are hidden.

---

## Flow summary

1. **Page 1** → Continue → **Page 2**  
2. **Page 2** → Next → **Page 3**  
3. **Page 3** → Choose (Yes / No / Let me ask mom) → **Page 4**  
4. **Page 4** shows the corresponding message. No further button; user can change language or re-open the site to go through again.

---

## Files

- **index.html** – All 4 pages (sections), language toggle, text in `data-en` / `data-ar`.
- **styles.css** – Layout, colours, RTL for Arabic, responsive.
- **script.js** – Language switch, next-page navigation, saving choice and showing the right result on Page 4.

To use: open **index.html** in a browser (double-click or run a local server).
