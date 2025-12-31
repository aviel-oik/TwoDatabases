import express from 'express'
import registerRoute from './routes/registerRoute.js'
import loginRoute from './routes/loginRoute.js'

const app = express()
const PORT = 3007

app.use(express.json())
app.use('/register', registerRoute)
app.use('/login', loginRoute)


app.listen(PORT, () => {
    console.log('server run...')
})
