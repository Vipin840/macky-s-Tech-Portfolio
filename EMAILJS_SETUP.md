# EmailJS Setup Guide - Contact Form को Email भेजने के लिए

## Step 1: EmailJS Account बनाएं

1. **https://www.emailjs.com/** पर जाएं
2. **"Sign Up"** पर click करें (top right)
3. Google, GitHub, या Email से sign up करें
4. Email verify करें (अगर required हो)

## Step 2: Email Service बनाएं

1. Login के बाद, left sidebar में **"Email Services"** पर click करें
2. **"Add New Service"** button click करें
3. अपना email provider choose करें:
   - **Gmail** (recommended)
   - **Outlook**
   - **Yahoo**
   - या कोई भी दूसरा provider
4. **"Connect Account"** click करें और EmailJS को authorize करें
5. Connection के बाद, आपको **Service ID** दिखेगा (जैसे: `service_abc123`)
   - **इस Service ID को copy करें** - बाद में चाहिएगा

## Step 3: Email Template बनाएं

1. Left sidebar में **"Email Templates"** पर click करें
2. **"Create New Template"** button click करें
3. यह template use करें:

   **Template Name:** Contact Form Submission
   
   **Subject:** `New Contact Form: {{from_name}}`
   
   **Content:**
   ```
   आपको आपकी website के contact form से एक नया message मिला है।
   
   Name: {{from_name}}
   Email: {{from_email}}
   Reply To: {{reply_to}}
   Website: {{website}}
   
   Message:
   {{message}}
   
   ---
   यह email Macky's Tech website के contact form से भेजा गया है।
   ```
   
   **Important:** Template में ये variables add करें:
   - `{{from_name}}` - User का नाम
   - `{{from_email}}` - User का email
   - `{{reply_to}}` - Reply करने के लिए email
   - `{{message}}` - User का message
   - `{{website}}` - Website का नाम

4. **"Save"** button click करें
5. **Template ID** copy करें (जैसे: `template_xyz789`)
   - **इस Template ID को copy करें** - बाद में चाहिएगा

## Step 4: Public Key लें

1. Left sidebar में **"Account"** → **"General"** पर click करें
2. **"Public Key"** section में जाएं
3. **Public Key** copy करें (जैसे: `user_abc123xyz`)
   - **इस Public Key को copy करें** - बाद में चाहिएगा

## Step 5: Code में Update करें

1. `script.js` file खोलें
2. Line 246-250 के आसपास यह section find करें:
   ```javascript
   const EMAILJS_CONFIG = {
       publicKey: 'YOUR_PUBLIC_KEY',
       serviceID: 'YOUR_SERVICE_ID',
       templateID: 'YOUR_TEMPLATE_ID'
   };
   ```

3. Values replace करें:
   ```javascript
   const EMAILJS_CONFIG = {
       publicKey: 'user_abc123xyz',        // अपना Public Key यहाँ paste करें
       serviceID: 'service_abc123',        // अपना Service ID यहाँ paste करें
       templateID: 'template_xyz789'       // अपना Template ID यहाँ paste करें
   };
   ```

## Step 6: Test करें

1. Website को refresh करें
2. Contact form fill करें
3. **"Send Message"** button click करें
4. Success message दिखना चाहिए
5. अपने email inbox check करें - message आना चाहिए!

## Troubleshooting

### अगर email नहीं आ रहा:
1. **EmailJS Dashboard** check करें - **"Logs"** section में errors देखें
2. Browser console (F12) check करें - कोई errors हैं?
3. EmailJS configuration values सही हैं? (Public Key, Service ID, Template ID)
4. Email service properly connected है?

### अगर form submit नहीं हो रहा:
1. Browser console (F12) open करें
2. कोई JavaScript errors हैं?
3. Network tab check करें - EmailJS API call हो रही है?

## Important Notes

- **Free Plan:** EmailJS free plan में 200 emails/month मिलते हैं
- **Email Limit:** अगर limit पार हो जाए, तो paid plan लेना होगा
- **Spam:** EmailJS emails spam folder में जा सकती हैं - check करें

## Alternative: Formspree (अगर EmailJS काम नहीं करे)

1. **https://formspree.io/** पर जाएं
2. Sign up करें और form बनाएं
3. Form endpoint copy करें
4. `index.html` में form action update करें:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

---

**Setup complete होने के बाद, contact form से messages directly आपके email पर आएंगे!**

