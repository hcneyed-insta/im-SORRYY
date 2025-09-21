# Still Loving You 💕

A beautiful, heartfelt single-page website designed to express love and seek forgiveness when she's upset. This romantic apology website features poetic messages, elegant animations, and a comforting design to help mend hearts and show your devotion.

## ✨ Features

### 🎨 Visual Design
- **Pink-and-gold gradient background** with gentle shifting animation
- **Floating heart animations** that drift across the screen
- **Soft shadows and rounded containers** for a comforting look
- **Beautiful typography** using Dancing Script (cursive) and Playfair Display (serif) fonts
- **Responsive design** that works beautifully on all devices

### 💌 Content Elements
- **Poetic headline**: "Even in anger's silence, my love for you echoes louder."
- **Heartfelt apology message** with honest, metaphorical language
- **Love declaration** featuring moonlight metaphors and romantic promises
- **Floating text animation**: "I choose you, again and again."

### 🎭 Interactive Elements
- **Animated "Forgive Me?" button** with handwritten-style text
- **Hover effects** with sparkles and heart animations
- **Celebration animation** when forgiveness is granted
- **Mouse interaction** with floating hearts
- **Music note visualizations** for added ambiance

### 💖 Special Animations
- Hearts float gently upward across the screen
- Gradient background shifts between pink and gold tones
- Text fades in and out with poetic timing
- Celebration hearts burst when forgiveness is granted
- Sparkles appear on button hover

## 🚀 Getting Started

### Prerequisites
- Python 3.x
- Supervisor (for daemon management)

### Installation & Running

1. **Clone the repository**:
   ```bash
   git clone https://github.com/hcneyed-insta/im-SORRYY.git
   cd im-SORRYY
   ```

2. **Install supervisor**:
   ```bash
   pip install supervisor
   ```

3. **Start the website**:
   ```bash
   supervisord -c supervisord.conf
   ```

4. **Check status**:
   ```bash
   supervisorctl -c supervisord.conf status
   ```

5. **Open your browser** and navigate to `http://localhost:8000`

### Manual Server Start
If you prefer to run without supervisor:
```bash
python3 server.py
```

## 📁 Project Structure

```
still-loving-you/
├── index.html          # Main HTML page with poetic content
├── styles.css          # Beautiful CSS with animations and responsive design
├── script.js           # Interactive JavaScript for animations
├── server.py           # Python HTTP server
├── supervisord.conf    # Supervisor configuration for daemon management
├── .gitignore         # Git ignore file
└── README.md          # This documentation
```

## 🎯 Usage

This website is designed to be:
- **Opened when emotions are high** and you need to express your love
- **Shared as a gesture** of sincere apology and devotion
- **Used to show** that love persists even during difficult moments
- **A bridge** to help communication when words aren't enough

## 🎨 Customization

### Changing Colors
Edit the CSS gradient in `styles.css`:
```css
background: linear-gradient(135deg, #ffb6c1 0%, #ffd700 30%, #ffb6c1 60%, #ffc0cb 100%);
```

### Modifying Messages
Update the content in `index.html` to personalize:
- The poetic headline
- Apology message text
- Love declaration content
- Floating text animation

### Adding New Animations
Extend `script.js` to add more interactive elements:
- Additional heart types
- New celebration effects
- Custom particle animations

## 💝 The Message

This website embodies the sentiment that love endures through all seasons of a relationship. Even when words fail or emotions run high, love remains constant—like moonlight waiting behind clouds, never gone, always ready to shine.

## 📱 Responsive Design

The website is fully responsive and optimized for:
- 📱 Mobile phones (320px+)
- 📟 Tablets (768px+)
- 💻 Desktop computers (1024px+)

## 🛠️ Technical Details

- **Frontend**: Vanilla HTML5, CSS3, JavaScript
- **Backend**: Python 3 HTTP server
- **Process Management**: Supervisor daemon
- **Fonts**: Google Fonts (Dancing Script, Playfair Display)
- **Animations**: Pure CSS animations and JavaScript interactions
- **Performance**: Optimized for smooth animations and fast loading

## 🌟 Features in Detail

### Heart Animations
- 8 different floating hearts with varying speeds and delays
- Interactive hearts that respond to mouse movement
- Celebration hearts that burst when forgiveness is granted

### Typography & Design
- Elegant cursive fonts for emotional impact
- Serif fonts for readability and sophistication
- Gradient text shadows for depth
- Frosted glass effect on message containers

### User Experience
- Gentle, non-intrusive animations
- Intuitive interactions
- Emotional journey from apology to celebration
- Mobile-first responsive design

## 💌 Contributing

This project is a labor of love. If you'd like to contribute additional animations, messages, or features, please feel free to submit a pull request.

## 📄 License

This project is open source and available under the MIT License.

---

*"My love for you is the moonlight waiting behind clouds, never gone, always shining for you."* ✨💖

Made with 💕 for those moments when love needs a gentle reminder of its eternal presence.