# AI Email Sender

A full-stack application that uses AI to generate professional emails and send them to multiple recipients. Built with React, TypeScript, Tailwind CSS, and Supabase Edge Functions.

<img width="1920" height="1080" alt="Screenshot (151)" src="https://github.com/user-attachments/assets/e5b25299-c68d-4e3b-be96-39dca062a5ad" />
<img width="1920" height="1080" alt="Screenshot (152)" src="https://github.com/user-attachments/assets/2d0f33a1-8600-42f9-b3d9-b5c4b06a9811" />
<img width="1920" height="1080" alt="Screenshot (153)" src="https://github.com/user-attachments/assets/e84e84ce-f171-44e1-9adc-c89862db4f93" />



## Features

- 🤖 **AI-Powered Email Generation** - Uses Groq AI to generate professional emails from prompts
- 📧 **Multi-Recipient Support** - Send emails to multiple recipients at once
- ✏️ **Editable Email Preview** - Review and edit AI-generated emails before sending
- 🎨 **Beautiful UI** - Modern, responsive interface with smooth animations
- 🔒 **Secure** - API keys and sensitive data handled server-side
- ⚡ **Fast** - Built with Vite for optimal development and build performance

## Getting Started

### Prerequisites

1. **Groq API Key** - Get your free API key from [Groq Console](https://console.groq.com/)
2. **Email Service** (Optional) - For production email sending, you can use:
   - Gmail with App Password
   - SendGrid API
   - Any SMTP service

### Setup Instructions

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   - Copy `.env.example` to `.env`
   - Add your Groq API key:
     ```
     GROQ_API_KEY=your_groq_api_key_here
     ```

3. **For Production Email Sending** (Optional)
   Add email configuration to `.env`:
   ```
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   FROM_EMAIL=your_email@gmail.com
   FROM_NAME=Your Name
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

## How to Use

1. **Add Recipients** - Enter email addresses of recipients
2. **Write Prompt** - Describe the email you want to generate
3. **Generate Email** - Click "Generate Email with AI" to create content
4. **Edit & Review** - Modify the generated email as needed
5. **Send** - Click "Send Emails" to deliver to all recipients

## Example Prompts

- "Write a professional follow-up email for a job interview"
- "Create a marketing email for our new product launch"
- "Draft a thank you email for a business meeting"
- "Write an invitation email for a company event"
- "Generate a cold outreach email for potential clients"

## API Configuration

### Groq AI Setup

1. Visit [Groq Console](https://console.groq.com/)
2. Sign up for a free account
3. Navigate to API Keys section
4. Create a new API key
5. Add it to your `.env` file as `GROQ_API_KEY`

### Email Service Setup (Production)

**Option 1: Gmail with App Password**
1. Enable 2FA on your Google account
2. Generate an App Password
3. Use the App Password as `SMTP_PASS`

**Option 2: SendGrid**
1. Sign up at SendGrid
2. Create an API key
3. Use the API key as `SMTP_PASS`

## Architecture

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Supabase Edge Functions
- **AI**: Groq API with Llama models
- **Email**: SMTP/SendGrid integration
- **Build Tool**: Vite

## Security Features

- API keys stored server-side only
- Input validation and sanitization
- CORS protection
- Email address validation
- Rate limiting ready

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## Deployment

This app is ready for deployment on:
- Vercel
- Netlify
- Supabase (with Edge Functions)
- Any static hosting with API proxy

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

---

**Built with ❤️ using AI-powered development tools**
