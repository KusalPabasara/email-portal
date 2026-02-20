import { useState } from 'react';
import './App.css';

function App() {
  const [recipients, setRecipients] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [files, setFiles] = useState<FileList | null>(null);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');

    const formData = new FormData();
    formData.append('recipients', recipients);
    formData.append('subject', subject);
    formData.append('body', body);
    if (files) {
      for (let i = 0; i < files.length; i++) {
        formData.append('certificates', files[i]);
      }
    }

    try {
      const response = await fetch('http://localhost:5000/api/send-emails', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setStatus('Emails sent successfully!');
      } else {
        setStatus('Failed to send emails.');
      }
    } catch (error) {
      console.error('Error sending emails:', error);
      setStatus('Failed to send emails.');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Email Sender Portal</h1>
      </header>
      <main>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="recipients">Recipients (comma-separated)</label>
            <input
              type="text"
              id="recipients"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="body">Body</label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="certificates">Certificates</label>
            <input
              type="file"
              id="certificates"
              onChange={(e) => setFiles(e.target.files)}
              multiple
              required
            />
          </div>
          <button type="submit">Send Emails</button>
        </form>
        {status && <p>{status}</p>}
      </main>
    </div>
  );
}

export default App;
