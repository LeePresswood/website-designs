# Project Readme: The "Retro-Modern Panel" Blog Design

This document outlines the design system, layout, color palette, and responsive behavior for the "Retro-Modern Panel" blog design.

## 1. Core Concept & Inspiration

This design combines two distinct aesthetics:

-   **1960s Mid-Century Modern:** A sophisticated, nostalgic color palette that has been expanded to include a richer variety of dark and light tones.
-   **2010s-Era Blogs:** A bold, "stripe" based layout where full-width blocks of color are used to denote new sections of the page.

The result is a highly visual, immersive, and flexible design that guides the user through a "story" of alternating dark and light content panels.

## 2. Color Palette

The palette is built on a flexible system of dark and light backgrounds, each paired with a high-contrast text color to ensure readability.

### Text Colors
| Role | Name | Hex | Usage |
| :--- | :--- | :-- | :---- |
| **Light Text** | Vintage Cream | `#F0EFEB` | Used on all `panel-dark` backgrounds. |
| **Dark Text** | Charcoal | `#223c44` | Used on all `panel-light` backgrounds. |

### Dark Backgrounds
These colors are paired with the `.panel-dark` class.
| Name | Hex | CSS Utility Class |
| :--- | :-- | :--- |
| Dark Teal | `#335c67` | `.bg-dark-teal` |
| Vintage Purple | `#693971` | `.bg-dark-purple` |
| Dark Sienna | `#7a2e2e` | `.bg-dark-sienna` |

### Light Backgrounds
These colors are paired with the `.panel-light` class.
| Name | Hex | CSS Utility Class |
| :--- | :-- | :--- |
| Marigold | `#ffb703` | `.bg-light-marigold` |
| Avocado Green | `#9CB380` | `.bg-light-green` |

## 3. Page Structure & Layout

The page is built as a series of alternating dark and light full-width panels. The system is designed to be flexible.

### The Panel System

-   **Base Class:** Every panel section must have the `.panel` class.
-   **Theme Class:** Assign either `.panel-dark` or `.panel-light` to determine the text color.
-   **Background Class:** Assign a specific background color utility class (e.g., `.bg-dark-teal`, `.bg-light-marigold`).

**Example HTML Structure:**
```html
<!-- A dark panel with a teal background -->
<section class="panel panel-dark bg-dark-teal">
  ...
</section>

<!-- A light panel with a marigold background -->
<section class="panel panel-light bg-light-marigold">
  ...
</section>
```

### Alternating Layout
The layout of the content within the panels alternates automatically using CSS.
- **Odd-numbered panels** (1, 3, 5...) will have an `Image | Text` layout on desktop.
- **Even-numbered panels** (2, 4, 6...) will have a `Text | Image` layout on desktop.

## 4. Responsive Behavior (Mobile)

On narrow screens, the layout adapts to be user-friendly while maintaining the alternating pattern.

-   **Remove Viewport Height:** The `min-height: 70vh` rule is removed, and panel height is determined by the content.
-   **Alternating Vertical Stack:** The layout collapses to a single column. The stacking order alternates on mobile to match the alternating feel of the desktop view.
    -   **Odd Panels:** `Image / Text`
    -   **Even Panels:** `Text / Image`

## 5. Example Page Flow

A user scrolling down the page would experience the following flow:

1.  **[NAV BAR]**
    (Background: `Dark Teal`, Text: `Vintage Cream`)

2.  **[PANEL 1: DARK]**
    -   **Background:** `Dark Teal`
    -   **Desktop:** `[Image]` | `[Text]`
    -   **Mobile:** `[Image]` / `[Text]`

3.  **[PANEL 2: LIGHT]**
    -   **Background:** `Marigold`
    -   **Desktop:** `[Text]` | `[Image]`
    -   **Mobile:** `[Text]` / `[Image]`

4.  **[PANEL 3: DARK]**
    -   **Background:** `Vintage Purple`
    -   **Desktop:** `[Image]` | `[Text]`
    -   **Mobile:** `[Image]` / `[Text]`

5.  **[PANEL 4: LIGHT]**
    -   **Background:** `Avocado Green`
    -   **Desktop:** `[Text]` | `[Image]`
    -   **Mobile:** `[Text]` / `[Image]`

6.  **[PANEL 5: DARK]**
    -   **Background:** `Dark Sienna`
    -   **Desktop:** `[Image]` | `[Text]`
    -   **Mobile:** `[Image]` / `[Text]`

7.  **[FOOTER]**
    (Background: `Dark Teal`, Text: `Vintage Cream`)