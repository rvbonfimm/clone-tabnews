import database from 'infra/database'
import dotenv from 'dotenv'


dotenv.config({
    path: '.env.development'
})

const cleanDatabase = async () => {
    await database.query("DROP SCHEMA public CASCADE; CREATE SCHEMA public;")
}

beforeAll(cleanDatabase)

test("POST to /api/v1/migrations should return 200", async () => {
    const response = await fetch("http://localhost:3000/api/v1/migrations", {
        method: "POST"
    })
    expect(response.status).toBe(201)

    const responseBody = await response.json()
    expect(Array.isArray(responseBody)).toBe(true)
})
