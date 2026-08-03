# Interactive Checklist & Motivational Tracker

An interactive, responsive daily task checklist and motivational web application built with **HTML5**, **CSS3**, and **JavaScript (ES6)**. Designed to boost daily productivity with engaging motivational cards and dynamic user feedback based on task completion.

---

## 📌 Features

- **Motivational Popup Overlay**:
  - Displays an initial motivational encouragement card on page load[cite: 4].
  - Interactive dismiss button to transitions seamlessly into the main task checklist dashboard[cite: 4, 5].
- **Interactive Daily Task Checklist**:
  - Pre-configured daily academic and personal habit tracker covering key subjects and routines:
    - **DSA** (Data Structures & Algorithms)[cite: 4]
    - **Web Dev** (Web Development)[cite: 4]
    - **COA** (Computer Organization & Architecture)[cite: 4]
    - **M3** (Engineering Mathematics III)[cite: 4]
    - **Time with loved ones**[cite: 4]
    - **Daily Exercise**[cite: 4]
- **Dynamic Completion Feedback**:
  - Evaluates user progress with interactive **Yes** / **No** buttons for meeting daily completion goals (70%+ threshold)[cite: 4, 5].
  - Updates DOM content dynamically with tailored motivational responses upon feedback selection[cite: 5].
- **Responsive & Animated UI**:
  - Custom GIF backgrounds, vibrant colors, and custom typography integrations using **Google Sans**, **DM Sans**, **Slackey**, and **Sour Gummy**[cite: 4, 6].
  - Integrated **Font Awesome** vector icon set[cite: 4].

---

## 📁 Project Structure

```text
.
├── index.html            # Main HTML layout and structural markup
├── style.css             # CSS styling, typography, layout, and background rules
├── app.js                # DOM manipulation logic and event handling
├── background_img.gif    # Animated GIF asset for main application dashboard background
└── msg_background.gif    # Animated GIF asset for motivational popup card background
🛠️ Tech Stack
HTML5: Structural semantic elements and input controls[cite: 4].

CSS3: Dynamic layout with CSS Flexbox, custom typography, and animated GIF background handling.  
CSS

JavaScript (ES6): Event handlers, DOM selection, and conditional layout rendering[cite: 5].

Font Awesome (v6.7.2): Icon rendering via CDN[cite: 4].

Google Fonts: Integrated multi-family Google Fonts loader[cite: 4].

🚀 Getting Started
Clone or Download the Repository:

Bash
git clone [https://github.com/your-username/interactive-checklist.git](https://github.com/your-username/interactive-checklist.git)
cd interactive-checklist
Ensure Asset Placement:
Make sure background_img.gif and msg_background.gif are present in the project directory along with index.html, style.css, and app.js.  
HTML
+ 2

Run the Application:
Open index.html directly in any web browser to launch the application.

📝 License
This project is open-source and available under the MIT License.
