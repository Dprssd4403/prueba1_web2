import { Component, OnInit, signal } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { Formulario } from "./features/formulario/formulario";

@Component({
  selector: 'app-root',
  imports: [Formulario],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  ngOnInit(): void {
    initFlowbite();
  }
}
