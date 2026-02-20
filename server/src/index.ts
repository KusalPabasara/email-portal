import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import { sendEmail } from './email';
import path from 'path';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

app.get('/', (req, res) => {
  res.send('Email Service is running!');
});

app.post('/api/send-emails', upload.array('certificates'), async (req, res) => {
    const { recipients, subject, body } = req.body;
    const files = req.files as Express.Multer.File[];

    if (!recipients || !subject || !body || !files) {
        return res.status(400).send('Missing required fields.');
    }

    const recipientList = recipients.split(',').map((r: string) => r.trim());

    try {
        for (const recipient of recipientList) {
            const certificate = files.find(file => path.parse(file.originalname).name === recipient);

            await sendEmail({
                to: recipient,
                subject,
                text: body,
                attachments: certificate ? [{
                    filename: certificate.originalname,
                    path: certificate.path
                }] : []
            });
        }
        res.status(200).send('Emails sent successfully.');
    } catch (error) {
        console.error('Failed to send emails:', error);
        res.status(500).send('Failed to send emails.');
    }
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
