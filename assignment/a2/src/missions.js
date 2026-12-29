import pool from './db.js'

export async function getMissions() {
    const [rows] = await pool.query('SELECT * from mission')
    return rows
}

export async function getMission(id) {
    const [rows] = await pool.query('SELECT * FROM mission WHERE id = ?', [id])
    return rows[0]
}

export async function addMission({ codename, location, danger, briefing, agent_id }) {
    const [result] = await pool.query(
        'INSERT INTO mission (codename, location, danger, briefing, agent_id) VALUES (?, ?, ?, ?, ?)',
        [codename, location, danger, briefing, agent_id]
    )
    return result.insertId
}

export async function agentExists(id) {
    const [rows] = await pool.query('SELECT id FROM agent WHERE id = ?', [id])
    return rows.length > 0
}

export async function updateMission(id, { codename, location, danger, briefing, agent_id}) {
    const [result] = await pool.query(
        'UPDATE mission SET codename = ?, location = ?, danger = ?, briefing = ?, agent_id = ? WHERE id = ?', 
        [codename, location, danger, briefing, agent_id, id]
    )
    return result.affectedRows
}

export async function deleteMission(id) {
    const [result] = await pool.query('DELETE FROM mission WHERE id = ?', [id])
    return result.affectedRows
}