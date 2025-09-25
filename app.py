from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import pyshorteners
import re

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

def is_valid_url(url):
    """Check if the URL is valid"""
    url_pattern = re.compile(
        r'^https?://'  # http:// or https://
        r'(?:(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,6}\.?|'  # domain...
        r'localhost|'  # localhost...
        r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})'  # ...or ip
        r'(?::\d+)?'  # optional port
        r'(?:/?|[/?]\S+)$', re.IGNORECASE)
    return url_pattern.match(url) is not None

@app.route('/')
def index():
    """Serve the main HTML page"""
    return render_template('index.html')

@app.route('/shorten', methods=['POST'])
def shorten_url():
    """API endpoint to shorten URLs"""
    try:
        data = request.get_json()
        long_url = data.get('url', '').strip()
        
        if not long_url:
            return jsonify({'error': 'URL is required'}), 400
        
        # Add http:// if no protocol is specified
        if not long_url.startswith(('http://', 'https://')):
            long_url = 'https://' + long_url
        
        if not is_valid_url(long_url):
            return jsonify({'error': 'Invalid URL format'}), 400
        
        # Create shortener instance
        shortener = pyshorteners.Shortener()
        
        # Shorten the URL using TinyURL
        short_url = shortener.tinyurl.short(long_url)
        
        return jsonify({
            'success': True,
            'original_url': long_url,
            'short_url': short_url
        })
    
    except Exception as e:
        return jsonify({'error': f'Failed to shorten URL: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)