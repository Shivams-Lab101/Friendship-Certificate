# Friendship Certificate Website 💌

A cute, interactive multi-page website that celebrates a 4-year friendship with a fun quiz, a playful "wrong answer" page, and a beautifully designed friendship certificate.

## 📁 Project Structure

```
├── index.html          # Landing page with Yes/No question
├── correct.html        # "Correct answer" reveal page
├── wrong.html          # "Wrong answer" page with retry option
├── no.html             # Alternative path when user clicks "No"
├── certificate.html    # The final friendship certificate
├── style.css           # Styles for the landing page
├── correct.css         # Styles for correct.html
├── wrong.css           # Styles for wrong.html
├── no.css              # Styles for no.html
├── certificate.css     # Styles for the certificate
├── script.js           # Modal logic & answer validation for index.html
├── page1img.png        # Main couple illustration
└── bg.png              # Background image for correct.html
```

## 🚀 How It Works

1. **`index.html`** — User is asked if they know how long they've been friends.
   - Clicking **Yes** opens a modal asking for the number of years.
   - If they enter **3 or 4** → redirects to `correct.html`
   - Any other number → redirects to `wrong.html`
   - Clicking **No** → redirects to `no.html`

2. **`correct.html`** — A fun reveal ("What??") that unlocks the certificate button.

3. **`certificate.html`** — Displays a personalized friendship certificate with auto-filled date.

4. **`wrong.html`** — Playful error page with a "Try Again" button.

5. **`no.html`** — A friendly page confirming it's been 4 years, leading to the certificate.

## 🛠️ Tech Stack

- **HTML5**
- **CSS3** (Flexbox, animations, gradients, responsive design)
- **Vanilla JavaScript** (no frameworks or libraries)

## 📦 How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/friendship-certificate.git
   ```
2. Navigate into the folder:
   ```bash
   cd friendship-certificate
   ```
3. Open `index.html` in your browser — that's it! No build step required.

## 🌐 Deploying to GitHub Pages

1. Push your project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select the `main` branch and `/ (root)` folder.
4. Click **Save**. Your site will be live at:
   ```
   https://your-username.github.io/friendship-certificate/
   ```

## ✨ Features

- 📱 Fully responsive (mobile-friendly)
- 🎨 Soft pastel aesthetic with pink & blue theme
- 🔀 Multiple branching paths based on user input
- 🎉 Cute emojis, animations, and a certificate seal
- 🧠 Input validation with error messages
- ⌨️ Press **Enter** to submit the year input

## 🎨 Customization

Want to make it your own?

- **Names on certificate** → Edit `certificate.html` (`.cert-name`)
- **Number of years** → Edit `correct.html`, `certificate.html`, and `script.js` (look for `val === 3 || val === 4`)
- **Colors** → Main theme colors are `#1e90ff` (blue) and `#ff69b4` (pink)
- **Images** → Replace `page1img.png` and `bg.png` with your own

## 📝 License

This project is free to use and customize for personal projects. Feel free to fork it and make your own version!

## 💛 Credits

Made with love for a very special friendship. 💌

## Designer

   Shivam Mishra
   Founder of Shivam's Lab
---

**Note:** The correct answer is `3` or `4` years (as per `script.js`). Modify the validation logic if you want a different correct answer.
