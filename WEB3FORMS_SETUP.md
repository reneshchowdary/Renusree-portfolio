# Web3Forms Setup Instructions

The contact form now uses Web3Forms to send emails directly without requiring visitors to use their email client.

## Setup Steps

1. **Get Your Free Access Key**
   - Go to https://web3forms.com
   - Enter your email: `renusree.kolluri@gmail.com`
   - Click "Get Access Key"
   - Check your email inbox for the access key

2. **Add Access Key to Environment Variables**
   - Open the `.env.local` file in the project root
   - Replace `YOUR_ACCESS_KEY_HERE` with your actual access key:
     ```
     NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-actual-key-here
     ```

3. **Restart the Development Server**
   - Stop the current server (Ctrl+C)
   - Run: `npm run dev`
   - The contact form will now send emails directly to renusree.kolluri@gmail.com

## How It Works

- When someone fills out the contact form, Web3Forms sends the message directly to your email
- No backend server needed
- Free and unlimited emails
- No registration required (just the access key)

## Testing

1. Fill out the contact form on your portfolio
2. Click "Send Message"
3. You should receive an email at renusree.kolluri@gmail.com within seconds
4. The form will show a success message

## Important Notes

- The `.env.local` file is already in `.gitignore` and won't be committed to Git
- Keep your access key private
- If you deploy to Vercel/Netlify, add the environment variable in their dashboard