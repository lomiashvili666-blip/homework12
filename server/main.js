


const http = require('http')
const url = require('url')
const { readFile, writeFile } = require('./utils')


const users = [
    { id: 1, name: "giorgi", age: 22 },
    { id: 2, name: "NIka", age: 25 },
]

const server = http.createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url)
    if (req.method === 'GET' && parsedUrl.path === '/') {
        res.writeHead(200, { "content-type": 'text/html' })
        return res.end('Home Page')
    }



    if (req.method === 'GET' && parsedUrl.path === '/about') {
        res.writeHead(200, { "content-type": 'application/json' })
        return res.end(JSON.stringify({
            name: 'levan',
            age: 18,
            hobbie: ["test1", 'test2', 'test3']
        }))
    }


    if (req.method === 'GET' && parsedUrl.path.startsWith('/players')) {
        const users = await readFile("players.json", true)
        console.log(parsedUrl.query)

        const nation = parsedUrl.query?.split("=")?.[1]

        console.log(nation)
        if (nation) {
            const players = users.filter(el => el.nation.toLowerCase() === nation.toLowerCase())
            res.writeHead(200, { "content-type": 'application/json' })
            return res.end(JSON.stringify(players))

        }


        res.writeHead(200, { "content-type": 'application/json' })
        return res.end(JSON.stringify(users))
    }



    if (req.method === 'GET' && parsedUrl.path === '/users') {
        res.writeHead(200, { "content-type": 'application/json' })
        return res.end(JSON.stringify(users))
    }

    if (req.method === 'GET' && parsedUrl.path === '/random') {
        res.writeHead(200, { 'content-type': 'application/json' })
        const random = Math.floor(Math.random() * 100)
        return res.end(JSON.stringify({ random }))
    }

    if (req.method === 'POST' && parsedUrl.path === '/players') {
        let body = ''
        req.on('data', (chunk) => { body += chunk })
        req.on('end', async () => {
            const playerInfo = JSON.parse(body || {})
            console.log(playerInfo)

            if (!playerInfo.name) {
                res.writeHead(200, { 'content-type': 'application/json' })

                return res.end(JSON.stringify({ error: 'name is requred' }))
            }

            if (!playerInfo.nation) {
                res.writeHead(200, { 'content-type': 'application/json' })
                return res.end(JSON.stringify({ error: 'nation is requred' }))
            }
            if (!playerInfo.position) {
                res.writeHead(200, { 'content-type': 'application/json' })
                return res.end(JSON.stringify({ error: 'position is requred' }))
            }

            const players = await readFile("players.json", true)


            const lastId = players[players.length - 1]?.id || 0

            const newUser = {
                id: lastId + 1,
                name: playerInfo.name,
                nation: playerInfo.nation,
                position: playerInfo.position


            }
            players.push(newUser)

            await writeFile("players.json", players)


            res.writeHead(201, { 'content-type': 'application/json' })
            return res.end(JSON.stringify({ success: true, message: 'created successfully' }))
        })
    }

    if (req.method === 'DELETE' && parsedUrl.path.startsWith('/players')) {

        const players = await readFile("players.json", true)

        const id = parsedUrl.path.split('/').pop()
        const index = players.findIndex((el) => el.id === Number(id))
        if (index === -1) {
            res.writeHead(400, { 'content-type': "application/json" })
            return res.end(JSON.stringify({ success: false, error: 'cannot find user' }))
        }
        const detedUser = players.splice(index, 1)
        await writeFile("players.json", players)
        res.writeHead(200, { 'content-type': "application/json" })
        return res.end(JSON.stringify({ success: true, data: detedUser[0] }))
    }

})


server.listen(3000, () => {
    console.log('server running on http://localhost:3000')
})