# Quick Fix for Nodemon Crash

## The Problem
The server crashes because the `.env` file is missing or doesn't have a valid MongoDB connection string.

## Solution Steps

### Step 1: Get Your MongoDB Connection String

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign in or create a free account
3. Create a new cluster (choose FREE tier)
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Copy the connection string (it looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 2: Update Your .env File

Open `backend/.env` and replace the placeholder with your actual connection string:

**Current (placeholder):**
```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/realtust?retryWrites=true&w=majority
```

**Update it to (example):**
```
MONGODB_URI=mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/realtust?retryWrites=true&w=majority
```

**Important:**
- Replace `<username>` with your MongoDB username
- Replace `<password>` with your MongoDB password
- Add `/realtust` before the `?` to specify the database name
- Make sure there are no spaces or extra characters

### Step 3: Whitelist Your IP Address

1. In MongoDB Atlas, go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) or add your specific IP
4. Click "Confirm"

### Step 4: Restart the Server

```bash
cd backend
npm run dev
```

You should now see:
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
Server running on port 5000
```

## Alternative: Use Local MongoDB (if you have it installed)

If you have MongoDB installed locally, you can use:
```
MONGODB_URI=mongodb://localhost:27017/realtust
```

## Still Having Issues?

1. **Check if .env file exists**: Make sure `backend/.env` file exists
2. **Check file format**: Make sure there are no extra spaces or quotes around values
3. **Check MongoDB connection**: Test your connection string in MongoDB Compass
4. **Check port**: Make sure port 5000 is not already in use

## Test Connection

Once running, visit: `http://localhost:5000/api/health`

You should see: `{"message":"Server is running"}`

