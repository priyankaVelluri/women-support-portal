import mongoose from 'mongoose';
import Resource from '../models/Resource.js';

export async function getResources(req, res) {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) filter.title = { $regex: req.query.search, $options: 'i' };
    const resources = await Resource.find(filter).sort({ dateAdded: -1 });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Could not fetch resources.', error: error.message });
  }
}

export async function getResource(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid resource ID.' });
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found.' });
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Could not fetch the resource.', error: error.message });
  }
}

export async function createResource(req, res) {
  try {
    const resource = await Resource.create(req.body);
    res.status(201).json(resource);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function updateResource(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid resource ID.' });
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!resource) return res.status(404).json({ message: 'Resource not found.' });
    res.json(resource);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function deleteResource(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid resource ID.' });
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found.' });
    res.json({ message: 'Resource deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete the resource.', error: error.message });
  }
}
