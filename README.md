# Indoor Plant Care Dashboard - Prototype

A responsive web dashboard prototype designed to help users track the care and watering schedules for their indoor plants. This project is built with vanilla HTML, CSS, and JavaScript, and styled using the Tailwind CSS CDN.

<p align="center">
  <img src="/public/Screen-Shot.png" alt="Project Screenshot" width="80%" />
</p>

<p align="center">
  <img src="/public/Screen-Shot-D.png" alt="Project Screenshot" width="80%" />
</p>

---

## 🚀 Live Demo

[View Live Demo](https://chams-sat.github.io/Plant-Dachboard/)

---

## ✨ Features

*   **Light & Dark Mode:** Toggle between light and dark themes. Your preference is saved in `localStorage` and automatically applied on your next visit.
*   **View All Plants:** See your collection of plants in a responsive grid layout.
*   **Add New Plants:** A functional modal form allows you to add new plants to your collection.
*   **Live Search:** Instantly filter your plants by name on both desktop and mobile views.
*   **Responsive Design:** The layout adapts smoothly to different screen sizes, from mobile phones to desktop monitors.

---

## ⚠️ Prototype Status

This is a functional prototype and is intended for demonstration purposes. It is not yet a production-ready application. Key limitations include:

*   **Tailwind CSS CDN:** The project uses the Tailwind CDN for rapid prototyping. For a production environment, Tailwind should be installed via `npm` and a proper build process should be configured.
*   **Hardcoded Data:** The initial plant data, including names and images, is hardcoded directly into the `index.html` and `style.css` files. The "Upcoming Tasks" table is also static.
*   **No Backend:** All data is client-side. Adding a new plant only adds it to the current session; it will not persist after a page refresh.
*   **Placeholder Features:** The notifications bell and user avatar are currently visual placeholders and are not interactive.

---

## 🚀 How to Run

As this is a simple client-side project with no build dependencies, you can run it directly in your browser.

1.  Clone or download the project repository.
2.  Open the `index.html` file in any modern web browser (like Chrome, Firefox, or Edge).

For the best development experience, it is recommended to use a live server extension (like the "Live Server" extension in Visual Studio Code) to automatically reload the page when you make changes to the code.

---