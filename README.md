Prompt

Build a website called **Training 2026** using **HTML, CSS, and vanilla JavaScript**. Use the attached video as the primary reference for the layout, colors, proportions, and animations. Keep the code simple and readable so I can explain it for my web development project.

### Header and dynamic content

- Create a full-width dark red header. In English, place a graduation-cap icon and **Training 2026** on the left. Place the **العربية**, **Add Content**, and **Clear Content** buttons on the right, with the icons shown in the video.
- Each click on **Add Content** should append one new line beneath the site name inside the red header, such as `Update 1`, `Update 2`, and `Update 3`. In Arabic, show `تحديث 1`, `تحديث 2`, and so on. Use **1:32–1:44** in the video as the reference.
- Let the header grow naturally with each new line and push the sidebar and main area down together. Keep the footer visible at the bottom. **Clear Content** should remove all added updates, reset the counter, and restore the header to its original height. After a reasonable height limit, make the updates list scroll internally so the rest of the layout stays usable.

### Resizable sidebar

- Recreate the light gray sidebar with the same menu items and small colored icons shown in the video, from **Dashboard** to **Settings**.
- Add a thin vertical drag handle between the sidebar and the main area. The sidebar must resize smoothly as I drag, and the main area must use the remaining width immediately.
- Use Pointer Events and `setPointerCapture()` so dragging continues when the pointer leaves the handle. Set minimum and maximum sidebar widths based on the available space, and make the drag direction work correctly in both LTR and RTL.
- During resizing, let text wrap and both animation panels adapt to the available width. Keep the panels, article, footer, and floating button aligned without overlaps or horizontal scrolling. Recalculate the allowed sidebar width when the browser window resizes.

### CSS animation and 3D heart

- At the top of the main area, place two adjacent panels of roughly equal width. In English, put the red animation panel on the left and the light gray heart panel on the right. Reverse their order in Arabic.
- Center the white **CSS Animation** title in the red panel and keep it stationary. Behind it, animate translucent squares and rounded rectangles of different sizes. Use a mix of filled shapes and outlined shapes. With CSS `@keyframes`, make them drift across the panel, overlap, and enter and exit through its edges at different speeds and delays. Clip the shapes to the panel and loop the movement smoothly. Use the **first 25 seconds** of the video to match the shapes, placement, and pacing.
- Render a real **3D anatomical human heart** in the center of the light panel. Use a `.glb` or `.gltf` model with `<model-viewer>`. Make it rotate continuously and smoothly through 360° around its vertical axis so its front, sides, and back are visible. Support manual rotation and zoom inside the panel, as demonstrated around **2:48**. Include the working model file in `assets/` and load it using a relative path. Keep the model and its animation running during sidebar resizing, language changes, and content updates.

### Scrolling, fixed footer, and floating + button

- Below the two panels, recreate the white **HTML, CSS & JavaScript** article with a short introduction, descriptions of the three technologies, and colored badges. Give the article its own vertical scroll area so I can reach the last paragraph while the animation panels stay visible. Give the sidebar independent vertical scrolling when needed.
- Keep the footer visible at the bottom of the viewport, aligned with the **width of the main column**. Place it outside the sidebar and outside the article’s scroll area. Use a viewport-height Grid or Flexbox layout so the footer stays in place when I scroll, resize the sidebar, or add updates.
- Place a red circular **+** button near the **physical right edge of the main column**, with its center on the divider between the article and the footer. It should straddle the divider and stay visible while scrolling. Anchor it to the main column so it follows the column when the sidebar is resized or moves to the right in Arabic. Connect it to the same function as **Add Content** in the header.

### English, Arabic, and delivery

- Start in English with `lang="en"` and `dir="ltr"`. The language button should switch to Arabic with `lang="ar"` and `dir="rtl"`. In Arabic, move the sidebar to the right, reverse the two animation panels, and mirror the header and text alignment. Translate all interface text, including menu items, headings, descriptions, buttons, updates, and the footer. Preserve the sidebar width and any added updates when switching languages.
- Deliver complete `index.html`, `style.css`, and `script.js` files, an `assets/` folder containing the heart model, and short Live Server instructions.
- Before delivery, test repeated additions and clearing, resizing the sidebar in both languages, switching languages after resizing, narrowing the browser window, and scrolling to the end of the article. Verify that the footer stays visible, the floating button stays on the divider, and both animations keep running.

Student Name: Mariam Abu Laban
ID: missing
Evaluation:
10/10
