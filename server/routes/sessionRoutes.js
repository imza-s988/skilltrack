import express from 'express';
import Session from '../models/Session.js';

const router = express.Router();
router.get('/', async (req, res) => {
    try {
        const sessions = await Session.find();
        res.status(200).json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.post('/', async (req, res) => {
    try {
        const newSession = await Session.create(req.body);
        res.status(201).json(newSession);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const session = await Session.findById(req.params.id);
        if (!session) return res.status(404).json({ message: 'Session not found' });
        res.status(200).json(session);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const updatedSession = await Session.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument:'after', runValidators: true }
        );
        if (!updatedSession) return res.status(404).json({ message: 'Session not found' });
        res.status(200).json(updatedSession);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const session = await Session.findByIdAndDelete(req.params.id);
        if (!session) return res.status(404).json({ message: 'Session not found' });
        res.status(200).json({ message: 'Session deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
export default router;