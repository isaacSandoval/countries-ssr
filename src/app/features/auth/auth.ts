import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { Router } from '@angular/router';

@Component({
    selector: 'app-auth',
    templateUrl: './auth.html',
    imports: [
        ReactiveFormsModule
    ],
    styleUrls: ['./auth.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export default class AuthComponent {

    router = inject(Router);

    authForm = new FormGroup({
        email: new FormControl('', { validators: Validators.required }),
        password: new FormControl('', { validators: Validators.required })
    });
    
    login() {
        if (this.authForm.invalid) {
            // prender validaciones y mostrar un mensaje

            return;
        }

        this.router.navigateByUrl('/home');
    }
}
