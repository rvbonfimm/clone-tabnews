const { exec } = require("node:child_process")

function checkPostgres() {
    exec('docker exec postgres-dev pg_isready', handleReturn)

    function handleReturn(error, stdout, stderr) {
        // Connection not accepted on postgres
        if (stdout.search("accepting connections") === -1) {
            process.stdout.write('.')

            // Recursive call
            checkPostgres()
            return;
        }

        console.log("\n🟢 Postgres está pronto e aceitando conexões!!!\n")
    }
}

process.stdout.write("\n\n🔴 Aguardando Postgres aceitar conexões")

checkPostgres()
