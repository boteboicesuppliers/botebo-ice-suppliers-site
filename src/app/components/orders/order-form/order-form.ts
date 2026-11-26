import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-order-form',
  imports: [],
  templateUrl: './order-form.html',
  styleUrl: './order-form.css',
})
export class OrderForm {
  protected readonly iceBlockSelected = signal(false);
  protected readonly iceCubesSelected = signal(true);

  protected readonly iceBlockQuantity = signal(1);
  protected readonly iceCubesQuantity = signal(1);

  protected readonly deliveryToAddress = signal(false);
  protected readonly streetAddress = signal('');
  protected readonly suburbOrArea = signal('');
  protected readonly cityOrTown = signal('');
  protected readonly deliveryNotes = signal('');

  protected readonly errorMessage = signal<string | null>(null);

  protected readonly selectedItemsSummary = computed(() => {
    const parts: string[] = [];
    if (this.iceBlockSelected()) {
      parts.push(`Ice Block: ${this.iceBlockQuantity()}`);
    }
    if (this.iceCubesSelected()) {
      parts.push(`Ice Cubes: ${this.iceCubesQuantity()}`);
    }
    return parts.length > 0 ? parts.join(' • ') : 'None selected';
  });

  protected readonly formattedAddress = computed(() => {
    const parts = [
      this.streetAddress().trim(),
      this.suburbOrArea().trim(),
      this.cityOrTown().trim(),
    ].filter(Boolean);
    return parts.join(', ');
  });

  protected toggleIceBlock(checked: boolean): void {
    this.iceBlockSelected.set(checked);
    if (this.errorMessage()) {
      this.errorMessage.set(null);
    }
  }

  protected toggleIceCubes(checked: boolean): void {
    this.iceCubesSelected.set(checked);
    if (this.errorMessage()) {
      this.errorMessage.set(null);
    }
  }

  protected toggleDelivery(checked: boolean): void {
    this.deliveryToAddress.set(checked);
    if (this.errorMessage()) {
      this.errorMessage.set(null);
    }
  }

  protected decrementBlockQty(): void {
    if (this.iceBlockQuantity() > 1) {
      this.iceBlockQuantity.update((q) => q - 1);
    }
  }

  protected incrementBlockQty(): void {
    this.iceBlockQuantity.update((q) => q + 1);
  }

  protected onBlockQtyInput(value: string): void {
    const parsed = Number.parseInt(value, 10);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      this.iceBlockQuantity.set(parsed);
    } else if (value.trim() === '') {
      this.iceBlockQuantity.set(1);
    }
  }

  protected decrementCubesQty(): void {
    if (this.iceCubesQuantity() > 1) {
      this.iceCubesQuantity.update((q) => q - 1);
    }
  }

  protected incrementCubesQty(): void {
    this.iceCubesQuantity.update((q) => q + 1);
  }

  protected onCubesQtyInput(value: string): void {
    const parsed = Number.parseInt(value, 10);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      this.iceCubesQuantity.set(parsed);
    } else if (value.trim() === '') {
      this.iceCubesQuantity.set(1);
    }
  }

  protected placeOrder(): void {
    const lines: string[] = [];

    if (this.iceBlockSelected()) {
      lines.push(`Ice Block Quantity: ${this.iceBlockQuantity()}`);
    }
    if (this.iceCubesSelected()) {
      lines.push(`Ice Cubes Quantity: ${this.iceCubesQuantity()}`);
    }

    if (lines.length === 0) {
      this.errorMessage.set('Select at least one ice type to continue.');
      return;
    }

    if (this.deliveryToAddress()) {
      if (!this.streetAddress().trim() || !this.cityOrTown().trim()) {
        this.errorMessage.set('Please enter your street address and city/town for delivery.');
        return;
      }
      lines.push('Fulfilment: Delivery to Address');
      lines.push(`Delivery Address: ${this.formattedAddress()}`);
      if (this.deliveryNotes().trim()) {
        lines.push(`Delivery Notes: ${this.deliveryNotes().trim()}`);
      }
    } else {
      lines.push('Fulfilment: Collection / To Be Arranged');
    }

    this.errorMessage.set(null);

    const message = [
      'Hello Botebo Ice Suppliers, I would like to place an order:',
      ...lines,
    ].join('\n');

    const whatsappUrl = `https://wa.me/27682258316?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }
}