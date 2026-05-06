# 🔍 System Health Check

Use this checklist to diagnose any issues with the Safe Drive system.

## 1️⃣ Backend Health Check

### Test the Backend
Open in browser:
```
https://awjlgaoopdtpsyhdogww.supabase.co/functions/v1/make-server-84b1c4f2/health
```

**Expected**: `{"status":"ok"}`

| Status | Meaning | Action |
|--------|---------|--------|
| ✅ Shows `{"status":"ok"}` | Backend is running | Continue to next check |
| ❌ Error or timeout | Backend issue | Report to support |
| ⚠️ Other JSON | Backend running but may have issues | Continue but watch for errors |

---

## 2️⃣ Frontend Check

### Check App Loads
1. Open the application URL
2. You should see the **Landing Page** with:
   - "Safe Drive" logo and title
   - "Professional Hazard Perception Training"
   - "Get Started" button
   - Features list

**Expected**: Clean landing page, no errors

### Check Browser Console
1. Press `F12` (or right-click → Inspect)
2. Go to **Console** tab
3. Look for errors (red text)

| What You See | Status | Action |
|--------------|--------|--------|
| No errors or only info messages | ✅ Good | Continue |
| Warning messages (yellow) | ⚠️ OK | Monitor but continue |
| Red error messages | ❌ Issue | Note the error and report |

---

## 3️⃣ Authentication Check

### Test Signup

1. Click "Get Started"
2. Click "Sign Up" tab
3. Fill in ALL fields:
   - Name: Test User
   - Email: test@example.com
   - Password: test123456 (must be 6+ chars)
   - Role: Driver
4. Click "Sign Up"

**Expected Results**:

| Result | Status | Next Step |
|--------|--------|-----------|
| "Account created successfully!" toast | ✅ Good | Test login |
| "Email already registered" error | ⚠️ Expected if account exists | Try different email |
| "Password must be at least 6 characters" | ❌ Fix | Use longer password |
| Network error or timeout | ❌ Backend issue | Check backend health |
| Other error | ❌ Issue | Note exact error message |

### Test Login

1. Click "Login" tab
2. Enter credentials from signup
3. Click "Sign In"

**Expected Results**:

| Result | Status | Next Step |
|--------|--------|-----------|
| Dashboard loads | ✅ Perfect! | System working |
| "Logged in successfully!" then dashboard | ✅ Perfect! | System working |
| "Invalid credentials" | ❌ Wrong email/password | Try again carefully |
| "Error loading application" | ❌ Data issue | Check console for details |
| Stays on login page | ❌ Session issue | Check console errors |

---

## 4️⃣ Dashboard Check

After successful login, verify dashboard loads:

### For Driver Role:
- ✅ Welcome message with your name
- ✅ "Start New Test" button
- ✅ Statistics cards (may show 0)
- ✅ "Test History" section (may be empty)
- ✅ Logout button (top right)

### For Instructor Role:
- ✅ Welcome message
- ✅ "Drivers" list
- ✅ Statistics
- ✅ Logout button

### For Admin Role:
- ✅ Welcome message
- ✅ "Users" and "Scenarios" tabs
- ✅ System statistics
- ✅ "Add Scenario" button
- ✅ Logout button

**If Dashboard Doesn't Load**:

1. Check browser console for errors
2. Check if `userDetails` is null (look for console log)
3. Try logging out and back in
4. Try with a fresh signup

---

## 5️⃣ Data Flow Check

### Test Scenario Creation (Admin Only)

1. Login as admin
2. Go to "Scenarios" tab
3. Click "+ Add Scenario"
4. Fill in:
   - Title: Test Scenario
   - Difficulty: Medium
   - Description: Test
   - Video URL: (leave empty)
5. Click "Create Scenario"

**Expected**:
- ✅ Success toast
- ✅ Scenario appears in list
- ✅ Can see scenario details

**If Fails**:
- Check console for errors
- Verify you're logged in as admin
- Check backend health

### Test Starting a Test (Driver Only)

**Prerequisites**: At least 10 scenarios must exist!

1. Login as driver
2. Click "Start New Test"
3. Wait for test to load

**Expected**:
- ✅ Test interface loads
- ✅ Shows "Question 1 of 10"
- ✅ Progress bar visible
- ✅ Timer starts counting
- ✅ Hazard button is clickable

**If Fails**:

| Error Message | Cause | Solution |
|---------------|-------|----------|
| "Not enough scenarios" | < 10 scenarios | Create more as admin |
| "Failed to start test" | Backend issue | Check backend health |
| Blank screen | Frontend issue | Check console errors |
| Loading forever | Network/timeout | Check network tab |

---

## 6️⃣ Test Completion Check

1. Start a test (as driver)
2. Click hazard button on a few scenarios
3. Wait for each scenario to end (10 seconds for placeholders)
4. Click "Next Question" until all 10 done
5. Click "Complete Test"

**Expected**:
- ✅ Results page loads
- ✅ Shows score percentage
- ✅ Shows correct/missed count
- ✅ Shows reaction times
- ✅ "Back to Dashboard" button works
- ✅ Test appears in history

**If Fails**:
- Check console for errors during test
- Verify all 10 scenarios were completed
- Check backend health
- Look for network errors

---

## 7️⃣ Network Check

### Using Browser DevTools

