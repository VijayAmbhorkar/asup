import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { SiteDataProvider } from './context/SiteDataContext.jsx';
import './styles/variables.css';
import './styles/global.css';
import './styles/preloader.css';
import './styles/header.css';
import './styles/footer.css';
import './styles/home.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SiteDataProvider>
        <App />
      </SiteDataProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
