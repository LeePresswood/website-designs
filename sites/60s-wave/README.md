# Project Readme: The "Retro-Modern Panel" Blog Design

This document outlines the design system, layout, color palette, and responsive behavior for the "Retro-Modern Panel" blog design.

## 1. Core Concept & Inspiration

This design combines two distinct aesthetics:

-   **1960s Mid-Century Modern:** A sophisticated, nostalgic color palette (Deep Teal, Marigold, Rust, Avocado).
-   **2010s-Era Blogs:** A bold, "stripe" based layout where full-width blocks of color are used to denote new sections of the page.

The result is a highly visual, immersive, single-column design that guides the user through a "story" of content panels.

## 2. Color Palette

The palette is built on a primary dark base, a soft neutral for text, and a set of distinct, bold accent colors for the "bright" panels.

| Role           | Name          | Hex       | Usage                                                             |
| :------------- | :------------ | :-------- | :---------------------------------------------------------------- |
| **Dark Base**  | Deep Teal     | `#335c67` | The primary background for all "dark" panels and the site footer. |
| **Light Text** | Vintage Cream | `#F0EFEB` | All text that appears on the `Deep Teal` background.              |
| **Dark Text**  | Charcoal      | `#223c44` | All text that appears on _any_ of the bright accent backgrounds.  |
| **Accent 1**   | Marigold      | `#ffb703` | Primary "bright" background.                                      |
| **Accent 2**   | Rust Orange   | `#D95525` | Secondary "bright" background.                                    |
| **Accent 3**   | Avocado Green | `#9CB380` | Tertiary "bright" background.                                     |

## 3. Page Structure & Layout

The page is built as a series of alternating "dark" and "bright" full-width panels.

### The Panel System

On desktop, each panel is a "chapter" that should take up a significant portion of the screen to create an immersive, focused feel.

-   **Height:** Each panel (both dark and bright) must have a `min-height: 70vh` (70% of the viewport height).
-   **Padding:** All content within a panel must have generous internal padding on all sides.
-   **Vertical Centering:** The 2-column content block _within_ each panel should be vertically centered to create a balanced, professional look.

---

### Building Block A: The "Dark" Panel

This is the default, "relief" block.

-   **Background:** `Deep Teal` (`#335c67`)
-   **Text Color:** `Vintage Cream` (`#F0EFEB`)
-   **Desktop Layout:** 2 Columns (`[Image]` | `[Text]`)
-   **Mobile Layout:** 1 Column, Stacked (`[Image]` / `[Text]`)

### Building Block B: The "Bright" Panel

This is the accent, "break-up" block.

-   **Background:** Rotated Accent (`Marigold`, `Rust`, or `Avocado`)
-   **Text Color:** `Charcoal` (`#223c44`)
-   **Desktop Layout:** 2 Columns, Flipped (`[Text]` | `[Image]`)
-   **Mobile Layout:** 1 Column, Stacked (`[Image]` / `[Text]`)

---

## 4. Responsive Behavior (Mobile)

The dramatic `70vh` horizontal layout **must** adapt on narrow screens to be user-friendly.

-   **Remove Viewport Height:** On mobile, the `min-height: 70vh` rule is removed. Panel height becomes `height: auto`, determined by the content.
-   **Consistent Vertical Stack:** The layout collapses to a single column. For the best user experience (UX), **all panels** (both dark and bright) should follow the same content order:
    1.  Image (full-width)
    2.  Text Block (full-width, below image)

> **UX Rationale:** This `Image -> Text` flow is the most natural way to consume content on a phone. The user gets visual context first, then reads the explanation. The bold, alternating _background color_ provides the "flip" and variety on mobile, rather than the content order.

## 5. Example Page Flow

A user scrolling down the page would experience the following flow:

1.  **[NAV BAR]**
    (Background: `Deep Teal`, Text: `Vintage Cream`)

2.  **[PANEL 1: DARK]** (Block A)

    -   **Background:** `Deep Teal`
    -   **Desktop:** `[Image]` | `[Text in Cream]`
    -   **Mobile:** `[Image]` / `[Text in Cream]`

3.  **[PANEL 2: BRIGHT]** (Block B)

    -   **Background:** `Marigold`
    -   **Desktop:** `[Text in Charcoal]` | `[Image]`
    -   **Mobile:** `[Image]` / `[Text in Charcoal]`

4.  **[PANEL 3: DARK]** (Block A)

    -   **Background:** `Deep Teal`
    -   **Desktop:** `[Image]` | `[Text in Cream]`
    -   **Mobile:** `[Image]` / `[Text in Cream]`

5.  **[PANEL 4: BRIGHT]** (Block B, _new color_)

    -   **Background:** `Rust Orange`
    -   **Desktop:** `[Text in Charcoal]` | `[Image]`
    -   **Mobile:** `[Image]` / `[Text in Charcoal]`

6.  **[PANEL 5: DARK]** (Block A)

    -   **Background:** `Deep Teal`
    -   **Desktop:** `[Image]` | `[Text in Cream]`
    -   **Mobile:** `[Image]` / `[Text in Cream]`

7.  **[PANEL 6: BRIGHT]** (Block B, _third color_)

    -   **Background:** `Avocado Green`
    -   **Desktop:** `[Text in Charcoal]` | `[Image]`
    -   **Mobile:** `[Image]` / `[Text in Charcoal]`

8.  **[FOOTER]**
    (Background: `Deep Teal`, Text: `Vintage Cream`)
