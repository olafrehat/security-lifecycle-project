# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### Signup Not Working

If you're experiencing issues with user signup, check the following:

#### 1. Check Browser Console
Open your browser's Developer Tools (F12) and check the Console tab for error messages.

#### 2. Verify Backend is Running
The backend should be automatically deployed. You can test it by visiting:
```
https://awjlgaoopdtpsyhdogww.supabase.co/functions/v1/make-server-84b1c4f2/health
```
This should return: `{"status":"ok"}`

#### 3. Common Error Messages

**"Failed to create user"**
- Check that all fields are filled in (Name, Email, Password, Role)
- Password must be at least 6 characters
- Email must be valid format

**"Network error"**
- Check your internet connection
- Verify the Supabase project is active

**"Unauthorized"**
- This usually happens after signup - the user must log in separately
- After signup, switch to the "Login" tab and sign in

#### 4. Backend Environment Variables

The backend needs these environment variables (automatically set by Supabase):
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

### Test Data Not Appearing

If scenarios or test data aren't showing up:

1. **Admin Must Create Scenarios First**
   - Log in as Admin
   - Go to Scenarios tab
   - Create at least 10 scenarios
   - Tests require 10 scenarios minimum

2. **Check Data Persistence**
   - Data is stored in Supabase KV Store
   - Check backend logs for any storage errors

### Login Issues

**Can't log in after signup:**
- Make sure you're using the exact email and password from signup
- Passwords are case-sensitive
- Try the "Signup" tab to create a new test account

### Video Playback Issues

Videos currently use placeholders. To add real videos:
1. Log in as Admin
2. Create/edit a scenario
3. Add a video URL (must be publicly accessible)
4. Supported formats: MP4, WebM

## Testing the Application

### Quick Test Flow

1. **Create Admin Account**
   ```
   Email: admin@test.com
   Password: admin123
   Name: Test Admin
   Role: Administrator
   ```

2. **Log in and Create Scenarios**
   - Need at least 10 scenarios for tests to work
   - Use the "Add Scenario" button

3. **Create Driver Account**
   ```
   Email: driver@test.com
   Password: driver123
   Name: Test Driver
   Role: Driver
   ```

4. **Take a Test**
   - Log in as driver
   - Click "Start New Test"
   - Click the hazard button during videos
   - Complete all 10 scenarios

5. **View Results**
   - See your score and reaction times
   - Check test history on dashboard

### Testing Instructor Features

1. Create an instructor account
2. Create several driver accounts
3. Have drivers take tests
4. Log in as instructor to view driver performance

## Backend Architecture Note

### About Deno vs Node.js

The backend runs on **Supabase Edge Functions using Deno** (not Node.js). This is a platform limitation but has advantages:

**Similarities to Node.js:**
- JavaScript/TypeScript syntax
- Can use npm packages with `npm:` prefix
- Similar async/await patterns
- Similar API design

**Advantages of Deno:**
- More secure by default
- Built-in TypeScript support
- Modern module system
- Better performance

**Why Not Pure Node.js:**
Figma Make's infrastructure is built on Supabase, which uses Deno for Edge Functions. This cannot be changed, but Deno provides equivalent functionality.

## Debugging Backend Issues

### Check Backend Logs

1. Open browser DevTools (F12)
2. Go to Network tab
3. Perform an action (signup, login, etc.)
4. Look for API calls to `/functions/v1/make-server-84b1c4f2/`
5. Check Response tab for error messages

### Common Backend Errors

**500 Internal Server Error**
- Check backend logs in Supabase dashboard
- Verify environment variables are set
- Check data format in requests

**401 Unauthorized**
- Token may be expired
- Log out and log back in
- Check Authorization header is being sent

**403 Forbidden**
- User doesn't have permission for this action
- Check user role is correct
- Admin-only actions require admin role

## Need More Help?

If issues persist:
1. Check the browser console for detailed error messages
2. Verify all dependencies are installed
3. Clear browser cache and cookies
4. Try a different browser
5. Check Supabase project status

## Performance Tips

- First load may be slower (Supabase cold start)
- Subsequent requests are faster
- Video placeholders load instantly
- Real videos depend on internet speed

---

For production deployment, you would need:
- Custom domain configuration
- Email service setup (for email verification)
- Video hosting service (for scenario videos)
- Database backup strategy
- Monitoring and logging service
