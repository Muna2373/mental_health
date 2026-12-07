<h1 align="center"> 3M – Moving Motivated Mediation </h1>

<p align="center">
  <strong>Release Your Mind. Protect Your Privacy. Find Your Peace.</strong>
  <br />
  A modern mental wellness application built with React JS and Vite.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Status-In%20Development-orange" />
</p>

---

## 🌿 About the Project

**3M (Moving Motivated Mediation)** is a digital mental wellness application that provides users with a private space to express their thoughts, release emotional burdens, and find peace of mind.

The application introduces a **Digital Vault** concept where users can write down their thoughts and let them go through an automatic deletion and destruction feature.

> Sometimes, the best way to move forward is to let things go.

---

## 💡 Our Mission

To create a simple and accessible digital environment where people can express their emotions, reflect on their thoughts, and embrace a healthier mindset.

---

## ✨ Key Features

- 🧠 **Mind Release** – Express thoughts, feelings, and personal experiences.
- 🔐 **Digital Vault** – A dedicated space for personal thoughts.
- 🗑️ **Automatic Destruction** – Automatically remove selected entries after a defined period.
- 🌱 **Mental Wellness** – Encourage emotional awareness and self-reflection.
- 🎨 **Modern UI** – Simple, clean, and user-friendly interface.
- ⚡ **Fast Performance** – Built using React JS and Vite.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|:---|:---|
| React JS | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application functionality |
| CSS3 | Styling and responsive design |
| HTML5 | Application structure |
| ESLint | Code quality and linting |

---

## 📂 Project Structure

```text
mental_health/
│
├── public/
│   ├── favicon.ico
│   └── profile.jpg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── calm/                    # CalmPulse components
│   │   │   ├── AudioPlayer.jsx
│   │   │   ├── Breathwidget.jsx
|   │   │   ├── CalmPulse.css
│   │   │   ├── InfoCard.jsx
│   │   │   ├── MatricsDashboard.jsx
│   │   │   ├── ModeBanner.jsx
│   │   │   └── TopNav.jsx
│   │   ├── homepage/                # Home page components
│   │   │   ├── BurnVault.jsx
│   │   │   ├── Home.css
│   │   │   ├── HomeHeader.jsx
│   │   │   └── MindfulPortals.jsx
│   │   ├── login/                   # Login and registration components
│   │   │   ├── FormField.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   ├── LoginHeader.jsx
│   │   │   ├── LoginPage.css
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegistrationPage.jsx
│   │   │   └── RememberToggle.jsx
│   │   ├── profile/                 # Profile page components
│   │   │   ├── ProfilePage.css
│   │   │   └── ProfilePage.jsx
│   │   ├── vault/                   # Vault page components
│   │   │   ├── AutodecayProtocal.jsx
│   │   │   ├── SanctuaryCanvas.jsx
│   │   │   ├── SomaticTags.jsx
│   │   │   ├── Vault.css
│   │   │   ├── VaultActionButtons.jsx
│   │   │   ├── VaultHeader.jsx
│   │   │   └── VaultTitle.jsx
│   │   ├── BottomNavigation.jsx
│   │   └── BottomNavigation.css   
│   ├── pages/                       # Main application pages
│   │   ├── Audio.jsx
│   │   ├── CalmPulse.jsx
│   │   ├── Game.jsx
│   │   ├── Home.jsx
│   │   ├── Loading.jsx
│   │   ├── Profile.jsx
│   │   └── Vault.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── screenshots/
├── vite.config.js
├── eslint.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- Access to the [Backend Repository](https://github.com/Dumrongrak/mental_health_be)

## 🔗 Backend Repository

This project uses a separate backend service to handle API requests and data persistence:

- **Backend Repository:** [mental_health_backend](https://github.com/Dumrongrak/mental_health_be)

Make sure to set up and run the backend server alongside this frontend application for full functionality.

### Installation

**1. Clone the Repository**

```bash
git clone https://github.com/Muna2373/mental_health.git)
```

**2. Navigate to the Project Folder**

```bash
cd mental_health
```

**3. Install Dependencies**

```bash
npm install
```

**4. Start the Development Server**

```bash
npm run dev
```

**5. Open the Application**

Visit the URL displayed in your terminal:

```text
http://localhost:5173
```

---

## ⚙️ Available Scripts

| Command | Description |
|:---|:---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint checks |

---

## 📸 Application Screenshots

### ⌛ Loading Screen
<img src="screenshots/1.Loading.png" width="300">

### 🔓 Login Page
<img src="screenshots/2.Login.png" width="300">

### 🏠 Home Page
<img src="screenshots/3.Home.png" width="300">

### 🔐 Digital Vault
<img src="screenshots/4.Vault.png" width="300">

### 🧠 Mind Release
<img src="screenshots/5.Game.png" width="300">

### 📊 User Dashboard
<img src="screenshots/6.Profile.png" width="300">

---

## 🔮 Future Improvements

- [ ] Secure user authentication.
- [ ] Customizable automatic deletion schedules.
- [ ] Enhanced privacy and data protection.
- [ ] Mood tracking and emotional insights.
- [ ] Guided self-reflection activities.
- [ ] Responsive mobile experience.

---

## 🔒 Privacy & Security

Privacy is a core concept of 3M.

The Digital Vault is designed to help users let go of thoughts without keeping them indefinitely.

Automatic deletion should include appropriate safeguards, transparent retention policies, and verified deletion behavior.

---

## ⚠️ Disclaimer

3M is designed for personal reflection and mental wellness support. It does not replace professional mental health care, diagnosis, or treatment.

---

## ❤️ Our Philosophy

> "You don't have to carry every thought forever. Sometimes, letting go is the first step toward peace."

---

<p align="center">
  <strong>3M – Release Your Mind. Embrace Your Peace.</strong>
  <br /><br />
  Made with ❤️ using React JS + Vite
</p>