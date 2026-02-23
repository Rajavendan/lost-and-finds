const Item = require('../models/Item');

// Matching Algorithm Logic
// 1. Same category -> 40 points
// 2. Same location -> 30 points
// 3. Same brand -> 30 points
// Match score > 60 means suggestions will show.
const calculateMatchScore = (newItem, existingItem) => {
    let score = 0;

    // 1. Category check
    if (newItem.category && existingItem.category && newItem.category.toLowerCase() === existingItem.category.toLowerCase()) {
        score += 40;
    }

    // 2. Location check (simple substring match or exact match)
    if (newItem.location && existingItem.location && (
        newItem.location.toLowerCase().includes(existingItem.location.toLowerCase()) ||
        existingItem.location.toLowerCase().includes(newItem.location.toLowerCase())
    )) {
        score += 30;
    }

    // 3. Brand similarity
    if (newItem.brand && existingItem.brand && (
        newItem.brand.toLowerCase().includes(existingItem.brand.toLowerCase()) ||
        existingItem.brand.toLowerCase().includes(newItem.brand.toLowerCase())
    )) {
        score += 30;
    }

    return score;
};

// @desc    Create a new item (Lost or Found)
// @route   POST /api/items
// @access  Private (Logged in user only)
const createItem = async (req, res) => {
    try {
        const { category, name, brand, status, location, date, time } = req.body;

        // Validation for common required fields
        if (!name || !status) {
            return res.status(400).json({ message: 'Name and status are required' });
        }

        if (status !== 'lost' && status !== 'found') {
            return res.status(400).json({ message: 'Status must be lost or found' });
        }

        // Get image URL if an image was uploaded via multer
        let image_url = null;
        if (req.file) {
            // For example: /uploads/image-1234.jpg
            image_url = `/uploads/${req.file.filename}`;
        }

        // The user ID is secured from the protect middleware
        const user_id = req.user.id;

        // Create the item in MySQL
        const itemId = await Item.create(
            category, name, brand, status, image_url, location, date, time, user_id
        );

        if (!itemId) {
            return res.status(400).json({ message: 'Failed to create item' });
        }

        // --- MATCHING ALGORITHM TRIGGER ---
        const oppositeItems = await Item.getPotentialMatches(status);

        const possibleMatches = [];

        // Evaluate each opposite token against our new item
        const newItemObj = { category, name, brand, location };

        oppositeItems.forEach(item => {
            const score = calculateMatchScore(newItemObj, item);
            if (score > 60) {
                possibleMatches.push({
                    ...item,
                    match_score: score
                });
            }
        });

        // Sort matches by highest score
        possibleMatches.sort((a, b) => b.match_score - a.match_score);

        // Success Response
        res.status(201).json({
            message: 'Item created successfully',
            item: { id: itemId, name, status, image_url },
            suggestions: possibleMatches // Return generated matches immediately to the user
        });

    } catch (error) {
        console.error('Create Item Error:', error);
        res.status(500).json({ message: 'Server error processing item creation' });
    }
};

// @desc    Get all lost items
// @route   GET /api/items/lost
// @access  Public
const getLostItems = async (req, res) => {
    try {
        const items = await Item.findByStatus('lost');
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Server error fetching lost items' });
    }
};

// @desc    Get all found items
// @route   GET /api/items/found
// @access  Public
const getFoundItems = async (req, res) => {
    try {
        const items = await Item.findByStatus('found');
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Server error fetching found items' });
    }
};

// @desc    Search items
// @route   GET /api/items/search?status=lost&category=electronics&name=phone
// @access  Public
const searchItems = async (req, res) => {
    try {
        const { status, category, name, brand, location } = req.query;
        // Call purely database-layer abstraction to run customized dynamic query
        const items = await Item.search({ status, category, name, brand, location });
        res.json(items);
    } catch (error) {
        console.error('Search Item Error:', error);
        res.status(500).json({ message: 'Server error searching items' });
    }
};

// @desc    Delete an item
// @route   DELETE /api/items/:id
// @access  Private (Only Owner)
const deleteItem = async (req, res) => {
    try {
        // Fetch the item first to ensure it exists and to check owner
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        // Important Authorization check: ensure the currently logged in `req.user.id` matches the item `user_id`
        if (item.user_id !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized to delete this item' });
        }

        // Proceed to delete
        await Item.delete(req.params.id);

        res.json({ message: 'Item removed successfully', id: req.params.id });
    } catch (error) {
        console.error('Delete Item Error:', error);
        res.status(500).json({ message: 'Server error deleting item' });
    }
};

module.exports = {
    createItem,
    getLostItems,
    getFoundItems,
    searchItems,
    deleteItem
};
