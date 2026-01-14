import { AfterViewInit, Component, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto'; // Import Chart.js library
import { HttpServiceService } from '../http-service.service'; // Import HTTP service
import { resultData } from '../result-data'; // Import data model

@Component({
  selector: 'app-sector',
  templateUrl: './sector.component.html',
  styleUrls: ['./sector.component.css']
})
export class SectorComponent implements AfterViewInit {

  // Variables to hold references to the canvas and context
  canvas: any;
  ctx: any;
  @ViewChild('pieCanvas') pieCanvas!: { nativeElement: any };

  // Variable to hold the Chart.js instance
  pieChart: any;

  constructor(private http: HttpServiceService) { }

  // Array to store data
  private data: resultData[] = [];

  ngAfterViewInit(): void {
    // Initialize the Line chart
    this.pieChartBrowser();

    // Make an HTTP request to get data and populate the chart
    this.http.proccessGetRequest("countBySector").subscribe((result) => {
      console.log(result);
      const keys = Object.keys(result);
      for (let i = 0; i < keys.length; i++) {
        let key = keys[i];
        if (key) {
          this.data.push({ "key": key, "value": result[key] });
        }
      }
      const labels = this.data.map(item => item.key);
      const chartData = keys.map(key => result[key]);

      // Update chart labels and data
      this.pieChart.data.labels = labels;
      this.pieChart.data.datasets[0].data = chartData;

      // Update the chart
      this.pieChart.update();
    });
  }

  // Function to set up the Line chart
  pieChartBrowser(): void {
    // Get references to canvas and context
    this.canvas = this.pieCanvas.nativeElement;
    this.ctx = this.canvas.getContext('2d');

    // Set canvas width and height
    this.ctx.canvas.width = 1400;
    this.ctx.canvas.height = 590;

    // Create a Line chart instance
    this.pieChart = new Chart(this.ctx, {
      type: 'line',
      data: {
        labels: [], // Labels will be populated dynamically
        datasets: [
          {
            label: "Sector count",
            backgroundColor: [
              '#2ecc71',
              '#3498db',
              '#95a5a6',
              '#9b59b6',
              '#f1c40f',
              '#e74c3c',
            ],
            borderColor: ['red', 'blue', 'fuchsia', 'green', 'navy', 'black'],
            borderWidth: 2,
            data: [], // Data will be populated dynamically
          },
        ],
      },
      options: {
        responsive: false,
        plugins: {
          title: {
            display: true,
            text: 'Sector Line chart',
            color: 'navy',
            position: 'bottom',
            align: 'center',
            font: {
              weight: 'bold'
            },
            padding: 8,
            fullSize: true,
          }
        }
      },
    });
  }
}
