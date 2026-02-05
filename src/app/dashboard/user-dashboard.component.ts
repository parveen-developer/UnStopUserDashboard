import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { UserService } from '../core/services/user.service';
import { User } from '../shared/models/user.model';
import { MatDialog } from '@angular/material/dialog';
import { UserFormComponent } from '../user-form/user-form.component';


@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {

  users: User[] = [];
  chart: any;

  @ViewChild('chartCanvas') chartCanvas!: ElementRef;

  constructor(private userService: UserService, private dialog: MatDialog) {}

  ngOnInit() {
    this.userService.users$.subscribe(users => {
      this.users = users;
      this.updateChart(users);
    });
  }

  async loadChart(users: User[]) {
    const { Chart } = await import('chart.js/auto');

    this.chart = new Chart(this.chartCanvas.nativeElement, {
      type: 'pie',
      data: {
        labels: ['Admin', 'Editor', 'Viewer'],
        datasets: [{
          data: this.getRoleCount(users),
          backgroundColor: ['#1c4980', '#383838', '#999']
        }]
      }
    });
  }

  updateChart(users: User[]) {
    if (!this.chart) {
      this.loadChart(users);
      return;
    }
    this.chart.data.datasets[0].data = this.getRoleCount(users);
    this.chart.update();
  }

  getRoleCount(users: User[]) {
    return [
      users.filter(u => u.role === 'Admin').length,
      users.filter(u => u.role === 'Editor').length,
      users.filter(u => u.role === 'Viewer').length
    ];
  }

  openAddUser() {
  import('../user-form/user-form.module').then(() => {
    this.dialog.open(UserFormComponent, {
      width: '400px'
    });
  });
}
}
