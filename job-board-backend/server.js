//Import Dependencies
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const admin = require('firebase-admin');

//Initialize Express App 
const app = express();
const PORT = 3001;

//Initialize Firebase Admin SDK 
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

//Middleware & Config 
app.use(cors());
app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });

//User Authentication & Profile Routes

app.post('/api/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const usersRef = db.collection('users');
        const snapshot = await usersRef.where('email', '==', email).get();
        if (!snapshot.empty) {
            return res.status(400).json({ message: 'User with this email already exists.' });
        }
        
        const allUsersSnapshot = await usersRef.get();
        const role = allUsersSnapshot.empty ? 'admin' : 'user';

        const newUser = { name, email, password, role };
        const docRef = await usersRef.add(newUser);
        
        console.log('New user saved to Firestore with ID:', docRef.id);
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error.' });
    }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const usersRef = db.collection('users');
        const snapshot = await usersRef.where('email', '==', email).where('password', '==', password).get();
        
        if (snapshot.empty) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }
        
        const userDoc = snapshot.docs[0];
        const user = { id: userDoc.id, ...userDoc.data() };
        
        res.status(200).json({ message: 'Login successful!', user: user });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error.' });
    }
});

app.patch('/api/profile', async (req, res) => {
    const userId = req.headers['x-user-id'];
    try {
        const userRef = db.collection('users').doc(userId);
        await userRef.update(req.body);
        const updatedDoc = await userRef.get();
        const updatedUser = { id: updatedDoc.id, ...updatedDoc.data() };

        res.status(200).json({ message: 'Profile updated successfully!', user: updatedUser });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error.' });
    }
});

//Public Job & Application Routes
 
app.get('/api/jobs', async (req, res) => {
    try {
        const jobsSnapshot = await db.collection('jobs').get();
        const jobs = jobsSnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch jobs.' });
    }
});

app.post('/api/jobs/:id/apply', upload.single('resume'), async (req, res) => {
    const { name, email } = req.body;
    try {
        const jobRef = db.collection('jobs').doc(req.params.id);
        await jobRef.collection('applications').add({
            name,
            email,
            status: 'Applied',
            submittedAt: admin.firestore.FieldValue.serverTimestamp()
        });
        res.status(200).json({ message: 'Application submitted successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to submit application.' });
    }
});

//Admin Panel Routes
// Admin security check middleware
const isAdmin = async (req, res, next) => {
    const userId = req.headers['x-user-id'];
    if (!userId) return res.status(401).json({ message: 'No user ID provided.' });

    try {
        const userDoc = await db.collection('users').doc(userId).get();
        if (!userDoc.exists || userDoc.data().role !== 'admin') {
            return res.status(403).json({ message: 'Forbidden: Admins only.' });
        }
        next(); // User is an admin, proceed.
    } catch (error) {
        res.status(500).json({ message: 'Internal server error.' });
    }
};

//Endpoint to get dashboard statistics
app.get('/api/admin/stats', isAdmin, async (req, res) => {
    try {
        const usersSnapshot = await db.collection('users').get();
        const jobsSnapshot = await db.collection('jobs').get();
        
        let totalApplications = 0;
        for (const jobDoc of jobsSnapshot.docs) {
            const appsSnapshot = await jobDoc.ref.collection('applications').get();
            totalApplications += appsSnapshot.size;
        }

        res.json({
            totalUsers: usersSnapshot.size,
            totalJobs: jobsSnapshot.size,
            totalApplications: totalApplications,
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch stats.' });
    }
});

//Endpoint to get all users
app.get('/api/admin/users', isAdmin, async (req, res) => {
    try {
        const usersSnapshot = await db.collection('users').get();
        const users = usersSnapshot.docs.map(doc => {
            const { password, ...userData } = doc.data(); // Exclude password from response
            return { id: doc.id, ...userData };
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch users.' });
    }
});

//Endpoint to delete a user
app.delete('/api/admin/users/:id', isAdmin, async (req, res) => {
    try {
        await db.collection('users').doc(req.params.id).delete();
        res.status(200).json({ message: 'User deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete user.' });
    }
});

// Endpoint to post a job
app.post('/api/admin/jobs', isAdmin, async (req, res) => {
    try {
        const newJob = {
            ...req.body,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };
        const docRef = await db.collection('jobs').add(newJob);
        res.status(201).json({ _id: docRef.id, ...newJob });
    } catch (error) {
        res.status(500).json({ message: 'Failed to create job.' });
    }
});

// Endpoint to get applications for a job
app.get('/api/admin/jobs/:id/applications', isAdmin, async (req, res) => {
    try {
        const appsRef = db.collection('jobs').doc(req.params.id).collection('applications');
        const snapshot = await appsRef.get();
        const applications = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch applications.' });
    }
});

// Endpoint to update application status
app.patch('/api/admin/applications/:jobId/:appId/status', isAdmin, async (req, res) => {
    const { jobId, appId } = req.params;
    const { status } = req.body;
    try {
        const appRef = db.collection('jobs').doc(jobId).collection('applications').doc(appId);
        await appRef.update({ status });
        res.status(200).json({ message: 'Status updated successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update status.' });
    }
});


//Start the Server 
app.listen(PORT, () => {
  console.log(`✅ Backend server is now connected to Firestore and running on http://localhost:${PORT}`);
});