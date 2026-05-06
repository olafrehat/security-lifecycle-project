# 🧪 Complete Testing Guide for Safe Drive System

## Quick Test Checklist

Follow these steps in order to verify the entire application is working:

### ✅ Step 1: Test Backend Health

1. Open your browser
2. Visit: `https://awjlgaoopdtpsyhdogww.supabase.co/functions/v1/make-server-84b1c4f2/health`
3. You should see: `{"status":"ok"}`

**If this fails**: The backend is not running. This is a critical issue.

---

### ✅ Step 2: Create Admin Account

1. Click "Get Started" on landing page
2. Go to "Sign Up" tab
3. Fill in:
   - **Name**: Test Admin
   - **Email**: admin@test.com
   - **Password**: admin123456
   - **Role**: Administrator
4. Click "Sign Up"
5. You should see: "Account created successfully! Please sign in."

**Expected**: Success toast message

**If signup fails**: Check browser console (F12) for error messages

---

### ✅ Step 3: Login as Admin

1. Switch to "Login" tab
2. Enter:
   - **Email**: admin@test.com
   - **Password**: admin123456
3. Click "Sign In"
4. You should see the **Admin Dashboard**

**Expected**: 
- Welcome message with your name
- "Users" and "Scenarios" tabs
- System statistics (will show 0s initially)

**If login fails**: 
- Check browser console for errors
- Verify email and password are correct
- Make sure you completed signup first

---

### ✅ Step 4: Create Scenarios (MINIMUM 10 REQUIRED)

**Important**: Tests require at least 10 scenarios to work!

1. On Admin Dashboard, click "Scenarios" tab
2. Click "+ Add Scenario" button
3. Fill in scenario details:
   - **Title**: "Urban Intersection - Pedestrian Crossing"
   - **Difficulty**: Medium
   - **Description**: "Watch for pedestrians at busy intersection"
   - **Video URL**: (leave empty for placeholder)
4. Click "Create Scenario"
5. **Repeat 9 more times** with different titles:
   - "Highway Merge - Lane Change"
   - "School Zone - Children Present"
   - "Rainy Conditions - Reduced Visibility"
   - "Night Driving - Limited Light"
   - "Parking Lot - Reversing Vehicle"
   - "Rural Road - Animal Crossing"
   - "Construction Zone - Workers Present"
   - "Residential Area - Parked Cars"
   - "Roundabout Navigation"

**Expected**: Each scenario appears in the list after creation

**Verification**: You should see 10 scenarios listed

---

### ✅ Step 5: Logout and Create Driver Account

1. Click "Logout" button (top right)
2. Click "Get Started"
3. Go to "Sign Up" tab
4. Fill in:
   - **Name**: Test Driver
   - **Email**: driver@test.com
   - **Password**: driver123456
   - **Role**: Driver (Test Taker)
5. Click "Sign Up"
6. See success message

---

### ✅ Step 6: Login as Driver

1. Switch to "Login" tab
2. Enter:
   - **Email**: driver@test.com
   - **Password**: driver123456
3. Click "Sign In"
4. You should see the **Driver Dashboard**

**Expected**:
- Welcome message
- "Start New Test" button
- Stats showing 0 tests completed
- Empty test history

---

### ✅ Step 7: Take a Test

1. Click "Start New Test" button
2. Wait for test to load (may take a few seconds)
3. You should see:
   - Video player with placeholder
   - "Click When You See a Hazard" button
   - Scenario counter (1 of 10)
   - Timer

**Test Flow**:
1. Watch the video (placeholder auto-plays)
2. Click "Click When You See a Hazard" button
3. See feedback message
4. Video automatically advances to next scenario
5. Repeat for all 10 scenarios

**Expected**: After 10 scenarios, you see the Results Page

---

### ✅ Step 8: View Test Results

After completing the test, you should see:

- **Overall Score**: Percentage (e.g., "70%")
- **Status**: Pass/Fail
- **Correct Hazards**: Number detected correctly
- **Missed Hazards**: Number missed
- **Average Reaction Time**: In milliseconds

**Color Indicators**:
- Green = Passed (60%+)
- Red = Failed (<60%)

**Performance Feedback**: Recommendations based on your score

**Expected**: Detailed breakdown of performance

---

### ✅ Step 9: View Test History

1. Click "Back to Dashboard"
2. You should see:
   - Updated stats (1 test completed, your score, etc.)
   - Test history showing the test you just took
   - Date/time of the test

