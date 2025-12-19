# Backend Setup Instructions

## Step 1: Create .env File

Create a `.env` file in the `backend` directory with the following content:

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
NODE_ENV=development
```

## Step 2: Get MongoDB Connection String

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or sign in
3. Create a new cluster (free tier available)
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Copy the connection string
7. Replace `<password>` with your database password
8. Replace `<dbname>` with `realtust` or your preferred database name

Example connection string format:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/realtust?retryWrites=true&w=majority
```

## Step 3: Update .env File

Replace `your_mongodb_connection_string_here` in the `.env` file with your actual MongoDB connection string.

## Step 4: Install Dependencies

If you haven't already:
```bash
cd backend
npm install
```

## Step 5: Start the Server

```bash
npm start
# or for development with auto-reload
npm run dev
```

## Common Issues

### Issue: "MongoDB connection error"
- **Solution**: Check your MongoDB connection string in `.env`
- Make sure your IP is whitelisted in MongoDB Atlas (or use 0.0.0.0/0 for development)
- Verify your database password is correct

### Issue: "Port already in use"
- **Solution**: Change the PORT in `.env` to a different number (e.g., 5001)
- Or stop the process using port 5000

### Issue: "Cannot find module"
- **Solution**: Run `npm install` in the backend directory

### Issue: "EADDRINUSE: address already in use"
- **Solution**: 
  - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <pid> /F`
  - Mac/Linux: `lsof -ti:5000 | xargs kill -9`

## Testing the Connection

Once the server starts, you should see:
```
MongoDB Connected: cluster0.xxxxx.mongodb.net
Server running on port 5000
```

Visit `http://localhost:5000/api/health` to verify the server is running.

