import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SidebarComponent } from "../../shared/components/sidebar/sidebar";

@Component({
    selector: 'app-main-layout',
    imports: [SidebarComponent],
    templateUrl: './main-layout.html',
    styleUrls: ['./main-layout.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export default class MainLayoutComponent { }
