# Email Setup Instructions for Contact Form

The contact form is configured to send emails using EmailJS. Follow these steps to set it up:

## Option 1: EmailJS Setup (Recommended - Free)

### Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account
3. Verify your email address

### Step 2: Create Email Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template:
   ```
   Subject: {{subject}}
   
   You have a new contact form submission:
   
   Name: {{from_name}}
   Email: {{from_email}}
   
   Message:
   {{message}}
   ```
4. Copy your **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key
1. Go to "Account" → "General"
2. Copy your **Public Key**

### Step 5: Update script.js
Replace these values in `script.js`:
- `YOUR_PUBLIC_KEY` → Your EmailJS Public Key
- `YOUR_SERVICE_ID` → Your Service ID
- `YOUR_TEMPLATE_ID` → Your Template ID

Example:
```javascript
emailjs.init("user_abc123xyz"); // Your Public Key
const serviceID = 'service_abc123'; // Your Service ID
const templateID = 'template_xyz789'; // Your Template ID
```

## Option 2: Alternative - Formspree (Also Free)

1. Go to https://formspree.io/
2. Sign up and create a new form
3. Copy your form endpoint (e.g., `https://formspree.io/f/abc123xyz`)
4. Update `index.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
5. Remove EmailJS script and use Formspree instead

## Option 3: Simple Mailto (No Setup Required)

The form already has a fallback to mailto. If EmailJS is not configured, it will open the user's email client with pre-filled information.

## Testing

After setup:
1. Fill out the contact form
2. Submit it
3. Check your email inbox for the message
4. Verify all fields are received correctly

## Support

If you need help:
- EmailJS Documentation: https://www.emailjs.com/docs/
- Formspree Documentation: https://formspree.io/guides/

