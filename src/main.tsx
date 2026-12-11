import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { AvatarGallery } from './avatar/AvatarGallery';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {new URLSearchParams(location.search).has('avatars') ? <AvatarGallery /> : <App />}
  </StrictMode>,
);
