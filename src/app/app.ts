import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';
import { email, Field, form, LogicFn, PathKind, required, SchemaPath, validate } from '@angular/forms/signals';
import { BtnGroup, BtnGroupOption } from './components/btn-group/btn-group';

export interface RegisterPayload {
	fullName: string;
	userName: string;
	birthDate: Date | null;
	gender: 'male' | 'female';
	email: string;
	password: string;
	confirmPassword: string;
	agreeTnC: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Field, NgClass, BtnGroup],
})
export class App {
	genderOptions: BtnGroupOption[] = [
		{
			label: 'Male',
			value: 'male',
		},
		{
			label: 'Female',
			value: 'female',
		},
	];

	rgModel = signal<RegisterPayload>({
		fullName: '',
		userName: '',
		birthDate: null,
		gender: 'male',
		email: '',
		password: '',
		confirmPassword: '',
		agreeTnC: false
	});
	
	rgForm = form<RegisterPayload>(this.rgModel, (schemaPath) => {
		required(schemaPath.fullName, { message: 'Please enter your name.' });
		required(schemaPath.userName, { message: 'Please enter a username.' });
		// custom validator
		this.uniqueUserName(schemaPath.userName);
		required(schemaPath.birthDate, { message: 'Please enter your birth date.' });
		required(schemaPath.gender, { message: 'Please select your gender.' });
		required(schemaPath.email, { message: 'Please enter your email.' });
		email(schemaPath.email, { message: 'Please enter a valid email address.' });
		required(schemaPath.password, { message: 'Please create a password.' });
		// apply validation conditionally
		required(schemaPath.confirmPassword, { message: 'Please re-enter your password.', when: ({valueOf}) => valueOf(schemaPath.password)?.trim() != '' });
		validate(schemaPath.confirmPassword, ({value, valueOf}) => {
			if (valueOf(schemaPath.password)?.trim() !== '' && value() !== valueOf(schemaPath.password)) {
				return {
					kind: 'valueMismatch',
					message: 'Password does not match.'
				}
			}
			return null;
		})
		required(schemaPath.agreeTnC);
	});

	// custom reusable validation for signal forms
	uniqueUserName(field: any, options?: { kind?: string; message?: string }) {
		validate(field, ({value}) => {
			if (['john', 'bob', 'alice'].includes(value() as string)) {
				return {
					kind: options?.kind ?? 'usernameTaken',
					message: options?.message ?? 'This username has already been taken.'
				}
			}
			return null;
		})
	}

	register(): void {
		console.log(this.rgForm().value());
	}
}
