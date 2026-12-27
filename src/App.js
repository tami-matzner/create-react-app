import logo from './logo.svg';
import './App.css';
// Disabled for now, to run a basic React project:
// import AppRoutes from './appRoutes';
// import './i18n/config';

function App() {
  // const debug = require('debug');
  // debug.enable(''); //block all debug for security.

  return (
    <div className="App">
      {/* <AppRoutes/> */}
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>React is running - BB</h1>
      </header>
    </div>
  );
}

export default App;
