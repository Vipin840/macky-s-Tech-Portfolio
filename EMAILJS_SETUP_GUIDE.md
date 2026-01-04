# EmailJS Setup Guide - Step by Step

Follow these steps to enable automatic email sending from your contact form.

## Step 1: Create EmailJS Account

1. Go to **https://www.emailjs.com/**
2. Click **"Sign Up"** (top right)
3. Sign up with Google, GitHub, or Email
4. Verify your email address if required

## Step 2: Create Email Service

1. After logging in, go to **"Email Services"** in the left sidebar
2. Click **"Add New Service"**
3. Choose your email provider:
   - **Gmail** (recommended for personal)
   - **Outlook** 
   - **Yahoo**
   - Or any other provider
4. Click **"Connect Account"** and authorize EmailJS
5. After connection, you'll see your **Service ID** (e.g., `service_abc123`)
   - **Copy this Service ID** - you'll need it later

## Step 3: Create Email Template

1. Go to **"Email Templates"** in the left sidebar
2. Click **"Create New Template"**
3. Use this template:

   **Template Name:** Contact Form Submission
   
   **Subject:** `New Contact Form: {{from_name}}`
   
   **Content:**
   ```
   You have received a new message from your website contact form.
   
   Name: {{from_name}}
   Email: {{from_email}}
   
   Message:
   {{message}}
   
   ---
   This email was sent from Macky's Tech website contact form.
   ```

4. Click **"Save"**
5. Copy your **Template ID** (e.g., `template_xyz789`)
   - **Copy this Template ID** - you'll need it later

## Step 4: Get Your Public Key

1. Go to **"Account"** → **"General"** in the left sidebar
2. Find **"Public Key"** section
3. Copy your **Public Key** (e.g., `user_abc123xyz`)
   - **Copy this Public Key** - you'll need it later

## Step 5: Update Your Code

1. Open `script.js` file
2. Find this section (around line 293):
   ```javascript
   const EMAILJS_CONFIG = {
       publicKey: 'YOUR_PUBLIC_KEY',
       serviceID: 'YOUR_SERVICE_ID',
       templateID: 'YOUR_TEMPLATE_ID'
   };
   ```

3. Replace the values:
   ```javascript
   const EMAILJS_CONFIG = {
       publicKey: 'user_abc123xyz',        // Your Public Key
       serviceID: 'service_abc123',        // Your Service ID
       templateID: 'template_xyz789'       // Your Template ID
   };
   ```

4. Save the file

## Step 6: Test the Form

1. Open your website in a browser
2. Go to the Contact section
3. Fill out the form:
   - Name: Test User
   - Email: your-email@example.com
   - Message: This is a test message
4. Click **"Send Message"**
5. Check your email inbox (the one connected to EmailJS)
6. You should receive the email!

## Troubleshooting

### Email not received?
- Check spam folder
- Verify EmailJS service is connected
- Check browser console for errors (F12)
- Make sure all three IDs are correct in script.js

### Form shows error?
- Verify EmailJS library is loaded (check browser console)
- Check that all three config values are updated
- Make sure there are no extra spaces in the IDs

### Still not working?
- Try the mailto fallback (it should work even without EmailJS)
- Check EmailJS dashboard for any error messages
- Verify your email service is still connected

## Free Plan Limits

EmailJS free plan includes:
- 200 emails per month
- All basic features
- Perfect for small websites

## Need Help?

- EmailJS Documentation: https://www.emailjs.com/docs/
- EmailJS Support: support@emailjs.com

---

**Quick Checklist:**
- [ ] Created EmailJS account
- [ ] Connected email service (got Service ID)
- [ ] Created email template (got Template ID)
- [ ] Got Public Key
- [ ] Updated script.js with all three values
- [ ] Tested the form

Once all checked, your form will automatically send emails! 🎉

