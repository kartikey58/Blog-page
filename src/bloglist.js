import { Link } from 'react-router-dom';

const Bloglist = ({ blogs, title, handleDelete }) => {
  return (
    <><h1 className='heading'>{title}</h1>
    <div className="bloglist">
      
      {blogs.map((blog) => (
        <div className="preview" key={blog.id}>
          <Link to={`/blogs/${blog.id}`}>
            <p>{blog.title}</p>
            <p>written by {blog.author}</p>
          </Link>
          
        </div>
      ))}
    </div>
    </>
  );
};

export default Bloglist;
