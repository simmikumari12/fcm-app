const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

exports.sendPushNotification = functions.https.onRequest(async (req, res) => {
  try {
    const { token, title, body } = req.body;

    if (!token) {
      return res.status(400).send("Missing device token");
    }

    const message = {
      notification: {
        title: title || "Hello 👋",
        body: body || "This is a test notification"
      },
      token: token
    };

    const response = await admin.messaging().send(message);

    return res.status(200).json({
      success: true,
      messageId: response
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
});