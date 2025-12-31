import { Router } from 'express';
import supabase from '../connection/connectionToSupabase.js'

const router = Router();

router.post('/', async (req, res) => {
    try {
        const user = { ...req.body, ...{ created_at: new Date().toISOString() } }
        if (!user.username || !user.password || Object.keys(user).length !== 3)
            return res.status(400).json({ message: 'not valid user' })
        await supabase
            .from('users')
            .insert(user)
        res.status(200).json({ message: 'user created' })
    }
    catch (err) {
        res.status(400).json({ error: err.message })
    }
});


export default router;