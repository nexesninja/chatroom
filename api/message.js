import Pusher from 'pusher';

export default async function handler(req,res){
	const pusher = new Pusher({
		appId: process.env.PUSHER_APP_ID,
		key: process.env.PUSHER_KEY,
		secret: process.env.PUSHER_SECRET,
		cluster: process.env.PUSHER_CLUSTER,
		useTLS:true,
	});

	const {username,text} = req.body;

	await pusher.trigger('chatroom','new-message',{username,text});

	res.status(200).json({ok:true});

}
