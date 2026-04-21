const Pusher = require('pusher');

exports.handler = async function(event) {
  const { username, text } = JSON.parse(event.body);

  const pusher = new Pusher({
    appId:   process.env.PUSHER_APP_ID,
    key:     process.env.PUSHER_KEY,
    secret:  process.env.PUSHER_SECRET,
    cluster: process.env.PUSHER_CLUSTER,
    useTLS:  true,
  });

  await pusher.trigger('chatroom', 'new-message', {
    username,
    text,
  });

  return {
    statusCode: 200,
    body: JSON.stringify({ ok: true }),
  };
};
