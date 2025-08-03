import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="main-header">
      <div class="header-left">
        <img src="assets/a4e421e3-234b-47ab-8024-9809182b6ca9.jpg" alt="Logo" class="header-logo" />
        <h2 class="header-title">CAPS UNAH-VS</h2>
      </div>
        <p class="header__message">Centro de Atención Psicológica CAPS</p>

        <nav class="header-right">
        <ul class="header-menu">
          <li><a class="call" href="#">
            <span style="vertical-align: middle; margin-right: 0.4em; display: inline-block;">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#005baa" viewBox="0 0 24 24"><path d="M17.707 12.293l-1.414 1.414a1 1 0 0 1-1.414 0l-1.293-1.293a8.001 8.001 0 0 1-3.293-3.293l-1.293-1.293a1 1 0 0 1 0-1.414l1.414-1.414a2 2 0 0 0 0-2.828l-2.121-2.121a2 2 0 0 0-2.828 0l-1.293 1.293c-1.562 1.562-1.562 4.095 0 5.657l9.192 9.192c1.562 1.562 4.095 1.562 5.657 0l1.293-1.293a2 2 0 0 0 0-2.828l-2.121-2.121a2 2 0 0 0-2.828 0z"/></svg>
            </span>
            Llamanos
          </a></li>
          <li><a class="whatpsapp" href="#">
            <span style="vertical-align: middle; margin-right: 0.4em; display: inline-block;">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#25D366" viewBox="0 0 24 24"><path d="M12.004 2.003c-5.523 0-10 4.477-10 10 0 1.768.464 3.464 1.344 4.963l-1.409 5.168a1 1 0 0 0 1.236 1.236l5.168-1.409A9.953 9.953 0 0 0 12.004 22c5.523 0 10-4.477 10-10s-4.477-9.997-10-9.997zm0 18.001a7.96 7.96 0 0 1-4.062-1.117l-.289-.172-3.07.837.837-3.07-.172-.289A7.963 7.963 0 0 1 4.004 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8.004-8 8.004zm4.406-5.845c-.242-.121-1.434-.707-1.655-.788-.221-.081-.382-.121-.543.121-.161.242-.623.788-.764.949-.141.161-.282.181-.523.06-.242-.121-1.022-.377-1.946-1.201-.72-.642-1.207-1.434-1.35-1.676-.141-.242-.015-.373.106-.494.109-.109.242-.282.363-.423.121-.141.161-.242.242-.403.081-.161.04-.302-.02-.423-.06-.121-.543-1.312-.744-1.797-.196-.472-.396-.408-.543-.416l-.462-.008c-.161 0-.423.06-.646.302-.221.242-.846.826-.846 2.012s.866 2.336.986 2.497c.121.161 1.703 2.6 4.133 3.543.578.199 1.028.318 1.379.406.579.147 1.106.127 1.523.077.465-.056 1.434-.586 1.637-1.152.202-.566.202-1.051.141-1.152-.06-.101-.221-.161-.462-.282z"/></svg>
            </span>
            Chat WhatsApp
          </a></li>
          <li><a class="location" href="#">
            <span style="vertical-align: middle; margin-right: 0.4em; display: inline-block;">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#005baa" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
            </span>
            Ubicacion
          </a></li>
        </ul>
      </nav>
    </header>
  `,
  styles: []
})
export class HeaderComponent {}
