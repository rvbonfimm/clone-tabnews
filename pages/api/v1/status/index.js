import database from 'infra/database.js'

async function status(request, response) {
    const dbVersionResult = await database.query("SELECT version();")
    const dbVersionRows = dbVersionResult;
    const dbVersion = dbVersionRows.rows[0].version;

    console.log(dbVersionRows.rows[0])

    response.json({
        database: {
            version: dbVersion
        }
    })
}

export default status
