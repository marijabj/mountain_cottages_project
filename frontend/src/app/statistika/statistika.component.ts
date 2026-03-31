import { Component, inject, OnInit } from '@angular/core';
import { KorisnikService } from '../services/korisnik.service';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { Korisnik } from '../models/korisnik';
import { RezervacijeService } from '../services/rezervacije.service';
import { VikendiceService } from '../services/vikendice.service';
import { Vikendica } from '../models/vikendica';
import { Rezervacija } from '../models/rezervacija';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-statistika',
  standalone: true,
  imports: [CommonModule, BaseChartDirective, RouterLink],
  templateUrl: './statistika.component.html',
  styleUrl: './statistika.component.css'
})
export class StatistikaComponent implements OnInit {

  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.korisnik = JSON.parse(k)
    } else {
      this.ruter.navigate(["/"])
    }

    this.getRezervacijeVikendica()
  }
  
  private ruter = inject(Router)
  private korService = inject(KorisnikService)
  private rezService = inject(RezervacijeService)
  private vikendService = inject(VikendiceService)

  korisnik: Korisnik = new Korisnik()
  vikendice: Vikendica[] = []
  rezervacije: Rezervacija[] = []
  mesecneRezervacije = new Map<Number, Number[]>()

  logout() {
    this.korService.logout()
  }

  getRezervacijeVikendica() {
    this.vikendService.getVikendice().subscribe(data => {
      if(data) {
        for(let v of data) {
          if(v.vlasnik == this.korisnik.idK) this.vikendice.push(v)
        }

        this.rezService.getRezervacije().subscribe(data => {
          if (data) {
            this.rezervacije = data.filter(r =>
              this.vikendice.some(v => v.idV === r.vikendica)
            )

            this.prepareBarChart()
            this.preparePieCharts()
          }
        })
      }
    })
  }

  barChartData: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [] }
  barChartOptions: ChartOptions<'bar'> = {}

  pieChartsData: { data: ChartConfiguration<'pie'>['data'], options: ChartOptions<'pie'>, naziv: string }[] = []
  pieChartLabels = ['Radni dani', 'Vikend']

  prepareBarChart() {
    let grouped: { [vikendica: string]: number[] } = {}

    for (let v of this.vikendice) {
      grouped[v.naziv] = new Array(12).fill(0)
    }

    for (let r of this.rezervacije) {
      const month = new Date(r.datumPocetka).getMonth();
      const vikendica = this.vikendice.find(v => v.idV == r.vikendica);
      if (vikendica) {
        grouped[vikendica.naziv][month]++
      }
    }

    this.barChartData = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Maj', 'Jun', 'Jul', 'Avg', 'Sep', 'Okt', 'Nov', 'Dec'],
      datasets: Object.keys(grouped).map(vikendica => ({
        label: vikendica,
        data: grouped[vikendica]
      }))
    }

    this.barChartOptions = {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Rezervacije po mesecima' }
      }
    }
  }

  preparePieCharts() {
    this.pieChartsData = []

    for (let v of this.vikendice) {
      let radni = 0, vikend = 0

      for (let r of this.rezervacije.filter(rr => rr.vikendica == v.idV)) {
        const day = new Date(r.datumPocetka).getDay() // 0 = ned, 6 = sub
        if (day === 0 || day === 6) vikend++
        else radni++
      }

      this.pieChartsData.push({
        naziv: v.naziv,
        data: {
          labels: this.pieChartLabels,
          datasets: [{ data: [radni, vikend] }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: 'top' },
            title: { display: true, text: `Vikend/radni dani - ${v.naziv}` }
          }
        }
      })
    }
  }

}
