import { Router } from 'express';
import supabase from '../connection/connectionToSupabase.js'

const router = Router();

router.post('/', async (req, res) => {
    try {
        const user = req.body
        if (!user.username || !user.password || Object.keys(user).length !== 2)
            return res.status(400).json({ message: 'not valid user' })
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('username', user.username)
            .eq('password', user.password)
        if (error) throw error
        if (data.length === 0)
            return res.status(400).json({ message: 'invalid username or password' })
        res.status(200).json({ message: 'login successful' })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
});

export default router;