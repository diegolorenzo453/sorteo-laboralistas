import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  minimo?: number | null;
  maximo?: number | null;
  resultado: number | null = null;

  constructor(private toastController: ToastController) {}

  async sortear(): Promise<void> {
    if (this.minimo === null || this.maximo === null) {
      await this.mostrarToast('Introduce ambos números.');
      return;
    }

    const min = Number(this.minimo);
    const max = Number(this.maximo);

    if (!Number.isInteger(min) || !Number.isInteger(max)) {
      await this.mostrarToast('Los valores deben ser números enteros.');
      return;
    }

    if (min > max) {
      await this.mostrarToast('El número inicial no puede ser mayor que el final.');
      return;
    }

    this.resultado = Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private async mostrarToast(message: string): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 2200,
      position: 'bottom',
    });

    await toast.present();
  }
}
