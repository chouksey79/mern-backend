# How to Get Your MongoDB Connection String

## The Problem
Your `.env` file has placeholder values:
```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/realtust?retryWrites=true&w=majority
```

This is NOT a real connection string - you need to replace it with your actual MongoDB Atlas connection string.

## Step-by-Step Guide

### Step 1: Go to MongoDB Atlas
Visit: https://www.mongodb.com/cloud/atlas

### Step 2: Sign In or Create Account
- If you don't have an account, click "Try Free" and create one
- If you have an account, sign in

### Step 3: Create a Cluster (if you don't have one)
1. Click "Build a Database"
2. Choose "FREE" (M0) tier
3. Select a cloud provider and region (closest to you)
4. Click "Create"
5. Wait 3-5 minutes for cluster to be created

### Step 4: Create Database User
1. Go to "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter a username (e.g., `admin`)
5. Enter a password (SAVE THIS PASSWORD!)
6. Set privileges to "Atlas admin" or "Read and write to any database"
7. Click "Add User"

### Step 5: Whitelist Your IP
1. Go to "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) - this adds `0.0.0.0/0`
4. Click "Confirm"

### Step 6: Get Connection String
1. Go back to "Database" (left sidebar)
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select "Node.js" as driver
5. Copy the connection string (it will look like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 7: Update Your .env File

**Replace the placeholders in the connection string:**

1. Replace `<username>` with your database username (from Step 4)
2. Replace `<password>` with your database password (from Step 4)
3. Add `/realtust` before the `?` to specify database name

**Example:**
If your connection string is:
```
mongodb+srv://<username>:<password>@cluster0.abc123.mongodb.net/?retryWrites=true&w=majority
```

And your username is `admin` and password is `mypass123`, it should become:
```
mongodb+srv://admin:mypass123@cluster0.abc123.mongodb.net/realtust?retryWrites=true&w=majority
```

### Step 8: Update backend/.env File

Open `backend/.env` and replace the MONGODB_URI line:

**Before:**
```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/realtust?retryWrites=true&w=majority
```

**After (with your actual values):**
```
MONGODB_URI=mongodb+srv://admin:mypass123@cluster0.abc123.mongodb.net/realtust?retryWrites=true&w=majority
```

### Step 9: Restart Server
```bash
cd backend
npm run dev
```

You should now see:
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
Server running on port 5000
```

## Important Notes

1. **Never commit your .env file** - It contains sensitive information
2. **The connection string format is:**
   ```
   mongodb+srv://USERNAME:PASSWORD@CLUSTER-NAME.mongodb.net/DATABASE-NAME?retryWrites=true&w=majority
   ```
3. **Make sure there are NO spaces** in the connection string
4. **Special characters in password** - If your password has special characters like `@`, `#`, `$`, etc., you need to URL-encode them:
   - `@` becomes `%40`
   - `#` becomes `%23`
   - `$` becomes `%24`
   - etc.

## Troubleshooting

### Error: "Authentication failed"
- Check your username and password are correct
- Make sure you're using the database user password, not your MongoDB Atlas account password

### Error: "IP not whitelisted"
- Go to Network Access and add your IP or allow from anywhere

### Error: "ENOTFOUND"
- Make sure you copied the entire connection string correctly
- Check that the cluster name matches (e.g., `cluster0.abc123.mongodb.net`)

### Still having issues?
- Try using MongoDB Compass (desktop app) to test your connection string first
- Make sure your cluster is fully deployed (not still creating)

