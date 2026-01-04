# 📧 EmailJS Setup Guide - Complete Instructions

## Overview
This guide will help you configure EmailJS to receive contact form submissions directly to your email: **vipinkumarbj807@gmail.com**

---

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** (free account available)
3. Sign up with your email or Google account
4. Verify your email address

---

## Step 2: Add Email Service

1. In EmailJS dashboard, go to **"Email Services"**
2. Click **"Add New Service"**
3. Choose your email provider:
   - **Gmail** (recommended for vipinkumarbj807@gmail.com)
   - Or any other provider (Outlook, Yahoo, etc.)
4. Follow the connection steps:
   - For Gmail: Click "Connect Account" and authorize EmailJS
   - For others: Enter SMTP credentials
5. **Copy the Service ID** (e.g., `service_abc123`)
   - You'll need this in Step 5

---

## Step 3: Create Email Template

1. Go to **"Email Templates"** in EmailJS dashboard
2. Click **"Create New Template"**
3. Configure the template:

### Template Settings:
- **Template Name**: `Contact Form Submission`
- **Subject**: `New Contact Form Submission from Macky's Tech Website`

### Email Content:
Use this template format:

```
Subject: New Contact Form Submission from Macky's Tech Website

Hello,

You have received a new contact form submission:

Name: {{name}}
Email: {{email}}
Mobile: {{mobile}}
Message: {{message}}

---
This email was sent from your portfolio website.
Reply to: {{email}}
```

### Important Template Variables:
The form automatically sends these variables:
- `{{name}}` - User's name
- `{{email}}` - User's email
- `{{mobile}}` - User's mobile number (optional)
- `{{message}}` - User's message

4. **Set "To Email"**: 
   - Enter: `vipinkumarbj807@gmail.com`
   - This ensures all emails go to your inbox

5. **Set "From Name"**: `Macky's Tech Portfolio`

6. Click **"Save"**

7. **Copy the Template ID** (e.g., `template_xyz789`)
   - You'll need this in Step 5

---

## Step 4: Get Public Key

1. Go to **"Account"** → **"General"** in EmailJS dashboard
2. Find **"Public Key"** section
3. **Copy your Public Key** (e.g., `abcdefghijklmnop`)
   - You'll need this in Step 5

---

## Step 5: Update Your Code

Open `script.js` and find the `EMAILJS_CONFIG` object (around line 276):

```javascript
const EMAILJS_CONFIG = {
    publicKey: 'YOUR_PUBLIC_KEY',      // Replace with your EmailJS Public Key
    serviceID: 'YOUR_SERVICE_ID',      // Replace with your EmailJS Service ID
    templateID: 'YOUR_TEMPLATE_ID',    // Replace with your EmailJS Template ID
    toEmail: 'vipinkumarbj807@gmail.com'  // Already set correctly
};
```

**Replace the placeholders:**

1. **publicKey**: Paste your Public Key from Step 4
   ```javascript
   publicKey: 'abcdefghijklmnop',  // Your actual public key
   ```

2. **serviceID**: Paste your Service ID from Step 2
   ```javascript
   serviceID: 'service_abc123',  // Your actual service ID
   ```

3. **templateID**: Paste your Template ID from Step 3
   ```javascript
   templateID: 'template_xyz789',  // Your actual template ID
   ```

### Example (After Configuration):
```javascript
const EMAILJS_CONFIG = {
    publicKey: 'abcdefghijklmnop',
    serviceID: 'service_abc123',
    templateID: 'template_xyz789',
    toEmail: 'vipinkumarbj807@gmail.com'
};
```

---

## Step 6: Test the Form

1. Save all files
2. Open your website in a browser
3. Go to the **Contact** section
4. Fill out the form:
   - Name: `Test User`
   - Email: `test@example.com`
   - Mobile: `1234567890` (optional)
   - Message: `This is a test message`
5. Click **"Send Message"**
6. Check your email inbox: **vipinkumarbj807@gmail.com**
7. You should receive the email within seconds!

---

## How It Works

1. **User fills form** → Form data is collected
2. **Form submission** → JavaScript prevents page reload
3. **EmailJS sends email** → Uses `emailjs.sendForm()` method
4. **Email received** → Directly in your inbox: vipinkumarbj807@gmail.com

---

## Form Fields Mapping

The form automatically maps these fields to EmailJS template variables:

| Form Field | Template Variable | Required |
|------------|-------------------|----------|
| Name | `{{name}}` | ✅ Yes |
| Email | `{{email}}` | ✅ Yes |
| Mobile | `{{mobile}}` | ❌ No |
| Message | `{{message}}` | ✅ Yes |

---

## Troubleshooting

### ❌ "Email service is not configured"
- **Solution**: Make sure you've replaced all three placeholders in `EMAILJS_CONFIG`

### ❌ "Failed to send message"
- **Check**: EmailJS dashboard → Check service connection
- **Check**: Template ID is correct
- **Check**: Service ID is correct
- **Check**: Public Key is correct

### ❌ "Invalid template"
- **Solution**: Check template variables match: `{{name}}`, `{{email}}`, `{{mobile}}`, `{{message}}`

### ❌ "Invalid service"
- **Solution**: Reconnect your email service in EmailJS dashboard

### ❌ Email not received
- **Check**: Spam/Junk folder
- **Check**: EmailJS dashboard → "Logs" to see if email was sent
- **Check**: "To Email" in template is set to `vipinkumarbj807@gmail.com`

---

## Security Notes

✅ **Public Key is safe to expose** - It's designed for frontend use  
✅ **No backend required** - Everything works client-side  
✅ **Rate limiting** - Free plan has 200 emails/month  
✅ **Production ready** - Used by thousands of websites  

---

## Free Plan Limits

- **200 emails/month** (free tier)
- **Upgrade** if you need more emails

---

## Support

- EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- EmailJS Support: [https://www.emailjs.com/support/](https://www.emailjs.com/support/)

---

## Quick Checklist

- [ ] EmailJS account created
- [ ] Email service added and connected
- [ ] Email template created with correct variables
- [ ] Template "To Email" set to `vipinkumarbj807@gmail.com`
- [ ] Public Key copied
- [ ] Service ID copied
- [ ] Template ID copied
- [ ] All three values updated in `script.js`
- [ ] Form tested and email received

---

**Once configured, all contact form submissions will be sent directly to: vipinkumarbj807@gmail.com** ✉️