**Expected**: Dashboard reflects your completed test

---

### ✅ Step 10: Create Instructor Account

1. Logout
2. Sign up with:
   - **Name**: Test Instructor
   - **Email**: instructor@test.com
   - **Password**: instructor123456
   - **Role**: Instructor
3. Login with instructor credentials

---

### ✅ Step 11: Test Instructor Features

1. On Instructor Dashboard, you should see:
   - List of all drivers (at least "Test Driver")
   - Option to "View Details" for each driver

2. Click "View Details" for "Test Driver"
3. You should see:
   - Driver's stats
   - Complete test history
   - Performance metrics

**Expected**: Instructor can monitor driver progress

---

### ✅ Step 12: Verify Admin Analytics

1. Logout and login as admin (admin@test.com)
2. View dashboard stats:
   - **Total Users**: Should show 3 (admin + driver + instructor)
   - **Total Scenarios**: Should show 10
   - **System Average Score**: Should reflect the driver's test score
   - **Total Tests**: Should show 1

**Expected**: Accurate system-wide statistics

---

## 🎯 Common Issues and Solutions

### Issue: "Failed to start test"

**Cause**: Not enough scenarios (need minimum 10)

**Solution**: 
- Login as admin
- Create at least 10 scenarios
- Try starting test again

---

### Issue: Login shows "Error loading application"

**Cause**: User details not loaded properly

**Solution**: 
- Check browser console for errors
- Try logging out and logging in again
- Verify backend health endpoint works

---

### Issue: Can't see other users as instructor

**Cause**: No drivers have signed up yet

**Solution**:
- Create at least one driver account first
- Have the driver take a test
- Refresh instructor dashboard

---

### Issue: Videos not playing

**Expected Behavior**: Videos use placeholders by default
- Placeholder videos are gray rectangles
- They auto-play and auto-advance after ~5 seconds
- This is normal until admin uploads actual video URLs

---

### Issue: Scenarios not appearing in test

**Cause**: 
1. Not enough scenarios (need 10+)
2. Backend not responding

**Solution**:
1. Verify 10+ scenarios exist (login as admin)
2. Check backend health endpoint
3. Check browser console for errors

---

## 🔍 Debug Checklist

If something isn't working, check these in order:

### 1. Backend Status
```
Visit: https://awjlgaoopdtpsyhdogww.supabase.co/functions/v1/make-server-84b1c4f2/health
Expected: {"status":"ok"}
```

### 2. Browser Console
- Press F12
- Go to Console tab
- Look for errors (red text)
- Check Network tab for failed requests

### 3. Authentication
- Make sure you signed up before trying to login
- Passwords must be 6+ characters
- Email must be valid format

### 4. Data Requirements
- **For Tests**: Minimum 10 scenarios required
- **For Instructor View**: At least 1 driver must exist
- **For Analytics**: At least 1 completed test required

---

## 📊 Test Data Summary

After completing all steps, you should have:

**Users** (3):
1. admin@test.com (Admin)
2. driver@test.com (Driver)
3. instructor@test.com (Instructor)

**Scenarios** (10+):
- Various driving hazard scenarios

**Tests** (1+):
- At least one completed test by driver

**Results** (1+):
- Test results with scores and analytics

---

## ✨ Success Criteria

The system is fully functional if:

✅ Backend health check returns OK
✅ Can signup and login with all 3 roles
✅ Admin can create scenarios
✅ Driver can start and complete tests
✅ Results page shows accurate scores
✅ Test history is saved and displayed
✅ Instructor can view driver performance
✅ Admin can see system-wide statistics
✅ Logout works correctly
✅ No console errors during normal operation

---

## 🎓 Next Steps

Once basic testing is complete:

1. **Add Real Videos**: Upload actual hazard perception videos
2. **Create More Scenarios**: Add variety and difficulty levels
3. **Test with Multiple Drivers**: Create several driver accounts
4. **Monitor Performance**: Use instructor/admin dashboards
5. **Gather Feedback**: Test with real users

---

## 🐛 Reporting Issues

If you encounter bugs:

1. Check this guide first
2. Review browser console errors
3. Verify backend health
4. Check if minimum data requirements are met
5. Note exact steps to reproduce
6. Check error messages carefully

---

**System is ready for testing! Start with Step 1 above.**
