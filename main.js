import { UsersApp } from './src/users/users-app';
import '/style.css'



document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://vitejs.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <h1 id="app-title">Users List App</h1>
    <div class="card">
      
    </div>
    
  </div>
`;

const element = document.querySelector ('.card');
UsersApp(element)


