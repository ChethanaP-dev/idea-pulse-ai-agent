# 💡 Idea Pulse - AI Learning Mentor

A modern, responsive AI-powered learning mentor built with Flask and OpenAI's GPT-3.5-turbo. Get instant help with your studies, learning strategies, and academic questions!

![Idea Pulse Demo](https://img.shields.io/badge/Status-Ready%20to%20Use-brightgreen)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![Flask](https://img.shields.io/badge/Flask-2.3+-red)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5--turbo-green)

## ✨ Features

- 🤖 **Smart AI Mentor**: Powered by OpenAI's GPT-3.5-turbo for intelligent, helpful responses
- 💬 **Real-time Chat**: Instant responses with typing indicators and smooth animations
- 📱 **Responsive Design**: Beautiful, modern UI that works on desktop and mobile
- 🔒 **Secure**: API keys stored securely in environment variables
- ⚡ **Fast & Reliable**: Optimized for performance with proper error handling
- 🎨 **Modern UI**: Clean, intuitive interface with gradient backgrounds and smooth transitions
- ⌨️ **Keyboard Shortcuts**: Press Enter to send, Ctrl+K to focus input, Escape to clear

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd idea-pulse
   ```

2. **Set up the backend**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example environment file
   cp env_example.txt .env
   
   # Edit .env and add your OpenAI API key
   OPENAI_API_KEY=your_actual_api_key_here
   ```

4. **Start the backend server**
   ```bash
   python app.py
   ```
   The server will start on `http://127.0.0.1:5000`

5. **Open the frontend**
   - Open `frontend/index.html` in your web browser
   - Or serve it with a local server for better experience:
     ```bash
     cd frontend
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000`

## 🛠️ Project Structure

```
idea-pulse/
├── backend/
│   ├── app.py              # Flask server with OpenAI integration
│   ├── requirements.txt    # Python dependencies
│   └── env_example.txt     # Environment variables template
├── frontend/
│   ├── index.html          # Main HTML file
│   ├── style.css           # Modern CSS styling
│   └── script.js           # JavaScript functionality
└── README.md               # This file
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `backend` directory with:

```env
OPENAI_API_KEY=your_openai_api_key_here
FLASK_ENV=development
FLASK_DEBUG=True
```

### API Configuration

The app uses OpenAI's GPT-3.5-turbo model with these settings:
- **Max Tokens**: 300 (adjustable in `app.py`)
- **Temperature**: 0.7 (adjustable for creativity)
- **System Prompt**: Optimized for student mentoring

## 🎯 Usage

1. **Start a conversation**: Type your question or learning topic
2. **Get instant help**: Receive AI-powered responses tailored for students
3. **Ask follow-ups**: Continue the conversation naturally
4. **Use shortcuts**: 
   - `Enter` to send messages
   - `Ctrl+K` to focus the input
   - `Escape` to clear the input

### Example Questions

- "How can I improve my study habits?"
- "Explain photosynthesis in simple terms"
- "What's the best way to memorize vocabulary?"
- "Help me understand calculus derivatives"
- "How do I manage my time better?"

## 🔒 Security Features

- ✅ API keys stored in environment variables (never in code)
- ✅ Input validation and sanitization
- ✅ Error handling without exposing sensitive information
- ✅ CORS properly configured
- ✅ XSS protection with HTML escaping

## 🎨 Customization

### Changing the AI Personality

Edit the system prompt in `backend/app.py`:

```python
{"role": "system", "content": "Your custom prompt here..."}
```

### Styling

Modify `frontend/style.css` to change:
- Colors and gradients
- Fonts and typography
- Layout and spacing
- Animations and transitions

### API Settings

Adjust in `backend/app.py`:
- Model version (gpt-3.5-turbo, gpt-4, etc.)
- Max tokens
- Temperature
- Response timeout

## 🐛 Troubleshooting

### Common Issues

1. **"OPENAI_API_KEY environment variable is required"**
   - Make sure you've created a `.env` file with your API key
   - Check that the `.env` file is in the `backend` directory

2. **"Connection refused" errors**
   - Ensure the Flask server is running on port 5000
   - Check that no firewall is blocking the connection

3. **Empty responses**
   - Verify your OpenAI API key is valid and has credits
   - Check the browser console for error messages

4. **Styling issues**
   - Make sure Font Awesome is loading (check internet connection)
   - Clear browser cache and reload

### Getting Help

- Check the browser console for JavaScript errors
- Check the Flask server logs for backend errors
- Verify your OpenAI API key and account status

## 🚀 Deployment

### Local Development
- Backend: `python app.py` (runs on port 5000)
- Frontend: Serve `index.html` with any web server

### Production Deployment
- Use a production WSGI server like Gunicorn
- Set up proper environment variables
- Configure HTTPS and security headers
- Use a CDN for static assets

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Open an issue on GitHub
3. Make sure your OpenAI API key is valid and has sufficient credits

---

**Made with ❤️ for students and learners everywhere!**
