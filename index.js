/*
BASE INI DIBUAT OLEH Kim-Stellar BERTUJUAN AGAR MEMPERMUDAH KALIAN DALAM BELAJAR MEMBUAT BOT WA BASEINI NO BD DAN RINGAN KALO GAK PERCAYA LIHAT MODULE NYA 
DAN BASE INI UDAH SUPPORT TWRMUX NO MODULE SHARP JADI RINGAN BANGET

© KIM-STELLAR
*/

const { makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require("baileys")
const pino = require("pino")
const chalk = require("chalk")
const readline = require("readline")
const moment = require("moment-timezone")

const usePairingCode = true

async function question(promt) {
    process.stdout.write(promt)
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    })
    return new Promise((resolve) => rl.question("", (ans) => {
        rl.close()
        resolve(ans)
    }))
}

async function connectToWhatsApp() {
    const { state, saveCreds } = await useMultiFileAuthState('./KimSesi')

    const { version, isLatest } = await fetchLatestBaileysVersion()
    console.log(`using WA v${version.join('.')}, isLatest: ${isLatest}`)

    const Kim = makeWASocket({
        logger: pino({ level: "silent" }),
        printQRInTerminal: !usePairingCode,
        auth: state,
        browser: ['Ubuntu', 'Chrome', '20.0.04'],
        version,
        syncFullHistory: true,
        generateHighQualityLinkPreview: true,
        getMessage: async (key) => undefined 
    })

    if (usePairingCode && !Kim.authState.creds.registered) {
        try {
            const phoneNumber = await question('🔥 input no lu anjeng :\n')
            const code = await Kim.requestPairingCode(phoneNumber.trim())
            console.log(`⚡ Pairing Code : ${code}`)
        } catch (err) {
            console.error('nying gak bisa ambil pairung code asw:', err)
        }
    }

    Kim.ev.on("creds.update", saveCreds)

    Kim.ev.on("connection.update", (update) => {
        const { connection } = update
        if (connection === "close") {
            console.log(chalk.red("❌  Koneksi Terputus, Mencoba Kembali..."))
            connectToWhatsApp()
        } else if (connection === "open") {
            console.log(chalk.green("✔  bot succes konek to whastap"))
        }
    })

    Kim.ev.on("messages.upsert", async (m) => {
        for (const msg of m.messages) {
            if (!msg.message) continue

            const body = msg.message.conversation || msg.message.extendedTextMessage?.text || ""
            const sender = msg.key.remoteJid
            const pushname = msg.pushName || "Pengguna"
            const time = moment().tz("Asia/Jakarta").format("HH:mm:ss")

            console.log(chalk.gray("┌───────────────────────────────────────────"))
            console.log(
                chalk.gray("│"),
                chalk.yellow.bold("Credit : Kim"),
                chalk.green("[WhatsApp]"),
                chalk.cyan(pushname),
                chalk.white(`(${sender})`)
            )
            console.log(
                chalk.gray("│"),
                chalk.blue(`[${time}]`),
                chalk.white("Pesan:"),
                chalk.magenta(body)
            )
            console.log(chalk.gray("└───────────────────────────────────────────"))

            require("./case")(Kim, { messages: [msg] })
        }
    })
}

connectToWhatsApp()