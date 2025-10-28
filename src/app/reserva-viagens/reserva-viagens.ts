import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-reserva-viagens',
  standalone: false,
  templateUrl: './reserva-viagens.html',
  styleUrl: './reserva-viagens.css'
})
export class ReservaViagens implements OnInit {

  reservaForm!: FormGroup;
  destinos = ['Paris', 'Nova York', 'Tóquio', 'Rio de Janeiro'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    
    this.reservaForm = this.fb.group({
      destino: ['', Validators.required],
      dataIda: ['', Validators.required],
      dataVolta: ['', Validators.required],
      passageiros: [
        1,
        [Validators.required, Validators.min(1), Validators.max(5)]
      ],
      email: ['', [Validators.required, Validators.email]]
    }, { validators: this.validarDatas });

    // Carregar dados do localStorage, se existirem
    const dadosSalvos = localStorage.getItem('reservaForm');
    if (dadosSalvos) {
      this.reservaForm.patchValue(JSON.parse(dadosSalvos));
    }

    // Atualizar localStorage sempre que o formulário mudar
    this.reservaForm.valueChanges.subscribe((value) => {
      localStorage.setItem('reservaForm', JSON.stringify(value));
    });
  }

  // Validação: data de volta > data de ida
  validarDatas(formGroup: AbstractControl): { [key: string]: boolean } | null {
    const dataIda = formGroup.get('dataIda')?.value;
    const dataVolta = formGroup.get('dataVolta')?.value;

    if (dataIda && dataVolta && new Date(dataVolta) <= new Date(dataIda)) {
      return { dataInvalida: true };
    }
    return null;
  }

  // Método de envio
  onSubmit(): void {
    if (this.reservaForm.valid) {
      console.log('Dados enviados:', this.reservaForm.value);
      localStorage.removeItem('reservaForm');
      this.reservaForm.reset();
    }
  }

  // Acesso rápido aos controles no template
  get f() {
    return this.reservaForm.controls;
  }
}

