import React, { useState } from 'react';
import axios from 'axios'; // Make sure this file exists

function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [previewLink, setPreviewLink] = useState('');

  const handleFileChange = e => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async e => {
    e.preventDefault();

    if (!file) {
      setMessage('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
          Authorization: 'Bearer ${token}',
         
        },
      });

      setMessage('File uploaded successfully!');
      setPreviewLink('http://localhost:5000${res.data.filePath}');
    } catch (err) {
      console.error(err);
      setMessage('Upload failed');
    }
  };

  return (
    <div>
      <h2>Upload File</h2>
      <form onSubmit={handleUpload}>
        <input
          type="file"
          onChange={handleFileChange}
          accept=".pdf,.jpg,.jpeg"
        />
        <button type="submit">Upload</button>
      </form>
      <p>{message}</p>
      {previewLink && (
        <p>
          Preview:{" "}
          <a href={previewLink} target="_blank" rel="noopener noreferrer">
            View File
          </a>
        </p>
      )}
    </div>
  );
}

export default Upload;