const express = require('express');
const router = express.Router();
const { verifyToken, authorize } = require('../middlewares/authMiddleware');

//Only Admin can access this router
router.get("/admin", verifyToken, authorize(['admin']), (req, res) => {
    res.json({ message: "Welcome Admin" });
})

//Both admin and manager can access this router
router.get("/manager", verifyToken, authorize(['admin', 'manager']), (req, res) => {
    res.json({ message: "Welcome Manager" });
})

//all can access this router
router.get("/user", verifyToken, authorize(['admin', 'manager', 'user']), (req, res) => {
    res.json({ message: "Welcome User" });
})

module.exports = router;