1. Open DevTools (F12)
2. Go to **Network** tab
3. Perform an action (login, start test, etc.)
4. Look at API calls

**Healthy Network Activity**:

| Endpoint | Method | Expected Status |
|----------|--------|----------------|
| `/auth/signup` | POST | 200 |
| `/auth/session` | GET | 200 |
| `/scenarios` | GET | 200 |
| `/tests/start` | POST | 200 |
| `/tests/:id/responses` | POST | 200 |
| `/tests/:id/complete` | POST | 200 |

**Problem Indicators**:

| Status Code | Meaning | Action |
|-------------|---------|--------|
| 200 | ✅ Success | Good! |
| 400 | ❌ Bad request | Check request data |
| 401 | ❌ Unauthorized | Re-login |
| 403 | ❌ Forbidden | Wrong role/permissions |
| 404 | ❌ Not found | Check URL/route |
| 500 | ❌ Server error | Backend issue |
| Failed | ❌ Network error | Connection issue |

---

## 8️⃣ Console Logging Check

Good indicators in console:

### During Login:
```
Session data from backend: {session: {...}}
Login session data: {session: {...}}
Logged in successfully!
```

### During Test:
```
Test started!
Hazard detected!
Response recorded
```

### During Navigation:
```
Loading test history...
Scenarios loaded: 10
```

**Red Flags** (these are bad):
```
❌ 401 Unauthorized
❌ Failed to fetch
❌ Network error
❌ Cannot read property of undefined
❌ user is not defined
```

---

## 9️⃣ Data Persistence Check

### Test that data is saved:

1. Login as driver
2. Complete a test
3. Note your score
4. **Logout**
5. **Login again**
6. Check dashboard

**Expected**:
- ✅ Test history shows completed test
- ✅ Stats show correct numbers
- ✅ Score matches what you got

**If data is lost**:
- Backend storage may have issues
- Check if test was actually completed
- Verify backend is storing data in KV

---

## 🎯 Common Issue Patterns

### Pattern 1: "Can't login after signup"

**Symptoms**:
- Signup works
- Login fails or shows error

**Diagnosis**:
1. Check if password is 6+ characters
2. Verify email is exactly the same
3. Check console for auth errors
4. Try signup with new email

**Solution**:
- User details may not be in database
- System uses fallback (user metadata)
- Should still work - check console logs

---

### Pattern 2: "Dashboard shows error"

**Symptoms**:
- Login succeeds
- Dashboard doesn't load
- Shows "Error loading application"

**Diagnosis**:
1. Check console: look for `userDetails is null`
2. Check if backend session endpoint works
3. Verify user role is set

**Solution**:
- System should use fallback user data
- If still broken, logout and login again
- Try clearing browser cache

---

### Pattern 3: "Can't start test"

**Symptoms**:
- "Start New Test" button does nothing
- Error: "Not enough scenarios"

**Diagnosis**:
1. Check number of scenarios (need 10+)
2. Login as admin to verify

**Solution**:
- Create more scenarios as admin
- Need minimum 10 scenarios

---

### Pattern 4: "Test doesn't advance"

**Symptoms**:
- Test starts
- Video/placeholder doesn't end
- Can't click "Next"

**Diagnosis**:
- Placeholders should auto-advance after 10 seconds
- Check if timer is running

**Solution**:
- Wait full 10 seconds
- Button appears when video ends
- Check console for JavaScript errors

---

## 📋 Full System Verification Checklist

Run through this checklist to verify everything:

- [ ] Backend health check returns OK
- [ ] Landing page loads without errors
- [ ] Can signup with all 3 roles (driver, instructor, admin)
- [ ] Can login with all created accounts
- [ ] Driver dashboard loads and shows correct info
- [ ] Instructor dashboard loads and shows drivers
- [ ] Admin dashboard loads and shows users/scenarios
- [ ] Admin can create scenarios
- [ ] At least 10 scenarios exist
- [ ] Driver can start test
- [ ] Test shows all 10 scenarios
- [ ] Can click hazard button
- [ ] Timer counts up correctly
- [ ] Scenarios advance after timeout
- [ ] Can complete full test
- [ ] Results page shows accurate data
- [ ] Test appears in history
- [ ] Stats update after test
- [ ] Can logout and login again
- [ ] Data persists across sessions
- [ ] Instructor can see driver tests
- [ ] No console errors during normal flow

---

## 🆘 Emergency Debug Info

If nothing works, collect this info:

1. **Backend Status**: (OK / Error)
2. **Signup Result**: (Success / Error message)
3. **Login Result**: (Success / Error message)
4. **Console Errors**: (Copy all red errors)
5. **Network Tab**: (Screenshot of failed requests)
6. **Browser**: (Chrome / Firefox / Safari / Other)
7. **Actions Taken**: (What you clicked before error)

---

## ✅ Success Criteria

System is healthy if:

1. ✅ Backend health check passes
2. ✅ Can signup new users
3. ✅ Can login successfully
4. ✅ Dashboard loads for each role
5. ✅ Admin can create scenarios
6. ✅ Driver can complete tests
7. ✅ Results are saved and displayed
8. ✅ No console errors during normal flow

If all above pass: **System is fully functional!** 🎉

---

**Last Updated**: System is designed to be robust with multiple fallbacks. Even if backend has minor issues, it should still work using local session data.
