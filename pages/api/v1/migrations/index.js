import { runner } from 'node-pg-migrate'
import { join } from 'node:path'

async function migrations(request, response) {
    let isDryRun = true
    if (request.method === 'POST') {
        isDryRun = false
    }
    const migrations = await runner({
        databaseUrl: process.env.DATABASE_URL,
        dryRun: isDryRun,
        dir: join("infra", "migrations"),
        direction: "up",
        verbose: true,
        migrationsTable: "pgmigrations",
    })

    if (migrations.length > 0) {
        return response.status(201).json(migrations)
    }

    return response.status(200).json(migrations)
}

export default migrations
