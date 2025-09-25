# URL Shortener Web Application

A simple and elegant web application that converts long URLs into short, shareable links using TinyURL service.

## Features

- 🔗 Shorten long URLs instantly
- 📋 One-click copy to clipboard
- 📱 Fully responsive design
- ✨ Modern and intuitive UI
- ⚡ Fast and reliable
- 🛡️ Input validation and error handling

## Technologies Used

- **Backend**: Python Flask
- **Frontend**: HTML, CSS, JavaScript
- **URL Shortening Service**: TinyURL (via pyshorteners)
- **Styling**: Modern CSS with gradients and animations

## File Structure

```
URL_Shortner/
├── app.py                  # Flask backend server
├── Url_Shortner.py        # Original command-line version
├── requirements.txt        # Python dependencies
├── templates/
│   └── index.html         # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css      # Styling and responsive design
│   └── js/
│       └── script.js      # Frontend functionality
└── README.md              # This file
```

## Setup and Installation

1. **Install Python dependencies:**
   ```cmd
   pip install -r requirements.txt
   ```

2. **Run the application:**
   ```cmd
   python app.py
   ```

3. **Open in browser:**
   Navigate to `http://127.0.0.1:5000` or `http://localhost:5000`

## Usage

1. Enter a long URL in the input field
2. Click "Shorten URL" button
3. Copy the generated short URL
4. Share the shortened link

## API Endpoints

- `GET /` - Serves the main web interface
- `POST /shorten` - API endpoint to shorten URLs
  - Request body: `{"url": "https://example.com"}`
  - Response: `{"success": true, "original_url": "...", "short_url": "..."}`

## Deployment Options

### Local Development
The app runs on `http://127.0.0.1:5000` by default.

### Production Deployment
For production deployment, consider:
- Using a WSGI server like Gunicorn
- Setting up a reverse proxy with Nginx
- Using cloud platforms like Heroku, AWS, or DigitalOcean

## Browser Compatibility

- ✅ Modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ⚠️ Limited support for IE11 and older browsers

## Contributing

Feel free to submit issues, create pull requests, or suggest improvements!

## License

This project is open source and available under the MIT License.