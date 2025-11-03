import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.json());

let codePart1 = null;
let codePart2 = null;
let originalMsg = null;

app.post("/webhook", (req, res) => {
  console.log("Ikkinchi qism kodi olindi:", req.body);
  codePart2 = req.body.code || req.body.part2 || req.body;
  res.status(200).send("OK");
  console.log("Webhook OK javob berdi");
});

app.get("/start", async (req, res) => {
  try {
    const message = "Hello, World! This is a test message.";
    const webhookUrl =
      "https://sessile-marylou-filmable.ngrok-free.dev/webhook";

    console.log(`POST yuborilmoqda: msg: "${message}" va url: "${webhookUrl}"`);

    const postResponse = await axios.post(
      "https://test.icorp.uz/interview.php",
      {
        msg: message,
        url: webhookUrl,
      },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    codePart1 =
      postResponse.data.code || postResponse.data.part1 || postResponse.data;
    console.log("Birinchi qism kodi olindi:", codePart1);

    setTimeout(async () => {
      if (codePart2) {
        const birlashgan = codePart1 + codePart2;
        console.log("Birlashtirilgan kalit (code):", birlashgan);

        const getResponse = await axios.get(
          `https://test.icorp.uz/interview.php?code=${encodeURIComponent(
            birlashgan
          )}`
        );
        originalMsg =
          getResponse.data.msg || getResponse.data.message || getResponse.data;
        console.log("Yakuniy xabar:", originalMsg);

        console.log("Birlashtirilgan kalit:", birlashgan);
      } else {
        console.log(
          "Ikkinchi qism kodi olinmadi. Webhook URLni tekshiring (ngrok ishlatib, jamoatga oching). Qayta urinib ko'ring yoki kutish vaqtini oshiring."
        );
        console.log("Qayta tekshirish...");
      }
    }, 10000);

    res.send(`10 soniyada keladi: ${webhookUrl}`);
  } catch (error) {
    console.error(
      "Xato:",
      error.response ? error.response.data : error.message
    );
    res.status(500).send("xato");
  }
});

app.listen(port, () => {
  console.log(`Server http://localhost:${port} da ishga tushdi`);
});
