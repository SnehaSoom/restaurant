# Restaurant PWA Demo

This React application implements the requirements supplied by the user:

1. **Login flow**
   - First screen asks for a mobile number.
   - A POST request is sent to the provided register API (`https://staging.fastor.ai/v1/pwa/user/register`).
   - User enters a six‑digit OTP (`123456` is hard‑coded for the demo) on the second screen.
2. **Restaurant discovery**
   - After authentication the app shows a list of nearby restaurants (dummy data simulating a REST API).
   - Clicking a restaurant navigates to its detail view.
3. **Image superimposing & sharing**
   - Detail screen displays the restaurant image with the Fastor logo overlaid.
   - The logo can be repositioned by dragging (bonus requirement).
   - A "Share Image" button merges the image and logo on a canvas and invokes the Web Share API; a download fallback is provided.
4. **Progressive Web App support**
   - `manifest.json` is included; installing the app enables native sharing on supported devices.
   - No third‑party libraries are used beyond React and Tailwind CSS.

## Getting Started

Run the following commands from the project root:

```bash
npm install
npm start
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

- `src/components` – individual screen components (`Login`, `OtpVerification`, `RestaurantList`, `RestaurantDetail`).
- `src/assets/fastor-logo.svg` – placeholder Fastor logo used for compositing.
- `tailwind.config.js` / `postcss.config.js` – Tailwind CSS configuration.

## Notes

- The mock restaurant list can easily be replaced with a real nearby‑places API.
- OTP verification is client‑side for simplicity; integrate your backend as needed.
- Drag behavior on the logo currently supports mouse input only; touch support can be added.

Feel free to customize styles or extend functionality for production use.

