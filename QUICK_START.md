# 🚀 Quick Start Guide - Safe Drive System

## ⚡ 5-Minute Setup & Test

### Step 1: Verify Backend (30 seconds)

Open this link in your browser:
```
https://awjlgaoopdtpsyhdogww.supabase.co/functions/v1/make-server-84b1c4f2/health
```

**Expected Response**: `{"status":"ok"}`

✅ **If you see this** → Backend is working! Continue to Step 2.
❌ **If you don't** → There's a backend issue. Please report this.

---

### Step 2: Create Admin Account (1 minute)

1. Click **"Get Started"**
2. Click **"Sign Up"** tab
3. Enter:
   ```
   Name: Admin
   Email: admin@demo.com
   Password: admin123456
   Role: Administrator
   ```
4. Click **"Sign Up"**
5. You should see: "Account created successfully!"

---

### Step 3: Login as Admin (30 seconds)

1. Click **"Login"** tab
2. Enter:
   ```
   Email: admin@demo.com
   Password: admin123456
   ```
3. Click **"Sign In"**
4. You should see the **Admin Dashboard**

---

### Step 4: Create 10 Scenarios (2 minutes)

**IMPORTANT**: You MUST create at least 10 scenarios for tests to work!

1. Click **"Scenarios"** tab
2. Click **"+ Add Scenario"** 10 times
3. For each scenario:
   - **Title**: "Test Scenario 1" (increment number for each)
   - **Difficulty**: Medium
   - **Description**: "Test hazard scenario"
   - **Video URL**: Leave empty
   - Click **"Create Scenario"**

**Quick Tip**: You can use these titles:
- Test Scenario 1
- Test Scenario 2
- Test Scenario 3
- Test Scenario 4
- Test Scenario 5
- Test Scenario 6
- Test Scenario 7
- Test Scenario 8
- Test Scenario 9
- Test Scenario 10

---

### Step 5: Create & Test as Driver (2 minutes)

1. **Logout** (top right button)
2. Click **"Get Started"**
3. **Sign Up** as driver:
   ```
   Name: Driver
   Email: driver@demo.com
   Password: driver123456
   Role: Driver (Test Taker)
   ```
4. **Login** with driver credentials
5. Click **"Start New Test"**
6. You'll see 10 scenarios (placeholders)
7. For each scenario:
   - Watch the timer count up
   - Optionally click "Click When You See a Hazard"
   - After 10 seconds, click "Next Question"
8. After 10 scenarios, click **"Complete Test"**
9. View your **Results**!

---

## ✅ Success Checklist

After completing these steps, you should have:

- ✅ Admin account created
- ✅ Driver account created  
- ✅ 10 scenarios in the system
- ✅ 1 completed test
- ✅ Test results displayed
- ✅ Dashboard showing stats

---

## 🎯 What to Test Next

### Test Instructor Features

1. Logout
2. Create instructor account:
   ```
   Name: Instructor
   Email: instructor@demo.com
   Password: instructor123456
   Role: Instructor
   ```
3. Login and view driver performance

### Test Multiple Tests

1. Login as driver again
2. Take another test
3. View improved stats and history

### Test Real Videos

1. Login as admin
2. Edit a scenario
3. Add a video URL (must be publicly accessible)
4. Login as driver and take test with real video

---

## 🐛 Troubleshooting

### "Failed to start test"
**Problem**: Not enough scenarios
**Solution**: Create at least 10 scenarios as admin

### Can't login after signup
**Problem**: Wrong credentials or not signed up
**Solution**: 
- Make sure password is 6+ characters
- Try signing up again with a different email
- Check browser console (F12) for errors

### Video doesn't advance
**Problem**: Placeholder videos auto-advance after 10 seconds
**Solution**: 
- Wait 10 seconds
- Click "Next Question" when it appears
- For real videos, they advance when video ends

### Dashboard shows 0 stats
**Problem**: No tests completed yet
**Solution**: Complete at least one test as a driver

---

## 📊 Test Accounts Summary

After quick start, you'll have these accounts:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@demo.com | admin123456 |
| Driver | driver@demo.com | driver123456 |
| Instructor | instructor@demo.com | instructor123456 |

---

## 🎓 Understanding the System

### How Tests Work

1. **Driver starts test** → System selects 10 random scenarios
2. **Each scenario plays** → Timer starts counting
3. **Driver clicks button** → Click time is recorded
4. **System calculates** → Reaction time vs hazard timing
5. **Scoring** → Correct if clicked within 3 seconds of hazard
6. **Results** → Shows score, accuracy, reaction times

### Scoring System

- **Total Score** = (Correct Hazards / 10) × 100
- **Pass Threshold** = 60%
- **Reaction Time** = Click time - Hazard appearance time
- **Green = Correct** (clicked within 3 seconds)
- **Red = Missed** (no click or too late)

### User Roles

- **Driver**: Takes tests, views own results
- **Instructor**: Views all drivers, monitors performance
- **Admin**: Manages scenarios, users, system settings

---

## 🔄 Reset & Start Fresh

If you want to start over:

1. Logout from current account
2. Create new accounts with different emails
3. Old data remains in database (this is a feature!)

---

## 💡 Pro Tips

1. **Create diverse scenarios** with different difficulties
2. **Take multiple tests** to see progress tracking
3. **Test all three roles** to see different dashboards
4. **Check browser console** (F12) if something seems wrong
5. **Read error messages** carefully - they usually explain the issue

---

## 📝 Next Steps

Once you've completed the quick start:

1. ✅ Review the `TESTING_GUIDE.md` for comprehensive testing
2. ✅ Check `ARCHITECTURE.md` to understand system design
3. ✅ Read `TROUBLESHOOTING.md` for common issues
4. ✅ Explore all dashboard features
5. ✅ Test edge cases (wrong password, exit test, etc.)

---

**Ready? Start with Step 1 above! 🚀**

Total Time: ~5-7 minutes
