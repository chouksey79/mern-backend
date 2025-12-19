const Client = require('../models/Client');
const path = require('path');
const cropImage = require('../middleware/imageCropper');

// Get all clients
exports.getAllClients = async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single client
exports.getClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create client
exports.createClient = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const originalPath = req.file.path;
    const ext = path.extname(originalPath);
    const croppedPath = originalPath.replace(ext, '-cropped' + ext);
    
    // Crop image to 450x350
    await cropImage(originalPath, croppedPath, 450, 350);
    
    const client = new Client({
      name: req.body.name,
      description: req.body.description,
      designation: req.body.designation,
      image: `/uploads/${path.basename(croppedPath)}`
    });

    const savedClient = await client.save();
    res.status(201).json(savedClient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update client
exports.updateClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    const updateData = {
      name: req.body.name || client.name,
      description: req.body.description || client.description,
      designation: req.body.designation || client.designation
    };

    if (req.file) {
      const originalPath = req.file.path;
      const ext = path.extname(originalPath);
      const croppedPath = originalPath.replace(ext, '-cropped' + ext);
      await cropImage(originalPath, croppedPath, 450, 350);
      updateData.image = `/uploads/${path.basename(croppedPath)}`;
    }

    const updatedClient = await Client.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    res.json(updatedClient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete client
exports.deleteClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    await Client.findByIdAndDelete(req.params.id);
    res.json({ message: 'Client deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

