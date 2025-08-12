import { useState } from "react";
import { useHistory } from "react-router-dom";

const Create = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('');
  const history = useHistory(); // ✅ moved inside the component

  const handleSubmit = (e) => {
    e.preventDefault();
    const blog = { title, body, author };

    fetch('http://localhost:8000/blogs', {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog)
    }).then(() => {
      console.log('Blog added');
      history.push('/'); // ✅ redirect after adding
      setTitle('');
      setBody('');
      setAuthor('');
    });
  };

  return (
    <>
      <h1>Create New Blog</h1>
      <form onSubmit={handleSubmit}>
        <label>Blog Title:</label>
        <input 
          type="text" 
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        
        <label>Blog Body:</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
        ></textarea>
        
        <label>Blog Author:</label>
        <input 
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        
        <button>Add Blog</button>
      </form>
    </>
  );
};

export default Create;
