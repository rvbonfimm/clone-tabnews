import database from 'infra/database.js'

async function status(request, response) {
    const res = await database.query("SELECT 1+1;")
    console.log(res.rows)
    response.json({})
}

export default status
