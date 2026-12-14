# Visual Consistency, Product Accuracy, and Release Standard

These requirements are non-negotiable. They apply to every CASE DE LUEVRA website implementation, prototype, and asset integration, and to every page, section, banner, and component.

## 1. Global visual consistency
- Every banner, promotional section, product card, collection, and page must belong to one coherent CASE DE LUEVRA visual identity.
- Never use unrelated banners, random stock imagery, inconsistent typography, or disconnected visual styles.
- Every banner must be relevant to the content and purpose of its section.
- Maintain consistent spacing, typography, image treatment, colors, and visual hierarchy across the entire website.

## 2. Product and typography accuracy
- Product images must never be stretched, distorted, incorrectly cropped, or mismatched with their product information.
- Product names, descriptions, prices, and images must remain correctly associated.
- No text overflow, clipping, overlapping elements, broken alignment, or unreadable contrast.
- Every layout must be deliberately adapted for desktop, tablet, and mobile.

## 3. Zero-known-defect release standard
- Test every affected page and component.
- Check broken links, missing images, console errors, layout shifts, animation glitches, and responsive defects.
- Test iPhone Safari and iPad Safari. Playwright device emulation is useful but is not a substitute; state clearly when real-device Safari testing has not been done.
- Verify loading performance, accessibility, and reduced-motion behavior.
- Run the relevant project checks and browser tests (in the website repository: `npm run check`, `npm test`, `npm run audit`, the e2e suites listed in its README, and `npm run shots`).
- Report actual test results and unresolved issues honestly.

## 4. Release authority
- Do not claim that a website is flawless without evidence.
- No known critical or major defects may remain at release.
- Do not merge or deploy without the owner's approval.

## Defect severity (for reporting)
- **Critical:** wrong product/price/link association, broken checkout route to Shopier, page error, missing product image, content unreachable.
- **Major:** text overlap or clipping, distorted product image, horizontal overflow, broken layout on a supported device, inaccessible control, motion that ignores reduced-motion, a visible defect in a primary section.
- **Minor:** small spacing or alignment inconsistency, decorative-layer edge artifacts, low-priority polish.

A PR description must list every known unresolved issue with its severity.
