import { NgClass } from '@angular/common';
import { Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

export interface BtnGroupOption {
	label: string;
	value: any;
}

@Component({
  selector: 'app-btn-group',
  imports: [NgClass],
  templateUrl: './btn-group.html',
  styleUrl: './btn-group.css',
})
export class BtnGroup implements FormValueControl<string> {
	value = model.required<string>();

	options = input.required<BtnGroupOption[]>();

	select(val: any): void {
		this.value.set(val);
	}
}
