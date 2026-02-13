const https = require("https");

exports.handler = async function () {

    const token = "8276089840:AAE--T6kzJp7ibN6p4bN1eC62Kb8DAAVcBw";
    const chatId = "1142602659";
    const message = "Railway bot çalışıyor 🚀";

    const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(message)}`;

    https.get(url);

    return {
        statusCode: 200,
        body: "Mesaj gönderildi"
    };
};
