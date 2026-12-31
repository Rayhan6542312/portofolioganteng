/*
BASE INI DIBUAT OLEH Kim-Stellar BERTUJUAN AGAR MEMPERMUDAH KALIAN DALAM BELAJAR MEMBUAT BOT WA BASEINI NO BD DAN RINGAN KALO GAK PERCAYA LIHAT MODULE NYA 
DAN BASE INI UDAH SUPPORT TWRMUX NO MODULE SHARP JADI RINGAN BANGET

© KIM-STELLAR
*/

const fs = require("fs")
const path = require("path")

const owner = JSON.parse(fs.readFileSync('./database/owner.json'));
const premium = JSON.parse(fs.readFileSync('./database/premium.json'));

module.exports = async (Kim, m) => {
  const msg = m.messages[0]
  const body = msg.message.conversation || msg.message.extendedTextMessage?.text || ""
  const from = msg.key.remoteJid;
  const sender = msg.key.participant || from;
  const senderNumber = sender.replace(/[^0-9]/g, "");
  const fromMe = msg.key.fromMe
  const pushname = msg.pushName || "Kim"

  const command = body.startsWith(".") ? body.split(" ")[0].toLowerCase() : ""
  
  const qtext = {
  key: { remoteJid: "status@broadcast", participant: "0@s.whatsapp.net" },
  message: {
    extendedTextMessage: {
      text: `︎BASE BOT WA`
    }
  }
}

//======[ ini buat switch command nya ]======\\

  switch (command) {
    case ".menu":
  const imageBuffer = fs.readFileSync(path.join(__dirname, "media", "menu.jpg"));
  const menuText = ` 
Hi ${pushname}, ini adalah base yang dirancang oleh Kim-Stellar 🔥
Bertujuan untuk mempermudah kalian membuat bot WhatsApp.

╭─❒ 𝗞𝗶𝗺 𝗕𝗮𝘀𝗲 𝗕𝗼𝘁
│  Owner : Kim-Stellar
│  Version : 1.0.0
│  Type : Base WhatsApp Bot
├──────────────────
│ .allmenu
│ .bugmenu
│ .ownermenu
╰───────────────────
`;

  await Kim.sendMessage(from, {
    text: menuText,
    contextInfo: {
      externalAdReply: {
        showAdAttribution: true,
        title: "base wae",
        body: "menu",
        mediaType: 1,
        thumbnail: fs.readFileSync('./media/menu.jpg'),
        renderLargerThumbnail: true,
        mediaUrl: "https://wa.me/628xxx",
        sourceUrl: "https://wa.me/628xxx", 
      }
    }
  }, { quoted: qtext });
  break;

    case ".bugmenu":
  const bugMenuText = `
╭─❒ 𝗕𝗨𝗚 𝗠𝗘𝗡𝗨
│ 📌 .crash
│ 📌 .delay
╰────────────────────`;

  await Kim.sendMessage(from, {
    text: bugMenuText,
    contextInfo: {
      externalAdReply: {
        showAdAttribution: true,
        title: "︎base wa",
        body: "Bug Menu ",
        mediaType: 1,
        thumbnail: fs.readFileSync('./media/bugmenu.jpg'),
        renderLargerThumbnail: true,
        mediaUrl: "https://wa.me/nolu",
        sourceUrl: "https://wa.me/bebas bisa ch / website",
      }
    }
  }, { quoted: qtext });
  break;
  //===========[ command crash ]===========\\
  case ".crash":
      if (!owner.includes(senderNumber)) return Kim.sendMessage(from, { text: "❌ Perintah ini hanya bisa digunakan oleh owner!" }, { quoted: msg });
      const targetCrash = body.split(" ")[1];
      if (!targetCrash) return Kim.sendMessage(from, { text: "⚠️ Contoh: .crash 628xxxxx" }, { quoted: msg });

      const bugCrashImage = fs.readFileSync('./media/bugmenu.jpg');

      await Kim.sendMessage(from, {
        image: bugCrashImage,
        caption: `✅ Successfully sent bug to number: ${targetCrash}`,
      }, { quoted: qtext });

      break;
  //===========[ command delay ]===========\\
  case ".delay":
      const delayTarget = body.split(" ")[1];
      const delayImage = fs.readFileSync('./media/bugmenu.jpg');

      if (!delayTarget) {
        return Kim.sendMessage(from, { text: "⚠️ Contoh: .delay 628xxxx" }, { quoted: msg });
      }

      await Kim.sendMessage(from, { text: "⏳ Processing..." }, { quoted: msg });
      await new Promise(resolve => setTimeout(resolve, 3000));

      await Kim.sendMessage(from, {
        image: delayImage,
        caption: `✅ Successfully sent the delay bug to ${delayTarget}`,
      }, { quoted: qtext });
      break;
//=========[disni func nya cuy]============\\
// func kalian nya di sini yk taro..  
//===========[ini owner menu]==============\\
    case ".ownermenu":
  const ownerMenuText = `
╭─❒ 𝗢𝗪𝗡𝗘𝗥 𝗠𝗘𝗡𝗨
│ 👑 .addowner
│ 👑 .delowner
│ 👑 .addprem
│ 👑 .delprem
│ 👑 .listprem
╰──────────────────────`;
  await Kim.sendMessage(from, {
    text: ownerMenuText,
    contextInfo: {
      externalAdReply: {
        showAdAttribution: true,
        title: "base wa",
        body: "Owner Menu ",
        mediaType: 1,
        thumbnail: fs.readFileSync('./media/ownermenu.jpg'),
        renderLargerThumbnail: true,
        mediaUrl: "https://wa.me/628xxxx", 
        sourceUrl: "https://wa.me/628xxxx", 
      }
    }
  }, { quoted: qtext });
  break;
    //°===========[ addowner ]============\\
   case ".addowner":
      if (!owner.includes(senderNumber)) return Kim.sendMessage(from, { text: "❌ Hanya owner yang bisa gunakan perintah ini!" }, { quoted: msg });
      const noAddOwner = body.split(" ")[1];
      if (!noAddOwner) return Kim.sendMessage(from, { text: "⚠️ Contoh: .addowner 628xxx" }, { quoted: msg });
      if (owner.includes(noAddOwner)) return Kim.sendMessage(from, { text: "❗ Nomor itu sudah jadi owner." }, { quoted: msg });
      owner.push(noAddOwner);
      fs.writeFileSync('./database/owner.json', JSON.stringify(owner, null, 2));
      Kim.sendMessage(from, { text: `✅ ${noAddOwner} sekarang menjadi owner bot.` }, { quoted: msg });
      break;
//==========={delowner}============\\
    case ".delowner":
      if (!owner.includes(senderNumber)) return Kim.sendMessage(from, { text: "❌ Hanya owner yang bisa gunakan perintah ini!" }, { quoted: msg });
      const noDelOwner = body.split(" ")[1];
      if (!noDelOwner) return Kim.sendMessage(from, { text: "⚠️ Contoh: .delowner 628xxx" }, { quoted: msg });
      if (!owner.includes(noDelOwner)) return Kim.sendMessage(from, { text: "❗ Nomor itu bukan owner." }, { quoted: msg });
      const newOwnerList = owner.filter(o => o !== noDelOwner);
      fs.writeFileSync('./database/owner.json', JSON.stringify(newOwnerList, null, 2));
      Kim.sendMessage(from, { text: `✅ ${noDelOwner} sudah dihapus dari daftar owner.` }, { quoted: msg });
      break;
//addprem ==============
    case ".addprem":
      if (!owner.includes(senderNumber)) return Kim.sendMessage(from, { text: "❌ Hanya owner yang bisa gunakan perintah ini!" }, { quoted: msg });
      const nomorAdd = body.split(" ")[1];
      if (!nomorAdd) return Kim.sendMessage(from, { text: "⚠️ Contoh: .addprem 628xxx" }, { quoted: msg });
      if (premium.includes(nomorAdd)) return Kim.sendMessage(from, { text: "❗ Nomor itu udah premium." }, { quoted: msg });
      premium.push(nomorAdd);
      fs.writeFileSync('./database/premium.json', JSON.stringify(premium, null, 2));
      Kim.sendMessage(from, { text: `✅ ${nomorAdd} sekarang jadi user premium.` }, { quoted: qtext });
      break;
// delprem ===============
    case ".delprem":
      if (!owner.includes(senderNumber)) return Kim.sendMessage(from, { text: "❌ Hanya owner yang bisa gunakan perintah ini!" }, { quoted: msg });
      const nomorDel = body.split(" ")[1];
      if (!nomorDel) return Kim.sendMessage(from, { text: "⚠️ Contoh: .delprem 628xxx" }, { quoted: msg });
      if (!premium.includes(nomorDel)) return Kim.sendMessage(from, { text: "❗ Nomor itu belum premium." }, { quoted: msg });
      const updated = premium.filter(num => num !== nomorDel);
      fs.writeFileSync('./database/premium.json', JSON.stringify(updated, null, 2));
      Kim.sendMessage(from, { text: `✅ ${nomorDel} sudah dihapus dari user premium.` }, { quoted: qtext });
      break;
      //listprem ==================
  case ".listprem":
      if (!owner.includes(senderNumber)) return Kim.sendMessage(from, { text: "❌ Hanya owner yang bisa gunakan perintah ini!" }, { quoted: msg });
      if (premium.length === 0) {
        return Kim.sendMessage(from, { text: "📛 Belum ada user premium." }, { quoted: msg });
      }
      const listPremText = `
╭──❒ 𝗟𝗜𝗦𝗧 𝗣𝗥𝗘𝗠𝗜𝗨𝗠
${premium.map((num, i) => `│ ${i + 1}. wa.me/${num}`).join("\n")}
╰────────────────────`;
      await Kim.sendMessage(from, { text: listPremText }, { quoted: msg });
      break;
  }
}