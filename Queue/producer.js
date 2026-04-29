const { Queue } = require('bullmq');

const notification = new Queue('email-queue',{
    connection: {
        host:'127.0.0.1',
        port:6379
    }
});

async function init(){
    const res = await notification.add('email to pranav',{
        email: "pranavkewate@gmail.com",
        subject: "Wecome Message",
        body: "Hey Pranav, Welcome"
    });
    console.log("Job added to queue", res.id);
    
}
init();