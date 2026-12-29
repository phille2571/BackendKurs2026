import express from 'express'
import {getMissions, getMission, addMission, updateMission, deleteMission, agentExists } from './src/missions.js'

const app = express()
const port = process.env.PORT ?? 3000

app.use(express.json())

function isValidId(id) {
    return /^\d+$/.test(id)
}

async function validateMission({ codename, danger, agent_id }) {
    if (typeof codename !== 'string' || codename === '') {
        return 'codename is needed.'
    }
    if (!Number.isInteger(danger) || danger < 1 || danger > 5) {
        return 'danger must be a integer between 1 and 5.'
    }
    if (!Number.isInteger(agent_id) || !(await agentExists(agent_id))) {
        return 'agent_id does not exist.'
    }
}

app.get('/api/missions', async (req, res) => {
    const missions = await getMissions()
    res.json(missions)
})

app.get('/api/missions/:id', async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ error: 'id must be a whole number' })
    }

    const mission = await getMission(req.params.id)

    if (!mission) {
        return res.status(404).json({ error: 'mission not found' })
    }

    res.json(mission)
})

app.post('/api/missions', async (req, res) => {
    const body = req.body ?? {}
    const error = await validateMission(body)

    if (error) {
        return res.status(400).json({ error })
    }

    const id = await addMission({
        codename: body.codename,
        location: body.location ?? '',
        danger: body.danger, 
        briefing: body.briefing ?? '',
        agent_id: body.agent_id
})

res.status(201).json(await getMission(id))
})

app.put('/api/missions/:id', async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ error: 'id must be a whole number' })
    }
    if (!(await getMission(req.params.id))) {
        return res.status(404).json({ error: 'mission was not found.' })
    }

    const body = req.body ?? {}
    const error = await validateMission(body)

    if (error) {
        return res.status(400).json({ error })
    }

    await updateMission(req.params.id, {
        codename: body.codename, 
        location: body.location ?? '',
        danger: body.danger, 
        briefing: body.briefing ?? '',
        agent_id: body.agent_id
    })

    res.json(await getMission(req.params.id))
})

app.delete('/api/missions/:id', async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ error: 'id must be a whole number.' })
    }
    if (!(await getMission(req.params.id))) {
        return res.status(404).json({ error: 'mission was not found. '})
    }

    await deleteMission(req.params.id)

    res.json({ message: 'mission was deleted' })
})

app.use((error, req, res, next) =>{
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'inavlid JSON in the body.' })
    }
    console.error(error)
    res.status(500).json({ error: 'something went wrong.' })
})

app.listen (port, () => {
    console.log(`Server running on http://localhost:${port}`)
})