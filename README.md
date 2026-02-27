# TypeVerse 🎮⌨️

**TypeVerse** is an interactive web-based typing tutor platform designed to help users improve their typing speed and accuracy through engaging lessons, real-time feedback, and fun challenges.

![TypeVerse Banner](bg.jpg)

## 🌟 Features

### 🎯 Core Features
- **Interactive Typing Lessons** - Structured courses from beginner to advanced levels
- **Real-Time Feedback** - Instant WPM (Words Per Minute) and accuracy tracking
- **Gamified Learning** - Earn badges, levels, and achievements
- **Multiple Game Modes** - Hangman and Speed Typing challenges
- **Leaderboard System** - Compete with other users globally
- **Progress Tracking** - Monitor your improvement over time

### 🎮 Games & Challenges
1. **Hangman Game** - Guess words correctly to improve vocabulary and typing
2. **Speed Typing Test** - Measure your WPM and CPM (Characters Per Minute)
3. **Daily Challenges** - New typing challenges every day

### 📚 Learning Paths
- **Beginner Courses** - Learn proper finger placement and basic typing
- **Intermediate Courses** - Improve speed and accuracy
- **Advanced Courses** - Master touch typing and special characters
- **Language Support** - Multiple language lesson plans (Spanish, French, German)
- **Specialized Lessons** - Dvorak keyboard, left/right hand training

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for CDN resources

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/typeverse.git
   cd typeverse
   ```

2. **Open the project**
   - Simply open `index.html` in your web browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```

3. **Access the application**
   - Navigate to `http://localhost:8000` in your browser

## 📁 Project Structure

```
TypeVerse/
├── index.html              # Landing/Login page
├── home.html               # Main dashboard
├── about.html              # About page
├── courses.html            # Course catalog
├── challanges.html         # Challenges page
├── leaderboard.html        # Global leaderboard
├── support.html            # Support/Contact page
├── login.html              # Login page
├── register.html           # Registration page
├── forgot.html             # Password recovery
│
├── Hanging-Man/            # Hangman game
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── Typing-Speed-Game-main/ # Speed typing game
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── style.css               # Main stylesheet
├── style2.css              # Home page styles
├── about.css               # About page styles
├── courses.css             # Courses page styles
├── challanges.css          # Challenges page styles
├── leaderboard.css         # Leaderboard styles
├── support.css             # Support page styles
│
├── script.js               # Main JavaScript
├── script2.js              # Home page scripts
│
└── assets/                 # Media files
    ├── *.mp4               # Background videos
    └── *.png/jpg           # Images
```

## 🎨 Design Features

### Visual Elements
- **Glassmorphism UI** - Modern frosted glass effect design
- **Animated Backgrounds** - Dynamic video backgrounds
- **Smooth Transitions** - Fluid animations and hover effects
- **Responsive Design** - Works on desktop, tablet, and mobile devices

### Color Scheme
- Primary: Cyan (#00e6e6)
- Background: Dark theme with transparency
- Text: White with high contrast

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **JavaScript (ES6+)** - Interactive functionality
- **Boxicons** - Icon library
- **Typed.js** - Typing animation effects
- **Google Fonts** - Poppins font family

## 📖 Usage Guide

### For Users

1. **Sign Up/Login**
   - Create an account or sign in to track your progress
   - No account needed for guest access

2. **Choose a Course**
   - Browse available courses on the Courses page
   - Select difficulty level (Beginner, Intermediate, Advanced)

3. **Start Practicing**
   - Follow on-screen instructions
   - Practice regularly for best results

4. **Take Challenges**
   - Test your skills with Hangman or Speed Typing
   - Compete for high scores on the leaderboard

5. **Track Progress**
   - View your WPM improvement over time
   - Earn achievements and badges

## 🎯 Key Pages

### Home Page
- Welcome message with typing animation
- Quick access to all features
- Statistics overview (Active Users, Courses, Accuracy)

### Courses Page
- SSC Foundation & Advanced courses
- Typing Booster modules
- Specialized tech courses (AI, Cybersecurity, UI/UX, Web3, Data Science)

### Challenges Page
- Hangman Game - Vocabulary building
- Speed Typing Test - WPM measurement

### Leaderboard
- Global rankings
- Top performers by WPM
- Real-time updates

## 🔧 Customization

### Changing Colors
Edit the CSS variables in your stylesheet:
```css
:root {
  --primary-color: #00e6e6;
  --background-dark: rgba(0,0,0,0.6);
  --text-color: #ffffff;
}
```

### Adding New Courses
1. Add course card in `courses.html`
2. Create course content page
3. Link from the courses page

### Modifying Games
- Hangman: Edit `Hanging-Man/script.js`
- Speed Test: Edit `Typing-Speed-Game-main/script.js`

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- Inspired by typing tutors like TypingClub and Keybr
- Icons by [Boxicons](https://boxicons.com/)
- Fonts by [Google Fonts](https://fonts.google.com/)
- Video backgrounds from various sources

## 📞 Contact & Support

- **Email**: support@typeverse.com
- **Phone**: +91 011-4089-5231
- **Toll Free**: 1800-121-7845

## 🐛 Known Issues

- None currently reported

## 🗺️ Roadmap

- [ ] Add more language support
- [ ] Implement user profiles with detailed statistics
- [ ] Add multiplayer typing races
- [ ] Mobile app version
- [ ] Dark/Light theme toggle
- [ ] Custom keyboard layouts
- [ ] Voice-over support for accessibility
- [ ] Integration with Google Classroom

## 📊 Statistics

- **1,200+** Active Users
- **25+** Typing Courses
- **95%** Average Accuracy Achieved

## 🎓 Educational Use

TypeVerse is perfect for:
- Schools and educational institutions
- Corporate training programs
- Individual learners
- Typing certification preparation

## 💡 Tips for Best Results

1. Practice 15-20 minutes daily
2. Focus on accuracy before speed
3. Use proper finger placement
4. Take regular breaks
5. Track your progress consistently

---

**Made with ❤️ for better typing skills**

*TypeVerse - Master the Art of Typing*
