const express = require('express');
const app = express();
const path = require('path');
const mongooseConnect = require('./config/db.config');
const blogModel = require('./models/blogModel');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View engine + static files
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

// Home page → Blog submission form
app.get('/', (req, res) => {
  res.render('blog', { 
    title: 'Create Your Blog',
  });
});

// Save new blog
app.post('/add-blog', async (req, res) => {
  try {
    const { title, content } = req.body;

    const blog = new blogModel({
      title,
      content
    });

    const blogData = await blog.save();
    console.log('Blog saved:', blogData);

    // redirect to blogs page after submit
    res.redirect('/blogs');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error saving blog');
  }
});

// Show all blogs
app.get('/blogs', async (req, res) => {
  try {
    const blogs = await blogModel.find();
    res.render('viewBlogs', { title: 'My Blogs', blogs });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching blogs');
  }
});

// Show edit page with pre-filled blog data
app.get('/edit-blog/:id', async (req, res) => {
  const blog = await blogModel.findById(req.params.id);
  res.render('edit', { blog });
});

// Update blog
app.post('/update-blog/:id', async (req, res) => {
  const { title, content } = req.body;
  await blogModel.findByIdAndUpdate(req.params.id, { title, content });
  res.redirect('/blogs');
});
// Delete blog
// Delete blog
app.post('/delete-blog/:id', async (req, res) => {
  try {
    await blogModel.findByIdAndDelete(req.params.id);
    res.redirect('/blogs'); // Go back to blogs list after delete
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting blog");
  }
});


// MongoDB connection
mongooseConnect();

// Start server
const port = 3000;
app.listen(port, () => {
  console.log(`Mini blog server is running on http://localhost:${port}`);
});
