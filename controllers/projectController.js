const Project = require('../models/Project');
const path = require('path');
const cropImage = require('../middleware/imageCropper');

// Get all projects
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single project
exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create project
exports.createProject = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const originalPath = req.file.path;
    const ext = path.extname(originalPath);
    const croppedPath = originalPath.replace(ext, '-cropped' + ext);
    
    // Crop image to 450x350
    await cropImage(originalPath, croppedPath, 450, 350);
    
    const project = new Project({
      name: req.body.name,
      description: req.body.description,
      image: `/uploads/${path.basename(croppedPath)}`
    });

    const savedProject = await project.save();
    res.status(201).json(savedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update project
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const updateData = {
      name: req.body.name || project.name,
      description: req.body.description || project.description
    };

    if (req.file) {
      const originalPath = req.file.path;
      const ext = path.extname(originalPath);
      const croppedPath = originalPath.replace(ext, '-cropped' + ext);
      await cropImage(originalPath, croppedPath, 450, 350);
      updateData.image = `/uploads/${path.basename(croppedPath)}`;
    }

    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    res.json(updatedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete project
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

