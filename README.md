# Cyber Password Strength Checker 🛡️

A modern and advanced web application to evaluate password strength in *real-time*. Built with a **Cyber Security Dashboard** theme and powered by the industry-standard **zxcvbn** algorithm (developed by Dropbox) for absolute and highly accurate security estimation.

## 🌟 Key Features

- ⚡ **Ultra-Fast & Real-Time Analysis**: Password strength is evaluated in milliseconds every time you type.
- 🧠 **zxcvbn Engine**: Uses a smart algorithm that detects keyboard patterns (`qwerty`), dictionaries of common words, repetitions, and leaked/common passwords. Not just a simple uppercase/lowercase character count.
- ⏱️ **Crack Time Estimation**: Displays a realistic mathematical estimation of how long it would take a hacker to crack your password using *offline slow hashing* (from Instantly to Centuries).
- 🔑 **Advanced Password Generator**: Create highly secure random passwords with customizable length, uppercase, lowercase, numbers, and symbols. Includes a *Copy to Clipboard* feature.
- 📊 **Analytics Dashboard & History**: Track your last 10 password evaluations saved in the browser's *Local Storage* along with statistical summaries.
- 📥 **Export Report**: Download your evaluation results in `JSON` or `TXT` format.
- 🎨 **Modern Cyber UI/UX**: Professional *Dark Mode* interface with cyan and neon accents, resembling real cybersecurity tools. Fully responsive for Mobile and Desktop.

## 💻 Technologies Used

- **Backend**: Python 3, Flask
- **Frontend**: HTML5, Vanilla CSS3, Vanilla JavaScript
- **Engine**: [zxcvbn](https://github.com/dropbox/zxcvbn) via CDN
- **Fonts & Icons**: Google Fonts (Poppins), FontAwesome 6

## 🚀 Installation & Running Locally

This application is very easy to run in your local environment.

### 1. Clone the Repository
```bash
git clone https://github.com/wongpusatbolo/cyber-password-checker.git
cd cyber-password-checker
```

### 2. Create a Virtual Environment (Highly Recommended)
```bash
python3 -m venv venv
source venv/bin/activate  # For Linux/Mac
# venv\Scripts\activate   # For Windows
```

### 3. Install Dependencies
The only backend dependency is Flask.
```bash
pip install Flask
```

### 4. Run the Application
```bash
python app.py
```

### 5. Open in Browser
Access the application through your browser at: `http://127.0.0.1:5000`

## 📂 Directory Structure

```text
cyber_password_checker/
│
├── app.py                  # Flask application entry point
├── .gitignore              # Git ignore configuration
├── README.md               # Project documentation
│
├── templates/
│   └── index.html          # HTML file (UI Dashboard)
│
└── static/
    ├── style.css           # Modern dark mode styling
    └── script.js           # zxcvbn logic, UI update, history, & generator
```

## 🤝 Contributing

Contributions are always welcome! If you want to add features, fix bugs, or improve the UI:
1. Fork this repository
2. Create your feature branch (`git checkout -b your-cool-feature`)
3. Commit your changes (`git commit -m 'Add some cool feature'`)
4. Push to the branch (`git push origin your-cool-feature`)
5. Open a Pull Request

## 📝 License

This project is *Open-Source* and available under the MIT License. You are free to use, modify, and distribute it for personal or commercial purposes.

---
*Built with ❤️ for better cybersecurity.* - cakwn
