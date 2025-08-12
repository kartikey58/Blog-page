import './index.js';
import Blogdetails from './BlogDetails';
import Create from './Create';
import Navbar from './Navbar';
import Home from './home';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className='App'>
        <Navbar />
        

        <Switch>
          <Route exact path='/'>
            <Home />
          </Route>
          <Route path='/create'>
            <Create />
          </Route>
          <Route path='/blogs/:id'>
            <Blogdetails />
          </Route>
        </Switch>
      </div>
    </Router>
  );
}

export default App;
