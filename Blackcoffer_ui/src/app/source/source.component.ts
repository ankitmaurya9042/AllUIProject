import { AfterViewInit, Component, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto'; // Import the Chart.js library
import { HttpServiceService } from '../http-service.service';
import { resultData } from '../result-data';

@Component({
  selector: 'app-source',
  templateUrl: './source.component.html',
  styleUrls: ['./source.component.css']
})
export class SourceComponent implements AfterViewInit {

  canvas: any; // Variable to hold the canvas element
  ctx: any; // Variable to hold the canvas context
  @ViewChild('pieCanvas') pieCanvas!: { nativeElement: any }; // Reference to the canvas element

  pieChart: any; // Variable to store the Chart.js instance

  constructor(private http: HttpServiceService) { }

  private data: resultData[] = []; // Array to store data from API
  ngAfterViewInit(): void {
    this.pieChartBrowser(); // Initialize and render the bar chart

    // Retrieve data from the API using HttpServiceService
    this.http.proccessGetRequest("countBySource").subscribe((result) => {
      console.log(result);
      const keys = Object.keys(result);
      for (let i = 0; i < keys.length; i++) {
        let key = keys[i];
        if (key) {
          this.data.push({ "key": key, "value": result[key] });
        }
      }

      // Extract labels and data for the chart
      const labels = this.data.map(item => item.key);
      const chartData = keys.map(key => result[key]);

      // Update the chart's data with the retrieved data
      this.pieChart.data.labels = labels;
      this.pieChart.data.datasets[0].data = chartData;

      // Update and render the chart
      this.pieChart.update();
    });
  }

  pieChartBrowser(): void {
    this.canvas = this.pieCanvas.nativeElement;
    this.ctx = this.canvas.getContext('2d');

    this.ctx.canvas.width = 1400;
    this.ctx.canvas.height = 590;

    // Create a new Chart.js instance
    this.pieChart = new Chart(this.ctx, {
      type: 'bar', // Choose chart type (bar chart)
      data: {
        labels: [], // Labels for x-axis
        datasets: [
          {
            label: "Source count",
            backgroundColor: [ // Bar colors
              '#2ecc71',
              '#3498db',
              '#95a5a6',
              '#9b59b6',
              '#f1c40f',
              '#e74c3c',
            ],
            borderColor: ['red', 'blue', 'fuchsia', 'green', 'navy', 'black'], // Border colors for bars
            borderWidth: 2, // Border width for bars
            data: [], // Data values for y-axis (bar heights)
          },
        ],
      },
      options: {
        responsive: false,
        plugins: {
          title: {
            display: true,
            text: 'Source bar chart', // Title for the chart
            color: 'navy', // Title color
            position: 'bottom', // Title position
            align: 'center', // Title alignment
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
