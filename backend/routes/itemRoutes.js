const express = require('express');
const router = express.Router();
const {
    createItem,
    getLostItems,
    getFoundItems,
    searchItems,
    deleteItem
} = require('../controllers/itemController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// POST /api/items - Create a new item (requires auth and supports image upload via 'image' field)
router.post('/', protect, upload.single('image'), createItem);

// GET /api/items/lost - Get all lost items (Public)
router.get('/lost', getLostItems);

// GET /api/items/found - Get all found items (Public)
router.get('/found', getFoundItems);

// GET /api/items/search - Search items based on query params (Public)
router.get('/search', searchItems);

// DELETE /api/items/:id - Delete an item by ID (Requires auth, owner only)
router.delete('/:id', protect, deleteItem);

module.exports = router;
