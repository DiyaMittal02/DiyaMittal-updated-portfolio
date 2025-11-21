# How to Connect Your Email

To make the contact form actually send emails to your inbox, you need to set up a free account with **EmailJS**.

## Step 1: Get Your Keys
1.  Go to [https://www.emailjs.com/](https://www.emailjs.com/) and sign up for a free account.
2.  **Add a Service:**
    *   Click "Email Services" -> "Add New Service".
    *   Select "Gmail" (or your preferred provider).
    *   Click "Connect Account" and follow the prompts.
    *   Copy the **Service ID** (e.g., `service_xxxxx`).
3.  **Create a Template:**
    *   Click "Email Templates" -> "Create New Template".
    *   Design your email. Use these variables in the template:
        *   `{{from_name}}` (The sender's name)
        *   `{{from_email}}` (The sender's email)
        *   `{{message}}` (The message content)
    *   Save it and copy the **Template ID** (e.g., `template_xxxxx`).
4.  **Get Your Public Key:**
    *   Go to "Account" (click your avatar in the top right).
    *   Copy the **Public Key** (e.g., `user_xxxxx` or a long string).

## Step 2: Update the Code
1.  Open the file `src/components/Contact.jsx`.
2.  Look for lines 8-10:
    ```javascript
    const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
    const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
    const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
    ```
3.  Replace the placeholders with your actual keys from Step 1.
4.  Uncomment line 51:
    ```javascript
    // await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY);
    ```
    (Remove the `//` at the start of the line).

## Step 3: Test It!
Run your website (`npm run dev`), type a message in the chat, and hit send. You should receive an email instantly!
