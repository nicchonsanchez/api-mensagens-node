import { Database } from "./database.js"
import { randomUUID } from "node:crypto"
import { buildRoutePath } from "./build-route-path.js"

const database = new Database()

export const routes = [
    {
        method: "GET",
        path: buildRoutePath("/mensagens"),
        handler: (req, res) => {
            const { search } = req.query

            const mensagens = database.select('mensagens', search ? {
                name: search,
                email: search,
                whatsapp: search,
                message: search
            } : null)

            return res.end(JSON.stringify(mensagens))
        }
    },
    {
        method: "POST",
        path: buildRoutePath("/mensagens"),
        handler: (req, res) => {
            const { name, email, whatsapp, message } = req.body

            const msg = {
                id: randomUUID(),
                name,
                email,
                whatsapp,
                message,
                date: new Date().toISOString()
            }

            database.insert("mensagens", msg)

            return res.writeHead(201).end("Mensagem enviada com sucesso")
        }
    },
    {
        method: "PUT",
        path: buildRoutePath("/mensagens/:id"),
        handler: (req, res) => {
            const { id } = req.params
            const { name, email, whatsapp, message } = req.body

            database.update('mensagens', id, {
                name,
                email,
                whatsapp,
                message
            })
            
            return res.writeHead(204).end()
        }
    },
    {
        method: "DELETE",
        path: buildRoutePath("/mensagens/:id"),
        handler: (req, res) => {
            const { id } = req.params
            
            database.delete('mensagens', id)
            
            return res.writeHead(204).end()
        }
    }
]